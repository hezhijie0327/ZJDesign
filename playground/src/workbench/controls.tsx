// Typed Workbench field schema/factories, per-kind ZJDesign adapters, numbered
// groups and VisualChoice tiles. Fields are declared explicitly by each demo —
// never auto-generated from TypeScript types.

import {
  Button,
  ColorPicker,
  type ColorSwatch,
  Field,
  Input,
  Segmented,
  Select,
  Slider,
  Switch,
  Textarea,
} from "@hezhijie0327/zjdesign";
import { CARD_TITLE_SM, cn } from "@hezhijie0327/zjdesign/styles";
import { type ReactNode, useId } from "react";
import { useT } from "../lib/i18n.tsx";
import { applyFieldPatch, applyModelPatch, type ModelPatch } from "./model.ts";

type KeyOfType<S, V> = {
  [K in keyof S]-?: S[K] extends V ? K : never;
}[keyof S] &
  string;

export interface BaseFieldOptions<S> {
  /** Localized label from the declaring demo's translator. */
  label: string;
  /** Group title; contiguous fields sharing the same group render in one numbered group. */
  group: string;
  /** Optional right-aligned hint on the group header (taken from the group's first field). */
  groupHint?: string;
  hint?: string;
  /** Column span on sm+ two-column field grids (default 1; use 2 for full-width Segmented/custom rows). */
  span?: 1 | 2;
  visible?: (model: S) => boolean;
  disabled?: (model: S) => boolean;
  /** Visual invalid state on Input/Select/Textarea without requiring a Field error line. */
  invalid?: (model: S) => boolean;
  /** Localized field error message; also marks Input/Select invalid. */
  error?: (model: S) => string | undefined;
}

export interface FieldRenderContext<S> {
  model: S;
  patch: (patch: ModelPatch<S>) => void;
  disabled: boolean;
  /** Unique per-mounted-field id prefix for custom inputs inside this field. */
  fieldId: string;
}

interface FieldMeta<S> {
  id: string;
  group: string;
  groupHint?: string;
  label?: string;
  hint?: string;
  span?: 1 | 2;
  visible?: (model: S) => boolean;
  disabled?: (model: S) => boolean;
  invalid?: (model: S) => boolean;
  error?: (model: S) => string | undefined;
  read: (model: S) => unknown;
  /** Applies a value commit with latest model state (pure functional setModel updater). */
  apply: (model: S, value: unknown) => S;
}

export interface SegmentedFieldOption {
  value: string | number;
  label: string;
  icon?: ReactNode;
}

export interface SelectFieldOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type FieldDef<S> =
  | (FieldMeta<S> & { kind: "boolean"; key: string; label: string })
  | (FieldMeta<S> & {
      kind: "segmented";
      key: string;
      label: string;
      options: readonly SegmentedFieldOption[];
      size: "sm" | "md";
    })
  | (FieldMeta<S> & {
      kind: "select";
      key: string;
      label: string;
      options: readonly SelectFieldOption[];
      placeholder?: string;
    })
  | (FieldMeta<S> & {
      kind: "slider";
      key: string;
      label: string;
      min: number;
      max: number;
      step?: number;
      format: (value: number) => string;
    })
  | (FieldMeta<S> & {
      kind: "text";
      key: string;
      label: string;
      multiline: boolean;
      rows?: number;
      mono: boolean;
      placeholder?: string;
      maxLength?: number;
      autoComplete?: string;
    })
  | (FieldMeta<S> & {
      kind: "color";
      key: string;
      label: string;
      swatches: readonly ColorSwatch[];
      allowInherit: boolean;
      allowTransparent: boolean;
      inheritValue?: (model: S) => string;
    })
  | (FieldMeta<S> & {
      kind: "custom";
      render: (ctx: FieldRenderContext<S>) => ReactNode;
    });

type KeyedOptions<S> = BaseFieldOptions<S> & { label: string };

function meta<S extends object, K extends keyof S, V>(
  key: K,
  opts: BaseFieldOptions<S>,
  toPatch?: (value: V, model: S) => Partial<S>,
): FieldMeta<S> {
  return {
    id: String(key),
    group: opts.group,
    groupHint: opts.groupHint,
    label: opts.label,
    hint: opts.hint,
    span: opts.span,
    visible: opts.visible,
    disabled: opts.disabled,
    invalid: opts.invalid,
    error: opts.error,
    read: (model) => model[key],
    apply: (model, value) =>
      applyModelPatch(model, toPatch ? toPatch(value as V, model) : applyFieldPatch(model, key, value as S[K])),
  };
}

