import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";
import { LightboxViewer } from "../src/media/LightboxViewer.tsx";
import { ModelViewer } from "../src/media/ModelViewer.tsx";

afterEach(() => {
  cleanup();
});

describe("ModelViewer & Lightbox model items", () => {
  it("poster gate renders poster image + load button without allocating WebGL until clicked", async () => {
    const { container } = render(<ModelViewer poster="/media/paper-photo.webp" src="/media/paper-torus.glb" />);
    expect(container.querySelector("[data-model-viewer]")).not.toBeNull();
    expect(container.querySelector("img")).not.toBeNull();
    const loadBtn = screen.getByRole("button", { name: "Load 3D preview" });
    fireEvent.click(loadBtn);
    // jsdom has no WebGL context — stage must degrade to its fallback face with retry, never throw
    await waitFor(() => expect(screen.getByText("3D preview unavailable")).toBeTruthy(), { timeout: 5000 });
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
  }, 10_000);

  it("LightboxViewer renders kind:'model' items on the model stage without bitmap zoom controls", () => {
    render(
      <LightboxViewer
        initialIndex={0}
        items={[{ alt: "Torus", format: "glb", kind: "model", src: "/media/paper-torus.glb" }]}
        onClose={() => {}}
      />,
    );
    const dialog = document.querySelector("dialog[open]") as HTMLElement;
    expect(dialog).not.toBeNull();
    expect(dialog.querySelector("[data-model-viewer]")).not.toBeNull();
    expect(screen.queryByText("100%")).toBeNull();
    expect(document.querySelector('button[aria-label="Zoom in"]')).toBeNull();
  });

  it("LightboxRoot never delegates clicks from inside an interactive ModelViewer poster", () => {
    const { container } = render(
      <LightboxRoot>
        <ModelViewer poster="/media/paper-photo.webp" src="/media/paper-torus.glb" />
      </LightboxRoot>,
    );
    const img = container.querySelector("img") as HTMLImageElement;
    fireEvent.click(img);
    expect(document.querySelector("dialog[open]")).toBeNull();
  });

  it("LightboxViewer pages between model and image items in one mixed gallery", () => {
    render(
      <LightboxViewer
        initialIndex={0}
        items={[
          { alt: "Torus 3D", format: "glb", kind: "model", src: "/media/paper-torus.glb" },
          { alt: "Photo", kind: "img", src: "/media/paper-photo.webp" },
        ]}
        onClose={() => {}}
      />,
    );
    const dialog = document.querySelector("dialog[open]") as HTMLElement;
    expect(dialog.querySelector("[data-model-viewer]")).not.toBeNull();
    expect(screen.getByText("1 / 2")).toBeTruthy();
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(screen.getByText("2 / 2")).toBeTruthy();
    expect(dialog.querySelector("[data-model-viewer]")).toBeNull();
    expect(screen.getByText("100%")).toBeTruthy();
  });
});
