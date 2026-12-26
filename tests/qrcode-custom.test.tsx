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
  it("defaults to WPA with a password and omits T for open networks", () => {
    expect(wifiQrValue({ ssid: "HomeWiFi", password: "s3cret" })).toBe("WIFI:T:WPA;S:HomeWiFi;P:s3cret;;");
    expect(wifiQrValue({ ssid: "Guest" })).toBe("WIFI:S:Guest;;");
    expect(wifiQrValue({ ssid: "Guest", password: "ignored", encryption: "nopass" })).toBe("WIFI:S:Guest;;");
  });

  it("escapes ZXing special characters backslash-first and honors WEP + hidden", () => {
    const raw = String.raw`A;B,C:"D\E`;
    const expected = String.raw`A\;B\,C\:\"D\\E`;
    expect(wifiQrValue({ ssid: raw, password: raw, encryption: "WEP", hidden: true })).toBe(
      `WIFI:T:WEP;S:${expected};H:true;P:${expected};;`,
    );
  });

  it("marks WPA3-Personal-only with R:1 while WPA2/WPA3 transition mode carries no R field", () => {
    expect(wifiQrValue({ encryption: "WPA3", password: "s3cret", ssid: "Home" })).toBe(
      "WIFI:T:WPA;R:1;S:Home;P:s3cret;;",
    );
    expect(wifiQrValue({ encryption: "WPA2/WPA3", hidden: true, password: "s3cret", ssid: "Home" })).toBe(
      "WIFI:T:WPA;S:Home;H:true;P:s3cret;;",
    );
    expect(wifiQrValue({ encryption: "WPA", password: "s3cret", ssid: "Home" })).toBe("WIFI:T:WPA;S:Home;P:s3cret;;");
  });

  it("emits the WPA3 transition-disable bitmap as hex and ORs extra SAE / Enhanced Open bits", () => {
    expect(
      wifiQrValue({
        encryption: "WPA3",
        password: "s3cret",
        saePasswordIdentifier: "myid",
        saePkPublicKey: "MDkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDIgAD",
        ssid: "Home",
        transitionDisable: 2,
      }),
    ).toBe("WIFI:T:WPA;R:3;S:Home;I:myid;P:s3cret;K:MDkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDIgAD;;");
    expect(wifiQrValue({ encryption: "nopass", ssid: "Cafe", transitionDisable: 8 })).toBe("WIFI:R:8;S:Cafe;;");
    expect(wifiQrValue({ ssid: "Home", transitionDisable: 0b1111, password: "pw" })).toBe(
      "WIFI:T:WPA;R:F;S:Home;P:pw;;",
    );
    expect(wifiQrValue({ ssid: "Home", transitionDisable: 0x1f, password: "pw" })).toBe("WIFI:T:WPA;R:F;S:Home;P:pw;;");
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
    ).toBe("WIFI:T:WPA2-EAP;S:Corp;H:true;E:TTLS;A:anon;I:alice;P:p\\;w;PH2:MSCHAPV2;D:corp.example;;");
    expect(
      wifiQrValue({
        eapMethod: "PEAP",
        encryption: "WPA3-EAP",
        identity: "bob",
        password: "pw",
        phase2Method: "MSCHAPV2",
        ssid: "Corp3",
      }),
    ).toBe("WIFI:T:WPA3-EAP;R:4;S:Corp3;E:PEAP;I:bob;P:pw;PH2:MSCHAPV2;;");
    expect(wifiQrValue({ encryption: "WPA3-EAP-192", identity: "bob", ssid: "Corp192" })).toBe(
      "WIFI:T:WPA3-EAP;R:4;S:Corp192;I:bob;;",
    );
  });
});

