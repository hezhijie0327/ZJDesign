import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ChatMenuItem } from "../src/chat/ChatMenu/ChatMenu.tsx";
import { ChatMenu } from "../src/chat/ChatMenu/ChatMenu.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(cleanup);

function MenuHarness({
  items,
  closeOnSelect = true,
  header,
}: {
  items: ChatMenuItem[] | ((handlers: { close: () => void }) => ChatMenuItem[]);
  closeOnSelect?: boolean;
  header?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const resolved = typeof items === "function" ? items({ close: () => setOpen(false) }) : items;
  return (
    <LocaleProvider locale="en">
      <button ref={anchorRef} type="button" onClick={() => setOpen((v) => !v)}>
        Open menu
      </button>
      <ChatMenu
        anchorRef={anchorRef}
        ariaLabel="Unified actions"
        closeOnSelect={closeOnSelect}
        header={header}
        items={resolved}
        open={open}
        onClose={() => setOpen(false)}
      />
    </LocaleProvider>
  );
}

describe("ChatMenu unified action menu (overflow + switch + submenu + radio)", () => {
  it("keeps menu open on single-row Switch toggles (menuitemcheckbox) and closes on action rows", async () => {
    const onToggle = vi.fn();
    const onRun = vi.fn();
    render(
      <MenuHarness
        items={[
          { key: "a1", label: "Rename", onClick: onRun },
          { key: "d", label: "", type: "divider" },
          { key: "sw", label: "Format tools", checked: false, onCheckedChange: onToggle },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("menu", { name: "Unified actions" })).not.toBeNull();

    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Format tools" }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByRole("menu", { name: "Unified actions" })).not.toBeNull();

    // Single menuitemcheckbox row — zero nested buttons, zero duplicate switch role
    expect(screen.getAllByRole("menuitemcheckbox")).toHaveLength(1);
    expect(screen.queryByRole("switch")).toBeNull();
    expect(screen.getByRole("menuitemcheckbox").querySelectorAll("button")).toHaveLength(0);
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Format tools" }));
    expect(onToggle).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("menu", { name: "Unified actions" })).not.toBeNull();

    fireEvent.click(screen.getByRole("menuitem", { name: "Rename" }));
    expect(onRun).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu", { name: "Unified actions" })).toBeNull());
  });

  it("renders radio items with check state, submenus with expand chevrons and header slot", () => {
    const onPick = vi.fn();
    render(
      <MenuHarness
        header={<input aria-label="Suggestion" />}
        items={[
          { key: "r1", label: "Enter sends", selected: true, onClick: onPick },
          { key: "r2", label: "Shift+Enter sends", selected: false, onClick: onPick },
          {
            key: "sub",
            label: "More styles",
            children: [{ key: "sub1", label: "Shorter", onClick: onPick }],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("textbox", { name: "Suggestion" })).not.toBeNull();

    const radios = screen.getAllByRole("menuitemradio");
    expect(radios[0]?.getAttribute("aria-checked")).toBe("true");
    expect(radios[1]?.getAttribute("aria-checked")).toBe("false");

    // Submenu starts folded; expanding reveals child menuitem
    fireEvent.click(screen.getByRole("menuitem", { name: "More styles" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Shorter" }));
    expect(onPick).toHaveBeenCalledTimes(1);
  });

  it("trims leading, trailing and consecutive dividers", () => {
    render(
      <MenuHarness
        items={[
          { key: "d0", label: "", type: "divider" },
          { key: "d1", label: "", type: "divider" },
          { key: "a", label: "Only action" },
          { key: "d2", label: "", type: "divider" },
          { key: "d3", label: "", type: "divider" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const menu = screen.getByRole("menu", { name: "Unified actions" });
    expect(menu.querySelectorAll('[role="separator"]')).toHaveLength(0);
  });
});
