import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Drawer } from "../src/elements/Drawer/Drawer.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
});

describe("overlay panel dialogs", () => {
  it("portals a modal opened from inside a Drawer into the drawer panel", () => {
    render(
      <LocaleProvider locale="en">
        <Drawer onClose={() => {}} title="Drawer">
          <Modal label="Dialog" open>
            <p>inside</p>
          </Modal>
        </Drawer>
      </LocaleProvider>,
    );
    const panel = document.querySelector("[data-zjs-overlay-panel]");
    const dialog = screen.getByRole("dialog", { name: "Dialog" });
    expect(panel?.contains(dialog)).toBe(true);
  });

  it("keeps a standalone modal on the document body", () => {
    render(
      <LocaleProvider locale="en">
        <Modal label="Standalone" open>
          <p>outside</p>
        </Modal>
      </LocaleProvider>,
    );
    const dialog = screen.getByRole("dialog", { name: "Standalone" });
    expect(dialog.parentElement?.parentElement).toBe(document.body);
  });
});
