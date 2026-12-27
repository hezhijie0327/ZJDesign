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
  "demo.docsA.accWhen":
    "Use Accordion to collapse secondary sections behind short header rows while keeping several or one section open at a time (FAQs, settings groups, filter detail panels). It draws its own CARD + DIVIDE_LIST surface — mount it directly on the page rather than inside another padded card.",
  "demo.docsA.accVarSingle":
    'Uncontrolled single-open defaults to the FIRST item open (defaultValue ?? items[0]?.id). Clicking an open item collapses it to "" (zero open items is allowed).',
  "demo.docsA.accVarMultiple":
    "multiple switches uncontrolled initial state to an empty array and makes toggling accumulate ids into an array instead of replacing a string.",
  "demo.docsA.accVarExtra":
    "Extra trailing slot per item rendered between the flex-1 title and the chevron (chips, meta counts) — keep it non-interactive or stop propagation if clickable.",
  "demo.docsA.accVarUnmount":
    "Keeps closed panels mounted by default (instant reopen, DOM state preserved); pass true to unmount content after Collapse's hide transition.",
  "demo.docsA.accPropItems":
    "Rows in order. Each item needs a unique string id (used in header/panel DOM ids and selection state), title, content, and optional extra / disabled.",
  "demo.docsA.accPropValue":
    "Controlled open id (string) or open id array. When defined, internal state updates are skipped and only onValueChange fires.",
  "demo.docsA.accPropDefaultValue":
    'Initial open state for uncontrolled usage. Fallback when omitted is [] for multiple mode, otherwise items[0]?.id ?? "".',
  "demo.docsA.accPropOnValueChange":
    'Fires with next string (single string mode) or next string array (array mode). Type is a union — narrow with typeof value === "string" in host handlers.',
  "demo.docsA.accPropMultiple":
    "Enables multi-open initial state and is reflected in uncontrolled inner default; note open shape is actually driven by whether value/defaultValue/inner is a string or array (pass array defaultValue/value to keep array semantics explicit).",
  "demo.docsA.accPropUnmountAfterHide":
    "Forwarded to Collapse: when false closed panels stay mounted; when true panels unmount after the fold transition completes.",
  "demo.docsA.accPropClassName": "Merged via cn() on the outer CARD + DIVIDE_LIST container.",
  "demo.docsA.accInhHeaderBtn":
    'Header rows compose Button variant="bare" (native type="button") with aria-expanded and aria-controls pointing at panelId — never hand-roll header buttons around Accordion.',
  "demo.docsA.accInhCollapse":
    'Panels render elements/Collapse with role="region" and aria-labelledby={headerId} (useId-based per-instance prefix avoids id collisions across multiple accordions on one page).',
  "demo.docsA.accInhClosedProps":
    "AccordionProps is closed (no native div prop spreading): pass className for layout overrides and item.disabled per row rather than expecting data-* on the root.",
  "demo.docsA.accBehSingleToggle":
    'Single string mode toggle computes next = open === id ? "" : id (so clicking open closes all). Array branch computes next = open.includes(id) ? open.filter(v => v !== id) : [...open, id] and appends the id at the END of the array (open array order reflects click order, not items order).',
  "demo.docsA.accBehDisabled":
    "Disabled items set native disabled on the header Button plus opacity-40, and the onClick wrapper also guards if (!item.disabled) — programmatic click or keyboard activation cannot toggle a disabled row.",
  "demo.docsA.accBehChevron":
    "ChevronDown (size-4 text-ink-3) rotates 180° via transition-transform when open; header row animates background color to hover:bg-surface-2 only (no height animation on header).",
  "demo.docsA.accMatSummary":
    "Accordion is a lifted paper surface (opaque CARD) divided by hairlines, with flat bare Button headers — never glass or a sheen card.",
  "demo.docsA.accMatCard": "Outer shell fragment: rounded-card border border-line bg-surface paper-optics shadow-card.",
  "demo.docsA.accMatDivide":
    "Outer fragment: divide-y divide-line/70 adding hairline separators between adjacent items (wrapped in per-item divs).",
  "demo.docsA.accMatNote":
    "CARD and DIVIDE_LIST are imported from styles/fragments.ts by Accordion.tsx; inner content padding (px-5 pb-4 text-sm text-ink-2) is inline utility classes.",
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
    "Use Statistic for a single KPI headline — a large serif numeral with an optional mono unit, small delta line and quiet caption label. Compose several in a grid (as in Dashboard metrics) or pass an AnimatedNumber inside value for tweened counters.",
  "demo.docsA.statVarInk": "Default value color: text-ink (ink foreground on paper surfaces).",
  "demo.docsA.statVarAccent": "Amber value color: text-accent for the featured or highlighted KPI in a row.",
  "demo.docsA.statVarUnit":
    "Rendered inside the serif headline line after value as a mono text-sm text-ink-3 span with ms-1 spacing — keeps units subordinate to the numeral.",
  "demo.docsA.statVarDelta":
    'Unstyled wrapper <p className="mt-1 text-xs"> — you supply the colored chip or span inside (e.g. text-ok / text-danger) and choose semantics (negative change is not automatically red).',
  "demo.docsA.statPropValue":
    'Headline content. Numbers render raw via React without locale grouping — pass a preformatted string like "12,845" or an <AnimatedNumber> node for formatted/tweened values.',
  "demo.docsA.statPropLabel":
    "Caption rendered at the BOTTOM of the block (after value and after delta) in text-xs text-ink-3 — DOM order is value (+unit), delta, label, not label-first.",
  "demo.docsA.statPropUnit":
    "Suffix unit (ms, models, tokens) inside the headline line; switches font to font-mono text-sm font-normal text-ink-3 so it never inherits bold 3xl serif.",
  "demo.docsA.statPropDelta":
    "Optional trend row between value and label. You control its color classes — Statistic adds no trend color logic of its own.",
  "demo.docsA.statPropTone":
    "Tint applied only to the headline <p> numeral (text-ink vs text-accent); unit, delta and label keep their own fixed colors.",
  "demo.docsA.statPropClassName":
    "Merged on the outer min-w-0 div — use min-w-0 children and grid layouts for responsive KPI rows.",
  "demo.docsA.statInhNoCard":
    "Statistic draws NO card shell or border (just a min-w-0 div with text) — wrap groups in your own surface, grid or dl as appropriate.",
  "demo.docsA.statInhFontScale":
    "Headline type is font-serif text-3xl font-bold leading-tight tabular-nums — fixed 3xl tier (override via className on Statistic root does not target inner p, so prefer default size for alignment across KPI rows).",
  "demo.docsA.statBehOrder":
    "DOM order is: <p> headline (value + unit span) → optional <p> delta → optional <p> label. Screen readers and visual flow read number before its caption label.",
  "demo.docsA.statBehSlots":
    'All slots (value, label, unit, delta) are ReactNode and render verbatim via truthy checks (0 as value renders "0"; empty string "" is falsy so unit/delta/label empty strings render nothing — fine since they are optional slots).',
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
    "Use List for compact vertical stacks of uniform rows with optional leading avatar/icon, bold single-line title, muted description and trailing meta/actions. Switch to SortableList when row order can be rearranged, or ProTable when rows need multi-column sorting.",
  "demo.docsA.listVarCard": "Default: wraps rows in a CARD shell with overflow-hidden and DIVIDE_LIST hairlines.",
  "demo.docsA.listVarNoCard":
    "Drops the CARD shell and outer className merge wrapper to a plain div — embed inside an already-framed panel without double borders.",
  "demo.docsA.listVarOnClick":
    'Items carrying onClick render as full-width Button variant="bare" rows; items without onClick render as plain div rows.',
  "demo.docsA.listVarSlots":
    "leading and trailing are ReactNode slots flanking the flex-1 title/description stack (avatar, Favicon, Meta, Badge).",
  "demo.docsA.listPropItems":
    "Row models keyed by item.id (keys are item.id strings — keep them unique). Title/description truncate to one line.",
  "demo.docsA.listPropCard":
    'True renders outer div with cn(CARD, "overflow-hidden", className); false returns <div className={className}>{body}</div> without CARD classes.',
  "demo.docsA.listPropClassName": "Applied to outer CARD wrapper when card=true, or plain outer div when card=false.",
  "demo.docsA.listInhRowFragment":
    "Both clickable and non-clickable rows use LIST_ROW (group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:gap-6 sm:px-6) — non-clickable div rows still paint hover wash because LIST_ROW includes hover:bg-surface-2.",
  "demo.docsA.listInhBody":
    "Rows sit inside <div className={DIVIDE_LIST}> — List renders div/span/Button structure (not ul/li). Do not wrap in <ul> expecting list semantics.",
  "demo.docsA.listBehTruncate":
    'Title renders <span className="block truncate text-sm font-medium text-ink"> and description <span className="mt-0.5 block truncate text-xs text-ink-3"> inside a min-w-0 flex-1 text-left span — both are single-line ellipsis.',
  "demo.docsA.listBehDisabled":
    "Clickable disabled rows set native disabled on Button and pass onClick={item.disabled ? undefined : item.onClick} (double protection). Non-clickable rows apply opacity-40 when disabled — note LIST_ROW hover wash still applies to them.",
  "demo.docsA.listMatSummary":
    "Opaque paper card option with hairline-divided bare-button rows — no interactive sheen on rows.",
  "demo.docsA.listMatCard":
    "Default outer card shell (rounded-card border border-line bg-surface paper-optics shadow-card) plus overflow-hidden.",
  "demo.docsA.listMatDivide": "Inner stack fragment: divide-y divide-line/70 between row wrappers.",
  "demo.docsA.listMatRow": "Per-row spacing, flex layout and hover wash; clickable rows append w-full text-left.",
  "demo.docsA.listMatNote":
    "All three fragments come from styles/fragments.ts via List.tsx; leading/trailing nodes bring their own spacing (row gap-4 handles separation).",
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
    "Use Meta for quiet inline metadata strips — timestamps, read time, locale, tag tokens — in a single mono line that wraps gracefully on narrow screens. Use List or Descriptions for structured multi-row records.",
  "demo.docsA.metaVarLabel":
    "When item.label is provided it renders in text-ink-3 before the value span (gap-1.5), while item.value renders brighter in text-ink-2.",
  "demo.docsA.metaVarBare":
    "Omit label for bare values (dates, counts, #tags) — the wrapper renders no label span at all.",
  "demo.docsA.metaPropItems":
    "Ordered metadata pairs. Each item needs a value ReactNode and optional label ReactNode. Items are keyed by array index internally — use Meta for static text/meta, not stateful inputs per item.",
  "demo.docsA.metaPropClassName":
    "Merged via cn() on the outer flex wrapper after META — e.g. override text-xs or add mt-2.",
  "demo.docsA.metaInhFragment":
    'Outer wrapper is cn("flex flex-wrap items-center gap-x-4 gap-y-1", META, className) — META gives font-mono text-xs text-ink-3 to the whole strip so child spans override only color (label text-ink-3, value text-ink-2).',
  "demo.docsA.metaInhSemantics":
    "Renders plain div + span elements (no dl/dt/dd or time tags). Wrap timestamps in your own <time> node inside value if machine-readable datetime is needed.",
  "demo.docsA.metaBehWrap":
    "Outer flex-wrap with gap-x-4 gap-y-1 lets long metadata lists wrap cleanly between items with consistent horizontal and vertical rhythm — never overflows a narrow flex item when text is wrappable.",
  "demo.docsA.metaBehLabels":
    'Label span renders only when truthy (item.label ? ... : null) — passing label="" behaves the same as omitting label.',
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
    "Use Descriptions for read-only key-value detail sheets — package versions, metadata records, configuration facts — rendered as semantic <dl><dt><dd> pairs. Choose columns by field count and let container width govern breakpoints.",
  "demo.docsA.descVarOne":
    "Single column at every container width (grid-cols-1) — suited for narrow drawers, side rails and long values.",
  "demo.docsA.descVarTwo": "Default: 1 column below @sm container width, @sm:grid-cols-2 at and above @sm.",
  "demo.docsA.descVarThree":
    "Responsive ladder: 1 column narrow, @sm:grid-cols-2 at @sm+, and @lg:grid-cols-3 at @lg+ container width.",
  "demo.docsA.descVarBordered":
    "Default bordered ledger: rounded-xl border border-line on dl, overflow-hidden and border-t hairlines between item cells; bordered={false} removes frame and adds gap-y-3.",
  "demo.docsA.descPropItems":
    "Label/value pairs in reading order. Keep values concise or wrappable strings; long URLs break with break-words inside dd.",
  "demo.docsA.descPropColumns":
    "Column count at wider container tiers (literal union 1 | 2 | 3 — other numbers rejected by TypeScript). Below @sm every variant collapses to one column except columns={1} which is always grid-cols-1.",
  "demo.docsA.descPropBordered":
    "Ledger grid border vs open hairline-free spacing — controls dl border/rounded-xl/overflow-hidden and row border-t rules plus firstRowReset classes.",
  "demo.docsA.descPropClassName":
    "Merged via cn() onto the <dl> element itself (not the outer @container div — outer div is fixed w-full min-w-0 @container).",
  "demo.docsA.descInhContainer":
    '@container sits on an outer <div className="w-full min-w-0 @container"> while grid-cols and @sm/@lg queries live on inner <dl> — intentional fix preventing container-type inline-size from collapsing <dl> intrinsic width to 0 when placed as a flex item.',
  "demo.docsA.descInhCellPair":
    'Each item is a flex wrapper <div> holding <dt className="shrink-0 text-xs text-ink-3"> and <dd className="min-w-0 flex-1 break-words text-end text-sm text-ink @sm:text-start"> — label and value sit SIDE-BY-SIDE in one row cell, not stacked.',
  "demo.docsA.descBehAlign":
    "Value dd is right-aligned on narrow containers (text-end) and switches to start-aligned at @sm (via @sm:text-start) — plan values that look tidy both right-aligned and left-aligned.",
  "demo.docsA.descBehFirstRow":
    "bordered first-row top-border removal uses container-query variants: columns=1 resets first child; columns=2 resets first child plus @sm:[&>*:nth-child(-n+2)]; columns=3 also resets first 2 at @sm and first 3 at @lg — border hairlines never double up on the outer border.",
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
    "Use ComparisonTable for feature-by-tier comparison matrices — plan tiers, model capabilities, engine support — where cells are booleans, dashes or short text and one tier may be highlighted. For data rows that sort/paginate use ProTable instead.",
  "demo.docsA.ctVarBool":
    "true renders CircleCheck (text-ok, aria-label from localized comparison.yes); false renders CircleX (text-ink-3, aria-label from localized comparison.no) — both centered mx-auto size-4.",
  "demo.docsA.ctVarNull":
    'null or undefined renders an aria-hidden Minus dash (text-ink-3 size-4 mx-auto) — missing values never look like a cross ("no").',
  "demo.docsA.ctVarHighlight":
    "Highlights one data column (0-based index into columns, EXCLUDING the feature column) with bg-accent-soft on cells and bg-accent-soft text-accent on its header.",
  "demo.docsA.ctVarRowHi":
    "Per-row highlight flag paints the whole row bg-surface-2 (rowClassName) and colors the feature header cell text-accent instead of text-ink.",
  "demo.docsA.ctPropColumns":
    "Data column headers ONLY — do not include the feature column header (a leading empty header cell is added automatically by baseColumns).",
  "demo.docsA.ctPropRows":
    "Comparison rows: feature label plus values array indexed parallel to columns (values[i] maps to columns[i]).",
  "demo.docsA.ctPropHighlightColumn":
    "Zero-based index into columns (so columns=[Free, Pro] with highlightColumn={1} highlights Pro). Out-of-range index highlights nothing without throwing.",
  "demo.docsA.ctPropCaption":
    "Accessible table caption forwarded to TableBase (describes the matrix to screen readers).",
  "demo.docsA.ctPropClassName": "Forwarded to TableBase className.",
  "demo.docsA.ctInhTableBase":
    'Built on elements/TableBase with rowHeaderKey="__feature" — feature cells render semantic <th scope="row"> while column headers render <th scope="col">.',
  "demo.docsA.ctInhShortValues":
    "Cell lookup is row.values[i] — when a row provides fewer values than columns, missing indices are undefined and safely render the Minus dash.",
  "demo.docsA.ctBehRenderCell":
    'renderCell branches strictly: value === true → CircleCheck; value === false → CircleX (strict boolean checks — string "true" is NOT treated as boolean true!); value === null || value === undefined → Minus; else <span className="text-control text-ink-2">{value}</span>.',
  "demo.docsA.ctBehBothHighlights":
    "Column highlight and row highlight are independent: a row with highlight={true} gets rowClassName bg-surface-2, while a highlighted column's tdClassName also carries bg-accent-soft — the column's td background sits on the cell above the row background.",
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
    "Use ProTable for client-side sortable tables with optional pagination and clickable rows — engine stats, logs, model lists of moderate size. Sorting and slicing run synchronously on the client; for server-driven pages fetch and pass the current page rows (omit or coordinate pageSize accordingly).",
  "demo.docsA.ptVarSort":
    "Set sortable: true AND provide sortValue: (row) => string | number. Header renders SortHeader and cycles sort state via useSortState.",
  "demo.docsA.ptVarPage":
    "Omit pageSize (or pass 0) to render all rows with NO pagination footer. Pass a positive number to mount the META range label + Pagination control below the table.",
  "demo.docsA.ptVarAlign":
    'Column align "start" | "end" | "center" maps to th/td alignment classes; numeric columns typically use align="end".',
  "demo.docsA.ptVarSticky":
    "Forwarded to TableBase to pin the header row on an opaque bg-surface ground when scrolling a constrained table container.",
  "demo.docsA.ptPropRows":
    "Source rows (never mutated — sorting spreads [...rows] before sorting). Generic T is inferred from rows and column render callbacks.",
  "demo.docsA.ptPropColumns":
    "Column definitions keyed by unique column.key. Header text resolves label ?? title (pass either).",
  "demo.docsA.ptPropPageSize":
    "Client page size — enables pagination footer only when truthy (non-zero). pageCount = Math.max(1, Math.ceil(sorted.length / pageSize)).",
  "demo.docsA.ptPropRowKey":
    "Stable row key extractor forwarded to TableBase (defaults to row index inside TableBase when omitted).",
  "demo.docsA.ptPropOnRowClick":
    "Click handler per row forwarded to TableBase — receives the row record (note it receives the original row object, not the click event).",
  "demo.docsA.ptPropCaption": "Accessible caption forwarded to TableBase.",
  "demo.docsA.ptPropLabels":
    'Optional override for the left pager label: when labels.pager is undefined it computes start–end / total (en dash U+2013) or "0 / 0" when sorted.length === 0; passing a string replaces the entire range string (no placeholder interpolation).',
  "demo.docsA.ptPropStickyHeader": "Forwarded to TableBase stickyHeader flag.",
  "demo.docsA.ptPropClassName":
    "Applied to TableBase via its className prop (not the outer pagination flex column wrapper).",
  "demo.docsA.ptInhTableBase":
    'Maps ProColumn to internal TableBaseColumn and renders elements/TableBase (caption, rowKey, rows, onRowClick, stickyHeader, className all delegated there); sortable headers render SortHeader with aria-sort="ascending"|"descending" on active th.',
  "demo.docsA.ptInhNoServer":
    "ProTable is a client-slice helper — slicing uses sorted.slice((safePage - 1) * pageSize, safePage * pageSize) over ALL passed rows. Do not pass only current-page rows AND a small pageSize expecting server pagination (pageCount would compute 1).",
  "demo.docsA.ptBehSortValue":
    "Sorting runs only when sort.key is set AND the matching column defines sortValue: if sortable=true without sortValue, the header cycles visual sort state while sorted rows stay in original order. compare handles string/number values.",
  "demo.docsA.ptBehPageClamp":
    "Internal page starts at 1 via useState(1). safePage = Math.min(page, pageCount) clamps display when row count shrinks; changing sort does NOT reset page back to 1 (user stays on current page number).",
  "demo.docsA.ptBehFooter":
    "Pager left label is rendered inside a META span (font-mono text-xs text-ink-3) and right side mounts <Pagination onPageChange={setPage} page={safePage} pageCount={pageCount} />.",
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
    "Use Tag for compact labels, keyword pills and filter tokens — optionally with a leading icon and a remove (close) button. Tag itself is a non-interactive <span>; for clickable filter toggles use Button, Segmented or Badge buttons.",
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
    "Leading node before children (size it explicitly, e.g. size-3 or size-3.5 — Tag sets no icon size wrapper).",
  "demo.docsA.tagPropOnClose":
    'When provided renders a close <button type="button"> at the end and switches tag label size to text-control; omit to render a static tag with NO inner button.',
  "demo.docsA.tagPropAccent": "Applies border-accent-strong/40 bg-accent-soft text-accent soft highlight classes.",
  "demo.docsA.tagPropSize":
    '"sm" keeps base CHIP geometry; "xs" appends min-h-5 px-2 py-0 leading-4 via cn() (px-2 overrides CHIP px-2.5).',
  "demo.docsA.tagPropMono": "Appends font-mono on the outer span.",
  "demo.docsA.tagPropClassName": "Merged last on the outer span via cn().",
  "demo.docsA.tagInhCloseFragment":
    "Close button skin comes from TAG_CLOSE fragment (20px square hit area ms-0.5 -me-1 rounded-full grid place-items-center) with an X size-3 icon — because atoms/Tag cannot import IconButton upward (layering rule), the shared fragment holds the close skin.",
  "demo.docsA.tagInhNoHtmlSpread":
    "TagProps does not spread native span attributes (no onClick, title or aria-* pass-through). Wrap in a positioning span if you need layout/tooltip wiring.",
  "demo.docsA.tagBehEventGuard":
    'Close button click handler calls event.preventDefault() AND event.stopPropagation() BEFORE onClose(), so removing a tag inside a link card never navigates or submits a parent form (type="button" also prevents implicit form submit).',
  "demo.docsA.tagBehNestedButton":
    "Because a closable Tag contains a real <button>, never place it inside another <button> (invalid nested-button HTML). Put closable tags inside plain div/span containers or cards.",
  "demo.docsA.tagBehAriaLabel":
    'Close button accessible name comes from package i18n: aria-label={t("tag.remove")} — localize awareness comes automatically through package LocaleProvider/catalog defaults.',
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
    "Use GroupAvatar to show an overlapping stack of participant avatars with a +N overflow disc when membership exceeds a cap (shared workspaces, thread participants, attendee clusters). Pass items with src and alt, or fallback initials for text-only avatars.",
  "demo.docsA.gaVarMax":
    'Controls cap before overflow disc: items.slice(0, max) are shown and rest = items.length - max drives a "+{rest}" disc only when rest > 0.',
  "demo.docsA.gaVarSize":
    "Pixel square size for every disc (inline width/height style, not Tailwind classes) — default 28px.",
  "demo.docsA.gaVarFallback":
    'Avatar fallback content when src is missing or fails. When neither src nor fallback is given, defaults to "?" if alt is empty or Avatar\'s own alt fallback.',
  "demo.docsA.gaVarAgent":
    'Often paired beside GroupAvatar for the assistant seat: AgentAvatar is a separate accent-soft bot disc with size="sm"|"md" (24px/32px, default "md").',
  "demo.docsA.gaPropItems":
    "Member items in display order. Keys inside GroupAvatar are array indices (key={i}) — prefer append/remove at ends rather than frequent mid-list reorder with internal state (Avatar itself is stateless).",
  "demo.docsA.gaPropSize":
    "Pixel width and height applied via inline style to each Avatar and the +N disc (Avatar receives className border border-bg text-micro).",
  "demo.docsA.gaPropMax":
    "Maximum number of item avatars rendered before collapsing the remainder into a single +N disc.",
  "demo.docsA.gaPropClassName": 'Merged on the outer flex container via cn("flex items-center", className).',
  "demo.docsA.gaInhAvatar":
    'Each visible item delegates to Avatar with name={item.alt ?? ""}, src={item.src}, tone="neutral", fallback, decorative={item.alt ? undefined : true} — items without alt are hidden from assistive tech (decorative), while items WITH alt pass name for accessible labeling.',
  "demo.docsA.gaInhOverflowPlain":
    "The +N overflow indicator is a plain <span> with bg-surface-2 font-mono text-micro text-ink-2 and zIndex 0 (not a focusable button — clicking it does nothing unless caller wraps GroupAvatar in a trigger).",
  "demo.docsA.gaBehOverlap":
    "Items at index i > 0 get inline marginInlineStart: size * -0.28 and zIndex: shown.length - i, pulling each disc 28% of its width over the previous one. The +N disc uses the same negative margin and zIndex 0 (sits underneath stacked avatars).",
  "demo.docsA.gaBehExactMax":
    "When items.length === max, rest = 0 so NO +N disc renders — overflow disc appears only when there is at least one hidden member (rest > 0).",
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
    "Use Favicon to render a site/favicon <img> with resilient Tor/globe or custom fallback when the icon fails, is missing, or hangs past its grace window — plus fallback mark and file-type companions on this page. Favicon never fetches from a built-in favicon service: the caller supplies src.",
  "demo.docsA.favVarImg":
    'Live <img> with alt="", aria-hidden="true", loading="lazy", decoding="async", className — decorative by contract (pair adjacent text for site identity).',
  "demo.docsA.favVarFallback":
    'Rendered when failed OR !src: <span aria-hidden="true" className={cn("inline-grid shrink-0 place-items-center", fallbackClassName)}> wrapping fallbackIcon or Tor/globe glyph.',
  "demo.docsA.favVarCustom":
    "Overrides default glyph with any ReactNode (lane icon, letter avatar, service icon) — size via fallbackClassName on wrapper and icon className/size on your node.",
  "demo.docsA.favVarFileType":
    "FileTypeIcon (name, size default 16, className) maps file extensions to tinted Lucide faces — companion for file rows beside Favicon.",
  "demo.docsA.favPropSrc":
    "Icon URL — passed as src || undefined to useImgFallback and <img src={src}>. Falsy src immediately renders fallback without mounting an <img>.",
  "demo.docsA.favPropAddress":
    "Site URL or bare host used ONLY to pick the default fallback glyph (parsed via new URL(address).hostname with bare-host fallback): onion host → Tor browser mark, else globe. Never fetched for an icon.",
  "demo.docsA.favPropClassName":
    'Classes on the live <img> — merged onto default cn("shrink-0 object-contain", className). Pass explicit size classes here (e.g. size-4 rounded).',
  "demo.docsA.favPropFallbackClassName":
    "Classes on the fallback <span> wrapper — SEPARATE from className (img classes never apply to fallback span). Pass the same size classes here so slots never shift on failure.",
  "demo.docsA.favPropFallbackIcon":
    "Custom fallback glyph replacing faviconFallbackGlyph(address, iconSize). You own its size classes (or icon px size if iconSize-like sizing applies — default glyph uses iconSize, custom node is rendered verbatim).",
  "demo.docsA.favPropIconSize":
    "Pixel size for the DEFAULT Tor/globe fallback glyph only (ignored when fallbackIcon is provided).",
  "demo.docsA.favPropGraceMs":
    "Hung-request grace window in ms passed to useImgFallback — grace clock arms only once the request has actually started (lazy offscreen images do not trip it) and is cleared on load or error.",
  "demo.docsA.favInhClosedProps":
    'FaviconProps is a closed interface (no React img HTMLAttributes or ref forwarding): alt is fixed "", role is decorative aria-hidden, and style/onLoad cannot be passed directly.',
  "demo.docsA.favInhImgFallback":
    "useImgFallback resets failed/loaded/started synchronously when src prop changes (derived-state reset during render), so swapping a failed src for a healthy URL mounts a fresh <img> immediately.",
  "demo.docsA.favBehFallbackGlyph":
    'faviconFallbackGlyph(address, iconSize) parses hostname via new URL(address).hostname (catch falls back to raw address string for bare hosts like "example.com" or ".onion" hosts) and returns SiTorbrowser when isOnionHost(host) is true, else Lucide Globe — shared with FaviconMark.',
  "demo.docsA.favBehSlotParity":
    "Keep slot geometry stable by passing matching box classes to className and fallbackClassName (e.g. size-5 on both): <img> adds object-contain while fallback wrapper centers glyph with inline-grid place-items-center.",
  "demo.docsA.favRelService":
    "Known named service brand icons (github, telegram…) with generic Box fallback instead of host-address favicons.",
  "demo.docsA.favRelAvatar": "User/agent image with name initials fallback for people rather than domains.",
  "demo.docsA.favRelGroup": "Overlapping stacks of avatars for member clusters.",
  "demo.docsA.favExLocalAndOnionTitle": "Local src and instant fallbacks",
  "demo.docsA.favExLocalAndOnionWhy":
    "Local SVG src stays an <img> while src-less .onion and bare-host items immediately render Tor and Globe marks with matched fallbackClassName sizing.",
  "demo.docsA.favExCustomFallbackTitle": "Custom fallbackIcon on soft plate",
  "demo.docsA.favExCustomFallbackWhy":
    "fallbackIcon overrides Tor/globe with a Star node inside a rounded accent-soft fallbackClassName plate (matching className width/height box).",
  "demo.docsA.anWhen":
    "Use AnimatedNumber when a numeric KPI updates live and a short eased tween helps the eye track the change (metrics, counters, live quotas). Drop it inside Statistic's value slot or render standalone — format with decimals, prefix and suffix.",
  "demo.docsA.anVarDecimals":
    "Fractional digits via display.toFixed(decimals) — fixed decimal count for currencies or percentages (e.g. decimals={2} keeps trailing zeros).",
  "demo.docsA.anVarAffix":
    "Literal strings rendered immediately before and after the formatted number (currency symbols, %, units) inside the same tabular-nums span.",
  "demo.docsA.anVarDuration":
    "Tween duration in ms (default 600) with cubic ease-out curve 1 - (1 - t)³ — decelerates smoothly into the target value.",
  "demo.docsA.anVarMotion":
    'When motion is disabled (prefers-reduced-motion or html[data-motion="off"]) via useMotionAllowed, skips rAF completely and renders value directly.',
  "demo.docsA.anPropValue":
    "Target numeric value. Initial mount renders this exact value immediately — tweening starts on SUBSEQUENT value changes, never counts up from 0 on first mount.",
  "demo.docsA.anPropDuration":
    "Tween duration in milliseconds. Keep positive — duration is the denominator of progress t = (now - start) / duration.",
  "demo.docsA.anPropDecimals": "Digits after decimal point passed to Number.prototype.toFixed (0 = integer rounding).",
  "demo.docsA.anPropSuffix": 'Text appended after the formatted digits (for example "%").',
  "demo.docsA.anPropPrefix": 'Text prepended before the formatted digits (for example "$").',
  "demo.docsA.anPropClassName":
    "Merged on the outer <span> which already has tabular-nums — tabular figures stay on by default.",
  "demo.docsA.anInhSpanOnly":
    "Renders a single inline span with no semantic role or aria-live — if a host region announces updates to screen readers, wrap in a polite live region rather than expecting per-frame announcements.",
  "demo.docsA.anInhUseMotion":
    "Motion gate uses useMotionAllowed() (motion provider / reduced-motion aware), not a local prop — AnimatedNumberProps has no motionEnabled flag.",
  "demo.docsA.anBehFromRef":
    "fromRef holds the latest interpolated frame value: starting a new tween sets from = fromRef.current (not previous prop value), so rapidly changing targets never jump backward mid-flight. Completion snaps exact target (fromRef.current = value; setShown(value)).",
  "demo.docsA.anBehRafLoop":
    "Each tick computes t = Math.min(1, (now - start) / duration), eased = 1 - (1 - t)³, next = from + delta * eased and updates both fromRef.current and state; schedules another rAF only while t < 1 and cancels pending rAF in effect cleanup. When delta === 0 no rAF is scheduled at all.",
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
    "Use ElapsedTime to render a compact h/m/s duration from a start timestamp — either live-ticking every second (run timers, ongoing jobs) or fixed between from and to (completed spans, durations in ledgers).",
  "demo.docsA.etVarLive":
    "When to === undefined and running is true, ElapsedTime sets a 1000ms interval updating state so display recomputes against Date.now() once per second.",
  "demo.docsA.etVarFixed":
    "Passing to (number ms or Date) fixes end = to — live=false so no interval runs at all; ideal for historical durations and deterministic initial markup.",
  "demo.docsA.etVarRunning":
    "running=false stops the interval. Watch exact source semantics: without to, end evaluates to start so elapsed is 0 — to freeze at a real elapsed value pass to={Date.now()}.",
  "demo.docsA.etVarDate":
    "from and to each accept epoch milliseconds (number) or Date instances (converted via .getTime()).",
  "demo.docsA.etPropFrom":
    "Start timestamp (epoch ms or Date). Durations clamp to >= 0 so future start times never render negative values.",
  "demo.docsA.etPropTo":
    "Optional fixed end timestamp. When defined, disables live ticking and fixes duration to (to - from); when undefined uses Date.now() while running.",
  "demo.docsA.etPropRunning":
    "Controls whether live interval runs when to is undefined. Running=false without to yields end=start (0s) rather than pausing at last tick.",
  "demo.docsA.etPropClassName": "Merged on the outer span which already carries tabular-nums.",
  "demo.docsA.etInhFormatLib":
    "Formats via formatDuration(ms) from lib/format — pure function returning compact strings with literal h/m/s letters (not routed through locale catalogs).",
  "demo.docsA.etInhBareSpan":
    "Renders only a span — no aria-label, title or tooltip spelling out exact seconds. Pair with adjacent human label text for screen-reader clarity.",
  "demo.docsA.etBehFormatRules":
    'Exact formatDuration rules: seconds = max(0, round(ms / 1000)) — rounds to NEAREST second (not floor). With hours > 0 returns "{h}h{m}m" (or "{h}h" when minutes===0 — seconds NEVER shown in hour branch); else with minutes > 0 returns "{m}m{s}s" (or "{m}m" when s===0); else "{s}s".',
  "demo.docsA.etBehIntervalCleanup":
    "useEffect interval depends on [live] and always returns clearInterval cleanup — unmounting or switching to a fixed to / running=false cleans up immediately with no leaked timers.",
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
    "Use EmojiPicker for reaction pickers, avatar emoji editors or mood selectors that need a compact popover of system emojis with search/filter. It is deliberately system-emoji-only (zero webfont or external emoji image downloads).",
  "demo.docsA.emojiVarCtrl":
    'Controlled display pattern: trigger shows children ?? value ?? "😀"; picking an emoji calls onValueChange(emoji) and closes popover — host must update value for trigger glyph to change.',
  "demo.docsA.emojiVarChildren":
    'Custom content placed INSIDE the default IconButton trigger in place of value / "😀" (e.g. a smile glyph or icon) — not a replacement wrapper element.',
  "demo.docsA.emojiVarLabel":
    'Trigger IconButton accessible label and tooltip (defaults to package i18n t("emoji.filter")); inner SearchBox filter field also uses t("emoji.filter") label.',
  "demo.docsA.emojiPropValue":
    'Current emoji string displayed on trigger when children omitted (falls back to "😀" when value omitted/falsy). Does NOT control popover open state.',
  "demo.docsA.emojiPropOnValueChange":
    "Fires with picked emoji string when a grid cell is clicked, immediately before setOpen(false) closes the popover.",
  "demo.docsA.emojiPropChildren":
    'Custom content inside the trigger IconButton ({children ?? value ?? "😀"}). The trigger element itself always remains an IconButton.',
  "demo.docsA.emojiPropLabel":
    'IconButton label prop (resolved as label ?? t("emoji.filter")) — drives aria-label and tooltip of trigger.',
  "demo.docsA.emojiPropClassName": "Merged on the outer relative inline-flex span wrapper via cn().",
  "demo.docsA.emojiInhPopover":
    'Panel is elements/Popover (align="start", anchorRef=trigger ref, open, onClose, className="w-72 p-2") — outside dismissal is handled by Popover, and trigger sets aria-haspopup="dialog" and expanded={open}.',
  "demo.docsA.emojiInhSearchBox":
    'Filter input inside popover is SearchBox variant="panel" with onClear={() => setQuery("")} and placeholder t("emoji.search") — inherits SearchBox\'s INPUT filter-bar geometry.',
  "demo.docsA.emojiBehCategories":
    "Eight built-in categories (Smileys, Gestures, Objects, Nature, Food, Activity, Travel, Symbols) render in fixed order with localized uppercase mono headings and a grid-cols-8 gap-0.5 grid of size-8 bare Buttons (text-xl).",
  "demo.docsA.emojiBehFilter":
    "Search query trims and lowercases; empty query returns all categories. Typing a category name (English name or localized t(labelKey)) keeps the WHOLE category; otherwise matching emoji glyphs produce narrowed category lists (typing an emoji glyph matches it directly).",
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
    "Use CodeDiff for read-only line-level patches — comparing before/after file contents, prompt edits, config changes — with dual line numbers and collapsed unchanged runs. It renders plain monospace text (no syntax token coloring).",
  "demo.docsA.cdVarFile":
    "Renders a figcaption header bar with filename on the left and a built-in DiffStat (+adds / −dels) on the right — header and built-in DiffStat render ONLY when filename is truthy.",
  "demo.docsA.cdVarContext":
    "Number of unchanged lines kept around edits (default 3). Unchanged runs with run.length > context * 2 + 1 collapse their middle into one gap row.",
  "demo.docsA.cdVarStat":
    "DiffStat is separately exported ({ adds, dels, className? }): mono xs inline-flex span showing +{adds} in text-ok and −{dels} (U+2212 minus) in text-danger — pass counts yourself when using outside CodeDiff.",
  "demo.docsA.cdPropBefore":
    'Original file/text content — line diff parts split by removing trailing newline of each part then splitting on "\\n".',
  "demo.docsA.cdPropAfter": "Updated file/text content — added and removed lines computed by line-level diff.",
  "demo.docsA.cdPropFilename":
    "Controls whether the figcaption header bar renders at all; pass filename when you want the header label and auto DiffStat.",
  "demo.docsA.cdPropContext":
    "Context lines retained at each end of a collapsed unchanged run: keeps run.slice(0, context) plus run.slice(-context) with one gap row in between.",
  "demo.docsA.cdPropClassName": "Merged on the root <figure> shell via cn().",
  "demo.docsA.cdInhShell":
    "Root is a <figure> with overflow-hidden rounded-card border border-line bg-code-bg font-mono text-xs leading-relaxed wrapping overflow-x-auto div and a border-collapse table with two w-10 line-number gutter cells.",
  "demo.docsA.cdInhDiffStat":
    'Built-in header DiffStat counts rendered rows of kind === "add" and "del" (adds/dels unaffected by context collapsing because only "same" runs collapse).',
  "demo.docsA.cdBehLineNumbers":
    "Line number counters: add rows increment afterNo only (before cell empty); del rows increment beforeNo only (after cell empty); same rows increment both. Gutter cells are w-10 select-none border-e border-line/60 px-2 text-end text-ink-3.",
  "demo.docsA.cdBehGapRow":
    'Collapsed gap row renders kind === "gap" with bg-surface-2/60 text-ink-3 and text "⋯ " + localized t("diff.hiddenLines", { n: run.length - context * 2 }). Content cell prefixes are literal "+ ", "- " and "  " (two spaces for context).',
  "demo.docsA.cdBehRowTints":
    "Row background/ink tints: add → bg-ok-soft text-ok, del → bg-danger-soft text-danger, gap → bg-surface-2/60 text-ink-3, same → no row tint classes (inherits figure text color). Content cells use whitespace-pre-wrap break-all.",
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
    "Use HtmlPreview to render untrusted or self-contained HTML fragments in an isolated iframe — rich card snippets, widget HTML, generated markup previews — without allowing scripts, form submission or parent DOM access.",
  "demo.docsA.htmlVarSandbox":
    "Empty sandbox attribute grants NO allow-* permissions — scripts, forms, popups, top navigation and same-origin document access are all disabled by the browser.",
  "demo.docsA.htmlVarSrcDoc":
    "HTML string is injected via srcDoc (never innerHTML into your document) — isolated document tree with opaque sandboxed origin.",
  "demo.docsA.htmlVarHeight":
    "Pixel height number applied through inline style={{ height }} — inline style beats className h-* overrides, so change height via this prop.",
  "demo.docsA.htmlVarNoCss":
    "Iframe document does not inherit host Tailwind stylesheets — put inline style attributes on elements inside html for typography, spacing and colors.",
  "demo.docsA.htmlPropHtml":
    "HTML fragment or document string passed as iframe srcDoc. Pass inline styles inside the markup since host CSS classes do not reach inside.",
  "demo.docsA.htmlPropHeight":
    "Inline CSS height in pixels (React style number → px). Default 240px; does not auto-measure inner content height.",
  "demo.docsA.htmlPropClassName":
    'Merged via cn() on the iframe after default "w-full rounded-card border border-line bg-surface" — background color changes work, height overrides lose to inline style.height.',
  "demo.docsA.htmlPropTitle":
    'Iframe title attribute for screen readers — defaults to package i18n t("htmlPreview.title") when omitted. Always provide a descriptive title per preview context.',
  "demo.docsA.htmlInhIframeTag":
    "Component renders a single <iframe> element directly (no wrapper div) — parent flex/grid layout treats the iframe itself as the flex item (it already has w-full).",
  "demo.docsA.htmlInhNetwork":
    'sandbox="" blocks scripts and active capabilities, NOT passive network subresources: <img src="https://..."> or external stylesheets inside html can still issue network requests unless restricted by host CSP or your own URL sanitization.',
  "demo.docsA.htmlBehOpaqueOrigin":
    "Because sandbox has no allow-same-origin, the iframe document gets an opaque origin — even scripts hypothetically enabled would not be able to reach parent window document or read parent localStorage.",
  "demo.docsA.htmlBehSrcDocVsClass":
    'Never pass app CSS class names expecting them to style content inside srcDoc — Tailwind @source scanning and stylesheet rules apply to the outer document only; inline style="..." is the reliable contract inside html strings.',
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
    "Use MathFormula to render TeX math expressions outside the full Markdown pipeline — standalone equations, inline formulas in UI copy or cards — with lazy-loaded KaTeX and a safe plain-text fallback. Load the KaTeX stylesheet in your host app: the component deliberately ships no CSS import so Node SSR/prerender imports never choke on CSS.",
  "demo.docsA.mathVarInline":
    "Inline math: renders a <span> and passes displayMode: false to katex.renderToString so formula flows inside a sentence baseline.",
  "demo.docsA.mathVarBlock":
    'Block math (default): renders <figure class="min-w-0 max-w-full overflow-x-auto ..."> with displayMode: true for centered display equations with horizontal overflow scroll.',
  "demo.docsA.mathVarCss":
    'Load KaTeX CSS once in host app: call ensureKatexStyles() from @hezhijie0327/zjdesign/markdown or import "katex/dist/katex.min.css" in client stylesheet entry — without CSS, KaTeX HTML lacks glyph metrics/layout.',
  "demo.docsA.mathPropTex":
    'TeX source WITHOUT surrounding $$ delimiters (component wraps display/inline math mode itself). Pass JavaScript strings with properly escaped backslashes (e.g. "\\\\frac{a}{b}").',
  "demo.docsA.mathPropInline":
    "Truthy → inline <span> (displayMode false); falsy/omitted → block <figure> (displayMode true). Also part of renderKey so toggling mode refreshes output cleanly.",
  "demo.docsA.mathPropClassName":
    "Applied directly to <span> when inline, or merged via cn() on <figure> (min-w-0 max-w-full overflow-x-auto px-2 py-1 [&_.katex-display]:my-1) in block mode.",
  "demo.docsA.mathInhLazyKatex":
    'Engine loads via one module-level cached promise (katexPromise ??= import("katex")) — first formula mount triggers the download once and all subsequent instances share it; until resolved, output is plain <code>{tex}</code> (never blank).',
  "demo.docsA.mathInhSafeHtml":
    'dangerouslySetInnerHTML receives only katex.renderToString output OR a locally escaped fallback string (escapeHtml replaces &, <, > and " with entities) — raw TeX never enters innerHTML unescaped.',
  "demo.docsA.mathBehErrors":
    "renderTex calls katex.renderToString(tex, { displayMode: !inline, throwOnError: false }) inside try/catch — invalid TeX renders KaTeX's built-in error span (or fallback <code> on throw), never throwing an unhandled render error.",
  "demo.docsA.mathBehLoadFailure":
    'If dynamic import("katex") itself rejects, catch sets state back to null and fallbackHtml (<code>escaped tex</code>) remains rendered permanently — formulas degrade to readable TeX source rather than crashing.',
  "demo.docsA.mathBehStaleGuard":
    "State stores { key, html } where key = String(Boolean(inline)) + ':' + tex; render uses html only when state.key === current renderKey — a slow earlier formula resolution cannot overwrite newer props' markup.",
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
    "Use SortableList for short ordered lists users rearrange by drag-and-drop or keyboard-accessible move buttons — pipeline stages, priority rules, pinned items. Keep items to a manageable count (render list is not virtualized) and provide unique string ids.",
  "demo.docsA.sortVarGrip":
    "Only the leading grip span (GripDots icon) has draggable=true with cursor-grab — row content stays selectable and interactive without starting a drag.",
  "demo.docsA.sortVarButtons":
    'Every row ends with ArrowUp and ArrowDown IconButtons (size="xs" variant="bare") — move up disabled on first row, move down disabled on last row.',
  "demo.docsA.sortVarLabels":
    'Optional accessible labels for the two move buttons ({ moveUp?, moveDown? }); defaults come from package i18n t("sortable.moveUp") and t("sortable.moveDown").',
  "demo.docsA.sortPropItems":
    "Item list keyed by item.id. To make parent state mirror every reorder, store ids in onOrderChange and derive items in that order.",
  "demo.docsA.sortPropOnOrderChange":
    "Fires after internal reorder with the NEW ordered array of item ids (strings) — not SortableItem objects and not the previous order.",
  "demo.docsA.sortPropClassName": "Merged via cn() after CARD_FLAT and DIVIDE_LIST on the root container.",
  "demo.docsA.sortPropLabels":
    'Overrides aria-label for the up and down IconButtons independently (labels?.moveUp ?? t("sortable.moveUp")). Button aria-label does not include row text.',
  "demo.docsA.sortInhSemiControlled":
    "SortableList keeps internal order state (useState(() => [...items])) and updates it immediately on reorder even before host state updates — unlike pure controlled Segmented, ignoring onOrderChange does not prevent rows from moving.",
  "demo.docsA.sortInhHtml5Dnd":
    'Uses native HTML5 drag-and-drop (draggable span, dataTransfer.effectAllowed = "move", onDragStart/onDragOver/onDrop/onDragEnd) rather than pointer DnD — touch and keyboard users use the move buttons.',
  "demo.docsA.sortBehPropSync":
    "useEffect on [items] syncs internal order ONLY when ordered id sequence differs (length equal and prev.every((item, i) => item.id === items[i]?.id) keeps prev reference) — content edits with unchanged order do not reset internal state.",
  "demo.docsA.sortBehSplice":
    "reorder(fromId, toId) splices moved item out at fromIdx and inserts it at toIdx (next.splice(toIdx, 0, moved)) — drop on a target row places dragged item at the target row's index (fromId === toId returns early without callback).",
  "demo.docsA.sortBehDragVisual":
    "Dragging row gets opacity-40 (transition-opacity); onDrop and onDragEnd both clear dragging back to null so a cancelled drag never leaves a row stuck semi-transparent.",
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
    "Use Citation for inline numeric source markers [n]-style in answers and prose — clickable source jumps, external source links, or muted phantom markers for numbers whose source never arrived, plus optional hover preview cards.",
  "demo.docsA.citeVarOnClick":
    'Without asLink renders a bare <Button type="button"> chip with localized aria-label t("citation.goto_source", { n }) — for jumping/highlighting a row in a sources rail.',
  "demo.docsA.citeVarHref":
    'When onClick is omitted and href is a strict http(s) URL, renders external BareLink target="_blank" rel="noreferrer noopener" showing numeral n.',
  "demo.docsA.citeVarAsLink":
    'asLink only takes effect WITH onClick (onClick && asLink): renders an <a href="#cite-n"> BareLink instead of a nested <button>, preventing default & stopping propagation — safe inside fold header Buttons.',
  "demo.docsA.citeVarPhantom":
    "Fallback when no onClick and no valid explicit href: non-interactive <span> in muted CITE_CHIP_PHANTOM skin (bg-surface-2, text-ink-2) — deliberately does not invite clicks.",
  "demo.docsA.citePropN":
    "Source number displayed as chip content ({n}) and used in goto-source aria-label and #cite-{n} href for asLink.",
  "demo.docsA.citePropOnClick":
    "Click handler for source jump. Note in asLink mode the underlying element is a BareLink <a> and handler is invoked with the event cast through preventDefault/stopPropagation wrapper.",
  "demo.docsA.citePropHref":
    "Explicit external http(s) destination used only when onClick is omitted and href !== undefined and safeHttpUrl(href) passes. Unsafe schemes (javascript: etc.) fail safeHttpUrl and fall through to phantom chip.",
  "demo.docsA.citePropPreview":
    "Optional hover/focus preview card data — when provided, hover/focus opens a 288×180 FloatPanel; note preview.url alone (without href and without onClick) does NOT make the trigger an external link.",
  "demo.docsA.citePropLabels":
    "Label overrides inside the preview card: openSource label on the source link and previewLabel on the panel.",
  "demo.docsA.citePropAsLink":
    'Render as anchor-styled BareLink (href="#cite-{n}") even with onClick — specifically for citation labels nested inside fold <Button> triggers where nested <button> HTML is invalid.',
  "demo.docsA.citePropClassName":
    "Merged via cn() after the mode's chip fragment on the trigger element (button, link or span).",
  "demo.docsA.citeInhMarkerAttr":
    "All four trigger variants carry data-citation-marker attribute — hosts can querySelectorAll('[data-citation-marker]') to highlight/scroll cited chips when a source row is focused.",
  "demo.docsA.citeInhHoverPass":
    "Citation also accepts onMouseEnter / onMouseLeave / onFocus / onBlur (HTMLElement handlers) — composed AFTER internal float panel open/closeSoon handlers so caller observers still fire without losing preview behavior.",
  "demo.docsA.citeInhFloatPanel":
    "Hover/focus preview composes FloatPanel (288×180 open, closeSoon delay on leave/blur) with Favicon + BareLink + title/snippet; safeHttpUrl is applied to preview.url links as well so non-http(s) preview URLs never become unsafe links.",
  "demo.docsA.citeBehSafeUrl":
    "safeUrl computation is safeHttpUrl(href) ?? (href === undefined ? safeHttpUrl(preview?.url) : undefined), but the external anchor branch ALSO requires href !== undefined — passing href={undefined} with an unsafe javascript: string fails safeUrl and renders phantom span (no clickable javascript: link).",
  "demo.docsA.citeBehAsLinkStop":
    "In onClick && asLink mode BareLink href is '#cite-' + n and onClick wrapper calls event.preventDefault() and event.stopPropagation() before calling your handler — enclosing fold toggles, card links or buttons never fire alongside the citation jump.",
  "demo.docsA.citeBehPreviewEvents":
    "Preview opens only when preview prop is truthy: onMouseEnter/onFocus call float.openPanel(currentTarget, 288, 180) and onMouseLeave/onBlur call float.closeSoon() — keyboard focus gets the same preview access as mouse hover.",
  "demo.docsA.citeMatSummary":
    "Tiny inline h-4 badge chips (min-w-4 rounded px-1 text-xs leading-4) anchored to text baseline — accent-soft for interactive cites, muted surface-2 for phantoms.",
  "demo.docsA.citeMatChip":
    "Base chip face for interactive and link triggers: inline-flex h-4 min-w-4 items-center justify-center rounded bg-accent-soft px-1 align-baseline text-xs font-medium leading-4 text-accent.",
  "demo.docsA.citeMatHover":
    "Interactive hover modifier: mx-0.5 cursor-pointer transition-colors hover:text-accent-hover (note mx-0.5 adds horizontal margin around chip).",
  "demo.docsA.citeMatPhantom":
    "Phantom chip face: inline-flex h-4 min-w-4 ... rounded bg-surface-2 px-1 text-xs leading-4 text-ink-2 — no accent and no cursor-pointer.",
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
    "Citation renders an <a> instead of nested <button> inside the header Button; clicking the cite stops propagation so the fold toggle never fires.",
  "demo.docsA.fuWhen":
    "Use FollowUp beneath AI answers or summaries to suggest next questions users can pick with one click — chip wall for open-ended chat starters, or hairline list for related-question blocks under articles and answers.",
  "demo.docsA.fuVarChips":
    "Default: flex-wrap chip wall using internal SuggestionChip (bare Button on OUTLINE_PILL with bg-transparent px-3 py-1.5 font-normal and leading MessageCircleQuestion size-3.5 icon).",
  "demo.docsA.fuVarList":
    "Open related-questions block: optional heading with Repeat2 icon, hairline bg-line rules and full-width rows with CornerDownRight leading icon that tints accent on hover.",
  "demo.docsA.fuVarTitle":
    "title renders an h3 heading and gives section aria-label when title is a string; icon overrides the default Repeat2 header glyph. Neither renders in chips variant.",
  "demo.docsA.fuPropQuestions":
    "Visible question strings. When questions.length === 0 component returns null (no wrapper element at all). Keep strings unique — both branches key items by question string.",
  "demo.docsA.fuPropOnPick":
    "Required pick callback receiving the picked question string AND its 0-based index in questions.",
  "demo.docsA.fuPropVariant":
    'Chips wall (flex flex-wrap gap-2) vs list block (w-full min-w-0 section with hairlines). Any value other than "list" falls through to chips branch (typed union prevents typos at compile time).',
  "demo.docsA.fuPropTitle":
    'List variant only: header label rendered in <h3 className="text-sm font-semibold text-ink"> beside icon; also sets section aria-label when typeof title === "string".',
  "demo.docsA.fuPropIcon":
    "List variant only: custom header icon replacing default Repeat2 (size-4 text-ink-3). Your icon node supplies its own size classes.",
  "demo.docsA.fuPropDisabled":
    "Disables all suggestion buttons: list rows apply disabled:pointer-events-none disabled:opacity-50; chips pass disabled into SuggestionChip → Button.",
  "demo.docsA.fuPropClassName":
    'Merged on outer wrapper: chips uses cn("flex flex-wrap gap-2", className), list uses cn("w-full min-w-0", className).',
  "demo.docsA.fuInhSuggestionChip":
    'Chips variant composes SuggestionChip (elements/SuggestionChip) which renders Button variant="bare" type="button" with OUTLINE_PILL + bg-transparent px-3 py-1.5 font-normal and a leading aria-hidden MessageCircleQuestion size-3.5 text-ink-3 icon.',
  "demo.docsA.fuInhFixedH3":
    "List header heading tag is fixed h3 (not configurable via level prop) — check your page heading outline so h3 nests sensibly under your h2.",
  "demo.docsA.fuBehListRows":
    'Each list question sits in a wrapper div (key={question}) containing a top hairline <div className="h-px bg-line" /> plus a Button (title={question} tooltip, text-left, py-2); after the loop a final bottom hairline <div className="h-px bg-line" /> closes the list.',
  "demo.docsA.fuBehListHover":
    'List row question span uses dir="auto" (bidi-safe text direction detection), min-w-0 truncate text-control leading-relaxed text-ink-2 transition-colors group-hover:text-accent, with leading CornerDownRight size-3.5 icon transitioning to group-hover:text-accent too.',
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
    "Syntax-highlighted code blocks in ZJDesign render through CodeCard from @hezhijie0327/zjdesign/markdown — the standalone Highlighter component name from earlier releases is retired and absorbed here. Use CodeCard for code fences, standalone snippets and streaming code tails with one stable shell geometry.",
  "demo.docsA.ccVarLang":
    'Fence info-string language tag (default ""). Matched case-insensitively against CODE_LANGS after lowercasing; "text" and "" are deliberately treated as plain (no Shiki highlighting).',
  "demo.docsA.ccVarNoHighlight":
    "Open streaming fence mode: renders plain <pre><code> immediately with exact shell geometry while preloading Shiki in background so fence close swaps token colors with zero box jump.",
  "demo.docsA.ccVarFilename":
    'Header left label override — defaults to normalized language tag or "text" when lang is empty. Header bar is always rendered (filename is optional label, unlike CodeDiff).',
  "demo.docsA.ccVarWrap":
    "wrap switches body container from overflow-x-auto to overflow-x-hidden and wraps long lines; noCopy hides the header CopyButton for read-only snippets.",
  "demo.docsA.ccPropCode":
    "Raw source text rendered inside the card (no surrounding fence markers). Also the exact string passed to the header CopyButton.",
  "demo.docsA.ccPropLang":
    'Language tag (default empty string ""). Lowercased into norm: supported = CODE_LANGS.includes(norm) && norm !== "text" && norm !== "".',
  "demo.docsA.ccPropHighlight":
    "When true (default), Shiki HTML renders once engine is ready for supported languages. Pass false for open streaming fences — plain <pre><code> keeps exact geometry while Shiki preloads.",
  "demo.docsA.ccPropFilename":
    'Optional label in header bar; rendered as filename ?? (norm || "text") with truncate and title={filename}.',
  "demo.docsA.ccPropNoCopy":
    "When true omits header CopyButton completely (useful inside surfaces that provide their own copy action).",
  "demo.docsA.ccPropWrap":
    "Soft-wraps long code lines instead of horizontal scrolling — applies whitespace-pre-wrap / wrap-anywhere to pre, code and .line children when highlighted.",
  "demo.docsA.ccPropClassName":
    'Merged on root <div className={cn("code-card my-3 overflow-hidden rounded-card border border-line bg-code-bg", className)}> — note built-in my-3 vertical margin (pass my-0 to remove inside tight stacks).',
  "demo.docsA.ccInhSharedHighlighter":
    "Highlighting uses one module-wide shared createCodeHighlighter() store subscribed via useSyncExternalStore (subscribeCodeHighlighter / getCodeHighlighterSnapshot) and useMemo on (lang, code) — SSR snapshot is also supplied (getServerCodeHighlighterSnapshot) so server renders never crash.",
  "demo.docsA.ccInhSubpath":
    "CodeCard is exported from the @hezhijie0327/zjdesign/markdown subpath (not necessarily your main-entry tree-shaking path) — import from @hezhijie0327/zjdesign/markdown as shown in examples. CODE_LANGS and ensureKatexStyles also ship from that subpath.",
  "demo.docsA.ccBehPlainPreFallback":
    "Whenever html is null (initial pre-Shiki render, highlight={false}, or unsupported/plain lang), CodeCard renders plain <pre><code>{code}</code></pre> synchronously — code never waits blank for Shiki and swap to highlighted HTML reuses PRE_CLASSES geometry.",
  "demo.docsA.ccBehShikiEffect":
    "useEffect calls createCodeHighlighter().catch(() => {}) only when supported — unsupported or plain text languages never trigger Shiki download.",
  "demo.docsA.ccBehCopyLabel":
    'Header copy button is <CopyButton copiedLabel={t("copy.copied")} label={t("copy.code")} size="sm" value={code} /> — inherits package copy i18n labels and icon feedback.',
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
    "Empty placeholder and status surfaces in ZJDesign use EmptyState — the earlier standalone Result component name is retired. Use EmptyState for no-data screens, filtered-empty results, error/recovery states and import progress blocks, with ONE clear action slot.",
  "demo.docsA.esVarHead":
    "Optional centered header stack: icon inside accent-soft disc → mono uppercase eyebrow → serif title → one muted line — each renders only when its prop is truthy (never an empty heading).",
  "demo.docsA.esVarAction":
    "action is the ONE centered action slot (mt-5 flex wrap justify-center) for buttons/links; hint is a quieter text-control text-ink-3 line below it (mt-3).",
  "demo.docsA.esVarBare":
    'Drops CARD shell, max-width and vertical padding: renders <div className={cn("text-center", className)}> for full-page scenes that already sit on their own background/frame.',
  "demo.docsA.esVarProgress":
    "Optional import/read progress block { label, done, total, cancelLabel?, onCancel? } with Meter bar and optional cancel strip below the action slot.",
  "demo.docsA.esPropIcon":
    'Top glyph: valid React elements are cloned with className merged to "size-7 shrink-0" and placed inside an aria-hidden ICON_TILE_SOFT disc of size-14 (mx-auto size-14).',
  "demo.docsA.esPropEyebrow": "Uppercase tracked mono eyebrow line above title — uses EYEBROW fragment with mt-3.",
  "demo.docsA.esPropTitle":
    "Heading content — rendered only when title is non-null/non-false; heading tag controlled by heading prop (h1 or h2) and text size steps (h1 → text-3xl sm:text-4xl, h2 → text-xl).",
  "demo.docsA.esPropLine":
    "One muted description line directly under the title in text-sm text-ink-2 (mt-1.5 when title/icon/eyebrow present).",
  "demo.docsA.esPropChildren":
    "Optional supporting copy block under line and above action — centered max-w-md text-sm text-ink-2 with mx-auto mt-3.",
  "demo.docsA.esPropAction":
    'Primary action slot: rendered inside <div className="mt-5 flex flex-wrap items-center justify-center gap-2"> — pass Button(s) or link buttons, not bare text.',
  "demo.docsA.esPropHint":
    'Tertiary quiet hint BELOW progress/action block — <p className="mt-3 text-control text-ink-3">.',
  "demo.docsA.esPropProgress":
    "Progress structure: label line (META), Meter (or zero-total role=progressbar bar when total <= 0) and ghost Cancel button (only when both cancelLabel and onCancel are provided).",
  "demo.docsA.esPropHeading":
    'Semantic heading level for title. Use "h1" ONLY for full-page empty states that own the page\'s sole heading; default "h2" avoids competing in document outline.',
  "demo.docsA.esPropId": "DOM id on the Heading element — anchor target when outer section uses aria-labelledby.",
  "demo.docsA.esPropBare":
    "False wraps body in CARD mx-auto max-w-lg px-6 py-10 text-center (built-in 32rem max-width!); true returns plain text-center div without max-width constraint.",
  "demo.docsA.esPropClassName":
    "Merged on outer wrapper (card div or bare div via cn()) — e.g. override max-w-lg or px-6 py-10 on card shell.",
  "demo.docsA.esInhNoPropsSpread":
    'EmptyStateProps is a closed interface — no native div attributes or role pass-through. Add wrapper role="status" or aria-live on a parent region if live announcements of empty states are needed.',
  "demo.docsA.esInhMeterTotalZero":
    'When progress.total <= 0, EmptyState does not mount Meter — it renders a manual <div role="progressbar" aria-valuemin={0} aria-valuemax={0} aria-valuenow={0} className="h-1 w-full ... bg-surface-2"> so division-by-zero bars never appear.',
  "demo.docsA.esBehIconClone":
    'icon cloning logic: when isValidElement(Icon) and (typeof Icon.type !== "string" || Icon.type === "svg") it calls cloneElement to merge size-7 shrink-0 with existing Icon.props.className; otherwise it renders Icon through unchanged.',
  "demo.docsA.esBehOrder":
    "Body vertical order: icon disc (mt-0) → eyebrow (mt-3) → heading (mt-4 if icon/eyebrow present) → line (mt-1.5) → children (mt-3) → action (mt-5) → progress block (mt-5) → hint (mt-3). Keep action count to one primary action for the clean rhythm.",
  "demo.docsA.esMatSummary":
    "Opaque cotton-paper card shell on the desk (CARD + paper-optics) with a warm accent-soft icon disc — calm editorial surface, never glass.",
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
    "Use DownloadButton for file download actions that must behave as real anchors — exports, report files, generated blobs — using the browser's native download flow rather than a JavaScript click handler. Use Button when an action runs code instead of downloading a URL.",
  "demo.docsA.dlVarPrimary":
    "Amber stamp face: maps to BTN_PRIMARY fragment (h-10 pill, bg-accent-strong, ink-stamp satin crest and PRESS active motion).",
  "demo.docsA.dlVarOutline":
    'Default face (size defaults to "outline"): maps to BTN_OUTLINE fragment — outline pill with PRESS motion.',
  "demo.docsA.dlVarSolid":
    "Solid chip face: maps to CHIP_SOLID fragment — smaller solid chip pill face compared to h-10 outline/primary buttons.",
  "demo.docsA.dlVarSizeVsVar":
    'size is a legacy face-name prop ("solid" | "outline" | "primary", default "outline"), NOT pixel size — variant wins whenever passed (face = variant ?? size). Prefer variant for new code.',
  "demo.docsA.dlPropHref":
    "Download target URL — data:, blob:, relative or absolute URL. Rendered as <a href={href} download> — cross-origin URLs only honor download filename when browser/CDN Content-Disposition permits.",
  "demo.docsA.dlPropSize":
    'Legacy face selector (default "outline") — kept for existing callers; overridden by variant when variant is defined.',
  "demo.docsA.dlPropVariant":
    "Explicit face alias — resolves face = variant ?? size; primary → BTN_PRIMARY, solid → CHIP_SOLID, outline (or any non-matching fallback) → BTN_OUTLINE.",
  "demo.docsA.dlPropClassName":
    "Merged via cn() after the resolved skin fragment on the <a> element — can override padding, font or width utilities.",
  "demo.docsA.dlPropChildren":
    "Label content after the built-in leading Download icon (icon is always rendered first inside the anchor).",
  "demo.docsA.dlInhAnchorProps":
    'DownloadButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> — native anchor attributes (target, rel, aria-label, title, download filename override, data-*) pass through via {...props}.',
  "demo.docsA.dlInhSpreadAfter":
    'Anchor JSX is <a className={...} download href={href} ref={ref} {...props}> — {...props} spreads AFTER bare download, so passing download="report.csv" overrides the boolean attribute with a suggested filename. href and className and children are destructured out of props first (so {...props} never overwrites href/className/children).',
  "demo.docsA.dlInhForwardRef":
    "Uses React.forwardRef<HTMLAnchorElement, DownloadButtonProps> — pass ref to get the underlying HTMLAnchorElement (unlike Favicon or Tag, ref IS supported here).",
  "demo.docsA.dlBehIcon":
    'Leading glyph is always <Download aria-hidden="true" className="size-4" /> rendered before {children} — DownloadButton sets no custom icon prop; override via className on icon is not exposed (size-4 fixed).',
  "demo.docsA.dlBehBrowserNative":
    "Download happens natively via the browser's navigation/download handling — there is no fetch/blob conversion or toast feedback inside DownloadButton; for programmatic fetch-then-save build a blob URL or implement in host handler.",
  "demo.docsA.dlMatSummary":
    "Three established button/chip fragment skins reused on an anchor so download links look identical to sibling action buttons.",
  "demo.docsA.dlMatPrimary": "Primary amber stamp skin (also uses ink-stamp crest and PRESS scale inside fragment).",
  "demo.docsA.dlMatOutline": "Default outline button skin for quiet export links.",
  "demo.docsA.dlMatSolid": 'Compact solid chip skin (used by size/variant "solid").',
  "demo.docsA.dlMatNote":
    "All three skin fragments are imported directly by DownloadButton.tsx from styles/fragments.ts.",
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
} as const;
