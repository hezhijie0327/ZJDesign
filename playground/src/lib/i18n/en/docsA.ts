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
    "options[].icon renders before the label inside an aria-hidden span; size the icon yourself (for example size-4) — label stays a plain string.",
  "demo.docsA.segVarWrap":
    "On narrow containers the tray flex-wraps; once measured as wrapped it switches from rounded-full to rounded-field (sm: rounded-md) with rounded option corners.",
  "demo.docsA.segPropValue":
    "Currently selected option value. Strictly controlled — clicking the already-selected option still emits its value rather than clearing selection.",
  "demo.docsA.segPropOptions":
    "Options to render in order. Each option needs a string label and a value of type T; icon is an optional leading ReactNode. Per-option disabled is not part of the option shape.",
  "demo.docsA.segPropOnChange":
    "Called with the picked option value of type T (never a DOM event). Keyboard arrow/Home/End navigation also calls this before focusing the target option.",
  "demo.docsA.segPropLabel":
    "Accessible name applied to aria-label on the outer role=radiogroup. Never painted as visible text above or inside the tray.",
  "demo.docsA.segPropSize":
    "Track density tier: md uses h-7 options and p-1 tray padding; sm uses h-6 px-2.5 options and p-0.5 padding.",
  "demo.docsA.segPropClass":
    "Extra Tailwind classes merged via cn() onto the outer SEGMENT track container (not onto individual option pills).",
  "demo.docsA.segInhGeneric":
    "Generic parameter T extends string | number is inferred from value and options. Numeric values stay numbers in onChange (only React keys and the re-measure key stringify them).",
  "demo.docsA.segInhButtons":
    'Each option composes Button variant="bare" as a native button with role="radio" and aria-checked — there is no hidden input. Wrap in a native fieldset[disabled] to disable the whole group at once.',
  "demo.docsA.segInhStyle":
    "Sizes and radii come from fragments and semantic tokens (h-7/h-6, rounded-full, rounded-field); SegmentedProps accepts className only, not style or arbitrary data attributes.",
  "demo.docsA.segBehKeyboard":
    "Radio-group keyboard model: roving tabIndex (0 on selected option, or on the first option when no value matches; -1 elsewhere). ArrowRight/ArrowDown advance modulo count, ArrowLeft/ArrowUp go back, Home/End jump to first/last; all of these call onChange and move DOM focus.",
  "demo.docsA.segBehWrap":
    "measureSegmentedWrapped checks tray height minus vertical borders > option height + tray vertical padding + 1px. A ResizeObserver on the group and its parent re-measures on size, size prop and options changes and calls setWrapped only when the boolean row mode flips.",
  "demo.docsA.segBehStamp":
    "The selected pill composes SEGMENT_ITEM_ON with ink-stamp shadow-card and pins inline --stamp-sheen: 0 and --sheen-alpha: 0 so the amber stamp never runs pointer sheen. Idle pills use SEGMENT_ITEM_OFF; transitions cover background-color, color and box-shadow at dur-fast ease-standard.",
  "demo.docsA.segBehNoState":
    "Segmented holds no internal selection state — the host must feed value updates back from onChange. When options change dynamically make sure value still matches one of them (otherwise first option gets tabIndex 0 while none is aria-checked).",
  "demo.docsA.segMatSummary":
    "A recessed warm surface-2 pill tray holding bare Button radios; only the selected segment rises as an amber ink stamp.",
  "demo.docsA.segMatTrack":
    "SEGMENT track: inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-1, with max-w-full flex-wrap appended by the component.",
  "demo.docsA.segMatOn":
    "SEGMENT_ITEM_ON selected pill: SEGMENT_ITEM base plus bg-accent-strong text-accent-contrast, composed with ink-stamp and shadow-card at render time.",
  "demo.docsA.segMatOff":
    "SEGMENT_ITEM_OFF idle pill: transparent on the surface-2 tray with text-ink-2 hovering to text-ink, never an outlined chip.",
  "demo.docsA.segMatNote":
    "These fragment constants are exported from @hezhijie0327/zjdesign/styles and consumed directly by Segmented.tsx; height overrides for size sm and wrap radii are appended via cn().",
  "demo.docsA.segExScopeTitle": "Search scope switch",
  "demo.docsA.segExScopeWhy":
    "Icon-plus-label options in a controlled string state: each option's icon is decorative and the group label names the radiogroup for assistive tech.",
  "demo.docsA.segExCompactTitle": "Compact sm density in a toolbar",
  "demo.docsA.segExCompactWhy":
    'size="sm" tightens option height to h-6 for dense toolbars without shrinking the 13px control font.',
  "demo.docsA.segExWrapTitle": "Wrapping labels in a narrow rail",
  "demo.docsA.segExWrapWhy":
    "Four wide labels inside a max-w-xs container flex-wrap; the component detects the second row and relaxes pill radii so corners never look clipped.",
  "demo.docsA.segRelSwitch": "An immediate on/off boolean toggle, not one-of-many selection.",
  "demo.docsA.segRelRadio": "Native radio group alternative when options belong inside a form label flow.",
  "demo.docsA.segRelDropdown": "Better when options exceed ~6 items or need long labels and menus.",
  "demo.docsA.segRelSelect": 'Form-field select face (rides Dropdown variant="field") for labeled forms.',
  "demo.docsA.sliderWhen":
    "Use Slider for a continuous or stepped numeric value inside a known min/max range that users can scrub directly (volume, opacity, radius, threshold). For precise typed entry pair it with an Input, or use Input/Number input when exact values matter more than scrubbing.",
  "demo.docsA.sliderVarValue":
    "value, min and max are all required numbers. Keep value inside [min, max] from the host; progress math clamps percentage to 0–100 only when max > min.",
  "demo.docsA.sliderVarStep":
    "step defaults to 1 and passes straight to the native range input — fractional steps like 0.5 or coarse steps like 10 share the same skin.",
  "demo.docsA.sliderVarDisplay":
    'Optional right-hand mono readout slot (display string such as "80%") — Slider formats nothing itself and renders no readout span when display is undefined.',
  "demo.docsA.sliderVarCommit":
    "onCommit runs at pointer up or key up — pair with a debounce-free heavy commit (canvas re-render, expensive filter) while onChange drives lightweight local feedback.",
  "demo.docsA.sliderPropValue":
    "Controlled numeric value passed to the native range input's value attribute and converted with Number(event.target.value) on change.",
  "demo.docsA.sliderPropMin": "Lower bound of the range input; required — Slider applies no default minimum.",
  "demo.docsA.sliderPropMax":
    "Upper bound of the range input; required — always pass it even though native HTML defaults to 100.",
  "demo.docsA.sliderPropStep": "Step increment forwarded to the native input's step attribute (default 1).",
  "demo.docsA.sliderPropOnChange":
    "Receives the numeric next value (already Number()-converted), never the DOM ChangeEvent.",
  "demo.docsA.sliderPropLabel":
    "Applied to both aria-label and title on the native range input (and inherited by BarRow-like label text if caller displays a caption separately).",
  "demo.docsA.sliderPropDisplay":
    "Optional right-aligned mono readout node. Renders whenever display !== undefined (even an empty string); omit it to hide the readout column entirely.",
  "demo.docsA.sliderPropDisabled":
    "Sets native disabled on the range input (blocks interaction and onChange) and dims the outer row to opacity-70 instead of opacity-50 so the thumb and track stay legible.",
  "demo.docsA.sliderPropCommit":
    "Optional commit callback wired to onPointerUp and onKeyUp on the native input — receives no value argument; read the latest controlled state in the handler.",
  "demo.docsA.sliderPropClass":
    "Merged with cn() on the outer flex row wrapper (flex min-w-0 flex-1 items-center gap-3).",
  "demo.docsA.sliderPropRef":
    'React 19 ref prop forwarded directly to the underlying <input type="range"> element (focus, value and selection APIs available).',
  "demo.docsA.sliderInhNative":
    'SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "min" | "max" | "onChange" | "size">: remaining native attributes (name, form, aria-*, data-*) spread onto the range input.',
  "demo.docsA.sliderInhSpreadOrder":
    "Caller ...rest spreads FIRST on the input, so curated props (aria-label, className, disabled, min, max, onChange, style, value, type) always win over same-named rest keys. style cannot be passed to replace --range-progress because style is set after ...rest.",
  "demo.docsA.sliderInhFragment":
    'Slider is one of the few native input[type="range"] homes in the package — never hand-roll another range input outside Slider.tsx when styling a slider.',
  "demo.docsA.sliderBehRangeSkin":
    'The input uses class zj-range (plus min-w-0 flex-1) — its track, progress fill and thumb geometry live in src/tokens/base.css under input[type="range"].zj-range, token-driven in light, dark and black tiers.',
  "demo.docsA.sliderBehProgress":
    "Inline style sets only --range-progress to a clamped percentage: max > min ? min(100, max(0, (value-min)/(max-min)*100)) : 0 — CSS reads that custom property to paint the filled portion.",
  "demo.docsA.sliderBehLiveVsCommit":
    "onChange fires continuously on every native change event during scrubbing and keyboard steps; onCommit only fires on pointerup/keyup, so heavy work bound to onCommit never runs per pointer pixel.",
  "demo.docsA.sliderBehAccessibility":
    'Slider renders a plain native range input (implicit role="slider") with native min/max/value/step semantics and label title tooltip — keyboard Arrow/Home/End/PageUp/PageDown behavior is the browser\'s native range behavior.',
  "demo.docsA.sliderMatSummary":
    "A native range track styled by the zj-range token skin paired with an optional mono readout — no extra card or glass shell is drawn by Slider itself.",
  "demo.docsA.sliderMatTrack":
    ".zj-range skin in src/tokens/base.css styles webkit/moz tracks and thumb and reads inline --range-progress for the filled portion.",
  "demo.docsA.sliderMatReadout":
    "Readout span uses META (font-mono text-xs text-ink-3) plus min-w-10 shrink-0 text-end font-mono tabular-nums so digits never jitter horizontally.",
  "demo.docsA.sliderMatNote":
    "META is the fragment constant imported by Slider.tsx; .zj-range is a CSS widget skin in tokens CSS (DESIGN.md allows widget skins there for range pseudo-elements).",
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
    "Use Dropdown for a custom-styled single-select picker, a multi-select menu with checkmarks, or a compact filter chip menu. It is a button-triggered listbox (role=combobox on a Button), not a text input — for free-text filtering or type-ahead entry use Combobox or SearchBox.",
  "demo.docsA.ddVarBoxed":
    "Default trigger: h-9 recessed INPUT field-optics box (text-control label, input idle hover border) — compact control density.",
  "demo.docsA.ddVarField":
    "Form-field face: h-10 INPUT shell with min-w-32, INPUT_IDLE focus border/ring (or INPUT_INVALID danger edge), and muted placeholder text when nothing matches.",
  "demo.docsA.ddVarChip":
    "13px pill trigger riding CHIP_OUTLINE + CHIP_OUTLINE_IDLE (not a form field) — ideal for filter bars and inline toolbar chips.",
  "demo.docsA.ddVarBare":
    "Chrome-less text trigger (px-4 py-2 text-control, bg-surface-2 wash when open) with optional underline bar for tab-like pickers.",
  "demo.docsA.ddPropValue":
    "Controlled value string. In single mode current = options.find(o => o.value === value); in multiple mode keep passing a string and rely on isSelected plus triggerLabel.",
  "demo.docsA.ddPropOptions":
    "List of DropdownOption items. Options render in array order with label, optional icon/hint and disabled flag; passing an empty array disables the trigger automatically.",
  "demo.docsA.ddPropOnChange":
    "Fires with the single picked option value string (never an array or event). In multiple mode the host toggles that value inside its own array/set state.",
  "demo.docsA.ddPropVariant":
    "Trigger skin family — each variant swaps the trigger recipe only; menu rows and floating panel styling stay consistent.",
  "demo.docsA.ddPropAlign":
    "Edge alignment of the floating menu relative to the trigger: start aligns left edges, end aligns right edges (right offset clamped to FLOAT_MARGIN).",
  "demo.docsA.ddPropMultiple":
    "Keeps the menu open after a pick and reads per-row selection from isSelected instead of option.value === value.",
  "demo.docsA.ddPropIsSelected":
    "Membership predicate for multiple mode: drives each option's aria-selected and accent checkmark (defaults to false for options when omitted).",
  "demo.docsA.ddPropLabel":
    "Fallback accessible name of the trigger (ariaLabel ?? label). Also names the portaled role=listbox menu.",
  "demo.docsA.ddPropAriaLabel":
    "Explicit accessible name override — wins over label when both are passed (accessibleName = ariaLabel ?? label).",
  "demo.docsA.ddPropTriggerLabel":
    "Custom content shown inside the trigger instead of the selected option label. Essential in multiple mode where current may not match any single picked value.",
  "demo.docsA.ddPropPlaceholder":
    'Text shown when nothing is selected and triggerLabel/current label are missing (trigger text = triggerLabel ?? current?.label ?? placeholder ?? value). Only variant="field" mutes placeholder color to text-ink-3.',
  "demo.docsA.ddPropInvalid":
    'Danger edge on variant="field": uses INPUT_INVALID plus focus-within danger border, and suppresses the normal open accent ring (open && !invalid).',
  "demo.docsA.ddPropDisabled":
    "Disables the trigger Button (disabled || options.length === 0) and applies opacity-40 on field/boxed shells.",
  "demo.docsA.ddPropMinWidth":
    "Minimum menu width in px — effective menu minWidth is Math.max(trigger width, minWidth ?? 176) and maxWidth clamps to window.innerWidth minus 2×FLOAT_MARGIN.",
  "demo.docsA.ddPropIcon":
    "Leading icon on the trigger — overrides current option's icon (fallback chain icon ?? current?.icon). Options also accept their own icon and hint fields.",
  "demo.docsA.ddPropOnOpen":
    "Called once inside openMenu() only when transitioning from closed to open (never on close or repeated re-render).",
  "demo.docsA.ddInhOverlay":
    "Menu portals to container ?? overlayMenuHost ?? overlayPanel ?? document.body. Overlay hosts from Modal/Drawer context are picked up automatically; pass container to override explicitly.",
  "demo.docsA.ddInhSlots":
    "headerExtra and footer render inside role=presentation wrappers above and below the option list (non-option chrome); wrap interactive header controls so focus stays inside menuRef.",
  "demo.docsA.ddInhClassNames":
    "Three separate merge hooks: className on the outer relative wrapper, triggerClassName on the trigger Button in both open and closed states, and menuClassName on the floating panel.",
  "demo.docsA.ddInhMoreProps":
    "Also available: underline (bare trigger active bar), id (trigger Button id), and align/minWidth responsive placement — DropdownProps does not spread arbitrary props onto the trigger Button.",
  "demo.docsA.ddBehKeyboard":
    "aria-activedescendant focus model: focus stays on the role=combobox trigger button while the menu is open. Closed: ArrowDown/ArrowUp/Enter/Space open. Open: ArrowUp/ArrowDown wrap skipping option.disabled, Home/End jump to first/last enabled option (direction-aware scan), Enter picks active. Space does not pick while open.",
  "demo.docsA.ddBehActiveScroll":
    "Active option kept visible by adjusting only menu.scrollTop directly (lines compute top/bottom deltas against menu rect) — never Element.scrollIntoView, which would also scroll outer page containers and disturb page position.",
  "demo.docsA.ddBehPlacement":
    "Menu placement is fixed-position from the live trigger rect (measureMenuPlacement): opens upward when room below < estimated height + 6px, caps list height at 320px (min 120px when flipped), repositions via rAF on programmatic scroll and closes only when the trigger leaves viewport/clipping ancestors.",
  "demo.docsA.ddBehDismiss":
    "Dismissal ownership is split: Escape is owned by useOverlayLayer (trapFocus: false) so Escape never closes a parent Modal/Drawer together with this menu; outside pointerdown/focusin, non-ctrl wheel outside menu, outside touchmove and window resize close immediately. Scrolling inside menu never closes.",
  "demo.docsA.ddBehSelection":
    "Single mode marks option.value === value, renders an accent Check glyph and closes on pick. Multiple mode marks isSelected?.(value) ?? false and stays open (pick always calls onChange(option.value) either way). Disabled options use native disabled plus opacity-40 and are skipped by stepActive.",
  "demo.docsA.ddMatSummary":
    "Recessed paper INPUT or outline CHIP trigger below, frosted floating glass menu above — glass belongs to the floating listbox chrome, never to a reading surface.",
  "demo.docsA.ddMatField":
    "boxed and field triggers compose INPUT (field-optics recessed shell); field adds h-10 text-control, INPUT_IDLE focus border/ring and INPUT_INVALID danger edge.",
  "demo.docsA.ddMatChip":
    "chip variant composes CHIP_OUTLINE and CHIP_OUTLINE_IDLE (13px pill); bare variant uses plain text classes with an optional bg-accent-strong underline span.",
  "demo.docsA.ddMatMenu":
    "Floating panel uses MENU (GLASS_STRONG + rounded-menu p-1), SCROLLBAR_NONE for its overflow-auto list, z-90 and animate-glass-in / animate-glass-out with origin-top or origin-bottom depending on openUp.",
  "demo.docsA.ddMatRow":
    "Each option row uses MENU_ROW inside a bare Button with role=option, selected label font-medium text-ink and hint line text-xs text-ink-3.",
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
    "Use SearchBox for search entry and compact text fields: capsule for primary search bars, panel for inline list filtering, bare for a chrome-less composer inside your own card, and field as a general TipTap text input. It renders a ProseMirror contenteditable through TipTapEditor — never a native <input> — and onChange passes a string.",
  "demo.docsA.sbVarCapsule":
    'Default: form[role="search"] pill with INPUT shell, rounded-full bg-surface shadow-card, h-12 geometry (py-2 when hideSubmit), magnifier icon and gold primary submit circle unless hideSubmit.',
  "demo.docsA.sbVarPanel":
    "Bordered filter bar: INPUT shell with px-3 py-2 text-control and size-3.5 magnifier, no <form> element, and no suggestions popover (showPanel excludes panel). Clear button renders only when onClear is provided and value is non-empty.",
  "demo.docsA.sbVarBare":
    "Chrome-less inline composer surface dressed by a wrapping card: defaults to multi-line (singleLine false), toolbar shown (toolbar = isBareVariant && !singleLineFinal) and TipTap default markdown format.",
  "demo.docsA.sbVarField":
    'General text field on INPUT field-optics: min-h-10 single-line / min-h-16 multi-line, prefix and suffix slots, invalid ring, format defaults to "text" and NO role="searchbox" (plain textbox role) or magnifier icon by default.',
  "demo.docsA.sbPropValue":
    "Controlled text value — passed to TipTapEditor's value and used verbatim for onSubmit(query).",
  "demo.docsA.sbPropOnChange":
    "Called by TipTapEditor with serialized string text (never an event or stringified HTML unless format is markdown).",
  "demo.docsA.sbPropVariant":
    "Surface recipe — changes chrome, singleLine/toolbar defaults, inner ARIA role and suggestion popover eligibility.",
  "demo.docsA.sbPropOnSubmit":
    "Submit callback receiving current value. Triggered by Enter on single-line/panel/capsule (Cmd/Ctrl+Enter on multi-line bare/field, never Shift+Enter) or the capsule submit button/form submit.",
  "demo.docsA.sbPropPlaceholder":
    'Placeholder text forwarded to TipTapEditor: resolved as placeholder ?? (isField ? "" : t("search.placeholder")).',
  "demo.docsA.sbPropLabel":
    'Accessible label set as aria-label on the contenteditable surface (and TipTap label). Defaults to package i18n t("search.inputLabel").',
  "demo.docsA.sbPropHideSubmit":
    "Capsule only: hides the gold primary submit circle and switches form padding/height from h-12 pe-2 ps-5 to py-2 pe-2 ps-4.",
  "demo.docsA.sbPropOnClear":
    'Clear handler override: when provided, clicking clear calls onClear() INSTEAD of onChange("") — your onClear must reset host state (as Switch-like controlled value otherwise stays unchanged). Without onClear it calls onChange("") and reopens the suggestion list. Always refocuses the editor afterwards.',
  "demo.docsA.sbPropSuggestions":
    'Suggestion rows for non-panel variants. Popover only renders when suggestions.length > 0 or footer is set (and !isPanel && isOpen). Not shown for variant="panel".',
  "demo.docsA.sbPropOpen":
    "Controlled suggestion popover open state (open ?? innerOpen). Uncontrolled mode opens on root focus when !isPanel && !disabled and closes on blur outside root/popover.",
  "demo.docsA.sbPropOnOpenChange":
    "Fires whenever internal setOpen(next) is requested (only updates inner state when open is uncontrolled).",
  "demo.docsA.sbPropActiveIndex":
    "Controlled visual highlight index for suggestion rows (aria-selected and bg-surface-2/60). Default -1 highlights none — SearchBox has NO internal ArrowUp/ArrowDown handler and never updates activeIndex itself.",
  "demo.docsA.sbPropOnSuggestionSelect":
    "Optional extra callback after picking a suggestion row. pick() always runs onChange(suggestion.value) and setOpen(false) first, then calls onSuggestionSelect(suggestion).",
  "demo.docsA.sbPropInvalid":
    'Danger ring styling: shellFocusClass switches INPUT_FOCUS_WITHIN for INPUT_INVALID + focus-within danger border/ring and sets aria-invalid="true" on the editable content.',
  "demo.docsA.sbPropDisabled":
    "Disables editing on TipTap (editable=false), blocks form submit and suggestion auto-open, and dims non-field shells with pointer-events-none opacity-40.",
  "demo.docsA.sbPropSingleLine":
    "Overrides line splitting and Enter-to-submit mode. Defaults to !isBareVariant (true for capsule/panel/field, false for bare). Passed straight to TipTapEditor singleLine.",
  "demo.docsA.sbPropFormat":
    'Serialization format forwarded as format ?? (isField ? "text" : undefined): field defaults to plain text, bare keeps TipTap markdown default.',
  "demo.docsA.sbPropPrefix":
    'Leading slot rendered via leadingIcon only for variant="field" (capsule and panel always show their own Search icon; bare renders no leadingIcon slot).',
  "demo.docsA.sbPropSuffix":
    "Trailing slot inside controls rendered before the clear and submit buttons on all four variants (wrapped in a shrink-0 text-ink-3 span sizing child svgs to size-4).",
  "demo.docsA.sbInhTipTap":
    'Input engine is TipTapEditor (ProseMirror). Non-field variants set editableProps role="searchbox" while field leaves default textbox role; autoCapitalize="none", spellCheck=false and aria-label come from SearchBox. Pass editableProps to override/extend attributes (spread last on editableProps object).',
  "demo.docsA.sbInhPassThrough":
    "Extra pass-through props to TipTapEditor include onKeyDownCapture (runs before SearchBox's own submit capture), onKeyDown (invoked inside handleEditorCapture), editableRef (composed with internal editableDom ref), ghostText, toolbar, compact, dense, maxHeight, id and footer (footer renders inside suggestion Popover).",
  "demo.docsA.sbInhLabels":
    'Localized defaults come from useZjT(): clearLabel → t("searchbox.clear"), submitLabel → t("searchbox.submit"), suggestionsLabel → t("searchbox.suggestions"). Other pass-through geometry defaults: dense = false, panelMaxHeight = 384, compact = !isBareVariant, toolbar = isBareVariant && !singleLineFinal, ghostText = null.',
  "demo.docsA.sbBehIme":
    "IME-safe submit guard: handleEditorCapture checks event.nativeEvent.isComposing || event.keyCode === 229 and returns early (also skips when event.defaultPrevented, disabled or no onSubmit). CJK composition Enter never submits a half-composed query.",
  "demo.docsA.sbBehLastSuggestions":
    "Closing-flicker guard: lastSuggestions ref caches the last non-empty suggestions array so panelSuggestions keeps rendering rows while the Popover plays its exit animation instead of flashing empty mid-close.",
  "demo.docsA.sbBehMouseDown":
    'Suggestion rows are bare Buttons with role="option" and tabIndex={-1} inside a role="listbox". Selection runs on onMouseDown with event.preventDefault() so focus never leaves the TipTap editor to the button before pick runs.',
  "demo.docsA.sbBehRowContent":
    "Suggestion row content: optional image renders an <Image> size-9 rounded-lg thumbnail with a Search fallback; text stack shows suggestion.title ?? suggestion.label in a truncate span plus optional subtitle in text-xs text-ink-3.",
  "demo.docsA.sbMatSummary":
    'SearchBox fields ride optical INPUT paper surfaces; suggestion popovers use floating glass via Popover variant="strong" with MENU_ROW option rows.',
  "demo.docsA.sbMatInput":
    "INPUT fragment gives the recessed field-optics background and rounded-field border shell to capsule, panel and field variants (capsule rounds it further with rounded-full).",
  "demo.docsA.sbMatFocus":
    "INPUT_FOCUS_WITHIN supplies border/background transition plus focus-within accent ring; INPUT_INVALID plus explicit focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20 replaces it when invalid.",
  "demo.docsA.sbMatRow":
    "MENU_ROW styles each suggestion option row; active row adds bg-surface-2/60 and aria-selected=true.",
  "demo.docsA.sbMatNote":
    'Fragments listed are imported directly by SearchBox.tsx. Suggestion popover styling itself comes from elements/Popover (variant="strong"), not SearchBox classes.',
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
    "Use Kbd to render keyboard keys and shortcut hints inside prose, menus or command labels. It is a purely presentational, non-interactive chip — never wrap a click action inside it (use Button or a menu item for clickable actions).",
  "demo.docsA.kbdVarSpan":
    "Default element: inline <span> — safe inside buttons, menu rows and headings where a <kbd> tag is not required.",
  "demo.docsA.kbdVarKbd":
    'Semantic <kbd> element via as="kbd" with the exact same visual recipe — preferred for literal keyboard input in documentation prose.',
  "demo.docsA.kbdVarBare":
    "Drops the keycap shell down to font-mono text-xs text-ink-2 — use inside a shared combo frame (like MONO_CHIP) where one box holds the whole chord.",
  "demo.docsA.kbdPropChildren": "Key glyph or label text to render inside the span/kbd element.",
  "demo.docsA.kbdPropBare":
    "When true skips MONO_CHIP, rounded-field and shadow-keycap classes entirely, applying only font-mono text-xs text-ink-2.",
  "demo.docsA.kbdPropAs":
    'Rendered tag name: "span" (default) or semantic "kbd" — classes and styling are identical between the two.',
  "demo.docsA.kbdPropClass":
    "Merged via cn() after the shell/bare classes — overrides spacing, color or shadow utilities cleanly.",
  "demo.docsA.kbdInhProps":
    "KbdProps is a small closed interface ({ children, className?, bare?, as? }) — it does NOT extend HTMLAttributes: onClick, style, title, id and aria-* props are rejected by TypeScript (wrap in a span if you need layout attributes).",
  "demo.docsA.kbdInhKeycap":
    "Non-bare recipe composes MONO_CHIP (border, font-mono, text-xs, text-ink-2) with rounded-field bg-surface px-1.5 shadow-keycap: cn() merges semantic rounded-field over CHIP rounded-full and px-1.5 over px-2.5 so it reads as a keycap, not a round chip.",
  "demo.docsA.kbdInhClose":
    "Kbd is one of the approved raw HTML wrappers inside src/atoms — its simplicity is intentional. Never put Kbd inside Kbd and avoid nesting interactive elements around it.",
  "demo.docsA.kbdBehShadow":
    "shadow-keycap is a registered token shadow tier in cn.ts shadow group (shadow-card, shadow-pop, shadow-keycap, shadow-keycap-held all merge cleanly with className overrides).",
  "demo.docsA.kbdBehComboSeparators":
    'Kbd renders children verbatim and never inserts "+" between keys — multi-key chords supply their own separator spans (mark decorative separators aria-hidden="true" so screen readers do not announce plus signs between every key).',
  "demo.docsA.kbdBehSemantic":
    'Choosing as="kbd" changes only the DOM tag for HTML semantics (<kbd> denotes user keyboard input); CSS classes stay identical so mixing span and kbd on one row never misaligns baselines.',
  "demo.docsA.kbdMatSummary":
    "Keycaps sit on opaque paper (bg-surface + border-line) with a physical bottom key shadow (shadow-keycap) — solid mini keycaps, not translucent glass.",
  "demo.docsA.kbdMatMono":
    "MONO_CHIP base supplies font-mono text-xs, border-line and rounded-full, which Kbd then narrows with rounded-field, bg-surface, px-1.5 and shadow-keycap.",
  "demo.docsA.kbdMatBare":
    "Bare mode keeps only mono type and ink-2 color so it sits quietly inside a single outer MONO_CHIP frame.",
  "demo.docsA.kbdMatNote":
    "MONO_CHIP is exported from @hezhijie0327/zjdesign/styles; shadow-keycap and rounded-field are token-backed utilities registered in cn.ts.",
  "demo.docsA.kbdExSeqTitle": "Semantic kbd sequence in prose",
  "demo.docsA.kbdExSeqWhy":
    'as="kbd" marks real user input semantically while inline separators stay plain text outside each keycap.',
  "demo.docsA.kbdExComboTitle": "Bare keys inside one combo frame",
  "demo.docsA.kbdExComboWhy":
    "bare removes per-key borders so Ctrl+K and ⌘+Shift+P read as single keycaps with inner labels rather than separate pills.",
  "demo.docsA.kbdRelLabelKey": "Label with right-aligned shortcut keycap pair for settings rows.",
  "demo.docsA.kbdRelButton": "Clickable action control when a key-looking element must actually trigger an action.",
  "demo.docsA.kbdRelTooltip": "Pair keyboard shortcut hints with tooltip content on icon-only toolbar buttons.",
  "demo.docsA.kbdRelBadge": "Status or count pill with tones and solid/outline variants (for non-keyboard metadata).",
  "demo.docsA.copyWhen":
    "Use CopyButton whenever the user action is copying text to the clipboard — inline code, shell commands, API keys, share URLs or generated markdown. It is the ONE copy control: it wraps useCopy, clipboard permission failure handling and feedback so callers never re-implement clipboard logic.",
  "demo.docsA.copyVarIcon":
    'Default shape (variant omitted or "icon"): IconButton face with a Copy glyph (size-4) that swaps to a text-ok Check during the feedback window.',
  "demo.docsA.copyVarPill":
    'variant="pill": Button variant="bare" face dressed in OUTLINE_PILL (h-9 bg-surface px-3 py-0) with leading icon and visible text — for standalone copy rows.',
  "demo.docsA.copyVarSwap":
    'feedback="swap" (default): holds the copied Check state for feedbackMs (1600ms default) and recolors the pill border/text to ok tokens.',
  "demo.docsA.copyVarToast":
    'feedback="toast": suppresses the local swap window (useCopy(0)) and emits an ok toast instead — useful for async export getters where a toast reads clearer than an icon flash.',
  "demo.docsA.copyPropValue":
    "String to copy OR a synchronous/async getter (() => string | Promise<string>) — copyText awaits the getter before writing. Getter rejections count as copy failure.",
  "demo.docsA.copyPropVariant":
    'Discriminant between the two shapes: omit or pass "icon" for the icon-only branch, pass literal "pill" for the labeled pill branch. Controls which extra props (icon, text vs IconButton props) TypeScript allows.',
  "demo.docsA.copyPropLabel":
    'Accessible label (defaults to t("copy.idle")). On pill it also serves as fallback visible text when text is omitted; when copiedLabel is set and feedback active, aria-label switches to copiedLabel.',
  "demo.docsA.copyPropCopiedLabel":
    "Temporary label shown while copied is true: swaps aria-label on both shapes, pill visible text, and adds a sr-only span on the icon shape.",
  "demo.docsA.copyPropFeedback":
    'Feedback channel: "swap" (icon/label swap for feedbackMs) or "toast" (toast notification). Failure always uses toast regardless of this choice.',
  "demo.docsA.copyPropFeedbackMs":
    "Duration in milliseconds for the copied=true window in swap mode. Consecutive copies clear and restart this timer so rapid clicks never end feedback early.",
  "demo.docsA.copyPropToastText":
    'Message for the success toast when feedback="toast" (resolved as toastText ?? t("copy.copied")). Not shown for swap mode.',
  "demo.docsA.copyPropText":
    'Pill-only visible label. Displayed text while idle is (text ?? resolvedLabel) and while copied with copiedLabel it becomes copiedLabel. Never allowed on variant="icon" (typed icon?: never / text?: never on icon branch).',
  "demo.docsA.copyPropIcon":
    'Pill-only leading icon override (defaults to <Copy className="size-4" />); while copied it is replaced by the Check glyph regardless of custom icon. Never allowed on variant="icon".',
  "demo.docsA.copyInhIconBranch":
    'Icon branch props = CopySharedProps & Omit<IconButtonProps, "label" | "children" | "onClick" | "value" | "variant"> & { variant?: "icon" } — size, disabled, shape and dot pass to IconButton, but onClick and children are owned by CopyButton.',
  "demo.docsA.copyInhPillBranch":
    'Pill branch props = CopySharedProps & Omit<ButtonProps, "label" | "children" | "onClick" | "value" | "variant"> & { variant: "pill", icon?, text? } — Button size/disabled/type spread via ...buttonProps onto Button variant="bare".',
  "demo.docsA.copyInhClipboard":
    'Clipboard write is navigator.clipboard.writeText(text) (via copyText in hooks/useCopy) — modern async Clipboard API only, no deprecated execCommand("copy") fallback. Insecure origins or denied permissions reject and land in failure feedback.',
  "demo.docsA.copyBehFailure":
    'Failure contract: useCopy().copy catches errors and resolves false; CopyButton then calls toast(t("copy.failed"), "danger") — including when an async value getter throws or clipboard permission is denied.',
  "demo.docsA.copyBehCopiedIcon":
    'Copied state visuals: both shapes swap their main glyph to <Check aria-hidden="true" className="size-4 text-ok" />; pill additionally adds border-ok text-ok to OUTLINE_PILL via cn().',
  "demo.docsA.copyBehTiming":
    'When feedback="toast", CopyButton passes 0 as the timer duration to useCopy — copied flips true and immediately schedules a 0ms reset, so pill/icon glyphs stay stable and only the toast confirms the copy.',
  "demo.docsA.copyBehToasterHost":
    "Toast notifications require a mounted Toaster host in your app root to be visible (the package exports Toaster and the global toast bus).",
  "demo.docsA.copyMatSummary":
    "CopyButton inherits its material from Button or IconButton rather than inventing a third shell: pill is an outline pill on bg-surface, icon is a standard IconButton face.",
  "demo.docsA.copyMatPill":
    'OUTLINE_PILL fragment plus h-9 bg-surface px-3 py-0 and optional copied border-ok text-ok compose the pill skin on Button variant="bare".',
  "demo.docsA.copyMatIcon":
    "Icon shape delegates className directly to IconButton — hover/active/disabled states and geometry come from IconButton's own variant and size props.",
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
    'value accepts a getter — pass () => buildExport() to compute markdown or fetch text on demand and surface confirmation through feedback="toast" with toastText.',
  "demo.docsA.copyRelButton": 'General command button — CopyButton pill composes Button variant="bare" internally.',
  "demo.docsA.copyRelIconBtn": "Icon-only trigger base — CopyButton icon variant composes IconButton internally.",
  "demo.docsA.copyRelToast": "Mount Toaster once in the app root so toast-mode copy feedback renders.",
  "demo.docsA.copyRelCodeCard": "Code blocks whose header already integrates a CopyButton wired for code copying.",
} as const;