describe("QRCode customization", () => {
  const value = "wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a";

  it("keeps the default bare QR matrix + quiet zone unchanged (ECC M, no nested icon svg)", () => {
    const { container } = render(<QRCode value={value} />);
    const expectedTotal = encode(value, { ecc: "M" }).size + 6;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${expectedTotal} ${expectedTotal}`);
    expect(container.querySelectorAll("svg svg")).toHaveLength(0);
    expect(container.querySelector("foreignObject")).toBeNull();
  });

  it("defaults uncolored center icon currentColor to theme var(--accent) without overriding explicit icon color or badge fill", () => {
    const { container, rerender } = render(<QRCode icon={<Wifi />} value={value} />);
    const group = container.querySelector('svg > g[color="var(--accent)"]');
    expect(group).not.toBeNull();
    // Badge ground keeps explicit fill (var(--paper) by default), unaffected by group color
    expect(group?.querySelector("circle")?.getAttribute("fill")).toBe("var(--paper)");

    rerender(<QRCode icon={<Wifi color="#07C160" />} value={value} />);
    expect(container.querySelector('svg > g[color="var(--accent)"] > g svg')?.getAttribute("stroke")).toBe("#07C160");
  });

  it("defaults ECC to H when an icon is present, renders pure vector svg icon, and honors explicit ecc", () => {
    const { container, rerender } = render(<QRCode icon={<Wifi size={99} />} value={value} />);
    const hTotal = encode(value, { ecc: "H" }).size + 6;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${hTotal} ${hTotal}`);
    expect(container.querySelector("foreignObject")).toBeNull();
    const iconSvg = container.querySelector("svg > g > g > svg");
    expect(iconSvg).not.toBeNull();
    // cloneElement normalizes inner width/height to 24 so box scaling holds regardless of caller size
    expect(iconSvg?.getAttribute("width")).toBe("24");

    rerender(<QRCode ecc="Q" icon={<Wifi />} value={value} />);
    const qTotal = encode(value, { ecc: "Q" }).size + 6;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${qTotal} ${qTotal}`);
  });

  it("renders cornerIcon as pure vector svg groups centered over the intact 3x3 finder cores", () => {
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
    // Finder modules render in the three finder <path>s (never omitted by cornerIcon overlay)
    const finderPaths = Array.from(container.querySelectorAll('svg > g > path[fill-rule="evenodd"]'));
    expect(finderPaths).toHaveLength(3);
    expect(finderPaths.map((p) => p.getAttribute("transform"))).toEqual([
      `translate(${origin} ${origin})`,
      `translate(${total - origin - 7} ${origin})`,
      `translate(${origin} ${total - origin - 7})`,
    ]);
  });

  it("keeps one uniform cornerIcon size across custom eye styles", () => {
    const { container, rerender } = render(
      <QRCode cornerIcon={<Wifi color="#07C160" />} eyeStyle="rounded" value={value} />,
    );
    const center = 4 + 3.5; // default margin 3 + uqr border 1, finder centre
    const box = 2.3;
    const expected = `translate(${center - box / 2} ${center - box / 2}) scale(${box / 24})`;
    const groups = Array.from(container.querySelectorAll("svg > g > svg")).map((s) => s.parentElement);
    expect(groups.some((g) => g?.getAttribute("transform") === expected)).toBe(true);

    rerender(<QRCode cornerIcon={<Wifi color="#07C160" />} eyeStyle="circle" value={value} />);
    const groups2 = Array.from(container.querySelectorAll("svg > g > svg")).map((s) => s.parentElement);
    expect(groups2.some((g) => g?.getAttribute("transform") === expected)).toBe(true);
  });

  it("renders center icon with a bg-colored circle or φ-rounded square badge and supports transparent backing", () => {
    const { container, rerender } = render(<QRCode bg="#fff" icon={<Wifi />} value={value} />);
    const circle = container.querySelector("svg > g > circle");
    expect(circle).not.toBeNull();
    expect(circle?.getAttribute("fill")).toBe("#fff");

    rerender(<QRCode bg="#fff" icon={<Wifi />} iconBadgeBg="transparent" value={value} />);
    expect(container.querySelector("svg > g > circle")?.getAttribute("fill")).toBe("transparent");

    rerender(<QRCode bg="#fff" icon={<Wifi />} iconBadgeBg="#123456" iconShape="roundedSquare" value={value} />);
    expect(container.querySelector("svg > g > circle")).toBeNull();
    const square = container.querySelector("svg > g > rect[rx]") as SVGRectElement;
    expect(square).not.toBeNull();
    expect(square.getAttribute("fill")).toBe("#123456");
    expect(square.getAttribute("width")).toBe(square.getAttribute("height"));
    const h = Number(square.getAttribute("height"));
    const rx = Number(square.getAttribute("rx"));
    // Corner radius = side / (2φ)
    expect(rx / h).toBeCloseTo(1 / (2 * 1.61803398875), 3);
  });

  it("honors cornerPositions for one, two, three or zero finder corner icons", () => {
    const box = 2.3;
    const { container, rerender } = render(
      <QRCode cornerIcon={<Wifi />} cornerPositions={["topLeft"]} margin={2} value={value} />,
    );
    const total = encode(value, { ecc: "H" }).size + 4;
    const origin = 3;
    const tl: [number, number] = [origin + 3.5, origin + 3.5];
    const tr: [number, number] = [total - origin - 3.5, origin + 3.5];
    const bl: [number, number] = [origin + 3.5, total - origin - 3.5];
    const tf = ([cx, cy]: [number, number]) => `translate(${cx - box / 2} ${cy - box / 2}) scale(${box / 24})`;
    const transforms = () =>
      Array.from(container.querySelectorAll("svg > g > svg")).map((s) => s.parentElement?.getAttribute("transform"));

    expect(transforms()).toEqual([tf(tl)]);

    rerender(<QRCode cornerIcon={<Wifi />} cornerPositions={["topLeft", "topRight"]} margin={2} value={value} />);
    expect(transforms().sort()).toEqual([tf(tl), tf(tr)].sort());

    rerender(
      <QRCode cornerIcon={<Wifi />} cornerPositions={["topLeft", "topRight", "bottomLeft"]} margin={2} value={value} />,
    );
    expect(transforms()).toHaveLength(3);

    rerender(<QRCode cornerIcon={<Wifi />} cornerPositions={[]} margin={2} value={value} />);
    expect(transforms()).toHaveLength(0);

    rerender(<QRCode cornerIcon={<Wifi />} margin={2} value={value} />);
    expect(transforms()).toEqual(expect.arrayContaining([tf(tl), tf(tr), tf(bl)]));
    expect(transforms()).toHaveLength(3);
  });

  it("reserves a center badge pocket at module creation for both opaque and transparent badges", () => {
    // Independent square mode emits one plain rect subpath per non-pocket module (no bridges)
    const { container, rerender } = render(<QRCode dotFusion={false} dotStyle="square" ecc="H" value={value} />);
    const dataD = () => container.querySelector("svg > g > path:not([fill-rule])")?.getAttribute("d") ?? "";
    const bareCount = (dataD().match(/M/g) ?? []).length;

    rerender(<QRCode dotFusion={false} dotStyle="square" ecc="H" icon={<Wifi />} value={value} />);
    const opaqueCount = (dataD().match(/M/g) ?? []).length;
    expect(container.querySelector("svg > g > circle")?.getAttribute("fill")).toBe("var(--paper)");
    expect(bareCount - opaqueCount).toBeGreaterThan(5);
    expect(bareCount - opaqueCount).toBeLessThan(bareCount * 0.2);

    // Every remaining module square lies outside the clearance circle (badge radius + 1/φ² halo).
    const svgTotal = Number(container.querySelector("svg")?.getAttribute("viewBox")?.split(" ")[2]);
    const badgeR = Number(container.querySelector("svg > g > circle")?.getAttribute("r"));
    const phi = 1.61803398875;
    const inset = (1 - 1 / Math.sqrt(phi)) / 2;
    for (const m of dataD().matchAll(/M(-?\d*\.?\d+) (-?\d*\.?\d+)h/g)) {
      const left = Number(m[1]) - inset;
      const top = Number(m[2]) - inset;
      const dx = Math.abs(left + 0.5 - svgTotal / 2);
      const dy = Math.abs(top + 0.5 - svgTotal / 2);
      expect(Math.hypot(Math.max(0, dx - 0.5), Math.max(0, dy - 0.5))).toBeGreaterThanOrEqual(
        badgeR + 1 / (phi * phi) - 1e-3,
      );
    }

    // Transparent backing reserves the exact same pocket, just without drawing a badge fill.
    rerender(
      <QRCode dotFusion={false} dotStyle="square" ecc="H" icon={<Wifi />} iconBadgeBg="transparent" value={value} />,
    );
    expect(container.querySelector("svg > g > circle")?.getAttribute("fill")).toBe("transparent");
    expect((dataD().match(/M/g) ?? []).length).toBe(opaqueCount);

    // Custom circle dot paths also omit data modules inside the pocket (fewer circle arcs).
    const countArcs = () => {
      const d = container.querySelector("svg > g > path:not([fill-rule])")?.getAttribute("d") ?? "";
      return (d.match(/a/g) ?? []).length;
    };
    rerender(<QRCode ecc="H" dotFusion={false} dotStyle="circle" value={value} />);
    const bareArcs = countArcs();
    rerender(
      <QRCode ecc="H" dotFusion={false} dotStyle="circle" icon={<Wifi />} iconShape="roundedSquare" value={value} />,
    );
    expect(countArcs()).toBeLessThan(bareArcs);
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
