import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatMenu, type ChatMenuItem } from "../src/chat/ChatMenu/ChatMenu.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";

afterEach(() => {
  cleanup();
});

function MenuInModalHarness({ onModalClose }: { onModalClose: () => void }) {
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(true);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const items: ChatMenuItem[] = [
    { key: "rename", label: "Rename", onClick: vi.fn() },
    { key: "disabled", label: "Disabled", disabled: true, onClick: vi.fn() },
    { key: "sub", label: "More", children: [{ key: "sub-a", label: "Sub A", onClick: vi.fn() }] },
  ];
  return (
    <Modal
      label="Host dialog"
      open={modalOpen}
      onClose={() => {
        onModalClose();
        setModalOpen(false);
      }}
    >
      <button type="button" ref={anchorRef} onClick={() => setOpen(true)}>
        Open menu
      </button>
      <ChatMenu open={open} onClose={() => setOpen(false)} anchorRef={anchorRef} ariaLabel="Actions" items={items} />
    </Modal>
  );
}

describe("ChatMenu keyboard reachability and local Escape", () => {
  it("moves focus into menu on open, ArrowDown walks enabled items skipping disabled, and Escape closes only menu returning focus to anchor", async () => {
    const onModalClose = vi.fn();
    render(<MenuInModalHarness onModalClose={onModalClose} />);
    const trigger = screen.getByRole("button", { name: "Open menu" });
    trigger.focus();
    fireEvent.click(trigger);
    const menu = await screen.findByRole("menu", { name: "Actions" });

    // Focus actually left the trigger and landed inside the portaled menu.
    await waitFor(() => expect(document.activeElement).not.toBe(trigger));
    expect(menu.contains(document.activeElement)).toBe(true);

    const first = screen.getByRole("menuitem", { name: "Rename" });
    const second = screen.getByRole("menuitem", { name: "More" });

    // Home deterministically lands on first enabled item from anywhere in menu.
    fireEvent.keyDown(document.activeElement ?? menu, { key: "Home" });
    expect(document.activeElement).toBe(first);

    // ArrowDown skips disabled row and lands on "More".
    fireEvent.keyDown(document.activeElement ?? menu, { key: "ArrowDown" });
    expect(document.activeElement).toBe(second);

    // Expand inline submenu -> disclosure semantics (aria-controls + role=group, not nested menu).
    fireEvent.click(second);
    expect(second.getAttribute("aria-expanded")).toBe("true");
    const subId = second.getAttribute("aria-controls");
    expect(subId).not.toBeNull();
    expect(document.getElementById(subId!)?.getAttribute("role")).toBe("group");
    expect(document.getElementById(subId!)?.querySelector('[role="menu"]')).toBeNull();

    fireEvent.keyDown(second, { key: "ArrowDown" });
    expect(document.activeElement?.textContent).toBe("Sub A");

    // Escape closes only ChatMenu (top overlay layer), Modal stays open, focus returns to anchor trigger without scroll jump.
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("menu", { name: "Actions" })).toBeNull());
    expect(onModalClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeTruthy();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });
});