export interface FieldBuilders<S extends object> {
  boolean: (
    key: KeyOfType<S, boolean>,
    opts: KeyedOptions<S> & { toPatch?: (value: boolean, model: S) => Partial<S> },
  ) => FieldDef<S>;
  segmented: <K extends KeyOfType<S, string | number>>(
    key: K,
    opts: KeyedOptions<S> & {
      options: readonly { value: S[K]; label: string; icon?: ReactNode }[];
      size?: "sm" | "md";
      toPatch?: (value: S[K], model: S) => Partial<S>;
    },
  ) => FieldDef<S>;
  select: <K extends KeyOfType<S, string>>(
    key: K,
    opts: KeyedOptions<S> & {
      options: readonly { value: S[K]; label: string; disabled?: boolean }[];
      placeholder?: string;
      toPatch?: (value: S[K], model: S) => Partial<S>;
    },
  ) => FieldDef<S>;
  slider: (
    key: KeyOfType<S, number>,
    opts: KeyedOptions<S> & {
      min: number;
      max: number;
      step?: number;
      format?: (value: number) => string;
      toPatch?: (value: number, model: S) => Partial<S>;
    },
  ) => FieldDef<S>;
  text: (
    key: KeyOfType<S, string>,
    opts: KeyedOptions<S> & {
      multiline?: boolean;
      rows?: number;
      mono?: boolean;
      placeholder?: string;
      maxLength?: number;
      autoComplete?: string;
      toPatch?: (value: string, model: S) => Partial<S>;
    },
  ) => FieldDef<S>;
  color: (
    key: KeyOfType<S, string | undefined>,
    opts: KeyedOptions<S> & {
      swatches: readonly ColorSwatch[];
      allowInherit?: boolean;
      allowTransparent?: boolean;
      inheritValue?: (model: S) => string;
      toPatch?: (value: string | undefined, model: S) => Partial<S>;
    },
  ) => FieldDef<S>;
  custom: (
    opts: Omit<BaseFieldOptions<S>, "label"> & {
      id: string;
      label?: string;
      render: (ctx: FieldRenderContext<S>) => ReactNode;
    },
  ) => FieldDef<S>;
}

/** Bind schema key types once per demo model type — options and values then check against S[K]. */
export function createFields<S extends object>(): FieldBuilders<S> {
  return {
    boolean: (key, opts) => ({
      ...meta<S, typeof key, boolean>(key, opts, opts.toPatch),
      kind: "boolean",
      key: String(key),
      label: opts.label,
    }),
    segmented: (key, opts) => ({
      ...meta<S, typeof key, S[typeof key]>(key, opts, opts.toPatch),
      kind: "segmented",
      key: String(key),
      label: opts.label,
      options: opts.options.map((o) => ({ value: o.value as string | number, label: o.label, icon: o.icon })),
      size: opts.size ?? "sm",
    }),
    select: (key, opts) => ({
      ...meta<S, typeof key, S[typeof key]>(key, opts, opts.toPatch),
      kind: "select",
      key: String(key),
      label: opts.label,
      options: opts.options.map((o) => ({ value: o.value as string, label: o.label, disabled: o.disabled })),
      placeholder: opts.placeholder,
    }),
    slider: (key, opts) => ({
      ...meta<S, typeof key, number>(key, opts, opts.toPatch),
      kind: "slider",
      key: String(key),
      label: opts.label,
      min: opts.min,
      max: opts.max,
      step: opts.step,
      format: opts.format ?? ((n: number) => String(n)),
    }),
    text: (key, opts) => ({
      ...meta<S, typeof key, string>(key, opts, opts.toPatch),
      kind: "text",
      key: String(key),
      label: opts.label,
      multiline: opts.multiline ?? false,
      rows: opts.rows,
      mono: opts.mono ?? false,
      placeholder: opts.placeholder,
      maxLength: opts.maxLength,
      autoComplete: opts.autoComplete,
    }),
    color: (key, opts) => ({
      ...meta<S, typeof key, string | undefined>(key, opts, opts.toPatch),
      kind: "color",
      key: String(key),
      label: opts.label,
      swatches: opts.swatches,
      allowInherit: opts.allowInherit ?? false,
      allowTransparent: opts.allowTransparent ?? false,
      inheritValue: opts.inheritValue,
    }),
    custom: (opts) => ({
      id: opts.id,
      group: opts.group,
      groupHint: opts.groupHint,
      label: opts.label,
      hint: opts.hint,
      span: opts.span,
      visible: opts.visible,
      disabled: opts.disabled,
      invalid: opts.invalid,
      error: opts.error,
      read: () => undefined,
      apply: (model) => model,
      kind: "custom",
      render: opts.render,
    }),
  };
}

