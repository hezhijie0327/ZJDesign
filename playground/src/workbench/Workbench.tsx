// Workbench shell: live Stage (inner validation + error recovery), parameter
// Inspector (groups, presets, local Reset), and demo-owned code/payload output.
// Stage and code both receive the exact same `props` object from `toProps(model)`.

import { Button, CopyButton, Segmented } from "@hezhijie0327/zjdesign";
import { CARD_FLAT, CARD_TITLE_SM, cn, META, PAPER_CARD } from "@hezhijie0327/zjdesign/styles";
import { RotateCcw } from "lucide-react";
import { Component, type ReactNode, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { CodePreview } from "./CodePreview.tsx";
import { type FieldDef, InspectorFields } from "./controls.tsx";
import { applyModelPatch, applyPresetModel, type ModelPatch, sameModel, type WorkbenchPreset } from "./model.ts";

export interface WorkbenchRenderContext<S extends object, P extends object> {
  model: S;
  /** Resolved component props from toProps(model) — identical reference for Stage and code. */
  props: P;
  patch: (patch: ModelPatch<S>) => void;
  reset: () => void;
  invalid: boolean;
  validationError?: string;
}

export interface WorkbenchProps<S extends object, P extends object> {
  defaults: S;
  fields: readonly FieldDef<S>[];
  /** Single pure model -> real component props mapper (must be total on invalid models too). */
  toProps: (model: S) => P;
  /** Demo-owned snippet generator reading the same resolved props as Stage. */
  code: (ctx: WorkbenchRenderContext<S, P>) => string;
  renderStage: (ctx: WorkbenchRenderContext<S, P>) => ReactNode;
  presets?: readonly WorkbenchPreset<S>[];
  /** Demo-owned expected-domain validation: return localized message to show inline Stage error. */
  validate?: (model: S) => string | undefined;
  stageMeta?: (ctx: WorkbenchRenderContext<S, P>) => ReactNode;
  stageFooter?: (ctx: WorkbenchRenderContext<S, P>) => ReactNode;
  codeFilename?: string;
  codeLang?: string;
  /** Optional mono payload/preview block beside code (QR payload, human-readable barcode text). */
  payload?: {
    label: string;
    text: (ctx: WorkbenchRenderContext<S, P>) => string;
    /** Disables payload CopyButton without hiding raw text (e.g. invalid model diagnosis). */
    copyDisabled?: (ctx: WorkbenchRenderContext<S, P>) => boolean;
  };
  /** Optional static specimen gallery rendered under the live Stage inside data-workbench-gallery. */
  gallery?: ReactNode;
  /** Wraps live Stage + gallery (e.g. a shared LightboxRoot) without wrapping Inspector chrome. */
  wrapStage?: (children: ReactNode) => ReactNode;
}

interface StageBoundaryProps {
  children: ReactNode;
  resetKey: number;
  title: string;
  hint: string;
  resetLabel: string;
  onReset: () => void;
}

interface StageBoundaryState {
  error: Error | null;
}

/** Invokes demo renderStage INSIDE StageBoundary's fiber subtree so throws are caught here, not by App's route boundary. */
function StageSpecimen<S extends object, P extends object>({
  ctx,
  render,
}: {
  ctx: WorkbenchRenderContext<S, P>;
  render: (ctx: WorkbenchRenderContext<S, P>) => ReactNode;
}) {
  return <>{render(ctx)}</>;
}

/** Inner Stage-only error boundary: recovers when model revision changes or via Reset. */
class StageBoundary extends Component<StageBoundaryProps, StageBoundaryState> {
  state: StageBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): StageBoundaryState {
    return { error };
  }

  componentDidUpdate(prevProps: StageBoundaryProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div
        className="grid min-h-28 place-items-center rounded-card border border-danger/50 bg-surface p-4 text-center"
        data-workbench-stage-error="render"
        role="alert"
      >
        <div className="space-y-2">
          <p className="text-sm font-medium text-danger">{this.props.title}</p>
          <p className="text-xs text-ink-3">{this.props.hint}</p>
          <pre className="max-h-24 overflow-auto font-mono text-xs whitespace-pre-wrap break-words text-ink">
            {String(error.message || error)}
          </pre>
          <Button onClick={this.props.onReset} size="sm" type="button" variant="outline">
            {this.props.resetLabel}
          </Button>
        </div>
      </div>
    );
  }
}

