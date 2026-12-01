import { Button, Collapse, IconButton, Modal, Popover, toast } from "@hezhijie0327/zjdesign";
import { ALERT_DANGER, CARD, DIVIDE_LIST, LIST_ROW, META } from "@hezhijie0327/zjdesign/styles";
import { Check, Menu, Send, X } from "lucide-react";
import { useState } from "react";

import { useT } from "../lib/i18n.tsx";

/** Popover, modal, collapse, the mobile hamburger menu — the overlay +
 *  feedback tier. */
export function OverlaySection() {
  const { t } = useT();
  const [collapse, setCollapse] = useState(false);
  const [modal, setModal] = useState(false);
  const [popover, setPopover] = useState(false);
  const [burger, setBurger] = useState(false);

  return (
    <div className="grid gap-[var(--card-gap)] xl:grid-cols-2">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Popover / Modal / Collapse</h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setPopover(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px]"
          >
            Popover <Check aria-hidden="true" className="size-3.5" />
          </button>
          <Button variant="outline" onClick={() => setModal(true)}>
            {t("overlay.openModal")}
          </Button>
          <button type="button" onClick={() => setCollapse((v) => !v)} className={META}>
            {collapse ? t("overlay.hide") : t("overlay.show")}
          </button>
        </div>
        <Collapse open={collapse}>
          <p className="pt-2 text-sm text-ink-2">{t("overlay.collapsed")}</p>
        </Collapse>
        <div className="relative">
          <Popover open={popover} onClose={() => setPopover(false)} anchorRef={{ current: null }}>
            <div className={DIVIDE_LIST}>
              <div className={LIST_ROW}>
                <span className="text-sm">{t("overlay.popoverRow")}</span>
                <Send aria-hidden="true" className="size-4 text-ink-3" />
              </div>
            </div>
          </Popover>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Alert</h3>
        <div role="alert" className={ALERT_DANGER}>
          {t("alert.body")}
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">{t("overlay.burger")}</h3>
        <p className="mb-3 text-xs text-ink-3">{t("overlay.burgerNote")}</p>
        <div className="flex items-center justify-between border-b border-line/70 pb-2">
          <span className="font-serif text-lg font-semibold text-ink">Demo</span>
          <IconButton
            aria-expanded={burger}
            label={t("overlay.burger")}
            onClick={() => {
              setBurger((v) => !v);
            }}
          >
            {burger ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
          </IconButton>
        </div>
        <Collapse open={burger}>
          <nav aria-label={t("overlay.burger")} className="py-2">
            <ul className={DIVIDE_LIST}>
              {(["actions", "display", "charts"] as const).map((id) => (
                <li className={LIST_ROW} key={id}>
                  <a className="text-sm text-ink-2 hover:text-accent" href={`#/${id}`}>
                    {t(`section.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Collapse>
      </section>

      <Modal open={modal} onClose={() => setModal(false)} label={t("modal.title")}>
        <div className="p-6">
          <h3 className="mb-2 font-serif text-xl font-semibold">{t("modal.title")}</h3>
          <p className="text-sm text-ink-2">{t("modal.body")}</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setModal(false)}>
              {t("modal.cancel")}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModal(false);
                toast(t("toast.done"));
              }}
            >
              {t("modal.confirm")}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