export interface VisualChoiceProps {
  active: boolean;
  label: string;
  onClick: () => void;
  children?: ReactNode;
  disabled?: boolean;
}

/** Visual option tile (geometry thumbnails, live barcode thumbs) for custom Workbench fields. */
export function VisualChoice({ active, label, onClick, children, disabled }: VisualChoiceProps) {
  return (
    <Button
      aria-pressed={active}
      className={cn(
        "flex h-auto w-full min-w-0 flex-col items-center gap-1.5 rounded-field border p-2.5 transition-colors dur-fast ease-standard",
        active
          ? "border-accent-strong bg-accent-soft text-accent"
          : "border-line bg-surface text-ink-2 hover:border-accent/40 hover:bg-surface-2 hover:text-ink",
      )}
      disabled={disabled}
      onClick={onClick}
      type="button"
      variant="bare"
    >
      {children ? (
        <span aria-hidden="true" className="grid place-items-center py-0.5">
          {children}
        </span>
      ) : null}
      <span className="w-full text-center text-control font-medium leading-tight">{label}</span>
    </Button>
  );
}

interface FieldControlProps<S extends object> {
  field: FieldDef<S>;
  model: S;
  onValue: (field: FieldDef<S>, value: unknown) => void;
  onPatch: (patch: ModelPatch<S>) => void;
}

