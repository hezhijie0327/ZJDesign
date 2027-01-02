// Domain wordbook module: docsA — owned exclusively by detail-page agent A
// (General + Forms (general, forms-input)). Append-only entries: add new keys in this file and the matching
// zh/docsA.ts pair only; never edit, reorder or duplicate keys owned by another
// module. Composed in en.ts -> StringKey automatically. Keep EN/ZH keys in exact parity.
export const enDocsA = {
  "demo.docsA.segWhen":
    "Use Segmented for a mutually exclusive choice among 2–5 short, always-visible options whose selection applies immediately — view modes, model tiers, or filter scopes. Prefer Dropdown/Select when options are numerous or labels long, and Switch/Checkbox for independent on/off settings.",
  "demo.docsA.segVarMd":
    "Default track size: p-1 padding on the rounded-full tray with h-7 option pills and 13px text-control labels.",
  "demo.docsA.segVarSm":
    "Compact density: track padding tightens to p-0.5 and option pills to h-6 px-2.5 while keeping the same 13px control type.",
  "demo.docsA.segVarIcon":
    "Optional option icon renders in an aria-hidden span before the label. Size the icon node yourself (for example size-4); label stays a plain string.",
  "demo.docsA.segVarWrap":
    "Track stays a single flex-nowrap rounded-full capsule (never relaxes to a boxy rounded-field tray); long labels scroll horizontally inside narrow containers and the selected option reels into view.",
  "demo.docsA.segPropValue":
    "Currently selected option value. Strictly controlled — clicking the already-selected option still emits its value rather than clearing selection.",
  "demo.docsA.segPropOptions":
    "Ordered options: each needs a string label and value of type T, plus optional leading icon ReactNode. Per-option disabled is not part of the option type.",
  "demo.docsA.segPropOnChange":
    "Called with the picked option value of type T (never a DOM event). Keyboard arrow/Home/End navigation also calls this before focusing the target option.",
  "demo.docsA.segPropLabel":
    "Accessible name applied to aria-label on the outer role=radiogroup. Never painted as visible text above or inside the tray.",
  "demo.docsA.segPropSize":
    "Track density tier: md uses h-7 options and p-1 tray padding; sm uses h-6 px-2.5 options and p-0.5 padding.",
  "demo.docsA.segPropClass":
    "Extra Tailwind classes merged via cn() onto the outer SEGMENT track container (not onto individual option pills).",
  "demo.docsA.segInhGeneric":
    "Generic T extends string | number is inferred from value and options. Numbers pass to onChange as numbers; stringification is used only for React keys.",
  "demo.docsA.segInhButtons":
    'Options render as bare Buttons with role="radio" and aria-checked on native button elements (no hidden input). Wrap in fieldset[disabled] to disable the whole group.',
  "demo.docsA.segInhStyle":
    "Heights and radii come from style fragments (h-7/h-6, rounded-full or wrapped rounded-field). SegmentedProps accepts className only, not style or arbitrary data attributes.",
  "demo.docsA.segBehKeyboard":
    "Roving tabIndex: selected option is 0 (first if unmatched), others -1. Arrows cycle modulo count and Home/End jump to ends; each move calls onChange and moves focus.",
  "demo.docsA.segBehWrap":
    "Always uses a flex-nowrap single capsule with hidden-scrollbar overflow-x-auto for narrow containers, reeling the selected option horizontally into view without ever switching to multi-row boxy radii.",
  "demo.docsA.segBehStamp":
    "Selected labels keep their high-contrast ink tone while ONE shared liquid ink-stamp capsule carries the amber face: anime.js springs glide position and width while droplet stretch and lean relax with strict volume conservation (scaleY = 1/scaleX); reduced motion snaps exactly to target.",
  "demo.docsA.segBehNoState":
    "Segmented is fully controlled with no internal selection state; feed value back from onChange. Keep value matching an option when options change dynamically.",
  "demo.docsA.segMatSummary":
    "A recessed surface-2 capsule track where ONE shared liquid amber stamp capsule flows across a single row to carry selection.",
  "demo.docsA.segMatTrack":
    "SEGMENT track: inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-1, appended with max-w-full flex-nowrap overflow-x-auto and a hidden scrollbar.",
  "demo.docsA.segMatOn":
    "SEGMENT_ITEM_ON builds on SEGMENT_ITEM with accent-strong fill and contrast text, composed with ink-stamp and shadow-card at render time.",
  "demo.docsA.segMatOff":
    "SEGMENT_ITEM_OFF idle pill: transparent on the surface-2 tray with text-ink-2 hovering to text-ink, never an outlined chip.",
  "demo.docsA.segMatNote":
    'These fragments are exported from @hezhijie0327/zjdesign/styles and used by Segmented.tsx; size="sm" height and wrap radii are appended via cn().',
  "demo.docsA.segExScopeTitle": "Search scope switch",
  "demo.docsA.segExScopeWhy":
    "Icon-plus-label options in a controlled string state: each option's icon is decorative and the group label names the radiogroup for assistive tech.",
  "demo.docsA.segExCompactTitle": "Compact sm density in a toolbar",
  "demo.docsA.segExCompactWhy":
    'size="sm" tightens option height to h-6 for dense toolbars without shrinking the 13px control font.',
  "demo.docsA.segExWrapTitle": "Long labels scroll inside a narrow capsule",
  "demo.docsA.segExWrapWhy":
    "Long labels inside a max-w-xs container never wrap into a boxy tray: one rounded-full capsule scrolls internally, and on click or arrow keys the shared liquid stamp thumb glides with the amber face and reels the selection into view.",
  "demo.docsA.segRelSwitch": "An immediate on/off boolean toggle, not one-of-many selection.",
  "demo.docsA.segRelRadio": "Native radio group alternative when options belong inside a form label flow.",
  "demo.docsA.segRelDropdown": "Better when options exceed ~6 items or need long labels and menus.",
  "demo.docsA.segRelSelect": 'Form-field select face (rides Dropdown variant="field") for labeled forms.',
  "demo.docsA.sliderWhen":
    "Scrub a continuous or stepped value within a known range, such as volume or opacity. Pair with an Input for precise typed entry.",
  "demo.docsA.sliderVarValue":
    "Required numeric value (with required min and max). Host should keep value within range; progress percentage clamps to 0–100 only when max > min.",
  "demo.docsA.sliderVarStep":
    "step defaults to 1 and passes straight to the native range input — fractional steps like 0.5 or coarse steps like 10 share the same skin.",
  "demo.docsA.sliderVarDisplay":
    'Optional mono readout node on the right (such as "80%"). Slider applies no formatting and renders no readout element when display is undefined.',
  "demo.docsA.sliderVarCommit":
    "onCommit fires on pointerup and keyup, making it the right place for heavy updates like canvas redraws while onChange handles light live feedback.",
  "demo.docsA.sliderPropValue":
    "Controlled numeric value set on the native range input. Changes convert event.target.value back to a number via Number() before calling onChange.",
  "demo.docsA.sliderPropMin": "Lower bound of the range input; required — Slider applies no default minimum.",
  "demo.docsA.sliderPropMax":
    "Upper bound of the range input; required — always pass it even though native HTML defaults to 100.",
  "demo.docsA.sliderPropStep": "Step increment forwarded to the native input's step attribute (default 1).",
  "demo.docsA.sliderPropOnChange":
    "Receives the numeric next value (already Number()-converted), never the DOM ChangeEvent.",
  "demo.docsA.sliderPropLabel":
    "Set as both aria-label and title on the native range input. Visible caption text, if desired, is rendered separately by the caller.",
  "demo.docsA.sliderPropDisplay":
    'Optional right-aligned mono readout node rendered whenever display !== undefined (including ""). Omit display to remove the readout column.',
  "demo.docsA.sliderPropDisabled":
    "Sets native disabled on the range input (blocking interaction and onChange) and dims the outer row to opacity-70 so thumb and track stay legible.",
  "demo.docsA.sliderPropCommit":
    "Optional callback wired to onPointerUp and onKeyUp on the input. Receives no argument, so read the latest controlled value from your state.",
  "demo.docsA.sliderPropClass":
    "Merged with cn() on the outer flex row wrapper (flex min-w-0 flex-1 items-center gap-3).",
  "demo.docsA.sliderPropRef":
    'React 19 ref prop forwarded to the underlying input[type="range"], giving access to focus() and native value.',
  "demo.docsA.sliderInhNative":
    "SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, value, min, max, onChange and size>: remaining native props (name, form, aria-*, data-*) spread onto the input.",
  "demo.docsA.sliderInhSpreadOrder":
    "Caller ...rest spreads first on the input, so curated props (value, min, max, onChange, aria-label, style) win. Inline style is set after ...rest and owns --range-progress.",
  "demo.docsA.sliderInhFragment":
    'Slider is the package\'s dedicated native range input wrapper; reuse it rather than hand-rolling custom input[type="range"] markup in consumers.',
  "demo.docsA.sliderBehRangeSkin":
    "The input uses the zj-range skin from src/tokens/base.css, styling track, progress fill and thumb with tokens across light, dark and black themes.",
  "demo.docsA.sliderBehProgress":
    "Inline style sets only --range-progress to the fill ratio (value-min)/(max-min)*100 clamped to 0–100, or 0 when max <= min; CSS paints from it.",
  "demo.docsA.sliderBehLiveVsCommit":
    "onChange fires on every native change event during dragging or key steps; onCommit fires only on pointerup and keyup for heavier updates.",
  "demo.docsA.sliderBehAccessibility":
    'Renders a native input[type="range"] with implicit role="slider", native min/max/step semantics and label tooltip; Arrow, Home/End and PageUp/PageDown follow browser behavior.',
  "demo.docsA.sliderMatSummary":
    "A native range track styled by the zj-range token skin paired with an optional mono readout — no extra card or glass shell is drawn by Slider itself.",
  "demo.docsA.sliderMatTrack":
    ".zj-range skin in src/tokens/base.css styles webkit/moz tracks and thumb and reads inline --range-progress for the filled portion.",
  "demo.docsA.sliderMatReadout":
    "Readout combines the META fragment with fixed min-width, shrink-0, end alignment and tabular-nums so changing digits never shift horizontally.",
  "demo.docsA.sliderMatNote":
    "Slider imports the META fragment for its readout; .zj-range is a token-driven CSS widget skin in tokens/base.css styling range pseudo-elements.",
  "demo.docsA.sliderExVolumeTitle": "Volume with commit boundary",
  "demo.docsA.sliderExVolumeWhy":
    "Live drag updates the local percentage readout while onCommit records the settled value separately — demonstrating onChange vs onCommit division of labor.",
  "demo.docsA.sliderExRangeTitle": "Fractional step on a custom domain",
  "demo.docsA.sliderExRangeWhy":
    "min=-10, max=50 and step=0.5 with a formatted °C display string shows Slider formatting stays host-owned while bounds and step pass to native input.",
  "demo.docsA.sliderExDisabledTitle": "Enabled vs disabled legibility",
  "demo.docsA.sliderExDisabledWhy":
    "Disabled sliders keep their value and display readout legible at row opacity-70 while native disabled blocks pointer and keyboard changes.",
  "demo.docsA.sliderRelSwitch": "Binary on/off choice where a continuous range is overkill.",
  "demo.docsA.sliderRelInput": "Pair with Slider or use alone when exact typed numbers matter.",
  "demo.docsA.sliderRelDropdown": "Discrete choices from a known option list rather than a numeric range.",
  "demo.docsA.sliderRelSegmented": "A few named presets instead of scrubbing a numeric scale.",
  "demo.docsA.ddWhen":
    "Use for button-triggered single or multiple selection with a custom listbox. For free-text filtering or type-ahead entry, choose Combobox or SearchBox.",
  "demo.docsA.ddVarBoxed":
    "Default trigger: h-9 recessed INPUT field-optics box (text-control label, input idle hover border) — compact control density.",
  "demo.docsA.ddVarField":
    "Form-field trigger on an h-10 INPUT shell (min-w-32) with focus ring or danger border when invalid, and muted placeholder text when nothing is selected.",
  "demo.docsA.ddVarChip":
    "13px pill trigger riding CHIP_OUTLINE + CHIP_OUTLINE_IDLE (not a form field) — ideal for filter bars and inline toolbar chips.",
  "demo.docsA.ddVarBare":
    "Chrome-less text trigger (px-4 py-2 text-control, bg-surface-2 wash when open) with optional underline bar for tab-like pickers.",
  "demo.docsA.ddPropValue":
    "Controlled value string. Single mode matches option.value === value; multiple mode still expects a string value combined with isSelected and triggerLabel.",
  "demo.docsA.ddPropOptions":
    "DropdownOption list rendered in order with label and optional icon, hint and disabled. An empty options array also disables the trigger unless headerExtra or footer is set.",
  "demo.docsA.ddPropOnChange":
    "Emits the single selected option value string (not an array or event). In multiple mode, the host toggles that value in its own array state.",
  "demo.docsA.ddPropVariant":
    "Trigger skin family — each variant swaps the trigger recipe only; menu rows and floating panel styling stay consistent.",
  "demo.docsA.ddPropAlign":
    'Horizontal edge alignment of the menu relative to the trigger: "start" aligns start edges and "end" aligns end edges within viewport margins.',
  "demo.docsA.ddPropMultiple":
    "Keeps the menu open after a pick and reads per-row selection from isSelected instead of option.value === value.",
  "demo.docsA.ddPropIsSelected":
    "Membership predicate for multiple mode: drives each option's aria-selected and accent checkmark (defaults to false for options when omitted).",
  "demo.docsA.ddPropLabel":
    'Fallback accessible name of the trigger (aria-label resolves to ariaLabel ?? label), and also labels the portaled role="listbox" menu.',
  "demo.docsA.ddPropAriaLabel":
    "Explicit accessible name override — wins over label when both are passed (accessibleName = ariaLabel ?? label).",
  "demo.docsA.ddPropTriggerLabel":
    'Custom trigger content replacing the selected option label. Especially useful in multiple mode to summarize selections (for example, "2 channels active").',
  "demo.docsA.ddPropPlaceholder":
    'Fallback trigger text used when no option label or triggerLabel matches (chain: triggerLabel ?? current?.label ?? placeholder ?? value). Muted to text-ink-3 only on variant="field".',
  "demo.docsA.ddPropInvalid":
    'On variant="field", applies INPUT_INVALID danger border and focus ring and suppresses the normal accent focus ring while open.',
  "demo.docsA.ddPropDisabled":
    "Sets native disabled on the trigger (also auto-disabled when options is empty without headerExtra or footer). Explicit disabled dims field and boxed INPUT shells to opacity-40.",
  "demo.docsA.ddPropMinWidth":
    "Minimum menu width in px. Effective minWidth is Math.max(triggerWidth, minWidth ?? 176), and maxWidth clamps to viewport width minus side margins.",
  "demo.docsA.ddPropIcon":
    "Trigger leading icon overriding the selected option's icon (chain: icon ?? current?.icon). Individual options also accept icon and hint fields.",
  "demo.docsA.ddPropOnOpen":
    "Called once inside openMenu() only when transitioning from closed to open (never on close or repeated re-render).",
  "demo.docsA.ddInhOverlay":
    "Menu portals into container ?? overlayMenuHost ?? overlayPanel ?? document.body, picking up Modal or Drawer overlay hosts automatically; pass container to override.",
  "demo.docsA.ddInhSlots":
    'headerExtra and footer render inside role="presentation" containers above and below the options; focus inside them still counts as inside the menu.',
  "demo.docsA.ddInhClassNames":
    "Three separate class merge points: className on the outer relative wrapper, triggerClassName on the trigger Button in all states, and menuClassName on the floating menu.",
  "demo.docsA.ddInhMoreProps":
    "Additional options include underline (bare trigger bar), id (trigger button id) and align/minWidth placement. Arbitrary DOM props do not spread onto the trigger button.",
  "demo.docsA.ddBehKeyboard":
    'Focus stays on the role="combobox" trigger via aria-activedescendant. Arrow keys, Enter or Space open; open arrows wrap past disabled items, Home/End jump to ends, Enter selects.',
  "demo.docsA.ddBehActiveScroll":
    "Active option scrolling adjusts only the menu's scrollTop rather than Element.scrollIntoView, keeping outer page containers from jumping.",
  "demo.docsA.ddBehPlacement":
    "Fixed-position menu flips up when space below is tight, caps height at 320px (min 120px flipped), follows scroll via rAF and closes if the trigger leaves view.",
  "demo.docsA.ddBehDismiss":
    "Escape closes the menu without closing parent dialogs. Outside pointerdown/focusin, non-ctrl wheel, touchmove or window resize also close it; scrolling inside does not.",
  "demo.docsA.ddBehSelection":
    "Single mode marks option.value === value and closes on pick; multiple mode uses isSelected and stays open. Both emit onChange(option.value); disabled options are skipped.",
  "demo.docsA.ddMatSummary":
    "Pairs a recessed paper INPUT or outline chip trigger below with a floating glass menu above, keeping glass on floating chrome rather than reading surfaces.",
  "demo.docsA.ddMatField":
    "boxed and field triggers build on the recessed INPUT shell; field adds h-10 control sizing, INPUT_IDLE focus styles and optional INPUT_INVALID danger border.",
  "demo.docsA.ddMatChip":
    "chip combines CHIP_OUTLINE and CHIP_OUTLINE_IDLE into a 13px pill; bare uses plain text styling with an optional amber underline bar.",
  "demo.docsA.ddMatMenu":
    "Floating menu uses MENU (strong glass, rounded-menu, p-1) and z-90, with hidden scrollbars and glass enter/exit animations originating top or bottom per openUp.",
  "demo.docsA.ddMatRow":
    'Each option is a bare Button with role="option" and the MENU_ROW skin; selected labels gain medium weight and hint lines render in small muted text.',
  "demo.docsA.ddMatNote":
    "All listed fragments are imported by Dropdown.tsx from styles/fragments.ts. Transition classes on the chevron use dur-base; open chevron rotates 180°.",
  "demo.docsA.ddExFieldTitle": "Field select with placeholder",
  "demo.docsA.ddExFieldWhy":
    'A controlled variant="field" picker showing label and menu alignment while host state drives value and a text summary below.',
  "demo.docsA.ddExMultiTitle": "Multi-select channel picker",
  "demo.docsA.ddExMultiWhy":
    "Demonstrates the exact multiple contract: onChange toggles one string in host array state, isSelected marks membership, triggerLabel summarizes count and picking keeps the menu open.",
  "demo.docsA.ddExRichTitle": "Chip trigger with icons, hints and disabled option",
  "demo.docsA.ddExRichWhy":
    'variant="chip" pairs with DropdownOption.hint second lines and a disabled option that keyboard navigation and click both skip.',
  "demo.docsA.ddRelSelect": "Canonical form select built on Dropdown's field face with label association.",
  "demo.docsA.ddRelCombobox":
    "Text input with listbox suggestions (and optional free text) instead of a button-only trigger.",
  "demo.docsA.ddRelSegmented": "Inline single choice among 2–5 short options without opening a menu.",
  "demo.docsA.ddRelSearchBox": "Free-text query entry with submit and suggestion popover.",
  "demo.docsA.sbWhen":
    "Use for search bars and compact text fields in capsule, panel, bare or field variants. Built on TipTapEditor contenteditable; onChange returns a string.",
  "demo.docsA.sbVarCapsule":
    'Default search pill in a form[role="search"] with rounded-full surface, shadow-card and magnifier, plus the amber submit circle unless hideSubmit is set.',
  "demo.docsA.sbVarPanel":
    "Inline filter bar on an INPUT shell with a small magnifier, no form element and no suggestion popover. Clear button renders only when onClear is set and value is non-empty.",
  "demo.docsA.sbVarBare":
    "Chrome-less composer meant to sit inside your own card: defaults to multi-line, shows the toolbar when multi-line, and keeps TipTap's markdown format default.",
  "demo.docsA.sbVarField":
    'General field-optics text input (min-h-10 single-line or min-h-16 multi-line) with prefix/suffix slots and invalid ring. format defaults to "text" with plain textbox role.',
  "demo.docsA.sbPropValue":
    "Controlled text value — passed to TipTapEditor's value and used verbatim for onSubmit(query).",
  "demo.docsA.sbPropOnChange":
    "Called by TipTapEditor with serialized string text (never an event or stringified HTML unless format is markdown).",
  "demo.docsA.sbPropVariant":
    "Surface recipe — changes chrome, singleLine/toolbar defaults, inner ARIA role and suggestion popover eligibility.",
  "demo.docsA.sbPropOnSubmit":
    "Fires with the current string value on Enter (Cmd/Ctrl+Enter on multi-line bare/field, while Shift+Enter inserts a newline) or via the capsule submit button.",
  "demo.docsA.sbPropPlaceholder":
    'Placeholder forwarded to TipTapEditor as placeholder ?? (isField ? "" : t("search.placeholder")), so field defaults to no placeholder.',
  "demo.docsA.sbPropLabel":
    'Accessible name applied as aria-label on the contenteditable surface and TipTap input, defaulting to localized t("search.inputLabel").',
  "demo.docsA.sbPropHideSubmit":
    "Capsule only: hides the amber submit button and relaxes the form box from fixed h-12 with end padding to compact py-2 padding.",
  "demo.docsA.sbPropOnClear":
    'Custom clear handler: clicking clear calls onClear() INSTEAD of onChange(""), so reset host state inside it. Without onClear it calls onChange("") and reopens suggestions. Both refocus the editor.',
  "demo.docsA.sbPropSuggestions":
    'Suggestion rows for non-panel variants. Popover opens only when suggestions is non-empty or footer is set; variant="panel" never renders it.',
  "demo.docsA.sbPropOpen":
    "Controlled popover open state (effective open = open ?? innerOpen). Uncontrolled opens on focus when not panel and not disabled, and closes on outside blur.",
  "demo.docsA.sbPropOnOpenChange":
    "Fires whenever internal setOpen(next) is requested (only updates inner state when open is uncontrolled).",
  "demo.docsA.sbPropActiveIndex":
    "Controlled highlight index (-1 highlights none). When omitted, SearchBox manages highlight internally with ArrowUp/ArrowDown wrapping and aria-activedescendant, and Enter picks the row before onSubmit.",
  "demo.docsA.sbPropOnSuggestionSelect":
    "Extra callback invoked after picking a suggestion. Selection always runs onChange(suggestion.value) and closes the popover first, then calls onSuggestionSelect(suggestion).",
  "demo.docsA.sbPropInvalid":
    'Applies INPUT_INVALID focus ring and border styling in place of INPUT_FOCUS_WITHIN and sets aria-invalid="true" on the editable content.',
  "demo.docsA.sbPropDisabled":
    "Sets TipTap editable=false, blocks submit and auto-open, and applies pointer-events-none with reduced opacity to non-bare shells.",
  "demo.docsA.sbPropSingleLine":
    "Overrides single-line mode forwarded to TipTapEditor. Defaults to !isBareVariant: true for capsule, panel and field; false for bare.",
  "demo.docsA.sbPropFormat":
    'Serialization format forwarded as format ?? (isField ? "text" : undefined): field defaults to plain text, while bare keeps TipTap\'s markdown default.',
  "demo.docsA.sbPropPrefix":
    'Leading icon slot applied only on variant="field". Capsule and panel render their built-in Search icon, and bare renders no leading icon.',
  "demo.docsA.sbPropSuffix":
    "Trailing slot inside the controls row before the clear and submit buttons on all variants, wrapped in a non-shrinking span that sizes child svgs to 16px.",
  "demo.docsA.sbInhTipTap":
    'Built on TipTapEditor: non-field variants set role="searchbox" while field keeps textbox. Default autoCapitalize="none", spellCheck={false} and aria-label; caller editableProps spreads last.',
  "demo.docsA.sbInhPassThrough":
    "SearchBox forwards extra props to TipTapEditor (onKeyDownCapture, onKeyDown, editableRef, ghostText, toolbar, compact, dense, maxHeight, id, footer); footer renders inside the suggestion Popover.",
  "demo.docsA.sbInhLabels":
    "Labels default to useZjT keys (searchbox.clear, searchbox.submit, searchbox.suggestions). Other defaults: panelMaxHeight 384, dense false, ghostText null; compact and toolbar depend on variant.",
  "demo.docsA.sbBehIme":
    "Enter skips submit during IME composition (isComposing or keyCode 229), when defaultPrevented or disabled, or without onSubmit, preventing half-composed submissions.",
  "demo.docsA.sbBehLastSuggestions":
    "A ref caches the last non-empty suggestions array so rows stay visible during the Popover exit animation instead of flashing an empty panel on close.",
  "demo.docsA.sbBehMouseDown":
    'Suggestion rows are role="option" buttons with tabIndex={-1} inside a role="listbox". Selection commits on mouseDown with preventDefault so editor focus never blurs first.',
  "demo.docsA.sbBehRowContent":
    "Each suggestion row shows an optional 36px thumbnail (with Search icon fallback) beside a truncated title or label and an optional muted subtitle.",
  "demo.docsA.sbMatSummary":
    'SearchBox fields ride optical INPUT paper surfaces; suggestion popovers use floating glass via Popover variant="strong" with MENU_ROW option rows.',
  "demo.docsA.sbMatInput":
    "INPUT gives capsule, panel and field a recessed field-optics background and rounded-field border. Capsule then overrides the radius to rounded-full.",
  "demo.docsA.sbMatFocus":
    "INPUT_FOCUS_WITHIN supplies border and background transitions plus an accent focus ring; invalid replaces it with INPUT_INVALID and a danger focus-within ring.",
  "demo.docsA.sbMatRow":
    "MENU_ROW styles each suggestion option row; active row adds bg-surface-2/60 and aria-selected=true.",
  "demo.docsA.sbMatNote":
    'Listed fragments are imported by SearchBox.tsx. The suggestion popover container skin comes from Popover with variant="strong" rather than SearchBox classes.',
  "demo.docsA.sbExCapsuleTitle": "Capsule search with submit state",
  "demo.docsA.sbExCapsuleWhy":
    'variant="capsule" renders a real form[role="search"] with a gold submit circle; Enter or circle click calls onSubmit with the current value.',
  "demo.docsA.sbExFieldTitle": "Field text input with prefix and invalid ring",
  "demo.docsA.sbExFieldWhy":
    'variant="field" drops the searchbox role and magnifier, offers prefix/suffix slots and text serialization for non-search fields like tags, slugs or quantities.',
  "demo.docsA.sbExSuggestTitle": "Filtered suggestions popover",
  "demo.docsA.sbExSuggestWhy":
    "Host filters suggestions by query and passes them in; clicking a row (or tabbing/clicking via onMouseDown) calls onChange with suggestion.value and closes the popover.",
  "demo.docsA.sbRelDropdown": "Option-list picker with keyboard listbox navigation when choices are known and finite.",
  "demo.docsA.sbRelCombobox": "Single-line text input (native input) with combobox role and free-text support.",
  "demo.docsA.sbRelCommand": "Full command menu dialog with grouped actions and global hotkey trigger.",
  "demo.docsA.sbRelInput": "Plain native form input when you do not need TipTap formatting or suggestion popovers.",
  "demo.docsA.kbdWhen":
    "Display keyboard keys and shortcut hints in prose, menus or commands. Presentational and non-interactive; use Button or a menu item for actions.",
  "demo.docsA.kbdVarSpan":
    "Default element: inline <span> — safe inside buttons, menu rows and headings where a <kbd> tag is not required.",
  "demo.docsA.kbdVarKbd":
    'Semantic <kbd> element via as="kbd" with the exact same visual recipe — preferred for literal keyboard input in documentation prose.',
  "demo.docsA.kbdPropChildren":
    "Key glyph or label text to render inside the span/kbd element (one Kbd per physical key).",
  "demo.docsA.kbdPropAs":
    'Rendered tag name: "span" (default) or semantic "kbd" — classes and styling are identical between the two.',
  "demo.docsA.kbdPropClass":
    "Merged via cn() after the keycap classes — overrides spacing, color or shadow utilities cleanly.",
  "demo.docsA.kbdInhProps":
    "KbdProps is closed ({ children, className?, as? }) and does not extend HTMLAttributes: onClick, style, title, id and aria-* are rejected by TypeScript. Wrap in a span for layout.",
  "demo.docsA.kbdInhKeycap":
    "Keycap skin combines MONO_CHIP with rounded-field, bg-surface, px-1.5 and shadow-keycap, so cn() overrides the chip's pill radius and wider padding.",
  "demo.docsA.kbdInhClose":
    "Kbd is a small presentational wrapper in atoms. Avoid nesting Kbd inside Kbd or wrapping it around interactive controls.",
  "demo.docsA.kbdBehShadow":
    "shadow-keycap is a registered shadow token group entry in cn.ts, so it merges predictably with className overrides alongside shadow-card or shadow-pop.",
  "demo.docsA.kbdBehComboSeparators":
    'Kbd renders children as-is without adding "+" separators. Compose chords from adjacent keycaps via Hotkey with spacing only, rather than packing a whole chord into one cap.',
  "demo.docsA.kbdBehSemantic":
    'as="kbd" changes only the DOM tag to semantic kbd while keeping identical classes, so mixing span and kbd on one line preserves baseline alignment.',
  "demo.docsA.kbdMatSummary":
    "Keycaps sit on opaque paper (bg-surface + border-line) with a physical bottom key shadow (shadow-keycap) — solid mini keycaps, not translucent glass.",
  "demo.docsA.kbdMatMono":
    "MONO_CHIP supplies mono xs type and a hairline border; Kbd overrides its pill radius with rounded-field and adds surface fill and keycap shadow.",
  "demo.docsA.kbdMatNote":
    "MONO_CHIP is exported from @hezhijie0327/zjdesign/styles. rounded-field and shadow-keycap are token-backed utilities registered in cn.ts.",
  "demo.docsA.kbdExSeqTitle": "Semantic kbd sequence in prose",
  "demo.docsA.kbdExSeqWhy": 'as="kbd" marks real user input semantically, with each physical key in its own keycap.',
  "demo.docsA.kbdExComboTitle": "Adjacent combo keycaps via Hotkey",
  "demo.docsA.kbdExComboWhy":
    "Hotkey renders each entry in keys as its own adjacent Kbd keycap with spacing between caps (no plus signs), modifier first.",
  "demo.docsA.kbdRelLabelKey": "Label with right-aligned shortcut keycap pair for settings rows.",
  "demo.docsA.kbdRelButton": "Clickable action control when a key-looking element must actually trigger an action.",
  "demo.docsA.kbdRelTooltip": "Pair keyboard shortcut hints with tooltip content on icon-only toolbar buttons.",
  "demo.docsA.kbdRelBadge": "Status or count pill with tones and solid/outline variants (for non-keyboard metadata).",
  "demo.docsA.copyWhen":
    "Copy text such as commands, API keys or URLs to the clipboard. Wraps clipboard writing, permission-failure handling and success feedback in one control.",
  "demo.docsA.copyVarIcon":
    "Default icon-only shape: an IconButton face showing a 16px Copy icon that swaps to a green Check glyph while copied is true.",
  "demo.docsA.copyVarPill":
    "Pill face on a bare Button with OUTLINE_PILL geometry, leading icon and visible label, suited to standalone copy rows.",
  "demo.docsA.copyVarSwap":
    "Default swap feedback holds the copied Check state for feedbackMs (default 1600ms) and tints the pill border and text with ok tokens.",
  "demo.docsA.copyVarToast":
    'With feedback="toast", skips the local copied swap timer and shows a success toast instead, suited to async export getters.',
  "demo.docsA.copyPropValue":
    "String to copy or a sync/async getter returning one. The getter is awaited before writing to the clipboard, and a rejection is treated as copy failure.",
  "demo.docsA.copyPropVariant":
    'Discriminates the two shapes: omit or pass "icon" for icon-only mode (accepts IconButton props), or "pill" for the labeled pill (accepts icon and text).',
  "demo.docsA.copyPropLabel":
    'Accessible label defaulting to t("copy.idle"). On pill it is also the fallback visible text when text is omitted, and switches to copiedLabel during active feedback when set.',
  "demo.docsA.copyPropCopiedLabel":
    "Temporary label during copied=true: updates aria-label on both shapes, visible text on pill, and adds an sr-only text node on icon.",
  "demo.docsA.copyPropFeedback":
    'Feedback channel on success: "swap" swaps icon or text for feedbackMs, while "toast" raises a toast. Copy failures always use a toast.',
  "demo.docsA.copyPropFeedbackMs":
    "Milliseconds for the copied=true state in swap feedback mode. Rapid repeat copies clear and restart the timer so feedback never ends early.",
  "demo.docsA.copyPropToastText":
    'Message for the success toast when feedback="toast" (defaults to localized t("copy.copied")). Unused in swap mode.',
  "demo.docsA.copyPropText":
    'Pill-only visible label: shows text ?? resolvedLabel when idle and copiedLabel when copied with copiedLabel set. Typed as never on variant="icon".',
  "demo.docsA.copyPropIcon":
    'Pill-only leading icon override (defaults to a 16px Copy glyph). Replaced by a Check icon while copied regardless of custom icon; typed as never on variant="icon".',
  "demo.docsA.copyInhIconBranch":
    "Icon branch props accept IconButton options such as size, disabled, shape and dot (omitting label, children, onClick and value); icon variant owns rendering and click.",
  "demo.docsA.copyInhPillBranch":
    'Pill branch props combine CopySharedProps with Button props (omitting label, children, onClick, value and variant) plus variant="pill" and optional icon and text.',
  "demo.docsA.copyInhClipboard":
    "Writes text via navigator.clipboard.writeText(text) in useCopy with no legacy execCommand fallback; insecure origins or denied permissions reject into failure feedback.",
  "demo.docsA.copyBehFailure":
    'When copying fails (rejected permission or throwing value getter), useCopy resolves false and CopyButton raises toast(t("copy.failed"), "danger").',
  "demo.docsA.copyBehCopiedIcon":
    "When copied is true, both shapes swap their main glyph to a green Check icon; the pill shape also adds a green border and text tone.",
  "demo.docsA.copyBehTiming":
    'With feedback="toast", CopyButton passes a 0ms reset timer to useCopy so icon and pill labels stay steady while only the toast confirms copying.',
  "demo.docsA.copyBehToasterHost":
    "Toast notifications require a mounted Toaster host in your app root to be visible (the package exports Toaster and the global toast bus).",
  "demo.docsA.copyMatSummary":
    "CopyButton inherits Button and IconButton materials rather than adding a new shell: pill sits on an outline paper surface and icon uses the standard IconButton face.",
  "demo.docsA.copyMatPill":
    "Pill skin combines OUTLINE_PILL on a bare Button with surface background and controlled padding, switching to ok border and text when copied.",
  "demo.docsA.copyMatIcon":
    "Icon shape passes className straight to IconButton, so hover, active, disabled states and geometry follow IconButton's own variant and size props.",
  "demo.docsA.copyMatNote":
    "OUTLINE_PILL is the fragment imported by CopyButton.tsx; icon state tints use text-ok and border-ok semantic tokens.",
  "demo.docsA.copyExIconTitle": "Inline code with copy icon",
  "demo.docsA.copyExIconWhy":
    'Default icon variant sits beside a mono code snippet using size="sm" — compact enough for headers and code rows without stealing layout width.',
  "demo.docsA.copyExPillTitle": "Pill copy with command text and feedback label",
  "demo.docsA.copyExPillWhy":
    'variant="pill" combines text, custom icon and copiedLabel so users see both the command context and an explicit "Copied" confirmation.',
  "demo.docsA.copyExToastTitle": "Async value getter with toast feedback",
  "demo.docsA.copyExToastWhy":
    'Pass a getter as value (such as generating export text on demand) and combine feedback="toast" with toastText for non-intrusive confirmation.',
  "demo.docsA.copyRelButton": 'General command button — CopyButton pill composes Button variant="bare" internally.',
  "demo.docsA.copyRelIconBtn": "Icon-only trigger base — CopyButton icon variant composes IconButton internally.",
  "demo.docsA.copyRelToast": "Mount Toaster once in the app root so toast-mode copy feedback renders.",
  "demo.docsA.copyRelCodeCard": "Code blocks whose header already integrates a CopyButton wired for code copying.",
  "demo.docsA.accWhen":
    "Collapse secondary content such as FAQs or settings groups behind header rows, with single or multiple sections open. Draws its own card surface.",
  "demo.docsA.accVarSingle":
    'Uncontrolled single mode starts with the first item open (defaultValue ?? first item id). Clicking an open item collapses it to "".',
  "demo.docsA.accVarMultiple":
    "Seeds uncontrolled initial state as [] when no defaultValue is given. Toggle behavior follows whether current open state is a string or an array, so pass an array defaultValue for multi-open.",
  "demo.docsA.accVarExtra":
    "Trailing slot per item between the flexible title and chevron for counts or badges. Keep it non-interactive, or stop click propagation if it handles clicks.",
  "demo.docsA.accVarUnmount":
    "Keeps closed panels mounted by default (instant reopen, DOM state preserved); pass true to unmount content after Collapse's hide transition.",
  "demo.docsA.accPropItems":
    "Ordered items. Each needs a unique string id (used for header/panel DOM ids and open state), title and content, plus optional extra and disabled.",
  "demo.docsA.accPropValue":
    "Controlled open id (string) or open id array. When defined, internal state updates are skipped and only onValueChange fires.",
  "demo.docsA.accPropDefaultValue":
    'Initial open state for uncontrolled usage. Fallback when omitted is [] for multiple mode, otherwise items[0]?.id ?? "".',
  "demo.docsA.accPropOnValueChange":
    'Callback receiving the next open value as string or string array. Narrow with typeof next === "string" in your handler to match the mode.',
  "demo.docsA.accPropMultiple":
    "Sets initial multi-open semantics for uncontrolled state. Actual shape follows whether value/defaultValue is a string or array, so pass an array defaultValue for multi-open.",
  "demo.docsA.accPropUnmountAfterHide":
    "Forwarded to Collapse: when false closed panels stay mounted; when true panels unmount after the fold transition completes.",
  "demo.docsA.accPropClassName": "Merged via cn() on the outer CARD + DIVIDE_LIST container.",
  "demo.docsA.accInhHeaderBtn":
    'Header rows use Button variant="bare" (type="button") with aria-expanded and aria-controls pointing to panelId, providing built-in toggle accessibility.',
  "demo.docsA.accInhCollapse":
    'Panels render Collapse with role="region" and aria-labelledby={headerId}, using a useId prefix so IDs stay unique across multiple accordions.',
  "demo.docsA.accInhClosedProps":
    "AccordionProps is a closed interface without native div spread: pass className for layout overrides and item.disabled to disable individual items.",
  "demo.docsA.accBehSingleToggle":
    'Single mode toggles next = open === id ? "" : id, so clicking an open item collapses all. Multiple mode appends the new id at the end of the open array, reflecting click order.',
  "demo.docsA.accBehDisabled":
    "Disabled headers set native disabled on the Button plus opacity-40 and guard onClick with item.disabled, blocking keyboard and programmatic toggles.",
  "demo.docsA.accBehChevron":
    "The trailing chevron rotates 180° with a transform transition when open; headers transition background color on hover without height animation.",
  "demo.docsA.accMatSummary":
    "Lifted opaque paper card (CARD) separated by hairlines with flat bare Button headers, keeping chrome calm without glass or pointer sheen.",
  "demo.docsA.accMatCard": "Outer shell fragment: rounded-card border border-line bg-surface paper-optics shadow-card.",
  "demo.docsA.accMatDivide":
    "Outer fragment: divide-y divide-line/70 adding hairline separators between adjacent items (wrapped in per-item divs).",
  "demo.docsA.accMatNote":
    "Accordion.tsx imports CARD and DIVIDE_LIST from styles/fragments.ts; inner body padding and text color come from inline utility classes.",
  "demo.docsA.accRelCollapse":
    "Accordion renders Collapse per panel; use Collapse directly for a single fold or custom trigger layout.",
  "demo.docsA.accRelSection": "Section headings group a page into titled regions when content should stay visible.",
  "demo.docsA.accRelList":
    "Flat rows with leading/trailing slots and optional whole-row click instead of collapsible panels.",
  "demo.docsA.accExFaqItemsTitle": "Uncontrolled FAQ with extra slot",
  "demo.docsA.accExFaqItemsWhy":
    "Single-open default (first item open), an extra meta chip between title and chevron, and a disabled item that ignores clicks.",
  "demo.docsA.accExControlledMultiTitle": "Controlled multi-open array",
  "demo.docsA.accExControlledMultiWhy":
    'Pass an array value and narrow onValueChange with typeof value === "string" so host state always stays a string[].',
  "demo.docsA.statWhen":
    "Present a single KPI headline with a large serif numeral, optional mono unit, delta line and caption. Pass AnimatedNumber in value for tweened updates.",
  "demo.docsA.statVarInk": "Default value color: text-ink (ink foreground on paper surfaces).",
  "demo.docsA.statVarAccent": "Amber value color: text-accent for the featured or highlighted KPI in a row.",
  "demo.docsA.statVarUnit":
    "Rendered after value on the headline line in smaller regular mono muted text (text-sm text-ink-3) with ms-1 spacing so units stay subordinate.",
  "demo.docsA.statVarDelta":
    "Unstyled small wrapper line below the headline (mt-1 text-xs) for your own colored delta node; negative numbers are not colored automatically.",
  "demo.docsA.statPropValue":
    'Headline content. Numbers render directly without locale grouping; pass a preformatted string (such as "12,845") or an AnimatedNumber node for formatted or tweened values.',
  "demo.docsA.statPropLabel":
    "Caption rendered at the bottom of the block in small muted text (after value and delta), following DOM order value/unit, then delta, then label.",
  "demo.docsA.statPropUnit":
    "Unit suffix beside the headline value (such as ms or tokens) rendered in smaller regular mono muted text rather than inheriting the large serif figure style.",
  "demo.docsA.statPropDelta":
    "Optional trend row between value and label. You control its color classes — Statistic adds no trend color logic of its own.",
  "demo.docsA.statPropTone":
    "Tints only the headline numeral (text-ink or text-accent). Unit, delta and label keep their own fixed colors.",
  "demo.docsA.statPropClassName":
    "Merged on the outer min-w-0 div — use min-w-0 children and grid layouts for responsive KPI rows.",
  "demo.docsA.statInhNoCard":
    "Statistic draws NO card shell or border (just a min-w-0 div with text) — wrap groups in your own surface, grid or dl as appropriate.",
  "demo.docsA.statInhFontScale":
    "Headline uses fixed text-3xl serif bold tabular numerals on an inner p element; root className does not override that inner size, so keep default sizing for aligned KPI rows.",
  "demo.docsA.statBehOrder":
    "DOM order is: <p> headline (value + unit span) → optional <p> delta → optional <p> label. Screen readers and visual flow read number before its caption label.",
  "demo.docsA.statBehSlots":
    "value, label, unit and delta accept ReactNode and render on truthiness: numeric 0 renders, while empty strings in unit, delta or label render nothing.",
  "demo.docsA.statRelAnimated": "Drop inside value for eased number transitions when the metric changes.",
  "demo.docsA.statRelStatCard":
    "Dashboard metric block with mono headline, sign-colored delta and optional sparkline trend strip.",
  "demo.docsA.statRelDash": "Compact StatTile dt/dd tiles and CARD_FLAT dashboard surface recipes.",
  "demo.docsA.statExMetricFacesTitle": "Units, accents and colored deltas",
  "demo.docsA.statExMetricFacesWhy":
    "Shows label rendered beneath value, preformatted string values (never raw ungrouped numbers) and caller-owned delta colors.",
  "demo.docsA.statExAnimatedValueTitle": "AnimatedNumber inside value",
  "demo.docsA.statExAnimatedValueWhy":
    "value is a ReactNode slot: embedding AnimatedNumber tweens the numeral while keeping Statistic's unit and label typography intact.",
  "demo.docsA.listWhen":
    "Render compact, uniform vertical rows with optional leading media, title, description and trailing meta — or an infinite iOS-style wheel picker with loop (used by TimePicker). Use SortableList to reorder or ProTable for columns.",
  "demo.docsA.listVarCard":
    "Default: wraps rows in a CARD shell with overflow-hidden (and DIVIDE_LIST hairlines when loop is off).",
  "demo.docsA.listVarNoCard":
    "Drops the CARD shell to a plain div with className — embed inside an already-framed panel or as one column of a composite picker without double borders.",
  "demo.docsA.listVarOnClick":
    'In non-loop mode, items carrying onClick render as full-width Button variant="bare" rows; items without onClick render as plain div rows.',
  "demo.docsA.listVarSlots":
    "Non-loop leading and trailing are ReactNode slots flanking the flex-1 title/description stack (avatar, Favicon, Meta, Badge).",
  "demo.docsA.listVarLoop":
    "Infinite vertical picker wheel: 40px rows on an odd row count (default 5), one shared center accent-soft band and anime.js spring snap. Pair with value or defaultValue, label and onValueChange.",
  "demo.docsA.listPropItems":
    "Row models with unique id strings. Non-loop rows key by item.id and truncate title/description; loop mode matches value against item.id and renders item.title in 40px wheel rows.",
  "demo.docsA.listPropCard":
    "When true, wraps rows (or the loop wheel) in a CARD shell with overflow-hidden and merges className; when false, renders a plain div with className only.",
  "demo.docsA.listPropClassName": "Applied to outer CARD wrapper when card=true, or plain outer div when card=false.",
  "demo.docsA.listPropLoop":
    "Switches to the internal LoopList infinite wheel (never exported from barrels) with native vertical scrollTop, 3 copies of items (3N rows), silent modulo wrap and center snap. Non-loop DOM is byte-identical when false.",
  "demo.docsA.listPropValue":
    "Controlled selected item.id in loop mode (matched by item.id, not array index). External value changes re-center on the nearest matching slot with an anime.js spring, or instantly when motion is off.",
  "demo.docsA.listPropDefaultValue":
    "Uncontrolled initial selected item.id in loop mode, read on mount to center the middle-copy slot before paint. Later internal selection updates state on click, keyboard step and scroll snap commit.",
  "demo.docsA.listPropOnValueChange":
    "Loop-mode callback receiving (id, { source }). source is click (emitted synchronously on row click, canonical or clone), keyboard (ArrowUp/ArrowDown/Home/End) or scroll (after 90ms scroll-end debounce and spring settle, deduped against last committed id).",
  "demo.docsA.listPropLabel":
    "Accessible aria-label on the loop role=listbox scroller. Canonical option aria-labels become label + space + text, where text is string item.title or item.id (clones are aria-hidden without role=option).",
  "demo.docsA.listPropVisibleRows":
    "Visible row count in loop mode (default 5). Non-finite falls back to 5; otherwise floored, clamped to >= 3 and even values rounded up to odd (4 becomes 5). Viewport height is normalizedRows x 40px.",
  "demo.docsA.listInhRowFragment":
    "Non-loop clickable and static rows share LIST_ROW (with hover:bg-surface-2). Loop rows are separate 40px flex rows (h-10, rounded-none) without LIST_ROW.",
  "demo.docsA.listInhBody":
    "Non-loop rows sit in a DIVIDE_LIST div of div/span/Button markup. Loop mode renders a role=listbox native scroller with one center band and canonical middle-copy role=option buttons.",
  "demo.docsA.listBehTruncate":
    "In non-loop mode, title and description each render in a single-line truncating block inside a flexible min-w-0 container, so long text ellipsizes rather than wraps.",
  "demo.docsA.listBehDisabled":
    "Non-loop disabled rows set native disabled (clickable) or opacity-40 (passive). In loop mode item.disabled sets native disabled on the canonical Button and blocks click or keyboard selection of that item.",
  "demo.docsA.listBehLoopWheel":
    "Loop scroller uses fixed ROW_H = 40px rows, overflow-y auto, overscroll-behavior contain, touch-action pan-y, top/bottom fade mask-image and one absolute center band (rounded-field bg-accent-soft/80 border-y border-accent/20). Selected text is text-accent font-semibold, near-center text-ink and outer text-ink-3 (solid tokens, no alpha text). On mount scrollTop centers (slot - padRows) * 40 instantly without scrollIntoView.",
  "demo.docsA.listBehLoopKeyboard":
    "Loop options keep roving tabIndex (0 on selected/cursor item, -1 elsewhere). ArrowDown/ArrowUp wrap modulo N skipping disabled items, Home/End jump to first/last enabled item; each emits { source: keyboard } and springs to the nearest slot. Escape bubbles untouched. Snap flights use animejs/animation animate with createMotionSpring(MOTION_SPRINGS.settle) and motionSpeedFactor(); when useMotionAllowed() is false, scrollTop jumps instantly.",
  "demo.docsA.listMatSummary":
    "Non-loop mode pairs an opaque paper CARD shell with hairline-divided bare rows; loop mode is clean paper/ink/amber with a flat warm accent-soft center band (no metallic cylinder shading or per-item pill).",
  "demo.docsA.listMatCard":
    "Default outer card shell (rounded-card border border-line bg-surface paper-optics shadow-card) plus overflow-hidden, used in both row and loop card modes.",
  "demo.docsA.listMatDivide": "Non-loop inner stack fragment: divide-y divide-line/70 between row wrappers.",
  "demo.docsA.listMatRow":
    "Non-loop per-row spacing, flex layout and hover wash; clickable rows append w-full text-left.",
  "demo.docsA.listMatScrollbars":
    "SCROLLBAR_NONE ([scrollbar-width:none] [&::-webkit-scrollbar]:hidden) is applied by LoopList to its native overflow-y scroller so wheel/touch scrolling shows no scrollbar.",
  "demo.docsA.listMatNote":
    "List.tsx imports CARD, DIVIDE_LIST and LIST_ROW from styles/fragments.ts for non-loop rows; internal LoopList.tsx imports SCROLLBAR_NONE and applies the accent-soft center band with utilities.",
  "demo.docsA.listRelSortable": "Reorderable rows with drag grip and keyboard move buttons.",
  "demo.docsA.listRelDesc": "Key-value label/value pairs instead of title/description rows.",
  "demo.docsA.listRelAvatar": "Common leading slot companion for user rows in List.",
  "demo.docsA.listExInteractiveRowsTitle": "Clickable rows with leading/trailing slots",
  "demo.docsA.listExInteractiveRowsWhy":
    "Rows with onClick become real buttons that drive a selected-id readout; a disabled row is skipped by pointer and keyboard.",
  "demo.docsA.listExCardlessPanelTitle": "Cardless rows inside a custom panel",
  "demo.docsA.listExCardlessPanelWhy":
    "card={false} avoids a second CARD border when embedding List into a toolbar, drawer section or already-bordered box.",
  "demo.docsA.metaWhen":
    "Render quiet inline metadata such as timestamps, reading time or tags in one wrapping mono strip. Use List or Descriptions for structured multi-row records.",
  "demo.docsA.metaVarLabel":
    "When item.label is provided it renders in text-ink-3 before the value span (gap-1.5), while item.value renders brighter in text-ink-2.",
  "demo.docsA.metaVarBare":
    "Omit label for bare values (dates, counts, #tags) — the wrapper renders no label span at all.",
  "demo.docsA.metaPropItems":
    "Ordered items with a required value node and optional label node, keyed by index internally. Best for static metadata rather than stateful inputs.",
  "demo.docsA.metaPropClassName":
    "Merged via cn() on the outer flex wrapper after META — e.g. override text-xs or add mt-2.",
  "demo.docsA.metaInhFragment":
    "Outer wrapper merges META (mono, xs, muted ink) with flex flex-wrap and caller className; inner spans override only text color for labels and values.",
  "demo.docsA.metaInhSemantics":
    "Renders plain div and span elements (no dl or time tags). Wrap timestamps in your own time element with dateTime inside value when machine-readable dates are needed.",
  "demo.docsA.metaBehWrap":
    "The wrapper uses flex-wrap with gap-x-4 and gap-y-1 so long metadata lists wrap cleanly between items with even spacing on narrow screens.",
  "demo.docsA.metaBehLabels":
    'The label span renders only when item.label is truthy, so passing an empty string label="" behaves the same as omitting it.',
  "demo.docsA.metaMatSummary":
    "Pure mono type on transparent ground — Meta is typographic metadata chrome with zero background or border.",
  "demo.docsA.metaMatMono":
    "Shared fragment (font-mono text-xs text-ink-3) also exported by styles for standalone metadata captions.",
  "demo.docsA.metaMatNote":
    "Meta.tsx imports META directly; override wrapper color via className if a custom surface needs different ink contrast.",
  "demo.docsA.metaRelElapsed": "Self-updating duration values you can place inside Meta item.value nodes.",
  "demo.docsA.metaRelStat": "Large serif KPI numerals instead of compact inline mono facts.",
  "demo.docsA.metaRelTag": "Pill-shaped interactive/removable chips when metadata acts as filters.",
  "demo.docsA.metaExArticleFactsTitle": "Mixed label-value and bare items",
  "demo.docsA.metaExArticleFactsWhy":
    "Label+value items sit beside a bare locale/tag value in one wrapping mono strip with zero card chrome.",
  "demo.docsA.descWhen":
    "Show read-only key-value details such as versions or configuration facts as semantic dl, dt and dd pairs, with container-driven column breakpoints.",
  "demo.docsA.descVarOne":
    "Single column at every container width (grid-cols-1) — suited for narrow drawers, side rails and long values.",
  "demo.docsA.descVarTwo": "Default: 1 column below @sm container width, @sm:grid-cols-2 at and above @sm.",
  "demo.docsA.descVarThree":
    "Responsive ladder: 1 column narrow, @sm:grid-cols-2 at @sm+, and @lg:grid-cols-3 at @lg+ container width.",
  "demo.docsA.descVarBordered":
    "Default bordered ledger draws outer border, rounded-xl and item hairlines on the dl. bordered={false} removes the frame and uses vertical gaps instead.",
  "demo.docsA.descPropItems":
    "Label/value pairs in reading order. Keep values concise or wrappable strings; long URLs break with break-words inside dd.",
  "demo.docsA.descPropColumns":
    "Column count at wider container tiers (1, 2 or 3; other numbers are rejected by TypeScript). All variants collapse to one column below @sm except columns={1}, which is always one.",
  "demo.docsA.descPropBordered":
    "Switches between a bordered card grid (outer border, rounded-xl and row top hairlines) and an unframed layout with vertical spacing.",
  "demo.docsA.descPropClassName":
    "Merged via cn() onto the <dl> element itself (not the outer @container div — outer div is fixed w-full min-w-0 @container).",
  "demo.docsA.descInhContainer":
    "@container sits on an outer w-full min-w-0 div while column queries target the inner dl, preventing size containment from collapsing dl intrinsic width to 0.",
  "demo.docsA.descInhCellPair":
    "Each item is a flex wrapper holding dt and dd side by side in one cell rather than stacked; dd switches from end to start text alignment at @sm.",
  "demo.docsA.descBehAlign":
    "Value cells align to the end edge on narrow containers and switch to start-aligned at the @sm container breakpoint.",
  "demo.docsA.descBehFirstRow":
    "Bordered mode removes first-row top hairlines via container queries (@sm and @lg thresholds per column count) so inner dividers never double up against the outer border.",
  "demo.docsA.descRelTable": "Multi-row tabular records with column headers instead of key-value dl pairs.",
  "demo.docsA.descRelPro": "Sortable, paginated tabular datasets.",
  "demo.docsA.descRelMobile": "Pair columns={1} descriptions inside narrow phone-sheet layouts.",
  "demo.docsA.descExBorderedLedgerTitle": "Bordered 2-column ledger",
  "demo.docsA.descExBorderedLedgerWhy":
    "Default columns={2} bordered look with a long license string that wraps via break-words without widening its track.",
  "demo.docsA.descExPlainThreeColTitle": "Unbordered 3-column flow",
  "demo.docsA.descExPlainThreeColWhy":
    "bordered={false} columns={3} uses gap-y-3 and container queries so embedded panes reflow from 3 → 2 → 1 columns.",
  "demo.docsA.ctWhen":
    "Compare plans, tiers or features across columns where cells hold booleans, dashes or short text and one tier is highlighted. Use ProTable for sortable data.",
  "demo.docsA.ctVarBool":
    "true renders a green CircleCheck (localized aria-label comparison.yes) and false renders a muted CircleX (comparison.no), both centered at 16px.",
  "demo.docsA.ctVarNull":
    'null or undefined renders an aria-hidden Minus dash (text-ink-3 size-4 mx-auto) — missing values never look like a cross ("no").',
  "demo.docsA.ctVarHighlight":
    "Highlights a data column by 0-based index into columns (excluding the feature column), tinting cells and its header with accent-soft.",
  "demo.docsA.ctVarRowHi":
    "Per-row highlight flag adds a surface-2 row background (rowClassName) and colors the feature header cell text in accent.",
  "demo.docsA.ctPropColumns":
    "Headers for data columns only. Omit the feature column header, because baseColumns prepends a leading empty header cell automatically.",
  "demo.docsA.ctPropRows":
    "Comparison rows: feature label plus values array indexed parallel to columns (values[i] maps to columns[i]).",
  "demo.docsA.ctPropHighlightColumn":
    "Zero-based index into columns for the highlighted tier (ignoring the feature column). Out-of-range indexes simply highlight nothing.",
  "demo.docsA.ctPropCaption":
    "Accessible table caption forwarded to TableBase (describes the matrix to screen readers).",
  "demo.docsA.ctPropClassName": "Forwarded to TableBase className.",
  "demo.docsA.ctInhTableBase":
    'Built on TableBase with rowHeaderKey="__feature": feature cells render as row header th scope="row" and column headers render as th scope="col".',
  "demo.docsA.ctInhShortValues":
    "Cell lookup is row.values[i] — when a row provides fewer values than columns, missing indices are undefined and safely render the Minus dash.",
  "demo.docsA.ctBehRenderCell":
    'Cell rendering checks strict booleans: true shows CircleCheck, false shows CircleX, null or undefined shows Minus, and any other value renders as plain text (so "true" is text).',
  "demo.docsA.ctBehBothHighlights":
    "Row and column highlights are independent: highlighted rows set row background while highlighted columns set cell background on td, which paints above the row background.",
  "demo.docsA.ctRelPro":
    "Interactive client-sorted and paginated rows when users explore data rather than compare tiers.",
  "demo.docsA.ctRelTable": "General-purpose static table primitive underneath comparison matrices.",
  "demo.docsA.ctRelBadge": "Optional ReactNode cell content for status labels instead of boolean checks.",
  "demo.docsA.ctExTierMatrixTitle": "Three tiers with recommended column",
  "demo.docsA.ctExTierMatrixWhy":
    "highlightColumn={1} targets the middle data column (Team) — not the second visual column including feature labels — with mixed true/false/null cells.",
  "demo.docsA.ctExRowHighlightsTitle": "Row highlight + text quantities",
  "demo.docsA.ctExRowHighlightsWhy":
    "row.highlight paints a whole feature row while numeric and text values render in text-control spans.",
  "demo.docsA.ptWhen":
    "Render moderate-sized tables with client-side sorting, optional pagination and clickable rows. For server-driven pages, fetch and pass the current page rows.",
  "demo.docsA.ptVarSort":
    "Set both sortable: true and sortValue returning string or number. Headers render SortHeader and cycle sort direction through useSortState.",
  "demo.docsA.ptVarPage":
    "Omit pageSize (or pass 0) to show all rows without a pager. A positive number mounts the range summary and Pagination footer below the table.",
  "demo.docsA.ptVarAlign":
    'Column align "start" | "end" | "center" maps to th/td alignment classes; numeric columns typically use align="end".',
  "demo.docsA.ptVarSticky":
    "Forwarded to TableBase to pin the header row on an opaque bg-surface ground when scrolling a constrained table container.",
  "demo.docsA.ptPropRows":
    "Source rows (never mutated — sorting spreads [...rows] before sorting). Generic T is inferred from rows and column render callbacks.",
  "demo.docsA.ptPropColumns":
    "Column definitions keyed by unique column.key. Header text resolves label ?? title (pass either).",
  "demo.docsA.ptPropPageSize":
    "Client rows per page. A non-zero value enables the pagination footer with pageCount = Math.max(1, Math.ceil(sorted.length / pageSize)).",
  "demo.docsA.ptPropRowKey":
    "Stable row key extractor forwarded to TableBase (defaults to row index inside TableBase when omitted).",
  "demo.docsA.ptPropOnRowClick":
    "Click handler per row forwarded to TableBase — receives the row record (note it receives the original row object, not the click event).",
  "demo.docsA.ptPropCaption": "Accessible caption forwarded to TableBase.",
  "demo.docsA.ptPropLabels":
    'Optional labels object (notably labels.pager overriding the left range text). Default shows "start–end / total" (or "0 / 0" when empty); a custom string replaces it without interpolation.',
  "demo.docsA.ptPropStickyHeader": "Forwarded to TableBase stickyHeader flag.",
  "demo.docsA.ptPropClassName":
    "Applied to TableBase via its className prop (not the outer pagination flex column wrapper).",
  "demo.docsA.ptInhTableBase":
    'Maps ProColumn to TableBaseColumn and renders TableBase. Sortable headers use SortHeader and set aria-sort to "ascending" or "descending" on the active th.',
  "demo.docsA.ptInhNoServer":
    "ProTable slices sorted client-side from all passed rows. Passing only one page of rows with a small pageSize computes pageCount as 1.",
  "demo.docsA.ptBehSortValue":
    "Sorting applies only when sort.key matches a column that also defines sortValue. Without sortValue, sortable headers still toggle sort UI state while row order stays unchanged.",
  "demo.docsA.ptBehPageClamp":
    "Page state starts at 1 and clamps to safePage = Math.min(page, pageCount) when rows shrink; changing sort keeps the current page number.",
  "demo.docsA.ptBehFooter":
    "The pager footer pairs a muted mono page summary on the left with a controlled Pagination control (page=safePage, pageCount, onPageChange=setPage) on the right.",
  "demo.docsA.ptMatSummary":
    "Table surface and hairlines come from TableBase; ProTable adds client sort headers and a mono pager strip.",
  "demo.docsA.ptMatMeta": "Applied to the left range label under the paginated table (font-mono text-xs text-ink-3).",
  "demo.docsA.ptMatNote":
    "META is imported directly by ProTable.tsx; table cell/header skins are owned by TableBase and SortHeader.",
  "demo.docsA.ptRelTable": "Static table without client sort/pagination state.",
  "demo.docsA.ptRelSort": "Standalone sortable header button used by ProTable columns.",
  "demo.docsA.ptRelPager": "Pager control ProTable mounts below paginated tables.",
  "demo.docsA.ptExSortableEnginesTitle": "Sortable columns + client paging",
  "demo.docsA.ptExSortableEnginesWhy":
    'Numeric align="end" columns pair sortable with sortValue, pageSize slices rows and Pagination + range label mount below.',
  "demo.docsA.ptExClickableRowsTitle": "Clickable rows without pagination",
  "demo.docsA.ptExClickableRowsWhy":
    "Omitting pageSize mounts TableBase directly with all rows; onRowClick and rowKey drive a controlled selection readout.",
  "demo.docsA.tagWhen":
    "Show compact labels, keywords or removable filter tokens with optional icon and close button. Tag itself is a span; use Button or Segmented for toggle filters.",
  "demo.docsA.tagVarSm":
    "Default size: base CHIP pill (px-2.5 py-0.5 text-xs rounded-full) — when onClose is set the label type bumps to 13px text-control.",
  "demo.docsA.tagVarXs":
    "Compact inline tag: min-h-5 px-2 py-0 leading-4 — keeps rounded-full pill geometry with tighter vertical box for inline prose metadata.",
  "demo.docsA.tagVarAccent":
    "Soft amber highlight face: border-accent-strong/40 bg-accent-soft text-accent instead of CHIP's border-line text-ink-2.",
  "demo.docsA.tagVarMono":
    "Adds font-mono for code tokens, engine names or tags — combines cleanly with accent and size.",
  "demo.docsA.tagPropChildren": "Tag content between optional leading icon and optional close button.",
  "demo.docsA.tagPropIcon":
    "Leading node rendered before children. No icon sizing wrapper is added, so give the icon explicit size utilities such as size-3.5.",
  "demo.docsA.tagPropOnClose":
    'When set, renders a trailing type="button" close button and switches label size to text-control. Omit for a static tag with no inner button.',
  "demo.docsA.tagPropAccent": "Applies border-accent-strong/40 bg-accent-soft text-accent soft highlight classes.",
  "demo.docsA.tagPropSize":
    'Size tier: "sm" keeps base CHIP geometry; "xs" tightens to min-h-5 with horizontal px-2 padding and leading-4.',
  "demo.docsA.tagPropMono": "Appends font-mono on the outer span.",
  "demo.docsA.tagPropClassName": "Merged last on the outer span via cn().",
  "demo.docsA.tagInhCloseFragment":
    "Close button uses the TAG_CLOSE fragment (20px round hit area offset by ms-0.5 -me-1) with an X size-3 glyph, shared via styles because Tag does not import IconButton.",
  "demo.docsA.tagInhNoHtmlSpread":
    "TagProps does not spread native span attributes (no onClick, title or aria-* pass-through). Wrap Tag in a plain span for tooltip or layout wiring.",
  "demo.docsA.tagBehEventGuard":
    'The close button is type="button" and calls preventDefault and stopPropagation before onClose, so removing a tag inside a card link neither navigates nor submits a form.',
  "demo.docsA.tagBehNestedButton":
    "A closable Tag contains a native button, so mounting it inside another button creates invalid nested-button HTML. Place it in a div, span or card instead.",
  "demo.docsA.tagBehAriaLabel":
    'Close button aria-label uses the package i18n string t("tag.remove"), following the active LocaleProvider catalog automatically.',
  "demo.docsA.tagMatSummary":
    "Light chip pill on paper with optional warm amber soft tint; close control is a minimal hover-washed glyph button.",
  "demo.docsA.tagMatChip":
    "Base pill recipe: inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2.",
  "demo.docsA.tagMatClose":
    "Close button fragment with text-ink-3 → hover:text-ink and hover:bg-surface-2 wash at dur-base.",
  "demo.docsA.tagMatNote": "Both CHIP and TAG_CLOSE are imported from styles/fragments.ts by Tag.tsx.",
  "demo.docsA.tagRelBadge": "Status/count pills with semantic tones (ok, danger, accent) and solid/outline variants.",
  "demo.docsA.tagRelButton": "Clickable actions and whole-pill toggle filters.",
  "demo.docsA.tagRelChip": "Copyable chip actions and compact action snippets.",
  "demo.docsA.tagExFilterRemovalTitle": "Removable filter token row",
  "demo.docsA.tagExFilterRemovalWhy":
    "Controlled array of active filters with one accent tag: close events remove only that id and update the remaining count.",
  "demo.docsA.tagExMonoSizesTitle": "Mono xs tags vs static labels",
  "demo.docsA.tagExMonoSizesWhy":
    'size="xs" + mono fits code-like tags inline while tags without onClose render zero interactive elements.',
  "demo.docsA.gaWhen":
    "Stack participant avatars with a +N overflow disc when membership exceeds max. Pass src and alt for images, or fallback initials for text avatars.",
  "demo.docsA.gaVarMax":
    "Caps visible avatars at items.slice(0, max). Overflow count is items.length - max, and the +N disc renders only when that remainder is positive.",
  "demo.docsA.gaVarSize":
    "Pixel square size for every disc (inline width/height style, not Tailwind classes) — default 28px.",
  "demo.docsA.gaVarFallback":
    'Fallback content when an item lacks src or its image fails. When both src and fallback are omitted, Avatar\'s own fallback (or "?") applies.',
  "demo.docsA.gaVarAgent":
    "Companion AgentAvatar represents an assistant seat beside GroupAvatar as an accent-soft bot disc in 24px (sm) or 32px (md, default) sizes.",
  "demo.docsA.gaPropItems":
    "Member avatars in display order, keyed by array index internally. Prefer appending or removing at the ends over frequent mid-list reordering.",
  "demo.docsA.gaPropSize":
    "Pixel width and height set via inline style on each Avatar and the +N disc (each Avatar also carries a background ring border and micro type).",
  "demo.docsA.gaPropMax":
    "Maximum number of item avatars rendered before collapsing the remainder into a single +N disc.",
  "demo.docsA.gaPropClassName": 'Merged on the outer flex container via cn("flex items-center", className).',
  "demo.docsA.gaInhAvatar":
    'Each item renders an Avatar with tone="neutral". Items with alt use alt as their accessible name; items without alt render decorative (hidden from assistive tech).',
  "demo.docsA.gaInhOverflowPlain":
    "The +N overflow indicator is a non-focusable span (surface-2 background, mono micro type, zIndex 0), not a button; wrap GroupAvatar in your own trigger to make it clickable.",
  "demo.docsA.gaBehOverlap":
    "Each item after the first overlaps 28% of its width (marginInlineStart = size * -0.28) with descending z-index. The +N disc uses the same overlap at zIndex 0.",
  "demo.docsA.gaBehExactMax":
    "When items.length equals max, overflow count is 0 and no +N disc renders; the disc appears only when at least one member is hidden.",
  "demo.docsA.gaRelAvatar": "Single avatar primitive underlying every disc in GroupAvatar.",
  "demo.docsA.gaRelFavicon": "Site/app icon rendering with Tor/globe fallback for link participants.",
  "demo.docsA.gaRelStat": "Pair member stacks beside a participant count KPI on team cards.",
  "demo.docsA.gaExOverflowStackTitle": "Capped stack with +2 overflow",
  "demo.docsA.gaExOverflowStackWhy":
    'Six members with max={4} render four overlapping avatars plus a "+2" disc, proving the exact rest = items.length - shown.length count.',
  "demo.docsA.gaExCompactDefaultsTitle": "Small cap and unlabelled fallbacks",
  "demo.docsA.gaExCompactDefaultsWhy":
    "Three members under default max never render an overflow disc, and custom fallback nodes display when src is omitted.",
  "demo.docsA.favWhen":
    "Render a site favicon img with fallback on error or timeout: Tor glyph for onion hosts, globe otherwise, or custom node. You supply src; no built-in icon service.",
  "demo.docsA.favVarImg":
    'Rendered img is decorative by contract: alt="", aria-hidden="true", loading="lazy" and decoding="async". Pair adjacent visible text for site identity.',
  "demo.docsA.favVarFallback":
    "Rendered in an aria-hidden inline-grid span when loading fails or src is falsy. Style the wrapper via fallbackClassName rather than className.",
  "demo.docsA.favVarCustom":
    "Replaces the default fallback glyph with any ReactNode. Control sizing on the node itself plus fallbackClassName on the wrapper.",
  "demo.docsA.favVarFileType":
    "Companion FileTypeIcon (requires name; size defaults to 16, plus className) maps file extensions to tinted Lucide icons for file rows.",
  "demo.docsA.favPropSrc":
    "Icon URL passed to useImgFallback and the img src. Falsy values render the fallback glyph immediately without mounting an img.",
  "demo.docsA.favPropAddress":
    "Site URL or bare hostname used only to pick the default fallback glyph (Tor mark for .onion hosts, globe otherwise). Never requested over the network.",
  "demo.docsA.favPropClassName":
    "Classes merged onto the live img (default shrink-0 object-contain). Provide explicit sizing utilities such as size-4 rounded here.",
  "demo.docsA.favPropFallbackClassName":
    "Classes for the fallback span wrapper, separate from img className. Pass the same size classes here so layout does not shift when falling back.",
  "demo.docsA.favPropFallbackIcon":
    "Custom fallback node replacing the default faviconFallbackGlyph output. Rendered as-is, so size it with its own width/height classes or props.",
  "demo.docsA.favPropIconSize":
    "Pixel size for the DEFAULT Tor/globe fallback glyph only (ignored when fallbackIcon is provided).",
  "demo.docsA.favPropGraceMs":
    "Milliseconds allowed before a hung icon request falls back, passed to useImgFallback. The timer starts only once loading begins and clears on load or error.",
  "demo.docsA.favInhClosedProps":
    'FaviconProps is closed (no img HTMLAttributes or ref forwarding): alt is "", aria-hidden is true, and style or onLoad cannot be passed directly.',
  "demo.docsA.favInhImgFallback":
    "useImgFallback resets failed, loaded and started flags synchronously during render when src changes, so a new valid URL mounts a fresh img immediately.",
  "demo.docsA.favBehFallbackGlyph":
    "faviconFallbackGlyph resolves the hostname (using raw address if URL parsing fails) and picks a Tor glyph for onion hosts or Globe otherwise, shared with FaviconMark.",
  "demo.docsA.favBehSlotParity":
    "Pass matching size classes to className and fallbackClassName (such as size-5 on both) so the img and centered fallback glyph share one stable box.",
  "demo.docsA.favRelService":
    "Known named service brand icons (github, telegram…) with generic Box fallback instead of host-address favicons.",
  "demo.docsA.favRelAvatar": "User/agent image with name initials fallback for people rather than domains.",
  "demo.docsA.favRelGroup": "Overlapping stacks of avatars for member clusters.",
  "demo.docsA.favExLocalAndOnionTitle": "Local src and instant fallbacks",
  "demo.docsA.favExLocalAndOnionWhy":
    "Local SVG src stays an <img> while src-less .onion and bare-host items immediately render Tor and Globe marks with matched fallbackClassName sizing.",
  "demo.docsA.favExCustomFallbackTitle": "Custom fallbackIcon on soft plate",
  "demo.docsA.favExCustomFallbackWhy":
    "fallbackIcon swaps the default glyph for a Star icon inside a rounded accent-soft plate sized via fallbackClassName to match className.",
  "demo.docsA.anWhen":
    "Tween numeric KPI updates with a short eased transition. Supports decimals, prefix and suffix, standalone or inside Statistic's value slot.",
  "demo.docsA.anVarDecimals":
    "Formats output with toFixed(decimals) for a fixed decimal count (such as decimals={2} keeping trailing zeros for currencies or percentages).",
  "demo.docsA.anVarAffix":
    "Literal strings rendered immediately before and after the formatted number (currency symbols, %, units) inside the same tabular-nums span.",
  "demo.docsA.anVarDuration":
    "Tween duration in ms (default 600) with cubic ease-out curve 1 - (1 - t)³ — decelerates smoothly into the target value.",
  "demo.docsA.anVarMotion":
    'When useMotionAllowed() is false (reduced-motion preference or html[data-motion="off"]), skips rAF animation entirely and renders the target value directly.',
  "demo.docsA.anPropValue":
    "Target numeric value. Initial mount renders this exact value immediately; easing tweens run only on subsequent value changes, not from 0 on mount.",
  "demo.docsA.anPropDuration":
    "Tween duration in milliseconds. Keep positive — duration is the denominator of progress t = (now - start) / duration.",
  "demo.docsA.anPropDecimals": "Digits after decimal point passed to Number.prototype.toFixed (0 = integer rounding).",
  "demo.docsA.anPropSuffix": 'Text appended after the formatted digits (for example "%").',
  "demo.docsA.anPropPrefix": 'Text prepended before the formatted digits (for example "$").',
  "demo.docsA.anPropClassName":
    "Merged on the outer <span> which already has tabular-nums — tabular figures stay on by default.",
  "demo.docsA.anInhSpanOnly":
    "Renders a single inline span with no role or aria-live. Wrap in a polite live region on the host if screen reader announcements are needed, rather than announcing every frame.",
  "demo.docsA.anInhUseMotion":
    "Motion gate uses useMotionAllowed() (motion provider / reduced-motion aware), not a local prop — AnimatedNumberProps has no motionEnabled flag.",
  "demo.docsA.anBehFromRef":
    "Each tween starts from fromRef.current (the latest frame) rather than the previous target, avoiding backward jumps on rapid updates, and snaps to the exact final value.",
  "demo.docsA.anBehRafLoop":
    "Each animation frame eases progress with 1 - (1 - t)³ and schedules the next frame only while t < 1, cancelling rAF on cleanup. A zero delta skips scheduling entirely.",
  "demo.docsA.anRelStatistic": "KPI shell whose value slot is the canonical home for AnimatedNumber.",
  "demo.docsA.anRelStatCard": "Preformatted string metric card when tweened numerals are not wanted.",
  "demo.docsA.anRelMeter": "Accessible progress bar for bounded proportions alongside numeric readouts.",
  "demo.docsA.anExCurrencyTweenTitle": "Currency with fixed decimals",
  "demo.docsA.anExCurrencyTweenWhy":
    'prefix "$" and decimals={2} keep two decimal places throughout the tween; clicking the sample button changes target value from current shown frame.',
  "demo.docsA.anExPercentDurationTitle": "Custom tween duration",
  "demo.docsA.anExPercentDurationWhy":
    'duration={900} stretches the cubic ease-out while suffix="%" renders the unit outside toFixed — compare side by side with a default-speed counter.',
  "demo.docsA.etWhen":
    "Format a start timestamp as a compact h/m/s duration, ticking every second for live timers or fixed between from and to for completed spans.",
  "demo.docsA.etVarLive":
    "When to is undefined and running is true, a 1-second interval updates state so the displayed duration recomputes against Date.now() each tick.",
  "demo.docsA.etVarFixed":
    "Passing to (epoch ms or Date) fixes end to that timestamp and disables live ticking, producing deterministic markup for historical durations.",
  "demo.docsA.etVarRunning":
    "running={false} stops the interval. Without to, end evaluates to start (showing 0s); to freeze at the current elapsed time pass to={Date.now()}.",
  "demo.docsA.etVarDate":
    "from and to each accept epoch milliseconds (number) or Date instances (converted via .getTime()).",
  "demo.docsA.etPropFrom":
    "Start timestamp in epoch ms or Date. Elapsed milliseconds clamp to >= 0, so future start times never show negative durations.",
  "demo.docsA.etPropTo":
    "Fixed end timestamp. When set, live ticking stops and duration is to - from; when omitted, running mode measures against Date.now().",
  "demo.docsA.etPropRunning":
    "Controls the 1s interval when to is undefined. Setting running={false} without to yields end = start (0s duration) rather than freezing the last tick.",
  "demo.docsA.etPropClassName": "Merged on the outer span which already carries tabular-nums.",
  "demo.docsA.etInhFormatLib":
    "Formats via formatDuration(ms) from lib/format — pure function returning compact strings with literal h/m/s letters (not routed through locale catalogs).",
  "demo.docsA.etInhBareSpan":
    "Renders only a span — no aria-label, title or tooltip spelling out exact seconds. Pair with adjacent human label text for screen-reader clarity.",
  "demo.docsA.etBehFormatRules":
    'Rounds to the nearest second (min 0): hours > 0 formats as "{h}h{m}m" (omits 0m, no seconds shown), else minutes > 0 as "{m}m{s}s" (omits 0s), else "{s}s".',
  "demo.docsA.etBehIntervalCleanup":
    "The timer effect depends on live and always clears its interval on cleanup, so unmounting or setting a fixed end time stops ticking immediately.",
  "demo.docsA.etRelMeta": "Pair duration text beside timestamps and labels in a mono metadata strip.",
  "demo.docsA.etRelStat": "Wrap a duration inside a value node for large duration KPI cards.",
  "demo.docsA.etRelAn": "Numeric tween for pure numeric counters rather than h/m/s durations.",
  "demo.docsA.etExFixedDurationsTitle": "Fixed spans and second rounding",
  "demo.docsA.etExFixedDurationsWhy":
    "Pass numeric epoch ms from/to pairs: 3,723,000ms renders 1h2m (hour branch drops seconds) and 50,400ms rounds to nearest second as 50s.",
  "demo.docsA.etExDateObjectsTitle": "Date instances and non-negative clamp",
  "demo.docsA.etExDateObjectsWhy":
    "Accepts Date objects for from/to and clamps negative spans (to before from) to 0s — never emits negative durations.",
  "demo.docsA.emojiWhen":
    "Pick a system emoji in a compact searchable popover for reactions, avatar editors or mood selectors. Uses native system glyphs with no webfont or image downloads.",
  "demo.docsA.emojiVarCtrl":
    "Trigger shows children ?? value (or default glyph); selecting an emoji calls onValueChange and closes the popover, so the host must update value to change the trigger.",
  "demo.docsA.emojiVarChildren":
    "Custom content inside the default IconButton trigger replacing the emoji fallback (such as an icon or short text). Does not replace the button wrapper.",
  "demo.docsA.emojiVarLabel":
    'Accessible label and tooltip of the trigger IconButton, defaulting to t("emoji.filter") (also used as the filter field label).',
  "demo.docsA.emojiPropValue":
    "Emoji glyph shown on the trigger when children is omitted, falling back to the default smiley when empty. Does not control popover open state.",
  "demo.docsA.emojiPropOnValueChange":
    "Fires with picked emoji string when a grid cell is clicked, immediately before setOpen(false) closes the popover.",
  "demo.docsA.emojiPropChildren":
    "Custom node inside the trigger IconButton replacing the default emoji fallback. The trigger itself is always an IconButton.",
  "demo.docsA.emojiPropLabel":
    'Label passed to the trigger IconButton (default t("emoji.filter")), setting its aria-label and tooltip.',
  "demo.docsA.emojiPropClassName": "Merged on the outer relative inline-flex span wrapper via cn().",
  "demo.docsA.emojiInhPopover":
    'Panel is Popover (align="start", w-72 width) handling outside-click dismissal; the trigger sets aria-haspopup="dialog" and aria-expanded={open}.',
  "demo.docsA.emojiInhSearchBox":
    'The filter field inside the popover is SearchBox variant="panel" with onClear resetting the query and placeholder from t("emoji.search").',
  "demo.docsA.emojiBehCategories":
    "Eight categories (Smileys, Gestures, Objects, Nature, Food, Activity, Travel, Symbols) render in fixed order with localized headings above an 8-column grid of 32px emoji buttons.",
  "demo.docsA.emojiBehFilter":
    "Query is trimmed and lowercased: empty shows all categories; a category name keeps that category whole; otherwise matching emoji glyphs narrow the results.",
  "demo.docsA.emojiBehCellA11y":
    'Each emoji cell is Button variant="bare" type="button" with aria-label={emoji} and title={emoji} — each cell\'s accessible name is the emoji glyph itself.',
  "demo.docsA.emojiRelPopover": "Floating anchored panel primitive used by EmojiPicker's dropdown.",
  "demo.docsA.emojiRelSearch": "Panel filter input embedded inside the emoji popover.",
  "demo.docsA.emojiRelIconBtn": "Trigger button primitive that hosts the current emoji or custom children.",
  "demo.docsA.emojiExControlledValueTitle": "Controlled selected emoji",
  "demo.docsA.emojiExControlledValueWhy":
    "Passing controlled value plus onValueChange updates both the trigger content and an adjacent preview on every pick.",
  "demo.docsA.emojiExCustomTriggerTitle": "Custom trigger children content",
  "demo.docsA.emojiExCustomTriggerWhy":
    "children overrides what renders inside the IconButton trigger while selection still reports through onValueChange.",
  "demo.docsA.cdWhen":
    "Compare before and after text as a read-only line diff with dual line numbers and collapsed unchanged blocks. Renders plain monospace text without syntax colors.",
  "demo.docsA.cdVarFile":
    "Filename for the figcaption header. Only when truthy does the header render, showing filename on the left and a computed DiffStat (+adds / −dels) on the right.",
  "demo.docsA.cdVarContext":
    "Unchanged lines kept on each side of an edit (default 3). Unchanged runs longer than context * 2 + 1 collapse their middle into one gap row.",
  "demo.docsA.cdVarStat":
    "Standalone DiffStat export taking adds, dels and className. Renders +adds in ok green and a U+2212 minus del count in danger red in mono xs type.",
  "demo.docsA.cdPropBefore":
    'Original file/text content — line diff parts split by removing trailing newline of each part then splitting on "\\n".',
  "demo.docsA.cdPropAfter": "Updated file/text content — added and removed lines computed by line-level diff.",
  "demo.docsA.cdPropFilename":
    "Controls whether the figcaption header bar renders at all; pass filename when you want the header label and auto DiffStat.",
  "demo.docsA.cdPropContext":
    "Number of unchanged lines kept at each end of a collapsed run, with a single gap row showing the hidden-line count between them.",
  "demo.docsA.cdPropClassName": "Merged on the root <figure> shell via cn().",
  "demo.docsA.cdInhShell":
    "Root is a bordered, rounded figure on bg-code-bg in mono text, containing a horizontally scrollable table with two fixed-width line-number columns.",
  "demo.docsA.cdInhDiffStat":
    'Built-in header DiffStat counts rendered rows of kind === "add" and "del" (adds/dels unaffected by context collapsing because only "same" runs collapse).',
  "demo.docsA.cdBehLineNumbers":
    "Added rows increment only the after-number, deleted rows only the before-number, and context rows both. Gutter cells are fixed-width, non-selectable and right-aligned.",
  "demo.docsA.cdBehGapRow":
    'Collapsed gaps render a surface-2 row with a localized diff.hiddenLines message counting non-context lines. Content prefixes are "+ ", "- " and two spaces.',
  "demo.docsA.cdBehRowTints":
    "Rows tint by kind: soft green for added, soft red for deleted, muted surface for gaps and inherited ink for context. Content uses pre-wrap whitespace and break-all.",
  "demo.docsA.cdRelCodeCard":
    "CodeCard renders highlighted single-version source code blocks rather than before/after diffs.",
  "demo.docsA.cdRelMarkdown":
    "Markdown prose pipeline when diffs are embedded inside markdown documents or fenced diff blocks.",
  "demo.docsA.cdRelTable":
    "General structured table primitive when comparing tabular data rows instead of source lines.",
  "demo.docsA.cdExPatchHunksTitle": "Collapsed middle with context={1}",
  "demo.docsA.cdExPatchHunksWhy":
    "Long unchanged run between two edits collapses to one localized gap row while filename header shows computed +adds / −dels.",
  "demo.docsA.cdExNoHeaderStatTitle": "Headerless diff + separate DiffStat",
  "demo.docsA.cdExNoHeaderStatWhy":
    "Without filename, CodeDiff omits figcaption entirely — place your own summary (such as DiffStat) beside or above it.",
  "demo.docsA.htmlWhen":
    "Preview untrusted or self-contained HTML fragments inside a sandboxed iframe that blocks scripts, form submission and parent DOM access.",
  "demo.docsA.htmlVarSandbox":
    "Empty sandbox grants no allow-* permissions: scripts, forms, popups, top-level navigation and same-origin access are all blocked.",
  "demo.docsA.htmlVarSrcDoc":
    "HTML string is injected via srcDoc (never innerHTML into your document) — isolated document tree with opaque sandboxed origin.",
  "demo.docsA.htmlVarHeight":
    "Pixel height number applied as inline style, which takes precedence over height classes in className. Adjust frame height through this prop.",
  "demo.docsA.htmlVarNoCss":
    "Iframe documents do not inherit host stylesheets. Apply inline style attributes to elements inside html for fonts, spacing and colors.",
  "demo.docsA.htmlPropHtml":
    "HTML fragment or full document string assigned to the iframe srcDoc. Use inline styles inside the markup, as host CSS classes do not reach it.",
  "demo.docsA.htmlPropHeight":
    "Numeric iframe height in px applied as inline style (default 240). Content height is not measured automatically.",
  "demo.docsA.htmlPropClassName":
    "Merged via cn() on the iframe after default width, border and surface background classes. Background overrides work; height is controlled by inline style.",
  "demo.docsA.htmlPropTitle":
    'Iframe title attribute for screen readers, defaulting to localized t("htmlPreview.title"). Supply a descriptive label matching the previewed content.',
  "demo.docsA.htmlInhIframeTag":
    "Component renders a single <iframe> element directly (no wrapper div) — parent flex/grid layout treats the iframe itself as the flex item (it already has w-full).",
  "demo.docsA.htmlInhNetwork":
    'sandbox="" blocks scripts and active capabilities, not passive subresources: external img or stylesheet URLs inside html can still make network requests without host CSP.',
  "demo.docsA.htmlBehOpaqueOrigin":
    "Because sandbox omits allow-same-origin, the iframe gets an opaque origin and cannot read parent window DOM or localStorage.",
  "demo.docsA.htmlBehSrcDocVsClass":
    "App Tailwind utilities and external stylesheets do not reach inside srcDoc. Use inline style attributes within html strings to style previewed markup.",
  "demo.docsA.htmlRelDrawer": "Paper panel shell when previewed HTML belongs in a side sheet overlay.",
  "demo.docsA.htmlRelProse": "Typography-prose surface for trusted markdown rendering instead of raw sandboxed HTML.",
  "demo.docsA.htmlRelIslands": "Markdown code/HTML island blocks inside the markdown domain.",
  "demo.docsA.htmlExSandboxedFragmentTitle": "Inline-styled sandboxed fragment",
  "demo.docsA.htmlExSandboxedFragmentWhy":
    'Markup carries its own inline serif/ink styling and iframe keeps sandbox="" with an explicit accessible title and height.',
  "demo.docsA.htmlExCompactHeightTitle": "Custom pixel height",
  "demo.docsA.htmlExCompactHeightWhy":
    "height={120} sets exact inline style height — resize the box through the prop rather than Tailwind height classes.",
  "demo.docsA.mathWhen":
    "Render TeX math outside Markdown via lazy-loaded KaTeX with a plain-text fallback. Load the KaTeX stylesheet in your host; this component imports no CSS.",
  "demo.docsA.mathVarInline":
    "Inline math: renders a <span> and passes displayMode: false to katex.renderToString so formula flows inside a sentence baseline.",
  "demo.docsA.mathVarBlock":
    "Default block mode renders a figure with horizontal overflow scrolling and displayMode true for centered display equations.",
  "demo.docsA.mathVarCss":
    "Load KaTeX CSS once in your host via ensureKatexStyles() from @hezhijie0327/zjdesign/markdown or by importing katex.min.css, otherwise formula metrics break.",
  "demo.docsA.mathPropTex":
    "TeX expression without surrounding $$ delimiters (component selects display or inline mode itself). Escape backslashes properly in JavaScript string literals.",
  "demo.docsA.mathPropInline":
    "Truthy renders an inline span (displayMode false); omitted or falsy renders a block figure (displayMode true). Also keys the cache so switching modes re-renders cleanly.",
  "demo.docsA.mathPropClassName":
    "Applied to the inline span directly, or merged on the block figure which includes horizontal overflow scrolling and display-equation margin adjustments.",
  "demo.docsA.mathInhLazyKatex":
    'KaTeX loads once through a module-level cached import("katex") promise shared by all instances; until resolved, the raw TeX renders in a code node.',
  "demo.docsA.mathInhSafeHtml":
    "dangerouslySetInnerHTML receives only katex.renderToString output or a fallback string with HTML entities escaped, keeping raw TeX out of innerHTML.",
  "demo.docsA.mathBehErrors":
    "Formulas render via katex.renderToString with throwOnError: false inside try/catch, showing KaTeX's error output or falling back to a plain code node instead of throwing.",
  "demo.docsA.mathBehLoadFailure":
    "If importing KaTeX rejects, the component keeps rendering escaped TeX source in a plain code node, degrading to readable source rather than crashing.",
  "demo.docsA.mathBehStaleGuard":
    "Rendered HTML carries a cache key combining inline and tex; it applies only when the key matches current props, so a slow earlier render cannot overwrite newer input.",
  "demo.docsA.mathRelMarkdown": "Full markdown pipeline for prose containing many math blocks and rich formatting.",
  "demo.docsA.mathRelProse": "Typographic prose wrapper that pairs well around standalone math figures.",
  "demo.docsA.mathRelIslands":
    "KaTeX styles helper (ensureKatexStyles) ships from markdown entry alongside markdown blocks.",
  "demo.docsA.mathExBlockEquationTitle": "Display block equation",
  "demo.docsA.mathExBlockEquationWhy":
    "Omitting inline renders block displayMode true inside an overflow-x-auto figure that scrolls horizontally on narrow viewports instead of overflowing.",
  "demo.docsA.mathExInlineProseTitle": "Inline math in a sentence",
  "demo.docsA.mathExInlineProseWhy":
    "inline places a span with displayMode false inline with surrounding prose text on the same baseline.",
  "demo.docsA.sortWhen":
    "Reorder short lists by drag-and-drop or keyboard-accessible move buttons, using unique string ids. Not virtualized, so keep item counts modest.",
  "demo.docsA.sortVarGrip":
    "Only the leading grip handle is draggable (with grab cursor), so text and controls inside the row stay selectable and interactive.",
  "demo.docsA.sortVarButtons":
    "Each row ends with small bare ArrowUp and ArrowDown IconButtons; move-up is disabled on the first row and move-down on the last.",
  "demo.docsA.sortVarLabels":
    "Optional aria-label overrides for the move buttons ({ moveUp, moveDown }), defaulting to localized sortable.moveUp and sortable.moveDown.",
  "demo.docsA.sortPropItems":
    "Items keyed by item.id. To mirror reorders in parent state, store the id array from onOrderChange and order items by it.",
  "demo.docsA.sortPropOnOrderChange":
    "Fires after internal reorder with the NEW ordered array of item ids (strings) — not SortableItem objects and not the previous order.",
  "demo.docsA.sortPropClassName": "Merged via cn() after CARD_FLAT and DIVIDE_LIST on the root container.",
  "demo.docsA.sortPropLabels":
    "Custom aria-labels for the move-up and move-down buttons (defaulting to sortable.moveUp and sortable.moveDown). Row text is not appended to the button label.",
  "demo.docsA.sortInhSemiControlled":
    "SortableList keeps internal order initialized from items and updates it immediately on reorder, so rows move locally even if the host ignores onOrderChange.",
  "demo.docsA.sortInhHtml5Dnd":
    'Uses native HTML5 drag events (draggable rows, effectAllowed = "move"). Touch and keyboard users reorder through the accessible move buttons.',
  "demo.docsA.sortBehPropSync":
    "Internal order syncs from items only when the id sequence actually differs; content edits that keep the same order preserve internal state.",
  "demo.docsA.sortBehSplice":
    "reorder moves an item from its current index to toIdx via splice. Dropping on a row inserts at that row's index; dropping on itself exits early without calling onReorder.",
  "demo.docsA.sortBehDragVisual":
    "Dragging row applies opacity-40 with a transition; both onDrop and onDragEnd reset dragging to null so cancelled drags never leave a row dimmed.",
  "demo.docsA.sortMatSummary":
    "Flat paper list card (CARD_FLAT without shadow-card) with hairline dividers — calm surface for dense reorderable rows.",
  "demo.docsA.sortMatCard":
    "Flat card shell: rounded-card border border-line bg-surface (no shadow-card / paper-optics).",
  "demo.docsA.sortMatDivide": "divide-y divide-line/70 separators between row wrappers.",
  "demo.docsA.sortMatNote":
    "Both fragments are imported by SortableList.tsx from styles/fragments.ts; row padding px-4 py-3 is inline utility classes.",
  "demo.docsA.sortRelList": "Static row list without drag handles or move buttons.",
  "demo.docsA.sortRelDropdown": "Alternative when choosing a priority from presets rather than freely reordering rows.",
  "demo.docsA.sortRelIconBtn": "Primitive behind the row move up/down buttons.",
  "demo.docsA.sortExStagePriorityTitle": "Mirrored order state",
  "demo.docsA.sortExStagePriorityWhy":
    "Host stores ordered ids and derives items in that order, keeping parent items and internal order identical after every onOrderChange.",
  "demo.docsA.sortExLabelOverridesTitle": "Custom move button labels",
  "demo.docsA.sortExLabelOverridesWhy":
    'labels prop overrides default moveUp/moveDown aria-labels so buttons read specific domain actions ("Move step earlier") for assistive tech.',
  "demo.docsA.citeWhen":
    "Mark inline numeric sources like [n] in answers as clickable jumps, external links or muted placeholder markers, with optional hover preview cards.",
  "demo.docsA.citeVarOnClick":
    'Without asLink, renders a bare type="button" chip with localized aria-label citation.goto_source, suited to jumping to or highlighting a source row.',
  "demo.docsA.citeVarHref":
    'When onClick is omitted and href passes strict http(s) validation, renders an external BareLink (target="_blank", rel="noreferrer noopener") containing the numeral.',
  "demo.docsA.citeVarAsLink":
    "Takes effect only with onClick: renders an anchor (#cite-n) instead of a button and prevents default plus propagation, safe inside collapsible header buttons.",
  "demo.docsA.citeVarPhantom":
    "Fallback when neither onClick nor a valid http(s) href is present: a non-interactive muted span using CITE_CHIP_PHANTOM styling.",
  "demo.docsA.citePropN":
    "Source number displayed as chip content ({n}) and used in goto-source aria-label and #cite-{n} href for asLink.",
  "demo.docsA.citePropOnClick":
    "Source-jump click handler. With asLink, the trigger is a BareLink anchor whose click wrapper calls preventDefault and stopPropagation before invoking this handler.",
  "demo.docsA.citePropHref":
    "External http(s) URL used only when onClick is omitted and safeHttpUrl(href) passes. Unsafe schemes like javascript: fail validation and fall back to a non-link marker.",
  "demo.docsA.citePropPreview":
    "Optional preview data shown in a 288×180 FloatPanel on hover or focus. Passing preview.url alone does not turn the trigger into an external link.",
  "demo.docsA.citePropLabels":
    "Label overrides inside the preview card: openSource label on the source link and previewLabel on the panel.",
  "demo.docsA.citePropAsLink":
    'Renders an anchor (BareLink with href="#cite-n") even when onClick is set. Use inside fold trigger buttons to avoid invalid nested button markup.',
  "demo.docsA.citePropClassName":
    "Merged via cn() after the mode's chip fragment on the trigger element (button, link or span).",
  "demo.docsA.citeInhMarkerAttr":
    "All four trigger variants carry data-citation-marker, letting hosts query and highlight cited chips with querySelectorAll when a source row is focused.",
  "demo.docsA.citeInhHoverPass":
    "Citation forwards onMouseEnter, onMouseLeave, onFocus and onBlur, composing them after internal preview open/closeSoon handlers so both run.",
  "demo.docsA.citeInhFloatPanel":
    "Hover or focus previews render a 288×180 FloatPanel with Favicon, BareLink and snippet; preview.url also passes safeHttpUrl before becoming a link.",
  "demo.docsA.citeBehSafeUrl":
    "External links pass safeHttpUrl (http/https only). preview.url is used only when href is undefined; otherwise unsafe or missing URLs render a non-link marker.",
  "demo.docsA.citeBehAsLinkStop":
    "With onClick and asLink, the link points to #cite-n and its click wrapper calls preventDefault and stopPropagation before your handler, so enclosing cards or toggles never fire.",
  "demo.docsA.citeBehPreviewEvents":
    "When preview is set, mouseEnter and focus open a 288×180 floating panel via float.openPanel while mouseLeave and blur call float.closeSoon, giving keyboard users equal access.",
  "demo.docsA.citeMatSummary":
    "Compact 16px-high inline badges anchored to the text baseline: accent-soft with accent text for interactive citations, muted surface-2 for non-link placeholders.",
  "demo.docsA.citeMatChip":
    "Base skin for interactive and link markers: a 16px-tall rounded accent-soft pill with small medium accent text sitting on the text baseline.",
  "demo.docsA.citeMatHover":
    "Interactive hover state adds small horizontal margin (mx-0.5), pointer cursor, color transition and hover accent color.",
  "demo.docsA.citeMatPhantom":
    "Placeholder marker skin uses a muted surface-2 background with secondary ink text, omitting accent color and pointer cursor.",
  "demo.docsA.citeMatNote": "All three fragments are imported by Citation.tsx from styles/fragments.ts.",
  "demo.docsA.citeRelMarkdown": "Citation markers commonly appear inline inside markdown answer bodies.",
  "demo.docsA.citeRelPopover": "Popover surface used by Citation's hover/focus preview cards (via FloatPanel family).",
  "demo.docsA.citeRelFavicon":
    "Favicon renders the site mark inside Citation's preview card (with Tor/globe fallback).",
  "demo.docsA.citeRelChatKit": "Complete chat surfaces combining answers, sources and action footers.",
  "demo.docsA.citeExTriggerModesTitle": "Jump, external link and phantom",
  "demo.docsA.citeExTriggerModesWhy":
    "Side by side in prose: clickable onClick chip with counter, safe external href link opening in a new tab, and muted non-clickable phantom span.",
  "demo.docsA.citeExFoldAsLinkTitle": "asLink inside a fold Button",
  "demo.docsA.citeExFoldAsLinkWhy":
    "Citation renders an anchor instead of a nested button inside the header Button, and stops click propagation so folding does not toggle.",
  "demo.docsA.fuWhen":
    "Suggest clickable next questions below AI answers as a chip wall for chat starters or a hairline list for related reading.",
  "demo.docsA.fuVarChips":
    "Default wrapping chip wall of outline-style SuggestionChip buttons with leading question icons. Uses the same header as list when title is non-empty.",
  "demo.docsA.fuVarList":
    "Hairline-separated question rows with a leading arrow icon that tints accent on hover. Shares the exact header skin with chips; only body geometry differs.",
  "demo.docsA.fuVarTitle":
    'Shared header label rendered beside the icon as an h3 in both variants and set as section aria-label. Omit or pass "" to hide header and top margin.',
  "demo.docsA.fuPropQuestions":
    "Question strings to suggest. Returns null (no wrapper element) when empty. Keep strings unique, since both layouts key rows by the question text.",
  "demo.docsA.fuPropOnPick":
    "Required pick callback receiving the picked question string AND its 0-based index in questions.",
  "demo.docsA.fuPropVariant":
    'Body layout variant: "chips" renders a wrapping chip wall and "list" renders hairline rows. Header skin stays shared; omit title or pass "" to hide it in either variant.',
  "demo.docsA.fuPropTitle":
    'Optional shared header title rendered as an h3 beside the icon in both variants and used as section aria-label. Omit or pass "" to hide header and top margin.',
  "demo.docsA.fuPropIcon":
    "Custom header icon replacing the default Repeat2 glyph whenever title is non-empty, in both chips and list variants. Provide size classes on your icon.",
  "demo.docsA.fuPropDisabled":
    "Disables every suggestion button: list rows block pointer events and dim, while chips forward disabled to the underlying SuggestionChip button.",
  "demo.docsA.fuPropClassName":
    "Merged via cn() on the outer section in both variants. Body content sits inside an inner container with mt-3 spacing when a title renders.",
  "demo.docsA.fuInhSuggestionChip":
    "Chips variant renders SuggestionChip: an outline pill bare Button with a leading decorative question icon (aria-hidden) and transparent resting background.",
  "demo.docsA.fuInhFixedH3":
    "Header title always uses an h3 tag in both variants (no level prop, omitted when title is empty). Check page outline so h3 nests logically under your section h2.",
  "demo.docsA.fuBehListRows":
    "Each list question renders a top hairline above a left-aligned Button with a native title tooltip, and a final hairline closes the bottom of the list.",
  "demo.docsA.fuBehListHover":
    'List rows render the question with dir="auto" and single-line ellipsis beside a leading arrow icon; both text and icon shift to accent color on row hover.',
  "demo.docsA.fuRelCitation": "Inline source markers cited inside answers above follow-up suggestions.",
  "demo.docsA.fuRelChatKit": "Full chat kit primitives including prompt starters for empty states.",
  "demo.docsA.fuRelTag": "Static label chips when items are metadata tags rather than clickable question prompts.",
  "demo.docsA.fuExAskNextChipsTitle": "Default chips ask-next wall",
  "demo.docsA.fuExAskNextChipsWhy":
    "Omits variant to use the default chips layout and records both question and index on pick — accessible feedback below the wall.",
  "demo.docsA.fuExRelatedListTitle": "Related-questions list with title",
  "demo.docsA.fuExRelatedListWhy":
    'variant="list" with string title wires section aria-label, Repeat2 header icon and hairline-separated full-width rows.',
  "demo.docsA.ccWhen":
    "Render syntax-highlighted code fences and snippets from @hezhijie0327/zjdesign/markdown with stable shell geometry. Absorbs the retired Highlighter component.",
  "demo.docsA.ccVarLang":
    'Language tag from the code fence (default ""), matched case-insensitively against CODE_LANGS. "text" and empty strings render plain without Shiki.',
  "demo.docsA.ccVarNoHighlight":
    "For open streaming fences: highlight={false} renders plain pre/code with identical shell geometry while Shiki preloads in the background, avoiding layout jumps.",
  "demo.docsA.ccVarFilename":
    'Overrides the header left label (defaults to normalized lang or "text"). Unlike CodeDiff, CodeCard\'s header bar always renders.',
  "demo.docsA.ccVarWrap":
    "wrap soft-wraps long code lines instead of horizontal scrolling; noCopy hides the header CopyButton for read-only reference snippets.",
  "demo.docsA.ccPropCode":
    "Raw source text rendered inside the card (no surrounding fence markers). Also the exact string passed to the header CopyButton.",
  "demo.docsA.ccPropLang":
    'Language tag (default ""), lowercased for matching. Highlighting runs only when it is in CODE_LANGS and is neither "text" nor empty.',
  "demo.docsA.ccPropHighlight":
    "When true (default), renders Shiki HTML once ready for supported languages. Pass false to keep plain pre/code markup with stable geometry (for example open streaming fences).",
  "demo.docsA.ccPropFilename":
    'Header left label, defaulting to the normalized language tag (or "text"). Truncates on overflow and keeps filename in the native title.',
  "demo.docsA.ccPropNoCopy":
    "When true omits header CopyButton completely (useful inside surfaces that provide their own copy action).",
  "demo.docsA.ccPropWrap":
    "Soft-wraps long lines instead of scrolling horizontally, applying pre-wrap whitespace and anywhere wrapping to pre, code and highlighted line elements.",
  "demo.docsA.ccPropClassName":
    "Merged on the root code-card container after default border, rounded card and background classes. Includes my-3 vertical margin by default; pass my-0 to remove it.",
  "demo.docsA.ccInhSharedHighlighter":
    "Highlighting subscribes via useSyncExternalStore to one module-shared highlighter store (with an SSR snapshot) and memoizes output by lang and code.",
  "demo.docsA.ccInhSubpath":
    "CodeCard, CODE_LANGS and ensureKatexStyles are exported from @hezhijie0327/zjdesign/markdown. Import them from that subpath as shown in the examples.",
  "demo.docsA.ccBehPlainPreFallback":
    "Until highlighted HTML is ready (initial load, highlight={false} or unsupported language), CodeCard synchronously renders plain pre/code with identical shell geometry.",
  "demo.docsA.ccBehShikiEffect":
    "Preloads the Shiki highlighter via createCodeHighlighter() in an effect only when the language is supported, so plain text skips the download.",
  "demo.docsA.ccBehCopyLabel":
    "Header copy action is a small CopyButton bound to code with built-in i18n labels (copy.code and copy.copied) and icon feedback.",
  "demo.docsA.ccRelIslands": "Markdown code-fence island mounting that renders CodeCard inside Markdown documents.",
  "demo.docsA.ccRelStream":
    "Streaming block cache and open-fence handling that keeps CodeCard highlight={false} until fence close.",
  "demo.docsA.ccRelStreamdown": "Streaming markdown renderer for chat answers containing code blocks.",
  "demo.docsA.ccExStreamOpenFenceTitle": "Open streaming fence (highlight=false)",
  "demo.docsA.ccExStreamOpenFenceWhy":
    "highlight={false} renders deterministic plain <pre> inside the full header/padding shell — ideal while a model is still typing inside a code fence.",
  "demo.docsA.ccExPlainNoCopyTitle": "Plain text read-only block",
  "demo.docsA.ccExPlainNoCopyWhy":
    'lang="text" bypasses Shiki entirely while noCopy hides the header copy action; header still labels the block "text" (or filename when given).',
  "demo.docsA.esWhen":
    "Show no-data, empty-filter, error recovery or progress states with a clear action slot. Replaces the retired Result component.",
  "demo.docsA.esVarHead":
    "Optional centered header stack (icon disc, mono eyebrow, serif title, muted line). Each part renders only when its prop is truthy, so empty headings are skipped.",
  "demo.docsA.esVarAction":
    "action is the centered action slot for buttons or links below the hairline; hint is a smaller muted text line beneath the action block.",
  "demo.docsA.esVarBare":
    "Drops the CARD shell, max-width and vertical padding, rendering a plain centered div (with className) for scenes that already sit on a frame.",
  "demo.docsA.esVarProgress":
    "Optional progress object (label, done, total, plus optional cancelLabel and onCancel) rendered below the action slot with a Meter bar.",
  "demo.docsA.esPropIcon":
    "Top glyph placed inside an aria-hidden 56px soft icon disc. React elements are cloned with size-7 shrink-0 merged into their existing className.",
  "demo.docsA.esPropEyebrow": "Uppercase tracked mono eyebrow line above title — uses EYEBROW fragment with mt-3.",
  "demo.docsA.esPropTitle":
    "Heading content rendered only when truthy. heading selects h1 (text-3xl to sm:text-4xl) or h2 (text-xl); default is h2.",
  "demo.docsA.esPropLine":
    "One muted description line directly under the title in text-sm text-ink-2 (mt-1.5 when title/icon/eyebrow present).",
  "demo.docsA.esPropChildren":
    "Optional supporting content rendered between the hairline and action slot in a centered text column (max-w-md, secondary ink, mt-3).",
  "demo.docsA.esPropAction":
    "Primary action slot rendered in a centered wrapping row with mt-5 and gap-2. Place Button elements or button-styled links here.",
  "demo.docsA.esPropHint":
    "Tertiary quiet hint line rendered below the action or progress block in control-size muted text with mt-3 spacing.",
  "demo.docsA.esPropProgress":
    'Optional progress config: label line, Meter bar (or a zero-value role="progressbar" bar when total <= 0) and a ghost Cancel button rendered only when both cancelLabel and onCancel are set.',
  "demo.docsA.esPropHeading":
    'Semantic heading tag for title ("h1" or "h2", default "h2"). Use "h1" only when the empty state owns the page\'s primary heading.',
  "demo.docsA.esPropId": "DOM id on the Heading element — anchor target when outer section uses aria-labelledby.",
  "demo.docsA.esPropBare":
    "When false (default), wraps content in a CARD box capped at max-w-lg (32rem) with generous padding; when true, renders a plain centered div with no max-width.",
  "demo.docsA.esPropClassName":
    "Merged on outer wrapper (card div or bare div via cn()) — e.g. override max-w-lg or px-6 py-10 on card shell.",
  "demo.docsA.esInhNoPropsSpread":
    'EmptyStateProps is a closed interface without native div or role pass-through. Add role="status" or aria-live on a parent wrapper when live announcements are required.',
  "demo.docsA.esInhMeterTotalZero":
    'When progress.total <= 0, EmptyState renders a manual role="progressbar" div with aria-valuemin, aria-valuemax and aria-valuenow all 0 instead of Meter.',
  "demo.docsA.esBehIconClone":
    "When icon is a custom component or svg element, cloneElement merges size-7 shrink-0 with its existing className; string-tag elements other than svg render unchanged.",
  "demo.docsA.esBehOrder":
    "Body stack order: icon disc, eyebrow, heading, hairline, children, action, progress block and hint, each with fixed vertical rhythm. One primary action keeps the rhythm clean.",
  "demo.docsA.esMatSummary":
    "Opaque paper surface (CARD with paper-optics) paired with a warm accent-soft icon disc for calm, readable empty states.",
  "demo.docsA.esMatCard":
    "Outer default shell fragment plus mx-auto max-w-lg px-6 py-10 text-center (card max width capped at 32rem).",
  "demo.docsA.esMatIcon":
    "Icon disc recipe (rounded-full bg-accent-soft text-accent) sized size-14 mx-auto so glyph sits centered on soft amber.",
  "demo.docsA.esMatType":
    "Typography fragments: CARD_TITLE on h1/h2, EYEBROW on eyebrow line and META on the progress label line.",
  "demo.docsA.esMatNote": "All five fragment constants are imported by EmptyState.tsx from styles/fragments.ts.",
  "demo.docsA.esRelCanonical": "Canonical home route covering EmptyState alongside SectionHeading.",
  "demo.docsA.esRelSkeleton":
    "Use Skeleton during initial loading — EmptyState is for loaded-but-empty or terminal states, not loading spinners.",
  "demo.docsA.esRelButton": "Primary/ghost buttons placed in EmptyState's single action and progress cancel slots.",
  "demo.docsA.esExRecoveryActionTitle": "Recovery state with one action",
  "demo.docsA.esExRecoveryActionWhy":
    "Default card shell with icon disc, title, line and a single primary action Button that updates a retry status line.",
  "demo.docsA.esExBareProgressTitle": "Bare shell with import progress",
  "demo.docsA.esExBareProgressWhy":
    "bare drops card chrome inside a custom framed panel while progress shows Meter bar and a working cancel strip.",
  "demo.docsA.dlWhen":
    "Download files as a real anchor with the browser's native download flow, for exports, reports or blobs. Use Button when the action runs code instead.",
  "demo.docsA.dlVarPrimary":
    "Amber stamp face: maps to BTN_PRIMARY fragment (h-10 pill, bg-accent-strong, ink-stamp satin crest and PRESS active motion).",
  "demo.docsA.dlVarOutline":
    'Default face (size defaults to "outline"): maps to BTN_OUTLINE fragment — outline pill with PRESS motion.',
  "demo.docsA.dlVarSolid":
    "Compact amber stamp face: chip-sized pill geometry with primary's ink-stamp crest and lift/press physics (lifts on hover rather than darkening).",
  "demo.docsA.dlVarSizeVsVar":
    'size is a legacy face alias ("solid", "outline" or "primary", default "outline"), not pixel height. variant overrides it via face = variant ?? size; prefer variant in new code.',
  "demo.docsA.dlPropHref":
    "Download URL (relative, absolute, data: or blob:) placed on the anchor href. Cross-origin filename overrides depend on browser rules and the server's Content-Disposition header.",
  "demo.docsA.dlPropSize":
    'Legacy face selector (default "outline") — kept for existing callers; overridden by variant when variant is defined.',
  "demo.docsA.dlPropVariant":
    "Explicit face alias resolved as face = variant ?? size: primary uses the h-10 amber stamp, solid a compact stamp with the same lift/press physics, and other values BTN_OUTLINE.",
  "demo.docsA.dlPropClassName":
    "Merged via cn() after the resolved skin fragment on the <a> element — can override padding, font or width utilities.",
  "demo.docsA.dlPropChildren":
    "Label content after the built-in leading Download icon (icon is always rendered first inside the anchor).",
  "demo.docsA.dlInhAnchorProps":
    'DownloadButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">: target, rel, aria-label, title, download filename and data-* attributes pass through.',
  "demo.docsA.dlInhSpreadAfter":
    '{...props} spreads after download on the anchor, so download="report.csv" overrides the bare attribute with a filename. href, className and children are destructured first.',
  "demo.docsA.dlInhForwardRef":
    "Uses React.forwardRef<HTMLAnchorElement, DownloadButtonProps> to expose the underlying anchor element via ref (unlike Favicon or Tag).",
  "demo.docsA.dlBehIcon":
    "A fixed 16px Download glyph (aria-hidden) always renders before children. There is no icon prop to swap or resize it.",
  "demo.docsA.dlBehBrowserNative":
    "Download relies on native browser anchor handling with no internal fetch, blob conversion or toast. For fetch-then-save flows, build a blob URL in your host.",
  "demo.docsA.dlMatSummary":
    "Three faces of one anchor action: quiet outline paper pill (BTN_OUTLINE), full-height amber stamp (BTN_PRIMARY), and compact amber stamp (SOLID_STAMP with chip geometry and primary physics).",
  "demo.docsA.dlMatPrimary": "Primary amber stamp skin (also uses ink-stamp crest and PRESS scale inside fragment).",
  "demo.docsA.dlMatOutline": "Default outline button skin for quiet export links.",
  "demo.docsA.dlMatSolid":
    "SOLID_STAMP pairs chip-sized padding and type with BTN_PRIMARY's ink-stamp crest, hover lift and active press, so compact solid lifts rather than darkening on hover.",
  "demo.docsA.dlMatNote":
    "DownloadButton imports BTN_OUTLINE, BTN_PRIMARY and PRESS from styles/fragments.ts; SOLID_STAMP combines chip geometry with primary's stamp and press classes locally.",
  "demo.docsA.dlRelButton":
    "For in-app commands (save, submit, open dialog) that trigger JS handlers instead of URL downloads.",
  "demo.docsA.dlRelExport": "Code/export surfaces where copy and download actions sit together.",
  "demo.docsA.dlRelCopy": "Sibling action for copying text content instead of saving a file.",
  "demo.docsA.dlExExportFacesTitle": "Three faces and named file download",
  "demo.docsA.dlExExportFacesWhy":
    'Primary, outline and solid DownloadButtons on data: URLs with explicit download="...csv" attribute override via anchor props.',
  "demo.docsA.dlExVariantPrecedenceTitle": "variant wins over legacy size",
  "demo.docsA.dlExVariantPrecedenceWhy":
    'Passing size="solid" variant="outline" proves face = variant ?? size picks BTN_OUTLINE — migrate legacy size callers to variant.',
  "demo.docsA.comboWhen":
    'Type into a native input with role="combobox" to pick from suggestions passed via the suggestions callback, or free text. onValueChange fires on commit, not per keystroke.',
  "demo.docsA.comboVarSugg":
    "Type-ahead mode calls suggestions(text) and renders the returned list without further filtering. Pass either options or suggestions; suggestions takes precedence.",
  "demo.docsA.comboVarOptions":
    "Static mode (omit suggestions): with non-empty input text, Combobox filters options case-insensitively by label (or value when label is not a string).",
  "demo.docsA.comboVarFree":
    "When allowFreeText is true, blurring outside the component commits non-empty trimmed draft text; otherwise uncommitted text is discarded on blur.",
  "demo.docsA.comboVarCache":
    "Caches labels of options and suggestions seen so far, so a committed value keeps displaying its label even after suggestions(text) drops that option.",
  "demo.docsA.comboPropLabel":
    'Sets aria-label on the native input[role="combobox"] and on the portaled role="listbox" container.',
  "demo.docsA.comboPropOptions":
    "Static option list (omit when suggestions drives the list). Also seeds the label cache.",
  "demo.docsA.comboPropSuggestions":
    "Called during render with the current input text (not the committed value). Return pre-filtered options, which render in the given order.",
  "demo.docsA.comboPropValue":
    "Controlled committed value (current = value ?? inner). External value changes clear draft text and active index; display resolves the cached label for current.",
  "demo.docsA.comboPropDefaultValue": 'Initial uncontrolled committed value (inner useState(defaultValue ?? "")).',
  "demo.docsA.comboPropOnValueChange":
    "Fires only inside commit: option click, Enter selection, or allowFreeText blur commit — not on each keystroke. Use SearchBox for per-keystroke query updates.",
  "demo.docsA.comboPropAllowFreeText":
    "Allows committing trimmed free text typed by user on blur (false/omitted discards uncommitted typing on blur).",
  "demo.docsA.comboPropOnPick":
    "Extra callback run inside commit right after onValueChange. Fires on both option selection and allowFreeText blur commits.",
  "demo.docsA.comboPropPlaceholder": "Native placeholder attribute on the input.",
  "demo.docsA.comboPropDisabled":
    "Sets native disabled on input, opacity-40 shell class, and blocks focus open / keyboard handlers.",
  "demo.docsA.comboPropInvalid":
    "Applies INPUT_INVALID + focus:border-danger focus:ring-2 focus:ring-danger/20 and aria-invalid=true on input.",
  "demo.docsA.comboPropId":
    'DOM id of the native input (defaults to useId); the listbox id is derived by appending "-listbox". Pass to htmlFor on Field or label for click-to-focus.',
  "demo.docsA.comboPropClassName": 'Merged on outer span wrapper cn("relative inline-flex w-full", className).',
  "demo.docsA.comboInhNativeInput":
    'Uses a native input[type="text"] with role="combobox", aria-autocomplete="list" and aria-haspopup="listbox", one of the package\'s approved native APG combobox inputs.',
  "demo.docsA.comboInhPopover":
    'Listbox renders inside Popover (variant="strong", align="start", matchAnchorWidth, max height 16rem) with role="listbox" and bare role="option" Button rows.',
  "demo.docsA.comboBehKeyboard":
    "IME-safe keys: ArrowDown opens and advances to the last item without wrapping, ArrowUp retreats to -1, Enter picks active or first option, Escape closes and clears text.",
  "demo.docsA.comboBehAriaExpanded":
    "aria-expanded, aria-controls and Popover open all require open && filtered.length > 0, so empty results never open a listbox. Options prevent blur on mouseDown.",
  "demo.docsA.comboBehFreeBlur":
    "Blur within the component or listbox is ignored. Otherwise non-empty trimmed text commits when allowFreeText is set (no refocus); otherwise the draft clears and the menu closes.",
  "demo.docsA.comboMatSummary":
    "INPUT recessed field-optics h-10 native input paired with a strong glass Popover menu of MENU_ROW options.",
  "demo.docsA.comboMatInput":
    "INPUT h-10 w-full plus INPUT_IDLE (or INPUT_INVALID danger focus ring when invalid) and opacity-40 when disabled.",
  "demo.docsA.comboMatRow":
    "Each option row uses MENU_ROW with active highlight bg-accent-soft text-accent (vs Dropdown's bg-surface-2/60).",
  "demo.docsA.comboMatNote": "All four fragments are imported directly by Combobox.tsx from styles/fragments.ts.",
  "demo.docsA.comboRelCombobox": "Canonical Combobox page for static options-driven selection.",
  "demo.docsA.comboRelDropdown": "Button-triggered picker when the user should choose only from existing options.",
  "demo.docsA.comboRelSearch":
    "Per-keystroke onChange string callback with submit and suggestion popover (TipTap based).",
  "demo.docsA.comboRelSelect": "Form select field without free-text typing.",
  "demo.docsA.comboExTypeaheadDirectoryTitle": "Type-ahead suggestions and commit",
  "demo.docsA.comboExTypeaheadDirectoryWhy":
    "suggestions filters a name pool per keystroke while onValueChange/onPick fire only when a row is picked — input display shows committed label.",
  "demo.docsA.comboExFreeTextCommitTitle": "Free text commit on blur",
  "demo.docsA.comboExFreeTextCommitWhy":
    "allowFreeText commits trimmed typed text on blur outside the control via onValueChange, alongside static options.",
  "demo.docsA.ceWhen":
    "Edit plain-text code in a lightweight textarea with optional line numbers. No syntax coloring: use CodeCard for highlighted output or TipTapEditor for rich text.",
  "demo.docsA.ceVarLine":
    "Renders an aria-hidden w-11 gutter column with 1..N line numbers synced to textarea scrollTop via translateY transform.",
  "demo.docsA.ceVarLang":
    "Optional top header bar showing lang inside a CODE_CHIP badge — header omitted entirely when lang is falsy.",
  "demo.docsA.ceVarMinH":
    "Inline style minHeight override in CSS length units — when omitted textarea still has default min-h-40 (10rem) utility class.",
  "demo.docsA.ceVarCtrl":
    'Controlled when value !== undefined (internal draft ignored); otherwise uncontrolled from defaultValue ?? "". onChange always emits a string.',
  "demo.docsA.cePropLabel": "Applied to aria-label on the native <textarea> — always give a descriptive field label.",
  "demo.docsA.cePropValue":
    "Controlled text buffer (current = value ?? inner). Pass together with onChange for controlled editing.",
  "demo.docsA.cePropDefaultValue":
    'Initial text for uncontrolled mode, stored as defaultValue ?? "" in internal state to seed the textarea value.',
  "demo.docsA.cePropOnChange":
    "Called with event.target.value string on every edit; internal setInner runs too when value prop is undefined.",
  "demo.docsA.cePropLang":
    "Label text inside top-left CODE_CHIP header bar — purely visual label, does not enable syntax highlighting.",
  "demo.docsA.cePropLineNumbers":
    'Truthy mounts the line-number gutter with line count (current || "\\n").split("\\n").length (current = value ?? inner), so empty text still shows line 1.',
  "demo.docsA.cePropMinHeight":
    "Inline CSS minHeight style string when set (overrides min-h-40 utility via inline style precedence).",
  "demo.docsA.cePropDisabled": "Sets native disabled attribute on textarea.",
  "demo.docsA.cePropClassName":
    "Merged via cn() on the outer wrapper (rounded bordered card on bg-code-bg with a focus-within border highlight) after default classes.",
  "demo.docsA.cePropRef":
    "React 19 ref composed with the internal textarea ref, supporting both callback refs and mutable ref objects.",
  "demo.docsA.ceInhNativeTextarea":
    'CodeEditor is one of the package\'s registered native textarea wrappers: a raw monospace editing buffer with spellCheck={false} and wrap="off".',
  "demo.docsA.ceInhTabKey":
    "No custom Tab-to-insert-spaces handler is wired in CodeEditor — pressing Tab in the textarea moves focus per native browser behavior (unlike full code IDEs).",
  "demo.docsA.ceBehScrollSync":
    "Textarea onScroll directly updates the inner gutter transform to translateY(-scrollTop) without triggering React renders; the outer gutter clips overflow.",
  "demo.docsA.ceBehGutterBox":
    "Line-number gutter uses a fixed-width non-selectable box with a right hairline and text-xs leading-6 mono text, matching the textarea line height for row alignment.",
  "demo.docsA.ceMatSummary":
    "Dark-compatible code ground (bg-code-bg, text-code-fg tokens that adapt to theme tier) with hairline borders — flat recessed code box.",
  "demo.docsA.ceMatChip":
    "Language chip fragment in the optional header: rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-ink-2.",
  "demo.docsA.ceMatNote":
    "CODE_CHIP is the single fragment imported by CodeEditor.tsx; textarea and gutter typography use inline font-mono utilities.",
  "demo.docsA.ceRelSearch": "TipTap-based text/search field when rich serialization or single-line submit matters.",
  "demo.docsA.ceRelTextarea": "General form textarea with field label/form ergonomics instead of mono code gutter.",
  "demo.docsA.ceRelCodeCard": "Read-only syntax-highlighted CodeCard output blocks.",
  "demo.docsA.ceExControlledGutterTitle": "Controlled buffer with gutter",
  "demo.docsA.ceExControlledGutterWhy":
    "Controlled value/onChange with lineNumbers and lang chip — typing updates both buffer and external line count readout.",
  "demo.docsA.ceExSqlUncontrolledTitle": "Uncontrolled SQL buffer",
  "demo.docsA.ceExSqlUncontrolledWhy":
    'defaultValue with lang="sql" and custom minHeight demonstrates uncontrolled state (value omitted) and CSS minHeight inline style.',
  "demo.docsA.isWhen":
    "Pick a cover or avatar from preset image tiles or an optional file upload, returning a URL or object URL, with clear-to-null support. For plain uploads use Upload.",
  "demo.docsA.isVarOptions":
    "Fixed array of image URL strings rendered as 64px size-16 radio tiles with <Image> thumbnails; upload tile always appears after them.",
  "demo.docsA.isVarUpload":
    "Dashed upload button opens a hidden image file input; the chosen file becomes a URL.createObjectURL blob URL passed to onValueChange.",
  "demo.docsA.isVarClear":
    "Appears ONLY when current value is non-empty — clicking calls pick(null) which reports onValueChange(null) (null, not undefined).",
  "demo.docsA.isPropLabel":
    'aria-label of the root role="radiogroup", and fallback aria-label and tooltip of the upload button (default t("imageselect.upload")).',
  "demo.docsA.isPropValue":
    "Controlled image URL (effective value is value ?? inner). In controlled mode pick() does not mutate internal state; update value in onValueChange.",
  "demo.docsA.isPropDefaultValue": "Initial uncontrolled image URL (inner useState(defaultValue)).",
  "demo.docsA.isPropOnValueChange":
    "Fires with chosen src string on tile pick/upload, or null on clear — signature is string | null (handle both).",
  "demo.docsA.isPropOptions":
    "Preset image URLs in order, keyed by src so URLs must be unique. Omit or pass [] for upload-only mode (the upload tile still renders).",
  "demo.docsA.isPropDisabled":
    "Disables option buttons, upload button, file input and clear IconButton and makes pick() early-return; upload/clear visuals dim.",
  "demo.docsA.isPropClassName":
    'Merged via cn() onto the outer role="radiogroup" flex-wrap container after default gap spacing classes.',
  "demo.docsA.isInhImageAtom":
    'Tiles render the package Image atom (alt="", fade={false}) inside a bare Button, so failed preset URLs fall back cleanly inside the tile without breaking layout.',
  "demo.docsA.isInhFileInput":
    "Hidden sr-only file input resets its value after reading files[0] so picking the same file twice re-fires onChange; the upload button triggers fileRef.click().",
  "demo.docsA.isBehRadioKeys":
    "Arrow keys wrap modulo option count and Home/End jump to the first or last tile; each move also calls pick(src) to select and focuses the target radio with roving tabIndex.",
  "demo.docsA.isBehObjectUrls":
    "Picked files use URL.createObjectURL without internal revocation. Hosts that upload large images repeatedly should revoke unused object URLs when replacing or unmounting.",
  "demo.docsA.isRelUpload": "Dedicated file upload dropzone/control for general files without preset image tiles.",
  "demo.docsA.isRelInput": "URL text entry alternative when users paste image links manually.",
  "demo.docsA.isRelImage": "Underlying Image atom handling thumbnails and failure fallbacks in preset tiles.",
  "demo.docsA.isExPresetMarksTitle": "Controlled preset cover picker",
  "demo.docsA.isExPresetMarksWhy":
    "Local preset SVG URLs drive controlled value with onValueChange; selected tile gets accent ring and arrow keys rove focus.",
  "demo.docsA.isExDefaultClearTitle": "Uncontrolled default and clear",
  "demo.docsA.isExDefaultClearWhy":
    "defaultValue pre-selects a tile without value prop; clear button removes selection and reports null via onValueChange.",
  "demo.docsA.bgWhen":
    "Visually join related buttons into one shared strip or pill shell, such as toolbar icon groups. Selection state stays on child Button or IconButton props.",
  "demo.docsA.bgVarJoined":
    "Default resolved variant: fuses children into one shell on GROUP_SHELL, removing child borders, shadows and side radii so only first-start and last-end corners round.",
  "demo.docsA.bgVarDivided":
    "GROUP_SHELL hairline pill with divide-x divide-line/70 and [&>*]:px-0.5 — keeps child IconButton circles round (use for icon clusters).",
  "demo.docsA.bgVarBare":
    "Plain inline-flex items-center gap-2 row with NO GROUP_SHELL frame — simple spacing group of buttons.",
  "demo.docsA.bgVarLegacy":
    'Legacy joined prop maps joined === false to "bare" and otherwise "joined". Explicit variant takes precedence via variant ?? (joined === false ? "bare" : "joined").',
  "demo.docsA.bgPropChildren":
    "Child buttons (such as Button or IconButton) laid out per the resolved variant. Props are not injected via cloneElement; children keep their own props and classes.",
  "demo.docsA.bgPropVariant":
    'Visual variant resolved as variant ?? (joined === false ? "bare" : "joined"), so omitting variant resolves to "joined" despite undefined default.',
  "demo.docsA.bgPropJoined": 'Legacy boolean alias — prefer variant="joined" | "divided" | "bare" in new code.',
  "demo.docsA.bgPropClassName":
    "Merged on the inner variant container div via cn() (outer className also receives GROUP_SHELL or bare flex classes).",
  "demo.docsA.bgInhNoRole":
    'Renders a plain div without role="group" or roving tabindex; each child Button or IconButton keeps native semantics and its own tab stop. Add group labelling on a wrapper if needed.',
  "demo.docsA.bgInhChildSelectors":
    "Joined variant styles direct children via arbitrary selectors (rounded-none, border-0, shadow-none, end-only outer radii), so extra wrapper divs around buttons receive those styles.",
  "demo.docsA.bgBehResolutionOrder":
    'Variant resolves as variant ?? (joined === false ? "bare" : "joined"): explicit variant wins over joined, so variant="divided" with joined={false} still renders divided.',
  "demo.docsA.bgBehDivRule":
    "Divided mode draws hairlines via divide utilities on the wrapper and skips child radius flattening, so child IconButtons keep their circular shape.",
  "demo.docsA.bgMatSummary":
    "joined and divided ride GROUP_SHELL — a rounded-full bordered bg-surface hairline pill with p-0.5 and shadow-card; bare uses no shell.",
  "demo.docsA.bgMatShell": "Shell fragment: rounded-full border border-line bg-surface p-0.5 shadow-card.",
  "demo.docsA.bgMatNote":
    "GROUP_SHELL is imported by ButtonGroup.tsx from styles/fragments.ts; bare variant uses inline flex gap-2 classes only.",
  "demo.docsA.bgRelButton": "Pill action buttons composed inside joined or bare groups.",
  "demo.docsA.bgRelIconBtn": 'Circular icon buttons — pair with variant="divided" to preserve circles.',
  "demo.docsA.bgRelSegmented":
    "Use Segmented instead when buttons represent one mutually exclusive selected value (role=radiogroup + aria-checked).",
  "demo.docsA.bgExToolbarIconsTitle": "Divided icon toolbar cluster",
  "demo.docsA.bgExToolbarIconsWhy":
    'variant="divided" holds three round IconButtons inside one GROUP_SHELL with hairline dividers — each icon button needs label.',
  "demo.docsA.bgExJoinedPillsTitle": "Joined pill action strip",
  "demo.docsA.bgExJoinedPillsWhy":
    "Omitting variant resolves to joined and flattens child Button side radii — active child tracked by host state classes.",
  "demo.docsA.carWhen":
    "Show full-width horizontal slides with native scroll snap and optional overlay prev/next arrows, for featured cards or galleries.",
  "demo.docsA.carVarSlides":
    "Array of ReactNode slides — each is wrapped in a cell forced to w-full shrink-0 snap-center (one slide per viewport cell).",
  "demo.docsA.carVarArrows":
    "Optional overlay prev/next controls render as 32px paper IconButton discs with border and shadow at vertically centered start and end edges.",
  "demo.docsA.carVarNoArrows":
    "Arrows are omitted when noArrows is truthy OR slides.length < 2 — single-slide carousels never render disabled arrow pair.",
  "demo.docsA.carPropSlides":
    "Slide nodes rendered in order inside keyed wrapper divs (key={i}); length also determines end-of-deck arrow disabled state.",
  "demo.docsA.carPropLabel":
    'Accessible name on the outer role="region" carousel container. Describe what the carousel contains.',
  "demo.docsA.carPropNoArrows":
    "Swipe/scroll-only mode: hides arrow buttons while keeping snap scrolling and scroll position tracking.",
  "demo.docsA.carPropClassName": "Merged on outer relative region wrapper via cn().",
  "demo.docsA.carInhRoles":
    'Outer div sets role="region" and aria-roledescription="carousel"; each slide wrapper sets aria-roledescription="slide" and aria-label "<n> / <total>" (1-based).',
  "demo.docsA.carInhIconsRtl":
    "Prev and next arrows mirror in RTL locales and their accessible labels come from package i18n keys carousel.prev and carousel.next.",
  "demo.docsA.carBehNearest":
    "Active index follows the nearest slide center on scroll, holding steady during spring glides via tweeningRef. Arrow keys (RTL-aware) and Home/End page the focused region.",
  "demo.docsA.carBehGoToInstant":
    "Arrow buttons clamp and set index, then glide via SPRING_PRESETS.settle with instant scrollTo, restoring scroll snap on settle. Edge buttons disable; boundary keys rubber-band.",
  "demo.docsA.carBehCellBox":
    "Scroller sets snap-x snap-mandatory, gap-4 and hidden scrollbars, and forces direct children to full width, shrink-0, snap-center and centered flex alignment.",
  "demo.docsA.carMatSummary":
    "Bare scrolling track without outer card frame — slides draw their own content and only floating arrow discs lift above slides.",
  "demo.docsA.carMatScroll":
    "Scrollbar-hiding fragment ([scrollbar-width:none] and webkit pseudo hide) on the horizontal scroller.",
  "demo.docsA.carMatArrows":
    "Arrow IconButtons use bg-surface border border-line text-ink-2 shadow-pop (hover:bg-surface-2) — paper discs, not glass or dark discs.",
  "demo.docsA.carMatNote":
    "SCROLLBAR_NONE is imported by Carousel.tsx from styles/fragments.ts; arrow disc classes are inline utilities on IconButton.",
  "demo.docsA.carRelLightbox": "Full-screen zoom viewer when slide thumbnails should open a gallery lightbox.",
  "demo.docsA.carRelStat": "Metric blocks like those stacked inside individual carousel slides.",
  "demo.docsA.carRelTabs": "Direct jump navigation between labelled panels instead of swipe/scroll paging.",
  "demo.docsA.carExKpiSlidesTitle": "Three snap slides with arrows",
  "demo.docsA.carExKpiSlidesWhy":
    "Prev/next overlay arrows clamp at ends: next disables on last slide while prev enables after leaving first slide.",
  "demo.docsA.carExNoArrowsTitle": "Swipe-only mode (noArrows)",
  "demo.docsA.carExNoArrowsWhy":
    "noArrows omits both arrow buttons while keeping snap scrolling and accessible region/slide labels.",
  "demo.docsA.svcWhen":
    "Render a small service brand glyph from a lowercase service key without importing icon packs yourself. Unknown keys fall back to a generic Box icon.",
  "demo.docsA.svcVarKnown":
    "14 built-in keys: auth0, authelia, authentik, cloudflare, discord, gitea, github, google-chat, line, nextauth, qq, telegram, wechat and weibo.",
  "demo.docsA.svcVarCase":
    'Lookup is case-insensitive via service.toLowerCase(), so "GitHub" and "github" share one icon while aria-label keeps the original service string.',
  "demo.docsA.svcVarUnknown":
    "Unregistered keys render a Lucide Box icon with aria-label={service} and muted ink styling instead of crashing or rendering blank.",
  "demo.docsA.svcPropService":
    "Service registry key (lowercase lookup via .toLowerCase()). Known keys map to brand SVGs; anything else renders the Box fallback.",
  "demo.docsA.svcPropSize":
    "Icon size in pixels: brand SVGs receive width and height styles of size, while the fallback Lucide Box receives its size prop.",
  "demo.docsA.svcPropClassName":
    "Merged onto the wrapper span for known brand icons, or directly onto the svg element for the unknown-service Box fallback.",
  "demo.docsA.svcInhSimpleIcons":
    "Brand marks come from a third-party simple-icons package imported inside the package, so host apps using ServiceIcon do not need to install or import it.",
  "demo.docsA.svcInhBoxRole":
    'Known icons wrap the SVG in a span with role="img" and aria-label={service}; the fallback Box renders aria-label directly on its svg element.',
  "demo.docsA.svcInhLobeNames":
    "Registry keys follow service names with third-party icon coverage; brands missing upstream artwork (such as slack or zitadel) fall back to the generic Box icon.",
  "demo.docsA.svcBehShrinkZero":
    "Both branches carry shrink-0 so flex rows never squeeze the square brand mark narrower than size px — pair with truncate on adjacent service label text.",
  "demo.docsA.svcRelFavicon":
    "Favicon renders arbitrary domain/site icons from URL with Tor/globe fallback — better for websites not in SERVICES.",
  "demo.docsA.svcRelBadge": "Pair a service icon with a status badge on integration list rows.",
  "demo.docsA.svcRelList": "ServiceIcon fits naturally in ListItem.leading for integration rows.",
  "demo.docsA.svcExKnownBrandsTitle": "Registered service brand marks",
  "demo.docsA.svcExKnownBrandsWhy":
    'Four known SERVICES keys render role="img" brand spans with explicit size={20} pixel geometry.',
  "demo.docsA.svcExBoxFallbackTitle": "Unregistered keys fall back to Box",
  "demo.docsA.svcExBoxFallbackWhy":
    "Unknown keys like custom.internal and slack (not in SERVICES) degrade to Lucide Box glyphs instead of empty slots.",
  "demo.docsA.chbitsWhen":
    "Pair ChatHeader for conversation panel top bars (title, subtitle, status and actions) with LoadingDots for inline composing indicators while waiting for a reply.",
  "demo.docsA.chbitsVarLead":
    "Leading slot renders avatar ?? icon. Pass an Avatar node as avatar for priority, or a glyph as icon; neither adds an extra wrapper span.",
  "demo.docsA.chbitsVarSub":
    "Second line renders when subtitle or status is truthy, with subtitle truncating flexibly and status kept shrink-0 in small muted type.",
  "demo.docsA.chbitsVarActions":
    "actions and trailing share one shrink-0 flex row at the end of the bar, rendered only when either is set with actions before trailing.",
  "demo.docsA.chbitsVarDots":
    'LoadingDots renders three staggered dots inside role="status" without managing mount state itself, so mount it conditionally while waiting.',
  "demo.docsA.chbitsPropTitle":
    "Conversation title rendered as a single-line truncating h2 (CARD_TITLE_SM typography). Omit for action-only header bars.",
  "demo.docsA.chbitsPropSubtitle":
    'Muted second line (model name, token/context info) inside the flex row with status — wrapped in <span className="truncate">.',
  "demo.docsA.chbitsPropStatus":
    'Optional live status text after subtitle (such as "Online" or "Streaming…"), rendered non-shrinking with ellipsis so it stays visible beside long subtitles.',
  "demo.docsA.chbitsPropAvatar":
    'Leading avatar node — wins over icon slot (avatar ?? icon). Size your Avatar explicitly (e.g. size="sm" or custom class).',
  "demo.docsA.chbitsPropIcon":
    "Leading icon slot used only when avatar is undefined — render inside your own disc wrapper if you want an accent-soft circle.",
  "demo.docsA.chbitsPropActions":
    "Primary trailing actions (close, menu IconButtons) placed first inside the gap-1 cluster.",
  "demo.docsA.chbitsPropTrailing":
    "Extra trailing slot rendered after actions inside the same right-hand flex cluster.",
  "demo.docsA.chbitsPropClassName": 'Merged on the <header> element via cn(PANEL_HEADER, "bg-bg py-3", className).',
  "demo.docsA.chbitsInhHeaderTag":
    "ChatHeader renders a semantic header element (no explicit banner role). Its implicit landmark depends on placement, so avoid multiple top-level banners on one page.",
  "demo.docsA.chbitsInhLoadingDots":
    'LoadingDots (from main or @hezhijie0327/zjdesign/chat) renders role="status" with an aria-label (default chat.loadingResponse) and three aria-hidden dots, announced once.',
  "demo.docsA.chbitsBehDelays":
    "Three dots stagger their typing animation with fixed delays of 0ms, 150ms and 300ms, driven by the global motion and reduced-motion CSS rules.",
  "demo.docsA.chbitsBehLoadingLabel":
    'Pass a specific label (such as "Waiting for search") when the default copy is too generic; it sets aria-label on the role="status" element.',
  "demo.docsA.chbitsBehTruncate":
    "ChatHeader's flexible text column truncates title and subtitle while keeping status and trailing action buttons from shrinking on narrow widths.",
  "demo.docsA.chbitsMatSummary":
    "Header bar sits on opaque paper bg-bg with PANEL_HEADER hairline bottom rule — flat bar above message list, not floating glass.",
  "demo.docsA.chbitsMatHeader":
    "Panel header row fragment giving flex alignment, padding and border-b rule; combined with bg-bg py-3.",
  "demo.docsA.chbitsMatTitle":
    "Title typography fragment (font-serif text-base font-semibold tracking-editorial text-ink text-pretty) plus truncate.",
  "demo.docsA.chbitsMatNote":
    "Both fragments are imported by ChatHeader.tsx from styles/fragments.ts. LoadingDots animates via animate-typing keyframes gated by global motion rules.",
  "demo.docsA.chbitsRelKit":
    "Complete ChatBot Kit surfaces combining session chrome, message lists and composer trays.",
  "demo.docsA.chbitsRelParts":
    "ChatHeader alongside SendButton, ComposerShell and Bubble parts on the chat parts page.",
  "demo.docsA.chbitsRelIconBtn": "IconButton primitives placed in ChatHeader's actions slot.",
  "demo.docsA.chbitsRelSpinner":
    "Spinner & Skeleton alternatives for larger loading states versus inline three-dot LoadingDots.",
  "demo.docsA.chbitsExSessionBarTitle": "Session header with slots",
  "demo.docsA.chbitsExSessionBarWhy":
    "icon, title, subtitle, status, actions and trailing show slot precedence and truncate behavior in one PANEL_HEADER bar.",
  "demo.docsA.chbitsExThinkingLineTitle": "LoadingDots status indicator",
  "demo.docsA.chbitsExThinkingLineWhy":
    "Custom label names the status role for screen readers while three aria-hidden dots animate with 0/150/300ms delays.",
  "demo.docsA.mobWhen":
    "Use TabBar for a persistent 3–5 destination mobile bottom bar with page navigation semantics. Bottom safe-area padding is built in; add SafeArea only for non-TabBar chrome.",
  "demo.docsA.mobVarActive":
    'Controlled tab selection: item.key === activeKey gets aria-current="page" and text-accent; clicking a tab calls onPick(item.key).',
  "demo.docsA.mobVarLabel":
    'Accessible aria-label on the bottom navigation landmark, defaulting to t("nav.mobileNav") to distinguish it from other navs on the page.',
  "demo.docsA.mobVarSafe":
    'SafeArea edges prop (default "both"): "top" applies pt-safe only, "bottom" applies pb-safe only, and "both" applies both.',
  "demo.docsA.mobPropItems":
    "Tab entries with unique key (React key, compared to activeKey), label node and optional icon node (direct child svgs are sized to 20px automatically).",
  "demo.docsA.mobPropActiveKey":
    "Currently active item key — compared with item.key to derive aria-current and accent color.",
  "demo.docsA.mobPropOnPick":
    "Called with item.key when a tab Button is clicked — TabBar does not update activeKey itself, host drives state.",
  "demo.docsA.mobPropLabel": 'aria-label on <nav> (label ?? t("nav.mobileNav")).',
  "demo.docsA.mobPropClassName": 'Merged on <nav> after cn(GLASS, "border-x-0 border-b-0 border-t", className).',
  "demo.docsA.mobInhTabBarSafe":
    'TabBar already wraps its row in SafeArea edges="bottom" (pb-safe applied once), so mount standalone TabBar directly and reserve outer SafeArea for custom bars.',
  "demo.docsA.mobInhButtonCells":
    "Each tab cell is a bare Button using TAB_BAR_ITEM (flex-1 column, min-h-14 = 56px, text-control) for comfortable touch targets.",
  "demo.docsA.mobInhSafePlain":
    "SafeArea is a plain div merging children, pt-safe or pb-safe classes and className. It adds no nav role or height beyond its children's height and safe-area padding.",
  "demo.docsA.mobBehPress":
    "Tab cells apply PRESS feedback (active:scale-[0.975] compression on tap) while active color lives on text: text-accent for active and text-ink-3 hovering to text-ink for idle.",
  "demo.docsA.mobBehIconBox":
    "Item icons wrap in a span forcing child svg size-5 (20px), so a Lucide icon without an explicit size prop renders at 20px.",
  "demo.docsA.mobMatSummary":
    "Floating-grade glass ground on the bottom bar (GLASS) with hairline top border and round pressable tab cells — bottom chrome glass above page content.",
  "demo.docsA.mobMatGlass":
    "GLASS fragment on <nav> (with border-x-0 border-b-0 border-t keeping only the top hairline).",
  "demo.docsA.mobMatPress": "PRESS press-motion + active:scale-[0.975] feedback on each tab Button.",
  "demo.docsA.mobMatNote":
    "GLASS and PRESS are imported by TabBar.tsx from styles/fragments.ts; SafeArea pt-safe/pb-safe classes read env(safe-area-inset-*).",
  "demo.docsA.mobRelBtt":
    "BackToTop floating jump disc shares bottom viewport space — position it clear of bottom tab chrome.",
  "demo.docsA.mobRelTabs":
    "Tabs switch panels in-place in the page header/body rather than navigating app-level destinations at the bottom.",
  "demo.docsA.mobRelDrawer": "Drawer/modal sheets overlay above persistent bottom bars.",
  "demo.docsA.mobExBottomTabsTitle": "Controlled bottom tab bar",
  "demo.docsA.mobExBottomTabsWhy":
    'Standalone TabBar inside a phone frame (no redundant outer SafeArea) updates aria-current="page" and accent ink on pick.',
  "demo.docsA.mobExSafeEdgesTitle": "SafeArea top vs bottom edges",
  "demo.docsA.mobExSafeEdgesWhy":
    'edges="top" applies only pt-safe to a custom header strip while edges="bottom" applies only pb-safe — never both by mistake.',
  "demo.docsA.conWhen":
    'Frame admin pages with a sticky side rail on large screens and a fluid content column. Pass as="div" when rendered inside AppShell\'s existing main landmark.',
  "demo.docsA.conVarAsDiv":
    "Recommended inside AppShell, which already renders a main landmark: content wrapper becomes a plain flex-1 div so only one main landmark exists.",
  "demo.docsA.conVarAsMain":
    'Default as="main" renders a main element with flex-1 for when ConsoleShell is the page landmark. Pass as="div" when nested inside another main.',
  "demo.docsA.conVarFold":
    "Left rail is hidden below the lg breakpoint (sticky 224px aside from lg up). Mobile navigation is host-owned; ConsoleShell draws no mobile drawer or bottom bar.",
  "demo.docsA.conPropNav":
    "Items rendered by SideNav inside the desktop rail, each with id and label plus optional icon, trailing, href, disabled and onClick.",
  "demo.docsA.conPropActiveId":
    "Active item id forwarded to SideNav — matching item gets warm bg-surface-2 ground and text-accent text.",
  "demo.docsA.conPropChildren": "Page content rendered inside the min-w-0 flex-1 content column next to the rail.",
  "demo.docsA.conPropClassName": 'Merged on outer FRAME flex container via cn(FRAME, "flex gap-8 py-8", className).',
  "demo.docsA.conPropAs":
    'Content element tag (default "main") — pass "div" inside AppShell\'s <main> per JSDoc contract.',
  "demo.docsA.conPropLabel":
    'aria-label for the sidebar nav landmark, defaulting to t("nav.mobileNav"). Pass a specific label such as "Console sections" to distinguish it from other navs.',
  "demo.docsA.conInhSideNav":
    'Sidebar items with href render as links marked aria-current="page" when active; items without href render bare buttons marked aria-current="true" and call item.onClick.',
  "demo.docsA.conInhPageSkeleton":
    'Companion PageSkeleton takes className only and renders a fixed scaffold with aria-busy="true" (eyebrow, title, 4 stat cells and an h-64 panel) sized to swap into loaded content.',
  "demo.docsA.conInhLabelKey":
    "LabelWithKey takes label, keys and optional className: label text on the left and a Hotkey row of adjacent Kbd keycaps on the right (spaced apart without plus signs).",
  "demo.docsA.conBehFrameMeasure":
    "The outer frame centers itself at the family --frame-measure width token (via the FRAME fragment) with flex gap-8 padding, rather than stretching across ultra-wide viewports.",
  "demo.docsA.conBehStickyRail":
    "On desktop the 224px side rail is sticky at top-8 while content scrolls. Avoid overflow-hidden on ancestor wrappers, which breaks sticky positioning.",
  "demo.docsA.conMatSummary":
    "ConsoleShell is pure layout geometry on FRAME — paper surfaces inside come from CARD_FLAT panels and PageSkeleton cards, not from a dark admin theme override.",
  "demo.docsA.conMatFrame": "Shared page measure fragment mx-auto w-full max-w-[var(--frame-measure)] px-4.",
  "demo.docsA.conMatFlat":
    "PageSkeleton bottom panel uses CARD_FLAT (rounded-card border border-line bg-surface) with h-64 placeholder area.",
  "demo.docsA.conMatNote":
    "ConsoleShell.tsx imports FRAME from styles/fragments.ts. CARD_FLAT belongs to companion PageSkeleton and is listed above for reference.",
  "demo.docsA.conRelChassis":
    'AppShell chassis supplies the page <main>, nav and footer that ConsoleShell sits inside (use as="div" there).',
  "demo.docsA.conRelPageFrame": "PageFrame body measure + rail layout alternative for reading/document pages.",
  "demo.docsA.conRelSideNav": "SideNav rail primitive rendered inside ConsoleShell's desktop aside.",
  "demo.docsA.conRelSkeleton": "Skeleton primitives used inside PageSkeleton ghosts.",
  "demo.docsA.conExNavFrameTitle": "Admin shell with live rail selection",
  "demo.docsA.conExNavFrameWhy":
    'as="div" avoids nested <main> and button-form SideNav items with onClick update activeId — aside rail shows at lg+ and folds on narrow viewports.',
  "demo.docsA.sparkWhen":
    "Draw compact inline trends on a fixed 100×100 viewBox as line, area or bars via variant. Un-axised and label-free; absorbs AreaChart and DataBars.",
  "demo.docsA.sparkVarLine":
    "Default line variant draws one polyline with var(--chart-gold) stroke at 3px width, round caps and joins, and non-scaling stroke.",
  "demo.docsA.sparkVarArea":
    "Adds a soft var(--accent-soft) polygon closed to the baseline beneath the polyline, tightening the line stroke from 3 to 2.5px.",
  "demo.docsA.sparkVarBars":
    "Micro bar strip with one rect per value in slots of width 100/n (bar width max(62% of slot, 0.6)), filled with var(--accent-strong) on a 0–100 height scale.",
  "demo.docsA.sparkVarClass":
    "Default SVG sizing is h-12 w-full (48px tall, full width); pass another height utility in className (such as h-24) to override via cn().",
  "demo.docsA.sparkPropData":
    "Numeric series spread evenly from x=0 to x=100. Domain uses min = Math.min(...data, 0) and max = Math.max(...data, 1), pinning baseline to 0 for non-negative data.",
  "demo.docsA.sparkPropLabel":
    'Accessible label written to aria-label on <svg role="img"> — describe the metric trend (e.g. "Weekly queries trend").',
  "demo.docsA.sparkPropVariant": "Shape variant (line default, area soft polygon, bars rect strip).",
  "demo.docsA.sparkPropClassName":
    'Merged on <svg> via cn("h-12 w-full", className) — semantic radii/heights merge through cn (extendTailwindMerge).',
  "demo.docsA.sparkInhScaleBox":
    'viewBox 0 0 100 100 with preserveAspectRatio="none" stretches to its CSS box; line and area y values map into 5..95 (5% vertical inset).',
  "demo.docsA.sparkInhSpanGuard":
    "Zero-span domains use span = max - min || 1 to avoid division by zero, drawing equal values as a flat horizontal line; bar ratios clamp to 0..1.",
  "demo.docsA.sparkBehStrokeVars":
    "Colors read CSS variables directly: stroke var(--chart-gold), area fill var(--accent-soft) and bar fill var(--accent-strong), adapting to all themes without JS reads.",
  "demo.docsA.sparkBehBarsGeom":
    "Bars divide the 100-unit width into n slots (n = max(data.length, 1)) with bar width max(slot * 0.62, 0.6), rising from y=100 to full scale without top inset.",
  "demo.docsA.sparkBehVectorStroke":
    'vectorEffect="non-scaling-stroke" keeps the stroke at 3px (2.5px for area) on screen even when the 100×100 viewBox stretches non-uniformly.',
  "demo.docsA.sparkRelStatCard":
    'StatCard embeds Sparkline className="-mb-1 h-8" automatically when trend has >1 point.',
  "demo.docsA.sparkRelRange":
    "RangeLine is an absolute-positioned overlay area+line alternative with configurable stroke/fill Tailwind classes.",
  "demo.docsA.sparkRelBarList":
    "Ranked horizontal label + Meter bar + value rows for comparisons across named categories.",
  "demo.docsA.sparkRelDonut":
    "Donut ring with legend and optional center total for part-to-whole shares instead of time trends.",
  "demo.docsA.sparkExVariantTrioTitle": "Line, area and bars variants",
  "demo.docsA.sparkExVariantTrioWhy":
    "Same data series rendered in all three variants shows the 0-floor line/area scale versus full-height bar slots.",
  "demo.docsA.sparkExCustomHeightTitle": "Taller height override via className",
  "demo.docsA.sparkExCustomHeightWhy":
    'className="h-24" overrides default h-12 cleanly through cn() while preserving w-full and label role=img.',
  "demo.docsA.areaWhen":
    'Use Sparkline with variant="area" to add a soft accent fill beneath a trend line for volume or cumulative emphasis. Use variant="line" for overlaid comparisons.',
  "demo.docsA.areaVarArea":
    "Draws a polygon closed to bottom corners (0,100 and 100,100) filled with var(--accent-soft) beneath a 2.5px polyline stroked in var(--chart-gold).",
  "demo.docsA.areaVarLine":
    "Draws only the polyline (without area polygon) at a slightly bolder 3px stroke. Switch via Sparkline's variant instead of importing a separate AreaChart.",
  "demo.docsA.areaVarScale":
    "Line and area share min = Math.min(...data, 0) and max = Math.max(...data, 1); area polygons close to baseline y=100 (value 0).",
  "demo.docsA.areaPropData":
    "Numeric series — map to viewBox 0..100 x positions; y maps value within min..max (inset 5..95) above the 0-floor domain.",
  "demo.docsA.areaPropLabel":
    'Accessible label on svg role=img — name the metric and period (e.g. "Daily active requests area trend").',
  "demo.docsA.areaPropVariant":
    'Component default is "line" — pass variant="area" explicitly on Sparkline to get the area fill (this route\'s demo does exactly that).',
  "demo.docsA.areaPropClassName":
    'Merged on svg via cn("h-12 w-full", className) — override height (h-16, h-20 etc.) while keeping default 0..100 box.',
  "demo.docsA.areaInhRetiredName":
    'AreaChart is no longer exported from @hezhijie0327/zjdesign. Import Sparkline instead and pass variant="area".',
  "demo.docsA.areaInhPreserve":
    'The SVG uses preserveAspectRatio="none" and the polyline uses vectorEffect="non-scaling-stroke": area stretches to container size while line width stays constant in px.',
  "demo.docsA.areaBehStrokeWidth":
    'Polyline strokeWidth is 2.5 for variant="area" and 3 for line, letting the fill carry visual weight. Polyline keeps fill="none"; area color sits on a separate polygon below.',
  "demo.docsA.areaBehPaintOrder":
    "Inside the SVG the area polygon paints before the polyline, keeping the trend line crisp above the soft fill edge.",
  "demo.docsA.areaRelSparkline": "Canonical Sparkline page covering line, area and bars variants together.",
  "demo.docsA.areaRelRangeLine":
    "RangeLine offers Tailwind stroke/area class overrides instead of fixed token vars and closes area from series endpoints.",
  "demo.docsA.areaRelStatCard": "StatCard trend strip uses Sparkline (default line variant) under KPI numerals.",
  "demo.docsA.areaExAreaTrendTitle": "Area variant on custom box",
  "demo.docsA.areaExAreaTrendWhy":
    'variant="area" with className="h-16" renders soft accent-soft polygon plus 2.5px chart-gold polyline inside a 64px tall box.',
  "demo.docsA.areaExAreaVsLineTitle": "Area vs line side by side",
  "demo.docsA.areaExAreaVsLineWhy":
    "Same dataset in area and line variants proves polygon presence, 2.5 vs 3 strokeWidth and shared zero-floor scale.",
  "demo.docsA.statcWhen":
    "Compose a dashboard metric block with mono value, icon label, signed delta and optional sparkline. Content-only without card chrome, so mount it on your own surface.",
  "demo.docsA.scVarDelta":
    'Color depends solely on sign: strings starting with "-" after trim render in danger, everything else (including "0.0%") in ok green.',
  "demo.docsA.scVarTrend":
    "Renders the bottom Sparkline only when trend has more than 1 point (h-8 height, default label trendLabel ?? label). Shorter arrays render no svg.",
  "demo.docsA.scVarValue":
    'Preformatted string headline (such as "11,235" or "3.4GB") rendered in 3xl semibold tabular mono type. Locale grouping and units are host-owned.',
  "demo.docsA.statcPropValue":
    "Headline metric as string (pass number converted via toLocaleString or fixed string yourself — raw number type is rejected by TypeScript).",
  "demo.docsA.statcPropLabel":
    'Metric name rendered in <span className="text-sm text-ink-2"> in the second row (also default trendLabel when trendLabel omitted).',
  "demo.docsA.statcPropIcon":
    "Optional icon rendered before label in the label row. Size it via its own className (such as size-4 text-ink-3).",
  "demo.docsA.statcPropDelta":
    'Change string such as "-12.4%" or "+8%". Renders in muted mono tabular numerals colored danger when trimmed text starts with "-" and ok otherwise.',
  "demo.docsA.statcPropTrend":
    "Numeric series for the bottom Sparkline strip (line variant, 32px tall with slight bottom overlap). Needs at least 2 points to render.",
  "demo.docsA.statcPropTrendLabel":
    "Accessible label for the trend Sparkline (defaults to label text) — pass distinct label when multiple cards share similar label phrasing.",
  "demo.docsA.statcPropClassName": 'Merged on root <div className={cn("flex flex-col gap-2", className)}>.',
  "demo.docsA.scInhNoFrame":
    "StatCard's root is just a vertical flex div with gap-2: despite the name, it draws no border, background or padding. Mount it inside your own card or grid cell.",
  "demo.docsA.scInhInnerSpark":
    "StatCard fixes its inner Sparkline height at h-8 with -mb-1 offset and has no trend-height prop. Compose Sparkline outside the card for custom trend heights.",
  "demo.docsA.scBehDeltaOrder":
    "The second row lays out icon, label and delta in one horizontal flex row with gap-2; long labels can wrap on narrow widths.",
  "demo.docsA.scBehTrendA11y":
    'The trend Sparkline renders as role="img" with aria-label={trendLabel ?? label} and non-scaling stroke. Pass trendLabel for a more specific description of the trend.',
  "demo.docsA.scRelSpark": "Sparkline renders the trend line embedded below StatCard's label row.",
  "demo.docsA.scRelStat":
    "Statistic offers serif large numerals with accent tone and flexible ReactNode value/delta slots.",
  "demo.docsA.scRelDash": "StatTile compact dt/dd metric tiles for denser account/usage panels.",
  "demo.docsA.statcExDashboardRowTitle": "Metric row with signed deltas + trends",
  "demo.docsA.statcExDashboardRowWhy":
    "Three cards with icons and deltas — two with trend arrays render mini sparklines while the trendless card omits svg cleanly.",
  "demo.docsA.statcExDeltaSignTitle": "Sign-based delta colors",
  "demo.docsA.statcExDeltaSignWhy":
    'Negative "-2.5%" gets text-danger while "+0.4%" AND "0.0%" both get text-ok — proving sign-only color logic (not direction-goodness semantics).',
  "demo.docsA.blWhen":
    "Rank categories in a ul with truncated labels, proportional Meter bars and mono values, normalized to the largest non-negative weight in the list.",
  "demo.docsA.blVarWeight":
    "Row weight normalized against the largest non-negative weight in items (max defaults to 1 when all weights are <= 0). Zero-weight rows still render their label and readout.",
  "demo.docsA.blVarValueLabel":
    'Optional preformatted node replacing the default weight.toLocaleString() value readout (for example "48.2k" or "86%" for narrow columns).',
  "demo.docsA.blPropItems":
    'Items rendered in the order given (BarList does not sort). Sort your array beforehand; row keys combine label (or "row") with array index.',
  "demo.docsA.blPropClassName":
    'Merged on outer <ul className={cn("space-y-2", className)}> — default vertical spacing space-y-2 between rows.',
  "demo.docsA.blInhMeter":
    'Each BarRow uses a Meter atom (role="meter", accent-strong fill on a 16px track) whose bar animates via compositor scaleX rather than width layout.',
  "demo.docsA.blInhMeterAria":
    "Meter receives ariaLabel only when item.label is a string. With a JSX label, Meter's ariaLabel is undefined, so provide accessible context on a wrapper.",
  "demo.docsA.blBehColumns":
    "Fixed three-part row geometry: a 128px truncated label column, a flexible Meter track in the middle and a 48px right-aligned mono tabular-nums value column.",
  "demo.docsA.blBehValueFallback":
    "Value readout uses item.valueLabel ?? item.weight.toLocaleString(), falling back only on null or undefined (an empty string renders blank) and using runtime locale formatting.",
  "demo.docsA.blRelMeter": "Meter primitive powering each bar's track and accent-strong fill.",
  "demo.docsA.blRelDonut":
    "DonutChart shows share-of-total ring sectors with legend percentages instead of absolute ranked weights.",
  "demo.docsA.blRelPie": "Pie wedges for part-to-whole category shares rather than labeled horizontal bars.",
  "demo.docsA.blExSourceWeightsTitle": "Ranked domain weights",
  "demo.docsA.blExSourceWeightsWhy":
    "Items normalized to largest weight (48210) draw proportional Meter bars and default locale-formatted readouts.",
  "demo.docsA.blExCustomLabelsZeroTitle": "Custom value labels and zero row",
  "demo.docsA.blExCustomLabelsZeroWhy":
    "valueLabel overrides compact formatting and a zero-weight item still renders its full row and bar track.",
  "demo.docsA.donutWhen":
    "Show part-to-whole shares with a fixed 144px ring, center summary and percentage legend. Prefer BarList for many categories or line charts for time trends.",
  "demo.docsA.dcVarCenter":
    "Center overlay renders only when centerValue is truthy. centerLabel sits beneath centerValue in that same block and shows nothing on its own.",
  "demo.docsA.dcVarFilter":
    "Slices with value <= 0 are filtered out before angle and total math, so zero or negative values produce no wedge or legend row.",
  "demo.docsA.dcVarRamp":
    "Slices cycle through the 12-color CHART_SERIES token ramp (starting at var(--chart-gold)), adapting automatically to theme palettes.",
  "demo.docsA.donutPropData":
    "Slices with string label and numeric value, drawn clockwise from 12 o'clock. label feeds the native title tooltip, Legend label and item key.",
  "demo.docsA.donutPropLabel":
    'Accessible name on the outer role="img" ring wrapper; the inner SVG is role="presentation" so assistive tech announces one labeled graphic.',
  "demo.docsA.donutPropCenterValue":
    'Preformatted headline string inside the ring hole in 18px semibold tabular mono type (such as "11.1k").',
  "demo.docsA.donutPropCenterLabel":
    "Small muted caption below centerValue inside the ring hole. Renders only when centerValue is also provided.",
  "demo.docsA.donutPropClassName":
    'Merged on outer flex row cn("flex items-center gap-6", className) wrapping ring and Legend.',
  "demo.docsA.dcInhSlicePath":
    "Ring slices draw on a 42×42 viewBox via describeSlicePath with center (21, 21), outer radius 18.9155 and inner radius 12.9155 (ring thickness ≈32% of outer radius).",
  "demo.docsA.dcInhLegend":
    'Legend items receive label, locale-formatted value (toLocaleString), rounded percent hint (toFixed(0) + "%") and the matching CHART_SERIES color.',
  "demo.docsA.dcBehRounding":
    "Slice tooltips show one decimal (toFixed(1)) while legend hints show whole percents (toFixed(0)); rounded legend values can therefore sum to 99% or 101%.",
  "demo.docsA.dcBehFixedRing":
    "The ring stays a fixed 144px non-shrinking box beside a flexible min-w-0 legend. Keep category labels short in narrow rails so text truncates cleanly.",
  "demo.docsA.dcRelPie": "PieChart is the full-wedge sibling with no hole or center label slots.",
  "demo.docsA.dcRelBarList": "Horizontal ranked bars scale better than rings when comparing many slices precisely.",
  "demo.docsA.dcRelSpark": "Sparkline shows change over time rather than composition at one moment.",
  "demo.docsA.donutExTrafficShareTitle": "Donut with center total & caption",
  "demo.docsA.donutExTrafficShareWhy":
    "Both centerValue and centerLabel populate the ring middle while positive slices draw clockwise from top.",
  "demo.docsA.donutExZeroFilterCenterlabelTitle": "Non-positive filtering & centerLabel gotcha",
  "demo.docsA.donutExZeroFilterCenterlabelWhy":
    "0 and negative slices are omitted from ring and legend; centerLabel without centerValue renders no center overlay at all.",
  "demo.docsA.pieWhen":
    "Illustrate 2–6 category shares as solid wedges with a side legend. Use DonutChart for a center total or BarList for precise rankings.",
  "demo.docsA.pcVarWedge":
    "Solid wedges from the center (innerRadius 0 on a 100×100 viewBox) with no hole. PieChartProps omits centerValue and centerLabel entirely.",
  "demo.docsA.pcVarLabel":
    'PieChart places role="img" and aria-label={label} directly on the 144px svg element (unlike DonutChart, which labels an outer wrapper div).',
  "demo.docsA.pcVarFilter":
    "Filters out slices with value <= 0 before angle math. An empty result renders an empty svg and empty legend safely without dividing by zero.",
  "demo.docsA.piePropData":
    "Slice label/value pairs — clockwise from -90° (top) using sweep = (value / total) * 360 degrees.",
  "demo.docsA.piePropLabel":
    'Direct aria-label on <svg role="img" className="size-36 shrink-0" viewBox="0 0 100 100">.',
  "demo.docsA.piePropClassName": 'Merged on outer flex wrapper cn("flex items-center gap-6", className).',
  "demo.docsA.pcInhDonutSiblings":
    "Shares slice filtering, CHART_SERIES palette and Legend layout with DonutChart. Swapping components only requires changing the tag and dropping centerValue and centerLabel.",
  "demo.docsA.pcInhSliceTitle":
    "Each wedge <path> embeds <title>{label}: {value.toLocaleString()} ({pct.toFixed(1)}%)</title> for native browser hover tooltip — pie itself draws no custom tooltip overlay.",
  "demo.docsA.pcBehSingleFull":
    "A single positive slice produces a full 360° sweep handled by describeSlicePath, with its label still listed normally in the legend.",
  "demo.docsA.pcBehLegendHint":
    'Legend items mirror DonutChart\'s: value as toLocaleString() and hint as rounded integer percent (pct.toFixed(0) + "%") with swatch color matching its wedge fill.',
  "demo.docsA.pcRelDonut": "Donut ring variant with centerValue/centerLabel hole overlay and 42×42 ring geometry.",
  "demo.docsA.pcRelBar": "BarList for ranked comparisons with exact numeric readouts aligned in columns.",
  "demo.docsA.pcRelSpark": "Sparkline for time-series trends instead of static share composition.",
  "demo.docsA.pieExCategoryWedgesTitle": "Solid category share wedges",
  "demo.docsA.pieExCategoryWedgesWhy":
    "Four positive categories draw solid wedges on a 144px svg labelled directly via aria-label, with matching legend colors.",
  "demo.docsA.pieExZeroSliceDropTitle": "Zero-slice filtering",
  "demo.docsA.pieExZeroSliceDropWhy":
    "A zero-value category is omitted from wedges and legend so percentages only reflect non-zero slices.",
  "demo.docsA.seglineWhen":
    "Color a compact line by whether values sit above or below a reference level, keeping crossings continuous. Absolute overlay SVG; mount inside a relative, sized parent.",
  "demo.docsA.slVarRef":
    "Values equal to or above reference count on the above-stroke side (v >= reference). Reference is always included in the scale domain.",
  "demo.docsA.slVarStrokes":
    "Defaults to stroke-ok for above-reference and stroke-danger for below-reference classes. Swap the two strings for red-up or regional market conventions.",
  "demo.docsA.slVarParent":
    "SVG fills its parent absolutely (inset-0, aria-hidden). Wrap in a sized relative container such as a div with relative and an explicit height.",
  "demo.docsA.seglinePropSeries":
    "Numeric points plotted left to right (x spreads evenly from 0 to 100 across length - 1, or 0 when fewer than 2 points); domain scaling filters non-finite values.",
  "demo.docsA.seglinePropReference":
    "Horizontal threshold value determining above/below color runs — included in scale domain via extra=[reference].",
  "demo.docsA.seglinePropBullStroke":
    "CSS class for segments at or above reference — any Tailwind stroke-* class (or custom class) string.",
  "demo.docsA.seglinePropBearStroke":
    "CSS class for segments strictly below reference — swap with bullStroke for red-up locale conventions.",
  "demo.docsA.seglinePropClassName": 'Merged on <svg> via cn("absolute inset-0 h-full w-full", className).',
  "demo.docsA.slInhScaleMath":
    "Scale maps finite values with y = ((max + span * 0.08 - value) / (span * 1.16)) * 100, adding 8% headroom top and bottom so peaks never touch SVG edges.",
  "demo.docsA.slInhDecorative":
    'SVG is aria-hidden="true" and purely visual — pair with visible numeric summary text or an accessible table/aria-label on parent region for assistive tech users.',
  "demo.docsA.slBehConnectedRuns":
    "When values cross the reference line, a new run starts from the previous run's last point, so adjacent colored polylines share a crossover vertex and never break.",
  "demo.docsA.slBehStrokeWidth":
    'Each run polyline renders with fill="none", strokeWidth="1.25" and vectorEffect="non-scaling-stroke", keeping a crisp 1.25px stroke at any container aspect ratio.',
  "demo.docsA.slRelRange": "RangeLine draws one solid-stroke area line without above/below reference coloring.",
  "demo.docsA.slRelSpark":
    "Sparkline fits inline metric trend glyphs inside flow layout (h-12) rather than absolute overlay frames.",
  "demo.docsA.slRelStatCard":
    "Pair SegmentLine inside a metric panel under a StatCard or KPI header for threshold context.",
  "demo.docsA.seglineExThresholdCrossTitle": "Above/below reference coloring",
  "demo.docsA.seglineExThresholdCrossWhy":
    "Series crossing reference=100 splits into ok and danger runs that share crossover points inside a relative h-32 frame.",
  "demo.docsA.seglineExRedUpLocaleTitle": "Red-up locale convention swap",
  "demo.docsA.seglineExRedUpLocaleWhy":
    'Passing bullStroke="stroke-danger" and bearStroke="stroke-ok" flips above/below colors without touching geometry.',
  "demo.docsA.rangelineWhen":
    "Overlay a filled trend line inside a sized relative container, with custom stroke and fill classes for banners or KPI underlays. For inline flow use Sparkline.",
  "demo.docsA.rlVarClasses":
    "Stroke and fill are set by Tailwind classes on className (default stroke-accent and fill-accent-soft), overridable with other token color utilities.",
  "demo.docsA.rlVarLen":
    "Returns null when series.length < 2 — single-point or empty arrays render NO <svg> element at all (guarded by first/last check too).",
  "demo.docsA.rangelinePropSeries":
    "Numeric series — needs >= 2 points to render; scale domain from makeChartScale(series) (8% vertical headroom, no extra reference values).",
  "demo.docsA.rangelinePropStrokeClass":
    "Tailwind class applied to <polyline className={strokeClass}> — token-based so palette tiers update automatically.",
  "demo.docsA.rangelinePropAreaClass":
    "Tailwind class applied to area <path className={areaClass}> — path closes down to bottom edge y=100 (L100 100 L0 100 Z).",
  "demo.docsA.rangelinePropClassName":
    "Merged on the SVG after default absolute inset-0 full-size positioning classes. Requires a relative, sized parent container.",
  "demo.docsA.rlInhAreaPath":
    "Area path closes vertically from the last point down to (100, 100), then along the baseline to (0, 100), unlike Sparkline's straight diagonal polygon close.",
  "demo.docsA.rlInhAbsolute":
    "RangeLine SVG is absolutely positioned (inset-0, aria-hidden). Mount inside a sized relative parent, otherwise it collapses or positions against a distant ancestor.",
  "demo.docsA.rlBehPolyStroke":
    'Polyline renders space-separated points formatted to 2 decimals with strokeWidth="1.5" and vectorEffect="non-scaling-stroke", keeping a 1.5px line at any size.',
  "demo.docsA.rlBehFirstLast":
    "Returns null when series has fewer than 2 points or its first or last entry is undefined, avoiding single-point or NaN SVG paths.",
  "demo.docsA.rlRelSegment":
    "SegmentLine splits line color above/below a reference value instead of one continuous stroke.",
  "demo.docsA.rlRelSpark":
    'Sparkline variant="area" draws an in-flow h-12 area chart with polygon fill and fixed token var colors.',
  "demo.docsA.rlRelStatCard":
    "StatCard composes Sparkline trend strips inside metric blocks — RangeLine suits custom underlays.",
  "demo.docsA.rangelineExDefaultAreaTitle": "Overlay area in sized frame",
  "demo.docsA.rangelineExDefaultAreaWhy":
    "Mounted inside relative h-32 container, RangeLine fills width/height with fill-accent-soft area and 1.5px stroke-accent line.",
  "demo.docsA.rangelineExSingleNullCustomTitle": "Single-point null vs custom skin",
  "demo.docsA.rangelineExSingleNullCustomWhy":
    "Left cell passes a 1-point series (renders nothing inside relative box); right cell passes >=2 points with custom stroke/area classes.",
  "demo.docsA.wmWhen":
    "Render ZJ product logotypes with a serif semibold name and signature amber period from @hezhijie0327/zjdesign/brand. Omit any trailing period in children.",
  "demo.docsA.wmVarText":
    'Plain brand name string (such as "ZJDesign") without a trailing period, because Wordmark appends its own BRAND_DOT span.',
  "demo.docsA.wmVarClass":
    "Default type scale is text-xl at base and sm:text-2xl from sm up. Overriding only base text-* (like text-4xl) leaves sm:text-2xl active on desktop, so override sm:text-* too.",
  "demo.docsA.wmVarDot":
    "Extra classes merged onto the aria-hidden period span after BRAND_DOT — e.g. bg-ink-3 for monochrome print lockups.",
  "demo.docsA.wmPropChildren":
    'Brand name content rendered before the period span — typically a string like "ZJBlog" or "ZJKVM".',
  "demo.docsA.wmPropClassName":
    "Merged via cn() after the default recipe. Because sm:text-2xl is a separate tailwind-merge group from base text-*, override sm:text-2xl explicitly for desktop sizing.",
  "demo.docsA.wmPropDotClassName":
    "Merged onto the BRAND_DOT period span via cn(), so a background utility such as bg-ink-3 overrides the default bg-brand-period token cleanly.",
  "demo.docsA.wmInhExports":
    "Wordmark is exported from @hezhijie0327/zjdesign/brand, ./layout and the main entry. FamilyMark is exported only from @hezhijie0327/zjdesign/brand.",
  "demo.docsA.wmInhAriaDot":
    'The period span is aria-hidden="true" inside a plain outer span, so screen readers announce only the product name without the decorative period.',
  "demo.docsA.wmBehDotGeometry":
    "The period uses the BRAND_DOT fragment (0.25em square, 0.14em left margin, brand period color), scaling proportionally with inherited font-size via em units.",
  "demo.docsA.wmBehNoWrap":
    "The outer span uses whitespace-nowrap to keep brand names on one line. Give adjacent flex text min-w-0 so surrounding layout can shrink.",
  "demo.docsA.wmMatSummary":
    "Pure typographic lockup (no background, border or plate) with token-backed brand-period ink dot.",
  "demo.docsA.wmMatDot":
    "Shared fragment for the brand period — bg-brand-period references the registered brand-period color token across all three theme tiers.",
  "demo.docsA.wmMatNote": "BRAND_DOT is imported by Wordmark.tsx from styles/fragments.ts.",
  "demo.docsA.wmRelFamily": "Family product mark icon artwork that locks up beside Wordmark (both from ./brand).",
  "demo.docsA.wmRelOg":
    "OG share card canvas uses large serif brand display titles and accent dot/period language at 1200×630.",
  "demo.docsA.wmRelChassis": "AppShell brand area is the standard chassis slot hosting product Wordmark lockups.",
  "demo.docsA.wmExFamilyLockupsTitle": "Responsive brand lockup sizes",
  "demo.docsA.wmExFamilyLockupsWhy":
    "Explicit sm:text-* overrides ensure lockups keep stepped sizes above sm breakpoint (instead of collapsing to base sm:text-2xl).",
  "demo.docsA.wmExDotToneTitle": "Monochrome dot tone override",
  "demo.docsA.wmExDotToneWhy":
    'dotClassName="bg-ink-3" overrides bg-brand-period for monochrome/print lockups while default Wordmark keeps amber period.',
  "demo.docsA.ogWhen":
    "Compose a fixed 1200×630 Open Graph share canvas for deterministic screenshot export, with string copy props plus lang, forceLight and className.",
  "demo.docsA.ogVarForceLight":
    "Applies a local .theme-light scope on the card root only, keeping OG exports on warm light paper inside dark or black pages without touching global theme state.",
  "demo.docsA.ogVarFollow":
    "Removes local theme-light scope so OgCard inherits the surrounding active theme palette (paper/ink/accent tokens follow live theme).",
  "demo.docsA.ogVarFixed":
    "Root is fixed at 1200×630px with no fluid reflow. Scale previews with CSS transform inside an overflow-hidden aspect-ratio wrapper rather than changing font sizes.",
  "demo.docsA.ogPropKicker":
    "Mono eyebrow line above the title in tracked 22px muted type, preceded by a small solid amber dot.",
  "demo.docsA.ogPropTitle":
    "Large serif h1 headline (108px bold). Keep copy short enough for the 1200px canvas width, since wrapping lines can push into the fixed bottom author and host row.",
  "demo.docsA.ogPropMotto":
    "Tagline text (34px, secondary ink) with a thick amber left rule and left padding. Inherits upright serif so CJK text never faux-slants.",
  "demo.docsA.ogPropAuthor":
    "Bottom-left signature — absolutely positioned at bottom-[72px] left-24 in mono text-[22px] tracking-[0.2em] text-ink-3 (physical left anchor).",
  "demo.docsA.ogPropHost":
    "Bottom-right host domain — absolutely positioned at bottom-[72px] right-24 in mono text-[26px] text-ink-3 (physical right anchor).",
  "demo.docsA.ogPropLang":
    'HTML lang attribute on the card root (default "zh-CN"). Set to "en" or another BCP-47 tag when card copy is not Chinese.',
  "demo.docsA.ogPropForceLight":
    "Applies a local .theme-light scope on the card root only (default true), never mutating documentElement classes or global theme context.",
  "demo.docsA.ogPropClassName":
    "Merged via cn() on the 1200×630 root container after base classes (and theme-light when forceLight).",
  "demo.docsA.ogInhSelectorHook":
    "Root carries data-og-card attribute — convenient stable selector for Playwright/element screenshot capture of the exact 1200×630 node.",
  "demo.docsA.ogInhSubpath":
    "OgCard and OgCardProps are exported from @hezhijie0327/zjdesign/brand (not main entry — public token is brand:OgCard).",
  "demo.docsA.ogBehPhysicalAnchors":
    "Bottom signature anchors use physical left-24 and right-24 (not logical start/end) — author stays left and host stays right even if lang is set to an RTL locale.",
  "demo.docsA.ogBehFlexCenter":
    "The kicker, title and motto stack centers vertically inside 630px via flex justify-center, while author and host stay pinned to the bottom corners independently.",
  "demo.docsA.ogRelWordmark":
    "Wordmark logotype shares the serif semibold display family used by OgCard's large title.",
  "demo.docsA.ogRelFamily":
    "FamilyMark provides the gradient product mark if you compose a custom card header around brand art.",
  "demo.docsA.ogRelChassis":
    "Page/chassis tokens supply the --paper/--ink variables that forceLight counter-scopes locally.",
  "demo.docsA.ogExLightExportTitle": "Light OG export in scaled frame",
  "demo.docsA.ogExLightExportWhy":
    "Default forceLight=true keeps card on warm light paper regardless of page theme; ResizeObserver scales 1200px width to fit wrapper.",
  "demo.docsA.ogExThemeFollowTitle": "Follow ambient theme (forceLight=false)",
  "demo.docsA.ogExThemeFollowWhy":
    'forceLight={false} and lang="en" let card tokens follow dark/black page tiers while still scaling cleanly inside overflow-hidden frame.',
  "demo.docsA.fmWhen":
    "Render canonical ZJ product brand marks for navbars, cards or about pages. Pass product to reuse official favicon artwork rather than redrawing paths.",
  "demo.docsA.fmVarProduct":
    "Preferred prop: one of the five canonical FamilyMarkKey values, rendering official FAMILY_MARKS artwork geometry filled with the brand gradient.",
  "demo.docsA.fmVarGlyph":
    "Custom path d string or a FAMILY_GLYPHS token. Known glyph d values resolve to canonical artwork; unrecognized d values draw one stroked path using strokeWidth.",
  "demo.docsA.fmVarHideDot":
    "Hides the signature liquid-droplet anchor dot (cx 81, cy 81, r 8 in 100×100 viewBox, radial specular glint fill) while keeping the glyph artwork.",
  "demo.docsA.fmVarLabel":
    'Omitted → decorative svg (aria-hidden=true). Provided → accessible image (role="img" + aria-label={label}).',
  "demo.docsA.fmPropProduct":
    "Canonical product key — wins over glyph when both supplied (canonical = product ?? ...).",
  "demo.docsA.fmPropGlyph":
    "Custom path d string or a FAMILY_GLYPHS token d (resolved through KNOWN_GLYPHS). Used only when product is omitted; unrecognized paths render stroked.",
  "demo.docsA.fmPropSize":
    "Rendered square px size written to svg width={size} and height={size} attributes (viewBox scales proportionally).",
  "demo.docsA.fmPropLabel":
    'Accessible label: when truthy sets role="img" and aria-label on svg; omitted sets aria-hidden="true".',
  "demo.docsA.fmPropHideDot":
    "When true skips rendering the anchor circle; canonical glyphs and custom glyph paths are unaffected.",
  "demo.docsA.fmPropStrokeWidth":
    "Stroke width used only for custom non-canonical paths; canonical product shapes use their own FAMILY_MARKS strokeWidth values.",
  "demo.docsA.fmPropClassName": 'Merged via cn("shrink-0", className) on the svg — shrink-0 prevents flex squishing.',
  "demo.docsA.fmInhGradientIds":
    "Each SVG defines its own linearGradient using a per-instance useId suffix with colons stripped, keeping url(#...) references isolated across multiple FamilyMarks.",
  "demo.docsA.fmInhColors":
    "Material comes from FAMILY_MARK_MATERIAL in familyMarks.ts: φ-position satin gold stops (0% / 38.2% / 61.8% / 100%), a warm contact-shadow filter and a radial droplet-glint anchor dot shared verbatim with favicon files. SVG ground stays transparent.",
  "demo.docsA.fmBehCanonicalShapes":
    "Canonical marks render five shape kinds: stroked path, fillPath, circle, line and rounded rect, preserving each product favicon's stroke caps and joins.",
  "demo.docsA.fmBehSvgArtwork":
    "Product marks share artwork with favicons/*.svg and familyMarkSvg in src/brand/familyMarks.ts. Reuse FamilyMark rather than redrawing single-stroke approximations.",
  "demo.docsA.fmRelWordmark": "Serif Wordmark lockup placed next to FamilyMark in product headers and cards.",
  "demo.docsA.fmRelOg": "1200×630 OG share card canvas in the same ./brand subpath.",
  "demo.docsA.fmRelFavicon":
    "Favicon/FaviconMark handles site-domain icons and Tor/globe fallbacks rather than first-party family marks.",
  "demo.docsA.fmRelService":
    "ServiceIcon renders third-party integration brand glyphs (github, telegram…) by service key.",
  "demo.docsA.fmExProductGridTitle": "Five canonical product marks with labels",
  "demo.docsA.fmExProductGridWhy":
    "Each product key rendered at size={40} with descriptive label so each svg gets role=img and unique gradient id.",
  "demo.docsA.fmExHideDotGlyphTitle": "hideDot lockup and custom path stroke",
  "demo.docsA.fmExHideDotGlyphWhy":
    "hideDot omits anchor circle; custom non-canonical glyph d uses caller strokeWidth={6} while canonical product ignores strokeWidth override.",
  "demo.docsA.bttWhen":
    'Jump back to page top (or bottom with direction="bottom") from a round glass icon button. For inner scroll containers, control visibility with visible and onJump.',
  "demo.docsA.bttVarTop":
    "Default mode shows a ChevronUp icon when window.scrollY exceeds threshold (default 400) and jumps to window top unless onJump overrides it.",
  "demo.docsA.bttVarBottom":
    "Uses a ChevronDown glyph and appears only when scrollable overflow exceeds threshold and the user has not scrolled near the bottom. Label defaults to jump-to-bottom.",
  "demo.docsA.bttVarControlled":
    "Passing visible disables window scroll tracking in favor of host control; onJump replaces the default smooth window scroll (for example inside a chat scroller).",
  "demo.docsA.bttPropDirection":
    "Scroll target direction: selects up or down chevron, target position (0 or page scrollHeight), default localized label and automatic visibility rule.",
  "demo.docsA.bttPropLabel":
    'Accessible label and tooltip of the IconButton, defaulting to localized t("misc.backToTop") or t("misc.jumpToBottom") based on direction.',
  "demo.docsA.bttPropThreshold":
    "Scroll threshold in px for uncontrolled visibility tracking (window mode only — ignored when visible prop controlled).",
  "demo.docsA.bttPropPosition":
    '"fixed" positions against the viewport (end-6 z-40 plus FAB_STACK bottom offset); "absolute" positions against the nearest positioned ancestor (end-6 z-20) with no default bottom offset.',
  "demo.docsA.bttPropVisible":
    "Controlled visibility override — when !== undefined, window scroll listener is not attached and internal visibility state is bypassed.",
  "demo.docsA.bttPropOnJump":
    "Custom jump action override — click calls onJump() and returns immediately without running default window animateScroll.",
  "demo.docsA.bttPropStyle":
    "Inline CSSProperties forwarded to the underlying IconButton (useful for bottom offset or container-specific positioning).",
  "demo.docsA.bttPropClassName":
    "Merged on the IconButton after GLASS and positioning classes, so utilities such as bottom-4 override placement offsets.",
  "demo.docsA.bttInhIconButton":
    'Built on IconButton variant="ghost" with a 40px circular GLASS shell, FAB_STACK bottom offset in fixed mode and glass enter/exit animations. label sets aria-label.',
  "demo.docsA.bttInhFabStack":
    'With position="fixed", FAB_STACK.baseBottom aligns bottom offset with the TOC collapse FAB so the two floating discs do not overlap.',
  "demo.docsA.bttBehExitPresence":
    "During exit, useExitPresence keeps the button mounted with animate-glass-out, pointer-events-none, inert and aria-hidden so it leaves the tab order immediately.",
  "demo.docsA.bttBehScrollListener":
    "Uncontrolled mode attaches a passive window scroll listener and syncs visibility once on mount, removing the listener on unmount or when visible becomes controlled.",
  "demo.docsA.bttBehReducedMotion":
    "Default jumps use animateScroll from hooks, scrolling smoothly when motion is allowed and jumping instantly under reduced motion.",
  "demo.docsA.bttMatSummary":
    "Floating circular GLASS chrome sitting above page content, matching the glass role for elevated controls rather than reading surfaces.",
  "demo.docsA.bttMatGlass":
    "GLASS fragment gives backdrop blur/saturate and frosted border on the 40px round IconButton shell.",
  "demo.docsA.bttMatNote":
    "GLASS is imported by BackToTop.tsx from styles/fragments.ts; closing state adds animate-glass-out/pointer-events-none on top.",
  "demo.docsA.bttRelCanonical": "Canonical BackToTop component route in the layout domain.",
  "demo.docsA.bttRelChassis": "AppShell chassis integrates page-level chrome such as BackToTop.",
  "demo.docsA.bttRelIconBtn": "IconButton primitive rendering the round disc with accessible label.",
  "demo.docsA.bttRelTooltip": "Icon-only buttons like BackToTop also pair label with tooltip semantics.",
  "demo.docsA.bttExDirectionsLocalTitle": "Top and bottom discs in contained stages",
  "demo.docsA.bttExDirectionsLocalWhy":
    'position="absolute" inside relative h-36 boxes with bottom-4 and onJump counters — clicks update local state without scrolling window.',
  "demo.docsA.bttExControlledVisibleTitle": "Controlled visible prop and exit presence",
  "demo.docsA.bttExControlledVisibleWhy":
    "visible controlled by a Button toggles presence: visible=false unmounts immediately under reduced motion / after exit window while skipping window scroll listeners.",
  "demo.docsA.dashWhen":
    "Compose dashboard panels from CARD_FLAT surfaces, TitleWithTips headings, StatTile tiles, CodeCard snippets and PageSkeleton loading transitions.",
  "demo.docsA.dashVarStatTile":
    "Each StatTile renders a div wrapping dt label and dd value. Mount inside a dl element so definition-list semantics stay valid.",
  "demo.docsA.dashVarMono":
    "Renders value in mono type for counters or timings. Values truncate when narrow, so pass the full unrounded figure in title for hover inspection.",
  "demo.docsA.dashVarTips":
    "Non-empty tips renders an interactive bare Button inside a Tooltip; omitting or passing empty tips renders a non-interactive span with the same Info icon.",
  "demo.docsA.dashVarSkel":
    'PageSkeleton sets aria-busy="true" and matches the loaded grid (4 stat cells plus an h-64 panel). Replacing it with loaded content removes the aria-busy wrapper.',
  "demo.docsA.dashBehUnitFont":
    'The unit span switches back to small sans-serif ink-3 type with ms-1 spacing. Pass units via unit (such as "ms") instead of concatenating them into value.',
  "demo.docsA.dashBehLabelWithKey":
    "LabelWithKey places text on the left and a Hotkey group of adjacent Kbd caps on the right, separated by spacing without plus signs. Duplicate key names get unique React keys.",
  "demo.docsA.dashBehCardFlat":
    "CARD_FLAT is a flat bordered paper surface without shadow-card or paper-optics, so stacked dashboard panels sit quietly on the page background.",
  "demo.docsA.dashBehNoCodeInsideCards":
    "The snippet cards demonstrate host AppShell wiring and install commands; consumers should pin an exact @hezhijie0327/zjdesign version.",
  "demo.docsA.dashRelStat": "Serif large-numeral Statistic KPI alternative to compact border-box StatTile.",
  "demo.docsA.dashRelSkeleton": "Skeleton atom primitives that PageSkeleton composes with fixed geometry.",
  "demo.docsA.dashRelTooltip": "Tooltip surface that TitleWithTips wraps around its bare Button trigger.",
  "demo.docsA.dashRelConsole":
    "Console primitives page also composing LabelWithKey and PageSkeleton in an admin frame.",
  "demo.docsA.edWhen":
    "Compose custom TipTap chrome with TipTapToolbar, TipTapBubbleMenu, TipTapMentionMenu and TipTapSlashMenu. TipTapEditor wires them via toolbar and mentionPeople.",
  "demo.docsA.edVarToolbar":
    'Persistent opaque paper format bar (role="toolbar", bg-surface with bottom border, not glass) with hidden-scrollbar horizontal overflow, placed above EditorContent.',
  "demo.docsA.edVarBubble":
    "Floating glass toolbar for inline marks (bold, italic, strike, code, link), shown on non-empty selection while editor or bubble holds focus, or while link input is open.",
  "demo.docsA.edVarMention":
    "Mention pair: register MentionMenu.configure({ people }) in useEditor extensions and render TipTapMentionMenu with the same editor and people. people can hot-update.",
  "demo.docsA.edVarSlash":
    "Slash command listbox driven by slashKey plugin state. TipTapEditor registers the extension by default and mounts the UI when toolbar && !plainMode.",
  "demo.docsA.edPropEditor":
    "TipTap Editor instance shared with EditorContent (useEditor can return null before mount, so guard with editor &&). Pass the exact same editor instance used by the view.",
  "demo.docsA.edPropClassName":
    'Merged via cn() on the role="toolbar" bar after base classes and hidden-scrollbar utilities. Pass rounded-t-card to align flush with a rounded editor card top.',
  "demo.docsA.edInhSameInstance":
    "All four chrome components take the shared TipTap Editor instance and subscribe via useEditorState; pass the same editor your TipTapEditor surface uses.",
  "demo.docsA.edInhEditorPropsNote":
    "Props interfaces are closed (see Types above): BubbleMenu and SlashMenu take editor only, MentionMenu takes editor and people, and TipTapToolbar also takes className.",
  "demo.docsA.edInhLazyNote":
    "TipTap and ProseMirror add substantial bundle weight in the ./editor domain. Lazy-load editor routes rather than statically importing TipTapEditor into landing shells.",
  "demo.docsA.edBehToolbarState":
    "Tracks active state via useEditorState for bold, italic, strike, code, link, headings 1–2 and lists. Actions chain from editor.chain().focus() to return focus to the document.",
  "demo.docsA.edBehBubbleShow":
    "Bubble menu stays hidden on empty selection (unless the link input is open) and requires editor focus or focus inside the bubble, so unfocused selections leave no lingering popover.",
  "demo.docsA.edBehMentionSlashState":
    "TipTapMentionMenu filters people by the plugin query and opens only when matches exist, avoiding empty popovers. Positioned by computeFloatingMenuPos at 224px width.",
  "demo.docsA.edBehSlashLabels":
    "Slash labels localize via package i18n and sync to plugin state with setSlashMenuLabels on locale change, without recreating the editor. Active rows scroll into view.",
  "demo.docsA.edBehTipTapEditorInternal":
    "SlashMenu is always registered; MentionMenu joins when mentionPeople is set and hot-updates in place. Toolbar, bubble and slash render only when toolbar && !plainMode.",
  "demo.docsA.edMatSummary":
    "Persistent toolbars use opaque paper (bg-surface, hairline border) above content; floating bubble and mention menus use elevated glass MENU overlays.",
  "demo.docsA.edMatBar":
    "Toolbar bar is a non-wrapping horizontally scrollable paper strip with a bottom border and compact padding, using SCROLLBAR_NONE to hide scrollbars.",
  "demo.docsA.edMatMenu":
    "BubbleMenu inner panel and mention/slash rows use MENU (glass-strong rounded-menu) and MENU_ROW row recipes for floating chrome.",
  "demo.docsA.edMatDivider": "Toolbar separator fragment separating format groups inside the horizontal strip.",
  "demo.docsA.edMatNote":
    "TOOLBAR_DIVIDER and SCROLLBAR_NONE come from TipTapToolbar, while MENU and MENU_ROW come from the bubble and mention menus. All four are styles/fragments.ts exports.",
  "demo.docsA.edRelEditor": "Canonical TipTapEditor page for controlled markdown/text editing with built-in chrome.",
  "demo.docsA.edRelMarkdown": "Read-only Markdown rendering counterpart to TipTapEditor authoring surfaces.",
  "demo.docsA.edRelIslands": "Markdown block islands (code cards, math, embeds) rendered in document output.",
  "demo.docsA.mapcWhen":
    "From @hezhijie0327/zjdesign/results/map (peer ol required). Use MapCard for a result item with collapsible map, or MapResult for direct coordinates, bbox or GeoJSON.",
  "demo.docsA.mapcVarAutoMap":
    "Forwarded to MapResult autoOpen (default false), keeping the map collapsed behind its toggle button until clicked. Pass true for map-focused result pages.",
  "demo.docsA.mapcVarAuto":
    "Initial open state comes from autoOpen (default false). Closing animates Collapse and then unmounts children so the OpenLayers instance disposes cleanly until reopened.",
  "demo.docsA.mapcVarHasMap":
    "True when both longitude and latitude exist, or boundingbox is non-empty, or geojson is set. When false, MapResult renders only actions (if any) or null, without the map toggle.",
  "demo.docsA.mapcVarPeer":
    "Requires optional peer ol installed in the host. If dynamic import fails on open, the component shows an error Alert with retry instead of throwing.",
  "demo.docsA.mapcPropResult":
    "Search result wire item passed into the card and map. MapCard reads address, data, map_links, content_html, latitude, longitude, boundingbox and geojson.",
  "demo.docsA.mapcPropGlobals":
    "Search globals configuration object passed through to TextResultCard frame (favicon/cdn/url helpers context).",
  "demo.docsA.mapcPropAutoOpenMap":
    "Initial expansion flag forwarded to MapResult's autoOpen (undefined falls back to MapResult's default false).",
  "demo.docsA.mapcInhLabelOnMapResult":
    'MapResult requires label for its closed-state toggle button; when open, the button switches to localized t("hide_map"). MapCard supplies the translated show_map label automatically.',
  "demo.docsA.mapcInhMapCardText":
    'MapCard composes TextResultCard with an address line (name, road, house number, postcode, locality, country joined after dropping empties, dir="auto"), data rows and a collapsible MapResult.',
  "demo.docsA.mapcBehLazyOl":
    "OpenLayers initializes when Collapse mounts the map div and releases on detach. OpenLayers CSS and modules load via dynamic import only inside the open effect.",
  "demo.docsA.mapcBehBboxOrder":
    'boundingbox uses [minLon, minLat, maxLon, maxLat] order when its length is 4. longitude and latitude props are strings (such as "30.2741") parsed into numeric coordinates.',
  "demo.docsA.mapcBehOverMapControls":
    "When open with non-empty longitude and latitude, two overlays appear: a glass recenter IconButton and a CopyButton pill for the coordinates. bbox-only or GeoJSON maps omit them.",
  "demo.docsA.mapcBehMapLinks":
    'result.map_links items render as external outline chips (target="_blank", rel="noreferrer") with a leading ExternalLink icon for third-party resource URLs.',
  "demo.docsA.mapcMatSummary":
    "Map well is an opaque bg-surface frame (.zjs-map) with OpenLayers controls token-themed; over-map floating controls and external link chips use registered fragments.",
  "demo.docsA.mapcMatChip":
    "Outline meta chip skin used by MapResult show/hide Button (alongside MapPin size-3 icon) and MapCard external map link chips.",
  "demo.docsA.mapcMatGlass":
    "GLASS classes merged onto the pill CopyButton over the map well (copy coordinates floating above map imagery — over-map chrome).",
  "demo.docsA.mapcMatNote":
    "CHIP_META_OUTLINE is shared by MapCard and MapResult, while GLASS styles MapResult's over-map copy pill. Both are exported from styles/fragments.ts.",
  "demo.docsA.mapcRelLayouts":
    "ResultsView & layout detection: ResultsLayout includes autoOpenMap flag passed down to collections and MapCard.",
  "demo.docsA.mapcRelCards": "Specialized result cards family built around result wire items like MapCard.",
  "demo.docsA.mapcRelCollapse":
    "Collapse primitive with unmountAfterHide controlling MapResult map mount/unmount lifecycle.",
  "demo.docsA.mapcRelCopy": "CopyButton pill used by MapResult for toast-feedback coordinate copying.",
  "demo.docsA.mapcExCoordsClosedTitle": "Standalone MapResult from string lat/lon",
  "demo.docsA.mapcExCoordsClosedWhy":
    "autoOpen={false} starts with map closed (no OpenLayers download until user opens) — label names the show-map toggle.",
  "demo.docsA.mapcExBboxActionsTitle": "Bounding box extent with inline actions",
  "demo.docsA.mapcExBboxActionsWhy":
    "Passing boundingbox=[minLon, minLat, maxLon, maxLat] satisfies hasMap even without lon/lat props; actions render beside the toggle button.",
  "demo.docsA.donutBehNarrowStack":
    'On narrow cards, stack the 144px ring above its legend on small screens to avoid squeezing labels, e.g. className="flex-col gap-4 sm:flex-row sm:items-center".',
  "demo.docsA.pieBehNarrowStack":
    'For narrow containers, stack the 144px pie above its legend on small screens with className="flex-col gap-4 sm:flex-row sm:items-center".',
} as const;
