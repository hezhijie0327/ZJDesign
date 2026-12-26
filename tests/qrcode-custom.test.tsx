import { cleanup, fireEvent, render } from "@testing-library/react";
import { Wifi } from "lucide-react";
import { encode } from "uqr";
import { afterEach, describe, expect, it } from "vitest";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";
import { wifiQrValue } from "../src/lib/wifiQr.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";

afterEach(() => {
  cleanup();
});

describe("wifiQrValue", () => {
  it("defaults to WPA with a password and nopass without one", () => {
    expect(wifiQrValue({ ssid: "HomeWiFi", password: "s3cret" })).toBe("WIFI:T:WPA;S:HomeWiFi;P:s3cret;;");
    expect(wifiQrValue({ ssid: "Guest" })).toBe("WIFI:T:nopass;S:Guest;;");
    expect(wifiQrValue({ ssid: "Guest", password: "ignored", encryption: "nopass" })).toBe("WIFI:T:nopass;S:Guest;;");
  });

  it("escapes ZXing special characters backslash-first and honors WEP + hidden", () => {
    const raw = String.raw`A;B,C:"D\E`;
    const expected = String.raw`A\;B\,C\:\"D\\E`;
    expect(wifiQrValue({ ssid: raw, password: raw, encryption: "WEP", hidden: true })).toBe(
      `WIFI:T:WEP;S:${expected};P:${expected};H:true;;`,
    );
  });

  it("emits the spec-compliant T:WPA field for WPA3-Personal and WPA2/WPA3 transition networks", () => {
    expect(wifiQrValue({ encryption: "WPA3", password: "s3cret", ssid: "Home" })).toBe("WIFI:T:WPA;S:Home;P:s3cret;;");
    expect(wifiQrValue({ encryption: "WPA2/WPA3", hidden: true, password: "s3cret", ssid: "Home" })).toBe(
      "WIFI:T:WPA;S:Home;P:s3cret;H:true;;",
    );
  });

  it("emits 802.1X RADIUS enterprise fields for WPA2/WPA3-Enterprise and WPA3-Enterprise 192-bit", () => {
    expect(
      wifiQrValue({
        anonymousIdentity: "anon",
        domain: "corp.example",
        eapMethod: "TTLS",
        encryption: "WPA2-EAP",
        hidden: true,
        identity: "alice",
        password: "p;w",
        phase2Method: "MSCHAPV2",
        ssid: "Corp",
      }),
    ).toBe("WIFI:T:WPA2-EAP;S:Corp;E:TTLS;A:anon;I:alice;P:p\\;w;PH2:MSCHAPV2;D:corp.example;H:true;;");
    expect(
      wifiQrValue({
        eapMethod: "PEAP",
        encryption: "WPA3-EAP",
        identity: "bob",
        password: "pw",
        phase2Method: "MSCHAPV2",
        ssid: "Corp3",
      }),
    ).toBe("WIFI:T:WPA3-EAP;S:Corp3;E:PEAP;I:bob;P:pw;PH2:MSCHAPV2;;");
    expect(wifiQrValue({ encryption: "WPA3-EAP-192", identity: "bob", ssid: "Corp192" })).toBe(
      "WIFI:T:WPA3-EAP;S:Corp192;I:bob;;",
    );
  });
});

describe("QRCode customization", () => {
  const value = "wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a";

  it("keeps the default bare QR matrix + quiet zone unchanged (ECC M, no nested icon svg)", () => {
    const { container } = render(<QRCode value={value} />);
    const expectedTotal = encode(value, { ecc: "M" }).size + 4;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${expectedTotal} ${expectedTotal}`);
    expect(container.querySelectorAll("svg svg")).toHaveLength(0);
    expect(container.querySelector("foreignObject")).toBeNull();
  });

  it("defaults ECC to H when an icon is present, renders pure vector svg icon, and honors explicit ecc", () => {
    const { container, rerender } = render(<QRCode icon={<Wifi size={99} />} value={value} />);
    const hTotal = encode(value, { ecc: "H" }).size + 4;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${hTotal} ${hTotal}`);
    expect(container.querySelector("foreignObject")).toBeNull();
    const iconSvg = container.querySelector("svg > g > g > svg");
    expect(iconSvg).not.toBeNull();
    // cloneElement normalizes inner width/height to 24 so box scaling holds regardless of caller size
    expect(iconSvg?.getAttribute("width")).toBe("24");

    rerender(<QRCode ecc="Q" icon={<Wifi />} value={value} />);
    const qTotal = encode(value, { ecc: "Q" }).size + 4;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${qTotal} ${qTotal}`);
  });

  it("renders cornerIcon as pure vector svg groups centered inside the intact 3x3 finder cores", () => {
    const { container } = render(<QRCode cornerIcon={<Wifi color="#07C160" />} margin={2} value={value} />);
    const total = encode(value, { ecc: "H" }).size + 4;
    const origin = 3; // margin (2) + uqr border (1)
    const box = 2.3;
    const centers: Array<[number, number]> = [
      [origin + 3.5, origin + 3.5],
      [total - origin - 3.5, origin + 3.5],
      [origin + 3.5, total - origin - 3.5],
    ];
    const expectedTransforms = centers.map(
      ([cx, cy]) => `translate(${cx - box / 2} ${cy - box / 2}) scale(${box / 24})`,
    );
    expect(container.querySelector("foreignObject")).toBeNull();
    const groups = Array.from(container.querySelectorAll("svg > g > svg")).map((s) => s.parentElement);
    expect(groups).toHaveLength(3);
    for (const g of groups) {
      expect(expectedTransforms).toContain(g?.getAttribute("transform"));
    }

    expect(container.querySelectorAll("circle")).toHaveLength(0);
    const moduleRects = Array.from(container.querySelectorAll("svg > g[shape-rendering='crispEdges'] > rect"));
    const hasModule = (x: number, y: number) =>
      moduleRects.some((r) => Number(r.getAttribute("x")) === x && Number(r.getAttribute("y")) === y);
    expect(hasModule(origin, origin)).toBe(true);
    expect(hasModule(origin + 3, origin + 3)).toBe(true);
    expect(hasModule(total - origin - 1, origin)).toBe(true);
  });

  it("uses rounded rect badges for center icon when iconShape is rounded and circle badges by default", () => {
    const { container, rerender } = render(<QRCode icon={<Wifi />} value={value} />);
    expect(container.querySelector("svg > g > circle")).not.toBeNull();

    rerender(<QRCode icon={<Wifi />} iconShape="rounded" value={value} />);
    expect(container.querySelector("svg > g > circle")).toBeNull();
    expect(container.querySelector("svg > g > rect[rx]")).not.toBeNull();
  });

  it("clones vector icon svg into the LightboxRoot stage svg and supports size-full layout sizing", () => {
    const { container } = render(
      <LightboxRoot>
        <div className="aspect-square w-48">
          <QRCode className="size-full" cornerIcon={<Wifi />} lightbox value={value} />
        </div>
      </LightboxRoot>,
    );
    const figure = container.querySelector("[data-zjs-figure]") as HTMLElement;
    expect(figure.className).toContain("size-full");
    const svg = figure.querySelector("svg") as SVGSVGElement;
    expect(svg.className.baseVal).toContain("size-full");

    fireEvent.click(svg);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(
      dialog?.querySelectorAll("dialog svg svg").length ?? document.querySelectorAll("dialog[open] svg svg").length,
    ).toBeGreaterThan(0);
  });
});
