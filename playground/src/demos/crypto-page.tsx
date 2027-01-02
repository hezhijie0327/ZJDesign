import {
  Button,
  createUnlockSubmit,
  Input,
  UnlockError,
  type UnlockedBundle,
  unlockEnvelope,
} from "@hezhijie0327/zjdesign";
import { Markdown } from "@hezhijie0327/zjdesign/markdown";
import { LockKeyhole, LockOpen, ShieldX } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import SEALED_DEMO from "./sealed-demo.json";
import { DemoCard } from "./shared.tsx";

// the demo envelope: sealed at repo-build time under the password ZJDesign
const SEALED = SEALED_DEMO as {
  v: 1;
  m: number;
  t: number;
  p: number;
  len: number;
  salt: string;
  iv: string;
  ciphertext: string;
};

export function CryptoDemo() {
  const { t } = useT();
  const [password, setPassword] = useState("ZJDesign");
  const [unlocked, setUnlocked] = useState<UnlockedBundle | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  const unlock = () => {
    setBusy(true);
    setFailed(false);
    void unlockEnvelope("demo", SEALED, password)
      .then((bundle) => {
        setUnlocked(bundle);
        setBusy(false);
      })
      .catch((error: unknown) => {
        // both a wrong password and corrupted ciphertext read the same
        setFailed(!(error instanceof UnlockError) || true);
        setBusy(false);
      });
  };

  return (
    <DemoCard>
      {unlocked ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-ok">
            <LockOpen aria-hidden="true" className="size-4" />
            {t("crypto.unlocked")}
          </div>
          <Markdown htmlMode="allow" className="text-sm">
            {unlocked.html}
          </Markdown>
          <Button
            onClick={() => {
              setUnlocked(null);
              setPassword("");
            }}
            size="sm"
            variant="outline"
          >
            {t("crypto.relock")}
          </Button>
        </div>
      ) : (
        <form
          className="mx-auto flex max-w-md flex-col gap-3 py-4"
          onSubmit={(event) => {
            event.preventDefault();
            unlock();
          }}
        >
          <div className="flex items-center gap-2 text-sm text-ink-2">
            <LockKeyhole aria-hidden="true" className="size-4 text-accent" />
            {t("crypto.prompt")}
          </div>
          <div className="flex gap-2">
            <Input
              aria-label={t("crypto.passwordLabel")}
              autoComplete="off"
              className="h-9 min-w-0 flex-1"
              inputClassName="text-sm"
              invalid={failed}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={t("crypto.passwordPlaceholder")}
              type="password"
              value={password}
            />
            <Button disabled={busy} size="sm" type="submit" variant="primary">
              <LockKeyhole aria-hidden="true" className="size-4" />
              {t("crypto.unlock")}
            </Button>
          </div>
          {failed ? (
            <p className="flex items-center gap-1.5 text-xs text-danger" role="alert">
              <ShieldX aria-hidden="true" className="size-3.5" />
              {t("crypto.failed")}
            </p>
          ) : null}
          <p className="text-xs text-ink-3">{t("crypto.hint")}</p>
        </form>
      )}
    </DemoCard>
  );
}

export function UnlockSubmitDemo() {
  const { t } = useT();
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState<UnlockedBundle | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <DemoCard>
      {unlocked ? (
        <div className="space-y-4">
          <p className="flex items-center gap-2 text-sm font-medium text-ok">
            <LockOpen aria-hidden="true" className="size-4" />
            {t("crypto.submitUnlocked")}
          </p>
          <Markdown htmlMode="allow" className="text-sm">
            {unlocked.html}
          </Markdown>
          <Button
            onClick={() => {
              setUnlocked(null);
              setFailed(false);
            }}
            size="sm"
            variant="outline"
          >
            {t("crypto.submitLockAgain")}
          </Button>
        </div>
      ) : (
        <form
          className="mx-auto flex max-w-md flex-col gap-3 py-2"
          onSubmit={(event) => {
            event.preventDefault();
            setBusy(true);
            void createUnlockSubmit("demo-submit", SEALED, (bundle) => {
              setUnlocked(bundle);
              setFailed(false);
            })(password)
              .then((ok) => {
                setBusy(false);
                if (!ok) {
                  setFailed(true);
                }
              })
              .catch(() => {
                setBusy(false);
              });
          }}
        >
          <p className="flex items-center gap-2 text-sm text-ink-2">
            <LockKeyhole aria-hidden="true" className="size-4 text-accent" />
            {t("crypto.submitWiring")}
          </p>
          <div className="flex gap-2">
            <Input
              aria-label={t("crypto.passwordLabel")}
              autoComplete="off"
              className="h-9 min-w-0 flex-1"
              inputClassName="text-sm"
              invalid={failed}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={t("crypto.passwordPlaceholder")}
              type="password"
              value={password}
            />
            <Button disabled={busy} size="sm" type="submit" variant="primary">
              <LockKeyhole aria-hidden="true" className="size-4" />
              {t("crypto.unlock")}
            </Button>
          </div>
          {failed ? (
            <p className="flex items-center gap-1.5 text-xs text-danger" role="alert">
              <ShieldX aria-hidden="true" className="size-3.5" />
              {t("crypto.submitFailed")}
            </p>
          ) : null}
          <p className="text-xs text-ink-3">{t("crypto.submitHint")}</p>
        </form>
      )}
    </DemoCard>
  );
}