export function Workbench<S extends object, P extends object>({
  defaults,
  fields,
  toProps,
  code,
  renderStage,
  presets,
  validate,
  stageMeta,
  stageFooter,
  codeFilename,
  codeLang,
  payload,
  gallery,
  wrapStage,
}: WorkbenchProps<S, P>) {
  const { t } = useT();
  const [model, setModel] = useState<S>(() => ({ ...defaults }));
  const [revision, setRevision] = useState(0);

  const commitModel = (updater: (prev: S) => S) => {
    setModel((prev) => updater(prev));
    setRevision((n) => n + 1);
  };

  const patch = (next: ModelPatch<S>) => commitModel((prev) => applyModelPatch(prev, next));
  const resetModel = () => commitModel(() => applyPresetModel(defaults, {}));
  const onFieldValue = (field: FieldDef<S>, value: unknown) => {
    if (field.disabled?.(model)) return;
    commitModel((prev) => field.apply(prev, value));
  };
  const applyPreset = (preset: WorkbenchPreset<S>) => commitModel(() => applyPresetModel(defaults, preset.state));

  const validationError = validate?.(model);
  // Single mapper call: Stage and code below share this exact props reference.
  const props = toProps(model);
  const renderCtx: WorkbenchRenderContext<S, P> = {
    model,
    props,
    patch,
    reset: resetModel,
    invalid: validationError !== undefined,
    validationError,
  };

  const isModified = !sameModel(model, defaults);
  const activePreset = presets?.find((p) => sameModel(model, applyPresetModel(defaults, p.state)));
  const codeText = code(renderCtx);
  const payloadText = payload ? payload.text(renderCtx) : undefined;
  const payloadCopyDisabled = payload ? (payload.copyDisabled?.(renderCtx) ?? false) : false;

  const stageInner = (
    <>
      <div className="xl:sticky xl:top-32 xl:z-10">
        <div className={cn(PAPER_CARD, "overflow-hidden border border-line")}>
          <div
            data-workbench-chrome=""
            className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3"
          >
            <span className={META}>{t("workbench.stageLabel")}</span>
            {stageMeta ? <span className="min-w-0 text-xs font-medium text-ink">{stageMeta(renderCtx)}</span> : null}
          </div>
          <div className="bg-bg p-4 sm:p-7">
            <div data-workbench-stage="" className="min-w-0">
              {validationError !== undefined ? (
                <div
                  className="grid min-h-28 place-items-center rounded-card border border-line bg-surface p-4 text-center"
                  data-workbench-stage-error="validation"
                  role="status"
                >
                  <div className="space-y-1.5">
                    <p className={META}>{t("workbench.stageInvalidTitle")}</p>
                    <p className="text-sm text-danger">{validationError}</p>
                  </div>
                </div>
              ) : (
                <StageBoundary
                  hint={t("workbench.stageErrorHint")}
                  onReset={resetModel}
                  resetKey={revision}
                  resetLabel={t("workbench.reset")}
                  title={t("workbench.stageErrorTitle")}
                >
                  <StageSpecimen ctx={renderCtx} render={renderStage} />
                </StageBoundary>
              )}
            </div>
          </div>
          {stageFooter ? (
            <div data-workbench-chrome="" className="border-t border-line px-4 py-3">
              {stageFooter(renderCtx)}
            </div>
          ) : null}
        </div>
      </div>
      {gallery ? (
        <div data-workbench-gallery="" className="mt-5 min-w-0">
          {gallery}
        </div>
      ) : null}
    </>
  );

  return (
    <div data-workbench="" className="min-w-0">
      <div
        data-workbench-grid=""
        className="grid min-w-0 grid-cols-1 items-start gap-[var(--card-gap)] xl:grid-cols-[1fr_var(--phi-fr)]"
      >
        <div className="min-w-0 xl:self-stretch">{wrapStage ? wrapStage(stageInner) : stageInner}</div>

        <div data-workbench-chrome="" className="min-w-0">
          <div className={cn(CARD_FLAT, "min-w-0 overflow-hidden")}>
            <div className="space-y-3 border-b border-line p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={CARD_TITLE_SM}>{t("workbench.inspectorLabel")}</span>
                <div className="flex items-center gap-2.5">
                  <span className={META}>{isModified ? t("workbench.modified") : t("workbench.defaultsLabel")}</span>
                  <Button
                    disabled={!isModified}
                    onClick={resetModel}
                    size="xs"
                    title={t("workbench.resetToDefaults")}
                    type="button"
                    variant="outline"
                  >
                    <RotateCcw aria-hidden="true" className="size-3.5" />
                    {t("workbench.reset")}
                  </Button>
                </div>
              </div>
              {presets && presets.length > 0 ? (
                <div>
                  <p className={cn(META, "mb-2")}>{t("workbench.presetsLabel")}</p>
                  <Segmented
                    className="max-w-full flex-wrap rounded-menu"
                    label={t("workbench.presetsLabel")}
                    onChange={(id) => {
                      const next = presets.find((p) => p.id === id);
                      if (next) applyPreset(next);
                    }}
                    options={presets.map((p) => ({ value: p.id, label: p.label }))}
                    size="sm"
                    value={activePreset?.id ?? ""}
                  />
                </div>
              ) : null}
            </div>
            <InspectorFields fields={fields} model={model} onPatch={patch} onValue={onFieldValue} />
          </div>
        </div>
      </div>

      <div data-workbench-chrome="" className="mt-5 min-w-0">
        {payload && payloadText !== undefined ? (
          <div className="grid min-w-0 grid-cols-1 items-start gap-[var(--card-gap)] xl:grid-cols-[var(--phi-fr)_1fr]">
            <CodePreview code={codeText} filename={codeFilename} lang={codeLang} />
            <div className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-code-bg">
              <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-line/60 px-3 font-mono text-xs">
                <span className="truncate text-ink-3">{payload.label}</span>
                <CopyButton disabled={payloadCopyDisabled} size="sm" value={payloadText} />
              </div>
              <pre className="m-0 max-h-64 min-h-24 overflow-auto p-3 font-mono text-sm leading-relaxed break-all whitespace-pre-wrap text-ink">
                {payloadText}
              </pre>
            </div>
          </div>
        ) : (
          <CodePreview code={codeText} filename={codeFilename} lang={codeLang} />
        )}
      </div>
    </div>
  );
}