function FieldControl<S extends object>({ field, model, onValue, onPatch }: FieldControlProps<S>) {
  const { t } = useT();
  const rawId = useId();
  const fieldId = `${field.id}-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const isDisabled = field.disabled?.(model) ?? false;
  const isInvalid = field.invalid?.(model) ?? false;
  const fieldError = field.error?.(model);

  let body: ReactNode;

  switch (field.kind) {
    case "boolean": {
      const value = Boolean(field.read(model));
      body = (
        <div>
          <div className="flex min-h-10 items-center justify-between gap-3 rounded-field border border-line px-3 text-sm text-ink">
            <span className={isDisabled ? "text-ink-3" : undefined}>{field.label}</span>
            <Switch
              checked={value}
              disabled={isDisabled}
              label={field.label}
              onChange={(next) => onValue(field, next)}
            />
          </div>
          {fieldError ? (
            <p className="mt-1 text-xs text-danger" role="alert">
              {fieldError}
            </p>
          ) : field.hint ? (
            <p className="mt-1 text-xs text-ink-3">{field.hint}</p>
          ) : null}
        </div>
      );
      break;
    }
    case "segmented": {
      body = (
        <fieldset disabled={isDisabled} className={cn("m-0 w-full min-w-0 border-0 p-0", isDisabled && "opacity-50")}>
          <legend className="sr-only">{field.label}</legend>
          <Segmented
            className="max-w-full flex-wrap rounded-menu"
            label={field.label}
            onChange={(next) => onValue(field, next)}
            options={field.options.map((o) => ({ value: o.value, label: o.label, icon: o.icon }))}
            size={field.size}
            value={field.read(model) as string | number}
          />
        </fieldset>
      );
      break;
    }
    case "select":
      body = (
        <Select
          disabled={isDisabled}
          invalid={isInvalid || fieldError !== undefined}
          label={field.label}
          onValueChange={(next) => onValue(field, next)}
          options={field.options}
          placeholder={field.placeholder}
          value={field.read(model) as string}
        />
      );
      break;
    case "slider": {
      const value = field.read(model) as number;
      body = (
        <Slider
          disabled={isDisabled}
          display={field.format(value)}
          id={fieldId}
          label={field.label}
          max={field.max}
          min={field.min}
          onChange={(next) => onValue(field, next)}
          step={field.step}
          value={value}
        />
      );
      break;
    }
    case "text": {
      const value = field.read(model) as string;
      body = field.multiline ? (
        <Textarea
          aria-label={field.label}
          className={field.mono ? "font-mono" : undefined}
          disabled={isDisabled}
          id={fieldId}
          invalid={isInvalid || fieldError !== undefined}
          maxLength={field.maxLength}
          onChange={(e) => onValue(field, e.target.value)}
          placeholder={field.placeholder}
          rows={field.rows}
          value={value}
        />
      ) : (
        <Input
          aria-label={field.label}
          autoComplete={field.autoComplete}
          disabled={isDisabled}
          id={fieldId}
          inputClassName={field.mono ? "font-mono" : undefined}
          invalid={isInvalid || fieldError !== undefined}
          maxLength={field.maxLength}
          onChange={(e) => onValue(field, e.target.value)}
          placeholder={field.placeholder}
          value={value}
        />
      );
      break;
    }
    case "color": {
      const value = field.read(model) as string | undefined;
      const displayValue = value ?? field.inheritValue?.(model) ?? field.swatches[0]?.color ?? "var(--ink)";
      const colors =
        field.allowTransparent && !field.swatches.some((s) => s.color === "transparent")
          ? [{ color: "transparent", name: "transparent" }, ...field.swatches]
          : field.swatches;
      body = (
        <div className="space-y-2">
          <ColorPicker
            colors={colors}
            disabled={isDisabled}
            label={field.label}
            onValueChange={(next) => onValue(field, next)}
            value={displayValue}
          />
          {field.allowInherit ? (
            <div className="flex justify-end">
              <Button
                disabled={isDisabled || value === undefined}
                onClick={() => onValue(field, undefined)}
                size="xs"
                type="button"
                variant="ghost"
              >
                {t("workbench.inheritColor")}
              </Button>
            </div>
          ) : null}
        </div>
      );
      break;
    }
    case "custom": {
      const customNode = field.render({ model, patch: onPatch, disabled: isDisabled, fieldId });
      const customFieldset = (
        <fieldset disabled={isDisabled} className="m-0 w-full min-w-0 border-0 p-0">
          <legend className="sr-only">{field.label ?? field.group}</legend>
          {customNode}
        </fieldset>
      );
      body = field.label ? (
        <Field error={fieldError} hint={field.hint} label={field.label}>
          {customFieldset}
        </Field>
      ) : (
        <div>
          {customFieldset}
          {fieldError ? (
            <p className="mt-1 text-xs text-danger" role="alert">
              {fieldError}
            </p>
          ) : field.hint ? (
            <p className="mt-1 text-xs text-ink-3">{field.hint}</p>
          ) : null}
        </div>
      );
      break;
    }
  }

  const labelForId = field.kind === "text" || field.kind === "slider" ? fieldId : undefined;
  return (
    <div className={cn("min-w-0", field.span === 2 && "sm:col-span-2")}>
      {field.kind !== "boolean" && field.kind !== "custom" ? (
        <Field error={fieldError} hint={field.hint} htmlFor={labelForId} label={field.label}>
          {body}
        </Field>
      ) : (
        body
      )}
    </div>
  );
}

export interface VisibleFieldGroup<S> {
  key: string;
  title: string;
  hint?: string;
  fields: FieldDef<S>[];
}

/** Groups contiguous visible fields by group title; hidden groups never create numbering gaps. */
export function visibleFieldGroups<S extends object>(fields: readonly FieldDef<S>[], model: S): VisibleFieldGroup<S>[] {
  const groups: { title: string; hint?: string; fields: FieldDef<S>[] }[] = [];
  for (const field of fields) {
    if (field.visible && !field.visible(model)) continue;
    const last = groups[groups.length - 1];
    if (last && last.title === field.group) {
      last.fields.push(field);
    } else {
      groups.push({ title: field.group, hint: field.groupHint, fields: [field] });
    }
  }
  const occurrences = new Map<string, number>();
  return groups.map((g) => {
    const count = (occurrences.get(g.title) ?? 0) + 1;
    occurrences.set(g.title, count);
    return { key: `${g.title}#${count}`, title: g.title, hint: g.hint, fields: g.fields };
  });
}

export interface InspectorFieldsProps<S extends object> {
  fields: readonly FieldDef<S>[];
  model: S;
  onValue: (field: FieldDef<S>, value: unknown) => void;
  onPatch: (patch: ModelPatch<S>) => void;
}

export function InspectorFields<S extends object>({ fields, model, onValue, onPatch }: InspectorFieldsProps<S>) {
  const groups = visibleFieldGroups(fields, model);
  return (
    <div className="divide-y divide-line">
      {groups.map((group, index) => (
        <div className="p-4 sm:p-5" key={group.key}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className={cn(CARD_TITLE_SM, "flex items-baseline gap-2.5")}>
              <span aria-hidden="true" className="font-mono text-xs font-normal text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{group.title}</span>
            </p>
            {group.hint ? <span className="text-xs text-ink-3">{group.hint}</span> : null}
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            {group.fields.map((field) => (
              <FieldControl field={field} key={field.id} model={model} onPatch={onPatch} onValue={onValue} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
