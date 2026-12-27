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
  "demo.docsA.comboWhen":
    "Type-ahead text entry with suggestions runs through Combobox's suggestions callback mode on this page (the static options mode has its canonical home on controls/combobox). Use Combobox when users type into a real native <input role=combobox> and commit a suggestion or optional free text — onValueChange fires on COMMIT, not on every keystroke.",
  "demo.docsA.comboVarSugg":
    "Type-ahead mode: suggestions(text) is called with current typed text and its result used UNFILTERED as the list — your callback does the filtering. Avoid passing both options and suggestions (suggestions wins for list).",
  "demo.docsA.comboVarOptions":
    "Static mode (omit suggestions): Combobox filters options itself case-insensitively on label (or value when label is not a string) while text is non-empty.",
  "demo.docsA.comboVarFree":
    "On blur outside the input/listbox, non-empty trimmed text commits as a new value via commit({ value: free, label: free }, false) instead of being discarded. Otherwise uncommitted text is cleared on blur.",
  "demo.docsA.comboVarCache":
    "Combobox caches labels of options/suggestions ever seen so a committed value keeps displaying its string label even after suggestions(text) no longer includes that row.",
  "demo.docsA.comboPropLabel":
    "Sets aria-label on the native <input role=combobox> and aria-label on the role=listbox popup container.",
  "demo.docsA.comboPropOptions":
    "Static option list (omit when suggestions drives the list). Also seeds the label cache.",
  "demo.docsA.comboPropSuggestions":
    "Called with internal text on render (query = current text input state, NOT committed value). Return already-filtered options — component renders them verbatim.",
  "demo.docsA.comboPropValue":
    "Controlled committed value (current = value ?? inner). Changing value from outside resets text and active via useEffect — display resolves cached label for current.",
  "demo.docsA.comboPropDefaultValue": 'Initial uncontrolled committed value (inner useState(defaultValue ?? "")).',
  "demo.docsA.comboPropOnValueChange":
    "Fires ONLY inside commit(option) — i.e. option click, Enter pick, or allowFreeText blur commit — NEVER on each keystroke. If you need per-keystroke query callbacks use SearchBox instead.",
  "demo.docsA.comboPropAllowFreeText":
    "Allows committing trimmed free text typed by user on blur (false/omitted discards uncommitted typing on blur).",
  "demo.docsA.comboPropOnPick":
    "Called right after onValueChange inside commit — fires on option picks AND on free-text blur commit (since both paths call commit).",
  "demo.docsA.comboPropPlaceholder": "Native placeholder attribute on the input.",
  "demo.docsA.comboPropDisabled":
    "Sets native disabled on input, opacity-40 shell class, and blocks focus open / keyboard handlers.",
  "demo.docsA.comboPropInvalid":
    "Applies INPUT_INVALID + focus:border-danger focus:ring-2 focus:ring-danger/20 and aria-invalid=true on input.",
  "demo.docsA.comboPropId":
    'DOM id on the native input (defaults to useId); listbox id derives as inputId + "-listbox". Use with <Field htmlFor> or <label htmlFor>.',
  "demo.docsA.comboPropClassName": 'Merged on outer span wrapper cn("relative inline-flex w-full", className).',
  "demo.docsA.comboInhNativeInput":
    'Input is a native <input type="text" role="combobox" aria-autocomplete="list" aria-haspopup="listbox"> — one of the 7 registered native input exceptions in package layering (Combobox is APG combobox exception).',
  "demo.docsA.comboInhPopover":
    'Dropdown listbox uses elements/Popover (align="start", matchAnchorWidth, variant="strong", className="max-h-64 p-1") with role=listbox and bare Button role=option rows (MENU_ROW fragment, active row bg-accent-soft text-accent).',
  "demo.docsA.comboBehKeyboard":
    "Keyboard model (IME-guarded by event.nativeEvent.isComposing || event.keyCode === 229): ArrowDown opens and advances active clamping at last index (no wrap); ArrowUp retreats down to -1 (no wrap); Enter picks filtered[active] or — when active is -1 and open — filtered[0] (first suggestion!); Escape closes, clears text and resets active.",
  "demo.docsA.comboBehAriaExpanded":
    "aria-expanded, aria-controls and Popover open are all gated by open && filtered.length > 0 — when suggestions returns an empty array the listbox does not open at all. Focus opens the list when !disabled; onMouseDown on options prevents blur and commits.",
  "demo.docsA.comboBehFreeBlur":
    "Blur handler ignores relatedTarget inside rootRef or the listbox; otherwise trims text into free: allowFreeText && free non-empty commits with focusBack=false (no refocus fighting blur), else clears text/active and closes.",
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
    "Use CodeEditor for a lightweight plain-text code buffer with a mono font, optional line-number gutter and language chip — config snippets, query editors, small script fields. It is a raw <textarea> (not TipTap, no rich text, no syntax token coloring) — for syntax-highlighted read-only output use CodeCard, and for rich markdown editing use TipTapEditor.",
  "demo.docsA.ceVarLine":
    "Renders an aria-hidden w-11 gutter column with 1..N line numbers synced to textarea scrollTop via translateY transform.",
  "demo.docsA.ceVarLang":
    "Optional top header bar showing lang inside a CODE_CHIP badge — header omitted entirely when lang is falsy.",
  "demo.docsA.ceVarMinH":
    "Inline style minHeight override in CSS length units — when omitted textarea still has default min-h-40 (10rem) utility class.",
  "demo.docsA.ceVarCtrl":
    'Controlled when value !== undefined (inner state ignored); uncontrolled falls back to defaultValue ?? "". onChange always receives string.',
  "demo.docsA.cePropLabel": "Applied to aria-label on the native <textarea> — always give a descriptive field label.",
  "demo.docsA.cePropValue":
    "Controlled text buffer (current = value ?? inner). Pass together with onChange for controlled editing.",
  "demo.docsA.cePropDefaultValue":
    'Initial uncontrolled buffer — stored in inner useState(defaultValue ?? ""), which then feeds textarea value.',
  "demo.docsA.cePropOnChange":
    "Called with event.target.value string on every edit; internal setInner runs too when value prop is undefined.",
  "demo.docsA.cePropLang":
    "Label text inside top-left CODE_CHIP header bar — purely visual label, does not enable syntax highlighting.",
  "demo.docsA.cePropLineNumbers":
    'Truthy mounts the line-number gutter — line count is (current || "\\n").split("\\n").length (empty string still shows line 1).',
  "demo.docsA.cePropMinHeight":
    "Inline CSS minHeight style string when set (overrides min-h-40 utility via inline style precedence).",
  "demo.docsA.cePropDisabled": "Sets native disabled attribute on textarea.",
  "demo.docsA.cePropClassName":
    'Merged on outer wrapper div via cn("overflow-hidden rounded-card border border-line bg-code-bg focus-within:border-ink-3/40", className).',
  "demo.docsA.cePropRef":
    "React 19 ref prop composed with internal textareaRef via setTextareaRef (supports both callback refs and ref objects).",
  "demo.docsA.ceInhNativeTextarea":
    'CodeEditor is one of the 3 registered native <textarea> homes in the package (alongside Textarea.tsx and ChatFieldEditor fallback) — raw mono buffer with spellCheck={false} and wrap="off".',
  "demo.docsA.ceInhTabKey":
    "No custom Tab-to-insert-spaces handler is wired in CodeEditor — pressing Tab in the textarea moves focus per native browser behavior (unlike full code IDEs).",
  "demo.docsA.ceBehScrollSync":
    'Line-number gutter scrolling avoids React re-renders: textarea onScroll directly writes gutterInnerRef.current.style.transform = "translateY(" + (-scrollTop) + "px)" on the inner gutter div while outer gutter uses overflow-hidden.',
  "demo.docsA.ceBehGutterBox":
    "Gutter outer box is w-11 shrink-0 select-none overflow-hidden border-e border-line/60 text-end font-mono text-xs leading-6 text-ink-3 with inner div px-2 py-3 will-change-transform — line-height matches textarea leading-6 for row alignment.",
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
    "Use ImageSelect to choose a cover/avatar from fixed preset image tiles alongside an optional upload-from-file tile — emits a chosen image URL (or object URL from the picked file) and supports clearing back to null. For plain file upload forms without preset tiles use Upload instead.",
  "demo.docsA.isVarOptions":
    "Fixed array of image URL strings rendered as 64px size-16 radio tiles with <Image> thumbnails; upload tile always appears after them.",
  "demo.docsA.isVarUpload":
    'Dashed button opens hidden native <input type="file" accept="image/*"> — selected file is turned into URL.createObjectURL(file) and passed to onValueChange.',
  "demo.docsA.isVarClear":
    "Appears ONLY when current value is non-empty — clicking calls pick(null) which reports onValueChange(null) (null, not undefined).",
  "demo.docsA.isPropLabel":
    'Accessible label for the root role=radiogroup AND fallback label/tooltip for the upload button (label ?? t("imageselect.upload")).',
  "demo.docsA.isPropValue":
    "Controlled chosen image URL (current = value ?? inner). When controlled, pick() never mutates inner — host updates value in onValueChange.",
  "demo.docsA.isPropDefaultValue": "Initial uncontrolled image URL (inner useState(defaultValue)).",
  "demo.docsA.isPropOnValueChange":
    "Fires with chosen src string on tile pick/upload, or null on clear — signature is string | null (handle both).",
  "demo.docsA.isPropOptions":
    "Preset image URLs in order. Duplicated URLs would collide on key={src} — pass unique option URLs. Omit or pass [] for upload-only mode (upload tile still renders).",
  "demo.docsA.isPropDisabled":
    "Disables option buttons, upload button, file input and clear IconButton and makes pick() early-return; upload/clear visuals dim.",
  "demo.docsA.isPropClassName": 'Merged on outer radiogroup div cn("flex flex-wrap items-center gap-2", className).',
  "demo.docsA.isInhImageAtom":
    'Option tiles render the package <Image alt="" fade={false} className="size-full" fallbackClassName="size-full" src={src} /> atom inside a bare Button — failed preset URLs gracefully fall back inside the tile without breaking layout.',
  "demo.docsA.isInhFileInput":
    'Hidden file input uses className="sr-only" tabIndex={-1} and resets event.target.value = "" after reading files[0] — selecting the same file twice in a row still fires onChange; file dialog opens via fileRef.click() on upload Button.',
  "demo.docsA.isBehRadioKeys":
    "Arrow key navigation wraps modulo optionCount (ArrowRight/ArrowDown +1, ArrowLeft/ArrowUp -1 with modulo), Home jumps to 0 and End to optionCount - 1 — each movement also calls pick(src) and focuses the radio button (roving tabIndex via tabIndexFor).",
  "demo.docsA.isBehObjectUrls":
    "Object URL lifecycle note: pick(URL.createObjectURL(file)) creates a blob object URL that ImageSelect does NOT revoke internally — long-lived apps that repeatedly upload large images should manage/revoke object URLs in host state or on unmount.",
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
    "Use ButtonGroup to visually bind related buttons into one strip or pill shell — toolbar icon clusters, segmented-feeling action strips, or bare action rows. It is a pure visual container: state (active item, toggling) is owned by your child Button/IconButton props. The older ActionIconGroup component name is retired.",
  "demo.docsA.bgVarJoined":
    "Default resolved variant: fuses children into one strip on GROUP_SHELL — strips child border, shadow and side radii, rounding only first-start and last-end outer corners (best for pill Buttons).",
  "demo.docsA.bgVarDivided":
    "GROUP_SHELL hairline pill with divide-x divide-line/70 and [&>*]:px-0.5 — keeps child IconButton circles round (use for icon clusters).",
  "demo.docsA.bgVarBare":
    "Plain inline-flex items-center gap-2 row with NO GROUP_SHELL frame — simple spacing group of buttons.",
  "demo.docsA.bgVarLegacy":
    'Legacy prop joined maps joined === false to "bare" and otherwise "joined" — variant wins whenever passed (variant ?? (joined === false ? "bare" : "joined")).',
  "demo.docsA.bgPropChildren":
    "Child buttons (Button or IconButton atoms) laid out according to resolved variant. Not a cloneElement injector — children render with their own props/classes.",
  "demo.docsA.bgPropVariant":
    'Visual variant — resolved as variant ?? (joined === false ? "bare" : "joined"), so default effective variant is "joined" even though prop default is undefined.',
  "demo.docsA.bgPropJoined": 'Legacy boolean alias — prefer variant="joined" | "divided" | "bare" in new code.',
  "demo.docsA.bgPropClassName":
    "Merged on the inner variant container div via cn() (outer className also receives GROUP_SHELL or bare flex classes).",
  "demo.docsA.bgInhNoRole":
    'Renders a plain <div> (no role="group" and no roving tabindex) — add your own wrapper aria-label/role only if assistive grouping is needed; each child Button/IconButton keeps its native button semantics and tab stops.',
  "demo.docsA.bgInhChildSelectors":
    "joined variant applies direct-child CSS overrides via arbitrary selectors: [&>*]:rounded-none [&>*]:border-0 [&>*]:shadow-none plus first:[&>*]:rounded-s-full and last:[&>*]:rounded-e-full — wrap custom non-button wrappers carefully since selectors target direct children.",
  "demo.docsA.bgBehResolutionOrder":
    'Exact precedence line: const resolved: ButtonGroupVariant = variant ?? (joined === false ? "bare" : "joined") — passing variant="divided" alongside joined={false} still renders divided.',
  "demo.docsA.bgBehDivRule":
    "In divided mode, divide-x divider borders come from Tailwind divide utilities on GROUP_SHELL wrapper and IconButton circles stay unflattened because divided branch does NOT apply [&>*]:rounded-none.",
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
    "Use Carousel for full-width horizontal snap slides — featured cards, gallery slides, onboarding panels — with swipe/scroll snap plus optional overlay prev/next arrows. Keep slide count small and ensure slide content fits a full-width cell.",
  "demo.docsA.carVarSlides":
    "Array of ReactNode slides — each is wrapped in a cell forced to w-full shrink-0 snap-center (one slide per viewport cell).",
  "demo.docsA.carVarArrows":
    'Overlay prev/next IconButtons (size="sm", size-8 discs on bg-surface with border-line and shadow-pop) float at start-0 and end-0 vertically centered.',
  "demo.docsA.carVarNoArrows":
    "Arrows are omitted when noArrows is truthy OR slides.length < 2 — single-slide carousels never render disabled arrow pair.",
  "demo.docsA.carPropSlides":
    "Slide nodes rendered in order inside keyed wrapper divs (key={i}); length also determines end-of-deck arrow disabled state.",
  "demo.docsA.carPropLabel":
    'Accessible name on outer role=region aria-roledescription="carousel" — describe what the carousel shows.',
  "demo.docsA.carPropNoArrows":
    "Swipe/scroll-only mode: hides arrow buttons while keeping snap scrolling and scroll position tracking.",
  "demo.docsA.carPropClassName": "Merged on outer relative region wrapper via cn().",
  "demo.docsA.carInhRoles":
    'Accessibility structure: outer div has role=region and aria-roledescription=carousel; each slide wrapper div carries aria-roledescription=slide and aria-label formatted as "<n> / <total>" (1-based slide index).',
  "demo.docsA.carInhIconsRtl":
    'Arrow glyphs are ChevronLeft / ChevronRight with rtl:-scale-x-100 mirroring for RTL locales, and labels come from package i18n t("carousel.prev") and t("carousel.next").',
  "demo.docsA.carBehNearest":
    "Active index tracks actual scroll position: onScroll calls nearestIndex(scroller) which measures each child's center distance to scroller center (boxRect.left + width/2) and picks minimum — updating index only when changed (setIndex(prev => prev === next ? prev : next)).",
  "demo.docsA.carBehGoToInstant":
    'Arrow click calls goTo(index ± 1): clamps into 0..slides.length-1, calls setIndex immediately and scrolls via el.scrollTo({ left: el.scrollLeft + delta, behavior: "instant" }) — navigation jump is instant, not smooth-animated. Boundary buttons get native disabled (plus disabled:opacity-30).',
  "demo.docsA.carBehCellBox":
    "Scroller classes force every direct child into [&>*]:flex [&>*]:w-full [&>*]:shrink-0 [&>*]:snap-center [&>*]:items-center [&>*]:justify-center [&>*]:min-h-24 with snap-x snap-mandatory gap-4 overflow-x-auto pb-1 and SCROLLBAR_NONE.",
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
    "Use ServiceIcon to render a small brand/service glyph by lowercase service key (integrations lists, provider badges, model/search engine sources) without importing brand icon packs into app code yourself. Unknown keys degrade cleanly to a generic Box icon.",
  "demo.docsA.svcVarKnown":
    "Built-in registry SERVICES keys (14): auth0, authelia, authentik, cloudflare, discord, gitea, github, google-chat, line, nextauth, qq, telegram, wechat, weibo — simple-icons brand SVGs.",
  "demo.docsA.svcVarCase":
    'Lookup runs SERVICES[service.toLowerCase()] — "GitHub" and "github" resolve the same icon, while aria-label uses original service string.',
  "demo.docsA.svcVarUnknown":
    "Unregistered keys (e.g. slack, custom names) render Lucide Box icon with aria-label={service} and text-ink-3 instead of crashing or rendering empty.",
  "demo.docsA.svcPropService":
    "Service registry key (lowercase lookup via .toLowerCase()). Known keys map to brand SVGs; anything else renders the Box fallback.",
  "demo.docsA.svcPropSize":
    "Pixel size: known brand icons receive style={{ width: size, height: size }}; fallback Lucide Box receives size={size} prop.",
  "demo.docsA.svcPropClassName":
    'On known icons merged on wrapper span cn("inline-flex shrink-0", className); on unknown Box merged directly via cn("shrink-0 text-ink-3", className) on the svg.',
  "demo.docsA.svcInhSimpleIcons":
    "Brand marks come from the third-party simple-icons package imported inside the package atom — consumers never import that optional/internal icon package directly for ServiceIcon usage.",
  "demo.docsA.svcInhBoxRole":
    'Accessibility shape differs by branch: known icons wrap SVG in <span role="img" aria-label={service}> while fallback renders <Box aria-label={service} ... /> svg directly (Lucide sets its own svg attributes).',
  "demo.docsA.svcInhLobeNames":
    "Registry keys follow the lobe services naming set where simple-icons coverage exists (JSDoc notes upstream missing brands like slack/zitadel fall back to the generic Box glyph).",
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
    "ChatHeader (from @hezhijie0327/zjdesign/chat) and LoadingDots share this small-parts page. Use ChatHeader as the top bar of a conversation panel (title, model/context subtitle, status, actions) and LoadingDots as an inline 'assistant is composing' indicator that is rendered only while actively waiting.",
  "demo.docsA.chbitsVarLead":
    "Leading slot renders avatar ?? icon — pass avatar (an Avatar node) to take precedence, or icon when no avatar is given; neither renders an extra wrapper span around the slot itself.",
  "demo.docsA.chbitsVarSub":
    "Second line renders when either subtitle or status is truthy: subtitle is truncate, status is shrink-0 truncate (status sits after subtitle in text-xs text-ink-3 row).",
  "demo.docsA.chbitsVarActions":
    "Both slots share ONE trailing flex cluster (flex shrink-0 items-center gap-1) — cluster renders only when actions || trailing, with actions before trailing.",
  "demo.docsA.chbitsVarDots":
    "LoadingDots renders three staggered size-1.5 dots inside a role=status span — mount conditionally only while busy (it does not mount/unmount itself on state).",
  "demo.docsA.chbitsPropTitle":
    'Serif conversation title rendered as <h2 className={cn(CARD_TITLE_SM, "truncate")}> — fixed h2 heading level and single-line truncate. Omit for actions-only bars.',
  "demo.docsA.chbitsPropSubtitle":
    'Muted second line (model name, token/context info) inside the flex row with status — wrapped in <span className="truncate">.',
  "demo.docsA.chbitsPropStatus":
    'Live status text ("Online", "Streaming…") after subtitle — <span className="shrink-0 truncate"> so it resists being squeezed away by subtitle.',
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
    "ChatHeader renders a semantic <header> element (not role=banner explicitly — header inside main/dialog gets banner/region semantics per HTML landmark rules; avoid nesting multiple banner landmarks unintentionally).",
  "demo.docsA.chbitsInhLoadingDots":
    'LoadingDots (from @hezhijie0327/zjdesign or ./chat) renders <span role="status" aria-label={label ?? t("chat.loadingResponse")}> with three aria-hidden dots — screen readers announce status label once, not three empty dots.',
  "demo.docsA.chbitsBehDelays":
    'LoadingDots uses fixed DELAYS = ["0ms", "150ms", "300ms"] inline animationDelay on size-1.5 animate-typing rounded-full bg-ink-3 dots — staggered wave timing is fixed, driven by global motion/reduced-motion CSS gate.',
  "demo.docsA.chbitsBehLoadingLabel":
    'Override LoadingDots label prop with context-specific text (e.g. "Waiting for search") when default localized label is too generic; label changes aria-label on the status role element.',
  "demo.docsA.chbitsBehTruncate":
    "Inside ChatHeader text column (min-w-0 flex-1): title truncates, subtitle span truncates while status span is shrink-0 truncate — flex-1 column keeps trailing actions visible on narrow widths.",
  "demo.docsA.chbitsMatSummary":
    "Header bar sits on opaque paper bg-bg with PANEL_HEADER hairline bottom rule — flat bar above message list, not floating glass.",
  "demo.docsA.chbitsMatHeader":
    "Panel header row fragment giving flex alignment, padding and border-b rule; combined with bg-bg py-3.",
  "demo.docsA.chbitsMatTitle":
    "Title typography fragment (font-serif text-base font-semibold tracking-editorial text-ink text-pretty) plus truncate.",
  "demo.docsA.chbitsMatNote":
    "Both fragments are imported by ChatHeader.tsx from styles/fragments.ts. LoadingDots uses animate-typing token keyframes (motion-gated globally).",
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
    'Mobile bottom navigation uses TabBar (with SafeArea wrapping non-TabBar chrome). Use TabBar for a persistent 3–5 destination bottom tab bar on phone viewports — icon over label with page navigation semantics. It already includes bottom safe-area padding internally, so do not double-wrap it in SafeArea edges="bottom".',
  "demo.docsA.mobVarActive":
    'Controlled tab selection: item.key === activeKey gets aria-current="page" and text-accent; clicking a tab calls onPick(item.key).',
  "demo.docsA.mobVarLabel":
    'Nav landmark accessible label — defaults to package i18n t("nav.mobileNav") so screen readers distinguish this navigation from others on the page.',
  "demo.docsA.mobVarSafe":
    'SafeArea prop edges (default "both") applies pt-safe when edges !== "bottom" and pb-safe when edges !== "top" — "top" only pt-safe, "bottom" only pb-safe, "both" both.',
  "demo.docsA.mobPropItems":
    "Tab entries with unique key strings (used as React key and compared to activeKey), label ReactNode and optional icon ReactNode (icon wrapper forces direct svg children to size-5 = 20px).",
  "demo.docsA.mobPropActiveKey":
    "Currently active item key — compared with item.key to derive aria-current and accent color.",
  "demo.docsA.mobPropOnPick":
    "Called with item.key when a tab Button is clicked — TabBar does not update activeKey itself, host drives state.",
  "demo.docsA.mobPropLabel": 'aria-label on <nav> (label ?? t("nav.mobileNav")).',
  "demo.docsA.mobPropClassName": 'Merged on <nav> after cn(GLASS, "border-x-0 border-b-0 border-t", className).',
  "demo.docsA.mobInhTabBarSafe":
    'TabBar internally wraps its max-w-lg flex row in <SafeArea edges="bottom"> already — inner SafeArea applies pb-safe once. Wrap standalone TabBar directly; use outer SafeArea only for custom bars that are NOT TabBar.',
  "demo.docsA.mobInhButtonCells":
    'Each tab cell is a Button variant="bare" with TAB_BAR_ITEM recipe (flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-field text-control) — min-h-14 (56px) touch-friendly tab cell height.',
  "demo.docsA.mobInhSafePlain":
    "SafeArea itself is a single div wrapper (children + pt-safe / pb-safe classes + className merged via cn) — no nav role, no height of its own beyond safe-area inset padding and child height.",
  "demo.docsA.mobBehPress":
    "Tab cells compose PRESS fragment (press-motion active:scale-[0.975]) so tapping compresses the cell slightly, while active ink stays text-accent and idle ink is text-ink-3 hover:text-ink (state lives on text color, not background block).",
  "demo.docsA.mobBehIconBox":
    'Icon markup is <span className="[&>svg]:size-5">{item.icon}</span> — passing a lucide <Home /> without explicit size renders at 20px because child svg selector forces size-5.',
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
    'ConsoleShell is the admin/console page frame — a sticky left side rail (on lg+) plus a fluid content column. This page composes it with Tabs, SectionHeading (plain variant), LabelWithKey, ProgressBar and PageSkeleton. Choose as="div" whenever ConsoleShell renders inside AppShell\'s own <main> landmark.',
  "demo.docsA.conVarAsDiv":
    'Recommended inside AppShell (AppShell already renders <main>): ContentTag renders a plain <div className="min-w-0 flex-1"> so the document keeps exactly one <main> landmark.',
  "demo.docsA.conVarAsMain":
    'Default as="main": renders <main className="min-w-0 flex-1"> when ConsoleShell itself IS the page\'s primary landmark (do not use alongside another <main>).',
  "demo.docsA.conVarFold":
    "Left aside is hidden below lg (hidden w-56 lg:block sticky top-8) — ConsoleShell does NOT render a mobile drawer or bottom bar; host provides mobile navigation separately.",
  "demo.docsA.conPropNav":
    "SideNav items rendered inside the desktop aside rail — each has id, label, optional icon, trailing, href, disabled and onClick.",
  "demo.docsA.conPropActiveId":
    "Active item id forwarded to SideNav — matching item gets warm bg-surface-2 ground and text-accent text.",
  "demo.docsA.conPropChildren": "Page content rendered inside the min-w-0 flex-1 content column next to the rail.",
  "demo.docsA.conPropClassName": 'Merged on outer FRAME flex container via cn(FRAME, "flex gap-8 py-8", className).',
  "demo.docsA.conPropAs":
    'Content element tag (default "main") — pass "div" inside AppShell\'s <main> per JSDoc contract.',
  "demo.docsA.conPropLabel":
    'Accessible label for the sidebar <nav> (label ?? t("nav.mobileNav")) — pass an admin-specific label like "Console sections" to distinguish it from top nav.',
  "demo.docsA.conInhSideNav":
    'Sidebar aside renders <SideNav items={nav} activeId={activeId} label={...} /> — items with href render as links (aria-current="page") while items without href render Button variant="bare" rows (aria-current="true" when active, invoking item.onClick).',
  "demo.docsA.conInhPageSkeleton":
    'Companion PageSkeleton on this page takes only className and renders a fixed-shape skeleton scaffold (eyebrow + title ghost lines, 4 stat cells on grid-cols-2 sm:grid-cols-4, and a CARD_FLAT h-64 panel ghost) wrapped in a div with aria-busy="true" — its geometry is designed to swap into loaded stat/panel layouts with minimal jump.',
  "demo.docsA.conInhLabelKey":
    'Companion LabelWithKey takes { label, keys, className? } — label in text-sm font-medium text-ink on the left, keys rendered as <Kbd> separated by aria-hidden "+" signs on the right (duplicate key names handled via counted keys).',
  "demo.docsA.conBehFrameMeasure":
    "Outer container uses FRAME fragment (mx-auto w-full max-w-[var(--frame-measure)] px-4) plus flex gap-8 py-8 — it centers itself to the family frame measure token rather than filling an unlimited ultra-wide row.",
  "demo.docsA.conBehStickyRail":
    "Desktop aside is sticky top-8 inside the flex container with w-56 shrink-0 — rail stays pinned 32px from viewport top while long content scrolls (requires no overflow-hidden ancestor clipping sticky positioning).",
  "demo.docsA.conMatSummary":
    "ConsoleShell is pure layout geometry on FRAME — paper surfaces inside come from CARD_FLAT panels and PageSkeleton cards, not from a dark admin theme override.",
  "demo.docsA.conMatFrame": "Shared page measure fragment mx-auto w-full max-w-[var(--frame-measure)] px-4.",
  "demo.docsA.conMatFlat":
    "PageSkeleton bottom panel uses CARD_FLAT (rounded-card border border-line bg-surface) with h-64 placeholder area.",
  "demo.docsA.conMatNote":
    "ConsoleShell.tsx imports FRAME from styles/fragments.ts; CARD_FLAT belongs to PageSkeleton.tsx and is listed in items above for context.",
  "demo.docsA.conRelChassis":
    'AppShell chassis supplies the page <main>, nav and footer that ConsoleShell sits inside (use as="div" there).',
  "demo.docsA.conRelPageFrame": "PageFrame body measure + rail layout alternative for reading/document pages.",
  "demo.docsA.conRelSideNav": "SideNav rail primitive rendered inside ConsoleShell's desktop aside.",
  "demo.docsA.conRelSkeleton": "Skeleton primitives used inside PageSkeleton ghosts.",
  "demo.docsA.conExNavFrameTitle": "Admin shell with live rail selection",
  "demo.docsA.conExNavFrameWhy":
    'as="div" avoids nested <main> and button-form SideNav items with onClick update activeId — aside rail shows at lg+ and folds on narrow viewports.',
  "demo.docsA.sparkWhen":
    'Use Sparkline for compact inline trend context beside a metric — polyline, soft area fill or micro bar strip on a fixed 100×100 viewBox. It is a small un-axised trend glyph (no tick labels, tooltips or axes), not a full data chart. The retired AreaChart and DataBars names are absorbed into Sparkline via variant="area" and variant="bars".',
  "demo.docsA.sparkVarLine":
    'Default: single <polyline fill="none" stroke="var(--chart-gold)" strokeWidth={3}> with round linecap/linejoin and vectorEffect="non-scaling-stroke".',
  "demo.docsA.sparkVarArea":
    'Soft accent fill: adds <polygon fill="var(--accent-soft)"> closed to bottom (0,100 ... 100,100) beneath polyline whose strokeWidth tightens to 2.5.',
  "demo.docsA.sparkVarBars":
    'Micro bar strip: one <rect fill="var(--accent-strong)"> per value across slots of 100/n width (bar width = max(62% of slot, 0.6)), full 0–100 bar height scale.',
  "demo.docsA.sparkVarClass":
    "Default svg class is h-12 w-full (48px tall, full container width); override height via className (e.g. h-24) — cn() merges h-12 away cleanly.",
  "demo.docsA.sparkPropData":
    "Numeric series mapped to 0..100 x positions with step = 100 / max(data.length - 1, 1). Line/area domain uses min = min(...data, 0) and max = max(...data, 1) — baseline is pinned to 0 floor for non-negative series.",
  "demo.docsA.sparkPropLabel":
    'Accessible label written to aria-label on <svg role="img"> — describe the metric trend (e.g. "Weekly queries trend").',
  "demo.docsA.sparkPropVariant": "Shape variant (line default, area soft polygon, bars rect strip).",
  "demo.docsA.sparkPropClassName":
    'Merged on <svg> via cn("h-12 w-full", className) — semantic radii/heights merge through cn (extendTailwindMerge).',
  "demo.docsA.sparkInhScaleBox":
    'viewBox="0 0 100 100" with preserveAspectRatio="none" stretches the chart to whatever CSS box width/height you give it; line/area y positions use 100 - ((v - min) / span) * 90 - 5 so points stay inset within y = 5..95 (5% top/bottom padding).',
  "demo.docsA.sparkInhSpanGuard":
    "Zero-span domain (all values equal) is guarded by span = max - min || 1 so division never produces NaN — flat series draws a straight horizontal polyline; bars use ratio clamped to 0..1.",
  "demo.docsA.sparkBehStrokeVars":
    "Token-driven paint: polyline stroke is literal CSS var(--chart-gold) presentation attribute while area fill is var(--accent-soft) and bar fill is var(--accent-strong) — charts recolor automatically across light, dark and black theme tiers with zero JS theme reads.",
  "demo.docsA.sparkBehBarsGeom":
    "Bars geometry: n = max(data.length, 1), slot = 100 / n, barW = max(slot * 0.62, 0.6), x = i * slot + (slot - barW) / 2, height h = clampedRatio * 100 and y = 100 - h (bars start at bottom y=100, no 5% inset on bar height).",
  "demo.docsA.sparkBehVectorStroke":
    'Polyline sets vectorEffect="non-scaling-stroke" so stroke width stays 3px (or 2.5px for area) in screen pixels even though viewBox 0..100 is stretched non-uniformly into a wide short box.',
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
    'Area charts in ZJDesign are Sparkline with variant="area" — the earlier standalone AreaChart component name is retired and absorbed into Sparkline (line | area | bars). Use variant="area" when a soft accent fill under the trend line helps volume or cumulative feel; use variant="line" for overlay comparisons.',
  "demo.docsA.areaVarArea":
    'Area geometry: polygon points = "0,100 " + linePoints + " 100,100" (closed to bottom corners) filled var(--accent-soft), plus polyline stroke var(--chart-gold) at strokeWidth 2.5.',
  "demo.docsA.areaVarLine":
    "Same projection without the polygon and with slightly bolder 3px line — switch variants on the same Sparkline instead of importing a separate AreaChart.",
  "demo.docsA.areaVarScale":
    "line and area share min = Math.min(...data, 0), max = Math.max(...data, 1) — area baseline sits at bottom y=100 (value 0 on domain), never a floating baseline.",
  "demo.docsA.areaPropData":
    "Numeric series — map to viewBox 0..100 x positions; y maps value within min..max (inset 5..95) above the 0-floor domain.",
  "demo.docsA.areaPropLabel":
    'Accessible label on svg role=img — name the metric and period (e.g. "Daily active requests area trend").',
  "demo.docsA.areaPropVariant":
    'Component default is "line" — pass variant="area" explicitly on Sparkline to get the area fill (this route\'s demo does exactly that).',
  "demo.docsA.areaPropClassName":
    'Merged on svg via cn("h-12 w-full", className) — override height (h-16, h-20 etc.) while keeping default 0..100 box.',
  "demo.docsA.areaInhRetiredName":
    'Do NOT import AreaChart from @hezhijie0327/zjdesign — it is not an exported symbol. Import { Sparkline } from "@hezhijie0327/zjdesign" and pass variant="area".',
  "demo.docsA.areaInhPreserve":
    'svg uses preserveAspectRatio="none" and vectorEffect="non-scaling-stroke" on polyline — area shape stretches with container width, while line thickness stays constant in px.',
  "demo.docsA.areaBehStrokeWidth":
    'Exact strokeWidth literal on polyline is variant === "area" ? 2.5 : 3 — area lines are slightly finer so the filled polygon body visually carries the weight; fill="none" stays on polyline itself (fill lives on separate polygon element beneath).',
  "demo.docsA.areaBehPaintOrder":
    "DOM paint order inside svg: optional <polygon> FIRST, then <polyline> SECOND — so the gold stroke line always paints crisply on top of the soft accent fill edge (no fill covering the line).",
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
    "Use StatCard for a dashboard metric block — preformatted mono headline value, label with optional icon, signed delta and an optional mini sparkline trend underneath. StatCard is content-only (no card border or background of its own): mount it inside your own card/grid surface.",
  "demo.docsA.scVarDelta":
    'Color comes purely from the sign character: delta.trimStart().startsWith("-") → text-danger, EVERYTHING else → text-ok (so "0.0%" or "+0.8%" renders ok, and a positive bad-metric delta still renders ok unless you pass custom label content).',
  "demo.docsA.scVarTrend":
    'Renders <Sparkline data={trend} className="-mb-1 h-8" label={trendLabel ?? label} /> ONLY when trend is truthy AND trend.length > 1 — 0 or 1 point renders no svg at all.',
  "demo.docsA.scVarValue":
    'value must be a preformatted string ("11,235", "3.4GB", "99.2%") rendered in font-mono text-3xl font-semibold tabular-nums text-ink — formatting (locale grouping/units) is host-owned.',
  "demo.docsA.statcPropValue":
    "Headline metric as string (pass number converted via toLocaleString or fixed string yourself — raw number type is rejected by TypeScript).",
  "demo.docsA.statcPropLabel":
    'Metric name rendered in <span className="text-sm text-ink-2"> in the second row (also default trendLabel when trendLabel omitted).',
  "demo.docsA.statcPropIcon":
    "Optional small glyph before label inside the second row flex items-center gap-2 container — size via icon's own className (e.g. size-4 text-ink-3).",
  "demo.docsA.statcPropDelta":
    'Period-over-period change string ("-12.4%" / "+8%") — colored text-danger when starting with "-" after trimStart, otherwise text-ok; rendered in font-mono text-xs tabular-nums.',
  "demo.docsA.statcPropTrend":
    'Numeric series for bottom trend strip — passed to Sparkline with className="-mb-1 h-8" (line variant, 32px tall). Needs >= 2 points to mount.',
  "demo.docsA.statcPropTrendLabel":
    "Accessible label for the trend Sparkline (defaults to label text) — pass distinct label when multiple cards share similar label phrasing.",
  "demo.docsA.statcPropClassName": 'Merged on root <div className={cn("flex flex-col gap-2", className)}>.',
  "demo.docsA.scInhNoFrame":
    "StatCard root is a flex flex-col gap-2 div — despite its name it does NOT render border, background or padding. Wrap groups in DemoCard/section surfaces or grid cells as needed.",
  "demo.docsA.scInhInnerSpark":
    'StatCard passes hardcoded className="-mb-1 h-8" to its inner Sparkline (no per-card trend height prop) — override trend sizing only by composing Sparkline directly outside StatCard.',
  "demo.docsA.scBehDeltaOrder":
    "Second row DOM order: optional icon → label span (text-sm text-ink-2) → optional delta span — all three in one horizontal flex row with gap-2, so narrow labels may wrap unless icon/label sized thoughtfully.",
  "demo.docsA.scBehTrendA11y":
    "Inner trend Sparkline renders role=img with aria-label={trendLabel ?? label} and vectorEffect non-scaling stroke — since trend is decorative support to numeric delta/value, give trendLabel descriptive or keep concise metric label.",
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
    "Use BarList for ranked horizontal bar rows — top pages, referrers, categories — pairing a truncated label, a proportional Meter bar and a mono value readout in one clean <ul>. Bars normalize to the largest non-negative weight in the list.",
  "demo.docsA.blVarWeight":
    "Numeric weight per row — bar max is Math.max(0, ...items.map(i => Math.max(0, i.weight))) with fallback max=1 when all weights <= 0 (zero weights keep their row and 0 readout).",
  "demo.docsA.blVarValueLabel":
    'Optional preformatted ReactNode overriding default item.weight.toLocaleString() readout (pass e.g. "48.2k" or "86%" for compact columns).',
  "demo.docsA.blPropItems":
    'Ordered array — BarList does NOT sort items itself: sort your array in the order you want displayed before passing. Keys built from label (or "row") plus index.',
  "demo.docsA.blPropClassName":
    'Merged on outer <ul className={cn("space-y-2", className)}> — default vertical spacing space-y-2 between rows.',
  "demo.docsA.blInhMeter":
    'Each BarRow composes the Meter atom (role="meter", fillClassName="bg-accent-strong", trackClassName="h-4 w-full") — bar fill rides Meter\'s compositor-friendly scaleX fill (no width layout animation).',
  "demo.docsA.blInhMeterAria":
    'Meter receives ariaLabel only when typeof item.label === "string" — if you pass a JSX node as label, wrap BarList with visible text or provide accessible context yourself because Meter\'s ariaLabel becomes undefined.',
  "demo.docsA.blBehColumns":
    "Fixed label/value column geometry via BarRow defaults overridden by BarList: label span w-32 (128px) shrink-0 truncate text-sm (overriding BarRow's w-28 and text-xs), flexible min-w-0 flex-1 Meter track in middle, value span w-12 (48px) shrink-0 text-end font-mono text-xs tabular-nums text-ink-3.",
  "demo.docsA.blBehValueFallback":
    'Readout uses item.valueLabel ?? item.weight.toLocaleString() — nullish coalescing only falls back on null/undefined (passing empty string valueLabel="" renders blank readout). toLocaleString uses JS runtime locale formatting.',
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
    "Use DonutChart for part-to-whole share breakdowns at a glance — category mix, storage split, traffic share — pairing a fixed 144px ring with center summary text and a compact percentage legend. Use BarList or Line charts when comparing many categories or time trends matters more than shares.",
  "demo.docsA.dcVarCenter":
    "Center overlay renders ONLY when centerValue is truthy — and centerLabel sits under centerValue inside that block (passing centerLabel without centerValue shows nothing in the middle!).",
  "demo.docsA.dcVarFilter":
    "Slices with value <= 0 are dropped (data.filter(d => d.value > 0)) before angle/total math — zero or negative slices never draw an inverted wedge or legend row.",
  "demo.docsA.dcVarRamp":
    "Slice fills cycle the shared 12-slot CHART_SERIES ramp (starting var(--chart-gold), then blue, teal, rust, plum… via i % CHART_SERIES.length) — colors follow palette tokens automatically.",
  "demo.docsA.donutPropData":
    "Label + numeric value slices in display order (rendered clockwise starting at 12 o'clock = -90°). Labels are plain strings used in <title>, Legend label and keys.",
  "demo.docsA.donutPropLabel":
    'Accessible name on outer ring wrapper <div role="img" aria-label={label}> — inner <svg> has role="presentation" so AT announces the single labelled ring graphic.',
  "demo.docsA.donutPropCenterValue":
    'Headline string in ring hole (<p className="font-mono text-lg font-semibold tabular-nums text-ink">) — preformatted string (e.g. "11.1k").',
  "demo.docsA.donutPropCenterLabel":
    'Caption line under centerValue (<p className="text-xs text-ink-3">) — ONLY rendered inside centerValue block (requires centerValue truthy).',
  "demo.docsA.donutPropClassName":
    'Merged on outer flex row cn("flex items-center gap-6", className) wrapping ring and Legend.',
  "demo.docsA.dcInhSlicePath":
    "Ring geometry uses describeSlicePath(21, 21, 18.9155, 12.9155, angle, sweep) on a 42×42 viewBox — center (21,21), outer radius 18.9155, inner radius 12.9155 (ring thickness ≈ 6 units ≈ 32% of radius).",
  "demo.docsA.dcInhLegend":
    'Legend component receives items with label, value: slice.value.toLocaleString(), hint: pct.toFixed(0) + "%" and color: CHART_SERIES[i % ...] — legend shows raw formatted value plus rounded whole-percent share.',
  "demo.docsA.dcBehRounding":
    "Two percentage precisions exist intentionally: per-slice SVG <title> tooltip shows pct.toFixed(1)% (one decimal), while Legend hint shows pct.toFixed(0)% (whole percent — rounded slices can sum to 99% or 101%, never treat legend hints as exact 100-sum decimals).",
  "demo.docsA.dcBehFixedRing":
    "Ring container is fixed size-36 shrink-0 (144×144px) beside Legend with className min-w-0 flex-1 — in a narrow 320px rail with long legend labels give labels short strings so legend text truncates cleanly without pushing ring.",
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
    "Use PieChart for compact part-to-whole share illustrations where solid wedges (no inner hole) fit the visual weight — 2–6 category splits with a side legend. For center totals or storage-free hole labels prefer DonutChart; for precise rankings prefer BarList.",
  "demo.docsA.pcVarWedge":
    "Full wedges from center (describeSlicePath innerRadius 0 on viewBox 100×100) — no donut hole, and PieChartProps has NO centerValue/centerLabel props at all.",
  "demo.docsA.pcVarLabel":
    'Unlike DonutChart (which puts role=img on wrapper div), PieChart puts aria-label={label} and role="img" directly on the <svg> element (size-36).',
  "demo.docsA.pcVarFilter":
    "Same positive-slice rule as DonutChart: value <= 0 dropped before shares and angle sweeps — empty slice lists leave an empty svg + empty legend safely (total || 1).",
  "demo.docsA.piePropData":
    "Slice label/value pairs — clockwise from -90° (top) using sweep = (value / total) * 360 degrees.",
  "demo.docsA.piePropLabel":
    'Direct aria-label on <svg role="img" className="size-36 shrink-0" viewBox="0 0 100 100">.',
  "demo.docsA.piePropClassName": 'Merged on outer flex wrapper cn("flex items-center gap-6", className).',
  "demo.docsA.pcInhDonutSiblings":
    "Shares slice filtering, CHART_SERIES palette cycle and Legend layout with DonutChart — switching between PieChart and DonutChart requires only changing component tag (drop centerValue/centerLabel props for PieChart).",
  "demo.docsA.pcInhSliceTitle":
    "Each wedge <path> embeds <title>{label}: {value.toLocaleString()} ({pct.toFixed(1)}%)</title> for native browser hover tooltip — pie itself draws no custom tooltip overlay.",
  "demo.docsA.pcBehSingleFull":
    "Single positive slice (e.g. one category with 100% or others all zero) produces sweep = 360° in describeSlicePath — geometry handles full-circle slice paths and Legend still lists the slice cleanly.",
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
    "Use SegmentLine to color a compact overlay line by whether values sit above or below a reference threshold (price vs moving average, error budget vs target) — rendering continuous segments split at the reference level. It is an absolute inset-0 SVG overlay: ALWAYS mount inside a relative, sized parent.",
  "demo.docsA.slVarRef":
    "above test is v >= reference (equality counts on bullStroke side); scale domain always includes reference via makeChartScale(series, [reference]) so the reference level stays inside plotted range.",
  "demo.docsA.slVarStrokes":
    'Defaults are "stroke-ok" (above) and "stroke-danger" (below) Tailwind classes — locale conventions like zh red-up simply swap these two class strings.',
  "demo.docsA.slVarParent":
    'SVG has className absolute inset-0 h-full w-full with aria-hidden="true" — wrap in e.g. <div className="relative h-32"> so the line fills a sized box.',
  "demo.docsA.seglinePropSeries":
    "Numeric points plotted left-to-right (xPct(i) = i/(length-1)*100, or 0 when length < 2); non-finite values filtered inside makeChartScale domain calc (points themselves map via yPct).",
  "demo.docsA.seglinePropReference":
    "Horizontal threshold value determining above/below color runs — included in scale domain via extra=[reference].",
  "demo.docsA.seglinePropBullStroke":
    "CSS class for segments at or above reference — any Tailwind stroke-* class (or custom class) string.",
  "demo.docsA.seglinePropBearStroke":
    "CSS class for segments strictly below reference — swap with bullStroke for red-up locale conventions.",
  "demo.docsA.seglinePropClassName": 'Merged on <svg> via cn("absolute inset-0 h-full w-full", className).',
  "demo.docsA.slInhScaleMath":
    "makeChartScale computes min/max over finite values, span = max - min || 1 and maps y = ((max + span * 0.08 - value) / (span * 1.16)) * 100 — 8% headroom top and bottom so peaks and troughs never touch viewBox edges.",
  "demo.docsA.slInhDecorative":
    'SVG is aria-hidden="true" and purely visual — pair with visible numeric summary text or an accessible table/aria-label on parent region for assistive tech users.',
  "demo.docsA.slBehConnectedRuns":
    "Continuity trick: when above/below side flips, a new run object is created whose points START with previous run's last point ([previous, point]) — adjacent bull/bear polylines share that crossover point so the line never breaks at color boundaries.",
  "demo.docsA.slBehStrokeWidth":
    'Each run polyline uses fill="none" strokeWidth="1.25" vectorEffect="non-scaling-stroke" — crisp 1.25px line regardless of container aspect ratio; runs are keyed by run.points.join(" ") (comment notes runs alternate above/below strictly).',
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
    "Use RangeLine as an absolute-overlay filled line chart inside a sized relative frame — dashboard banner backgrounds, KPI card underlays, spark strips needing custom stroke/fill Tailwind classes. For flow-layout inline SVGs use Sparkline.",
  "demo.docsA.rlVarClasses":
    "Both paint via Tailwind classes on className (defaults stroke-accent and fill-accent-soft) — override freely with other token stroke-*/fill-* utilities.",
  "demo.docsA.rlVarLen":
    "Returns null when series.length < 2 — single-point or empty arrays render NO <svg> element at all (guarded by first/last check too).",
  "demo.docsA.rangelinePropSeries":
    "Numeric series — needs >= 2 points to render; scale domain from makeChartScale(series) (8% vertical headroom, no extra reference values).",
  "demo.docsA.rangelinePropStrokeClass":
    "Tailwind class applied to <polyline className={strokeClass}> — token-based so palette tiers update automatically.",
  "demo.docsA.rangelinePropAreaClass":
    "Tailwind class applied to area <path className={areaClass}> — path closes down to bottom edge y=100 (L100 100 L0 100 Z).",
  "demo.docsA.rangelinePropClassName":
    'Merged on svg via cn("absolute inset-0 h-full w-full", className) — requires relative positioned parent.',
  "demo.docsA.rlInhAreaPath":
    'Area path d string is "M0 " + firstY + " L" + points + " L100 " + lastY + " L100 100 L0 100 Z" — closes vertically from last point to bottom-right corner and back to bottom-left (unlike Sparkline area polygon which always closes straight across bottom from last to first without vertical segments).',
  "demo.docsA.rlInhAbsolute":
    'Like SegmentLine, RangeLine svg is position:absolute inset-0 with aria-hidden="true" — if mounted inside a non-positioned or zero-height parent it will collapse or position against a distant ancestor.',
  "demo.docsA.rlBehPolyStroke":
    'Polyline uses points={line} (space-separated x,y pairs formatted toFixed(2)), strokeWidth="1.5" and vectorEffect="non-scaling-stroke" with fill="none" — line stays 1.5px thick on screen at every container size.',
  "demo.docsA.rlBehFirstLast":
    "Guard reads first = series[0], last = series[series.length - 1] and returns null when first === undefined || last === undefined || series.length < 2 — clean null render prevents single-dot NaN/empty paths.",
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
    "Use Wordmark for ZJ-family product logotypes — serif semibold name plus the signature amber period lockup. Import from @hezhijie0327/zjdesign/brand (also re-exported via main and layout). Pass product names WITHOUT a trailing period because Wordmark always appends its own period span.",
  "demo.docsA.wmVarText":
    'Plain brand name string such as "ZJDesign" — never include a trailing period character or you get two periods (name period + appended BRAND_DOT span).',
  "demo.docsA.wmVarClass":
    "Default type recipe is whitespace-nowrap font-serif text-xl font-semibold tracking-tight sm:text-2xl. Unprefixed size overrides (text-4xl) leave base sm:text-2xl active at sm+ widths — pass sm:text-* too for consistently large lockups.",
  "demo.docsA.wmVarDot":
    "Extra classes merged onto the aria-hidden period span after BRAND_DOT — e.g. bg-ink-3 for monochrome print lockups.",
  "demo.docsA.wmPropChildren":
    'Brand name content rendered before the period span — typically a string like "ZJBlog" or "ZJKVM".',
  "demo.docsA.wmPropClassName":
    "Merged via cn() on outer span after default recipe — sm:text-2xl is a separate tailwind-merge variant group from base text-*, so override sm:text-2xl explicitly when enlarging at desktop.",
  "demo.docsA.wmPropDotClassName":
    "Merged via cn(BRAND_DOT, dotClassName) on the period span — bg-ink-3 cleanly overrides bg-brand-period through tailwind-merge background-color group.",
  "demo.docsA.wmInhExports":
    "Wordmark is exported from ./brand AND ./layout (re-exported) as well as main entry — canonical brand subpath is @hezhijie0327/zjdesign/brand. FamilyMark (for lockups) is exported only from ./brand, not main.",
  "demo.docsA.wmInhAriaDot":
    "Period span carries aria-hidden=true and the outer element is a plain span — screen readers read the clean product name without announcing a decorative period.",
  "demo.docsA.wmBehDotGeometry":
    "Period geometry comes from BRAND_DOT fragment: ms-[0.14em] inline-block size-[0.25em] rounded-full bg-brand-period — em-relative sizing scales the dot proportionally with inherited font-size automatically.",
  "demo.docsA.wmBehNoWrap":
    "Outer span is whitespace-nowrap so brand names never break across lines inside navbars or hero titles — give sibling flex text min-w-0 so layout flexes around the unbreakable wordmark.",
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
    "Use OgCard as the 1200×630 Open Graph / social share card canvas — fixed-pixel poster geometry designed for screenshot capture (e.g. Playwright/Satori-style rasterization or browser capture), rendered inside a scaled preview frame in the app. Only export props are strings (plus lang/forceLight/className) so copy is deterministic.",
  "demo.docsA.ogVarForceLight":
    "Applies local .theme-light counter-scope on the card root ONLY (never touches <html> classes or global theme state) so OG exports stay warm light paper even inside a dark/black themed page.",
  "demo.docsA.ogVarFollow":
    "Removes local theme-light scope so OgCard inherits the surrounding active theme palette (paper/ink/accent tokens follow live theme).",
  "demo.docsA.ogVarFixed":
    "Root is fixed h-[630px] w-[1200px] px-24 — it never reflows fluidly; scale with CSS transform inside an aspect-[1200/630] overflow-hidden wrapper rather than editing inner typography sizes.",
  "demo.docsA.ogPropKicker":
    "Mono eyebrow line above title, preceded by an accent-strong dot span (size-3 rounded-full bg-accent-strong) — rendered in font-mono text-[22px] tracking-[0.28em] text-ink-3.",
  "demo.docsA.ogPropTitle":
    'Large serif headline rendered in <h1 className="mt-8 text-[108px] font-bold leading-tight tracking-tight"> — keep titles short enough to fit 1200px width (long headlines wrap and may push fixed bottom lines).',
  "demo.docsA.ogPropMotto":
    'Tagline with accent left rule: <p className="mt-7 border-l-5 border-accent-strong pl-5 text-[34px] text-ink-2"> — inherits font-serif upright (no italic so CJK never faux-slants).',
  "demo.docsA.ogPropAuthor":
    "Bottom-left signature — absolutely positioned at bottom-[72px] left-24 in mono text-[22px] tracking-[0.2em] text-ink-3 (physical left anchor).",
  "demo.docsA.ogPropHost":
    "Bottom-right host domain — absolutely positioned at bottom-[72px] right-24 in mono text-[26px] text-ink-3 (physical right anchor).",
  "demo.docsA.ogPropLang":
    'HTML lang attribute on the OgCard root div (defaults to "zh-CN") — set to "en" or matching BCP-47 tag for non-Chinese card copy.',
  "demo.docsA.ogPropForceLight":
    "Local light counter-scope toggle via .theme-light on card root only — never mutates documentElement theme classes or context.",
  "demo.docsA.ogPropClassName":
    "Merged via cn() on the 1200×630 root container after base classes (and theme-light when forceLight).",
  "demo.docsA.ogInhSelectorHook":
    "Root carries data-og-card attribute — convenient stable selector for Playwright/element screenshot capture of the exact 1200×630 node.",
  "demo.docsA.ogInhSubpath":
    "OgCard and OgCardProps are exported from @hezhijie0327/zjdesign/brand (not main entry — public token is brand:OgCard).",
  "demo.docsA.ogBehPhysicalAnchors":
    "Bottom signature anchors use physical left-24 and right-24 (not logical start/end) — author stays left and host stays right even if lang is set to an RTL locale.",
  "demo.docsA.ogBehFlexCenter":
    "Main text stack is vertically centered via flex-col justify-center inside 630px height (kicker → mt-8 h1 → mt-7 motto), while author/host are absolute to bottom so main copy length shifts kicker/title block relative to fixed footer.",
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
    "Use FamilyMark for ZJ product brand marks — canonical favicon artwork on a gold diagonal gradient with the signature anchor dot — inside navbars, product cards, about pages and favicons previews. Prefer product prop over hand-drawn paths so family marks never fork from favicon artwork.",
  "demo.docsA.fmVarProduct":
    "Preferred prop: one of the five canonical FamilyMarkKey values — renders FAMILY_MARKS[product].shapes exact favicon geometry (paths/circles/lines/rects) painted with gradient url.",
  "demo.docsA.fmVarGlyph":
    "Custom path d OR a FAMILY_GLYPHS token (known glyph d strings resolve to canonical artwork via KNOWN_GLYPHS). Custom non-known d strings draw a single stroke-only path with strokeWidth prop.",
  "demo.docsA.fmVarHideDot":
    "Hides the signature anchor dot circle (cx 81, cy 81, r 8 in 100×100 viewBox, solid #E2A318 fill) while keeping the glyph artwork.",
  "demo.docsA.fmVarLabel":
    'Omitted → decorative svg (aria-hidden=true). Provided → accessible image (role="img" + aria-label={label}).',
  "demo.docsA.fmPropProduct":
    "Canonical product key — wins over glyph when both supplied (canonical = product ?? ...).",
  "demo.docsA.fmPropGlyph":
    "Custom path d string, or FAMILY_GLYPHS token d resolved via KNOWN_GLYPHS lookup. Used only when product omitted and glyph not canonical-known for custom path rendering.",
  "demo.docsA.fmPropSize":
    "Rendered square px size written to svg width={size} and height={size} attributes (viewBox scales proportionally).",
  "demo.docsA.fmPropLabel":
    'Accessible label: when truthy sets role="img" and aria-label on svg; omitted sets aria-hidden="true".',
  "demo.docsA.fmPropHideDot":
    "When true skips rendering the anchor circle; canonical glyphs and custom glyph paths are unaffected.",
  "demo.docsA.fmPropStrokeWidth":
    "Stroke weight used ONLY for custom non-canonical glyph paths — canonical product shapes always use their own FAMILY_MARKS shape.strokeWidth values (never overridden).",
  "demo.docsA.fmPropClassName": 'Merged via cn("shrink-0", className) on the svg — shrink-0 prevents flex squishing.',
  "demo.docsA.fmInhGradientIds":
    "Each svg defines its own <linearGradient id={gradientId}> with per-instance useId-derived suffix (colons stripped so url(#...) stays valid) — multiple FamilyMarks on one page never reference another instance's gradient def.",
  "demo.docsA.fmInhColors":
    'FAMILY_MARK_COLORS in familyMarks.ts is shared with favicon generator: from #F6C84C, to #E2A318 (diagonal 0%,0% → 100%,100% gradient), anchor dot solid #E2A318. SVG root fill="none" so custom glyph paths inherit no-fill stroke rendering.',
  "demo.docsA.fmBehCanonicalShapes":
    "renderCanonicalShape supports 5 shape kinds — path (stroke-only round caps/joins), fillPath (filled + stroked), circle, line and rect (filled with rx) — preserving each product favicon's exact strokes and rounded joins.",
  "demo.docsA.fmBehSvgArtwork":
    "product marks share artwork source with favicons/*.svg and familyMarkSvg (src/brand/familyMarks.ts) — never redraw family logos as single-stroke approximations in host apps.",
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
    'Floating scroll-jump action on this page renders BackToTop (imported from @hezhijie0327/zjdesign/layout, also on main entry) — ONE icon-only round glass disc that jumps back to page top or down to bottom. Use direction="bottom" for long feeds, or visible + onJump for inner scroll containers like chat timelines.',
  "demo.docsA.bttVarTop":
    "Default: ChevronUp glyph, appears when window.scrollY > threshold (400px default) and jumps to window top 0 on click (unless onJump override given).",
  "demo.docsA.bttVarBottom":
    "ChevronDown glyph — visible only when page is scrollable beyond threshold (max > threshold) AND user is not yet near bottom (y < max - threshold); label defaults to localized jump-to-bottom.",
  "demo.docsA.bttVarControlled":
    "Passing visible skips window scroll tracking entirely (controlled by host); onJump overrides default window animateScroll completely — ideal for chat scroll containers re-pinning to tail.",
  "demo.docsA.bttPropDirection":
    "Scroll target direction — selects icon (ChevronUp vs ChevronDown), scroll target (0 vs scrollHeight), default label and visibility formula.",
  "demo.docsA.bttPropLabel":
    'IconButton accessible label & tooltip — defaults to package i18n t("misc.backToTop") or t("misc.jumpToBottom") by direction.',
  "demo.docsA.bttPropThreshold":
    "Scroll threshold in px for uncontrolled visibility tracking (window mode only — ignored when visible prop controlled).",
  "demo.docsA.bttPropPosition":
    '"fixed" positions against viewport (end-6 z-40 plus FAB_STACK.baseBottom bottom offset); "absolute" positions against nearest positioned ancestor (end-6 z-20) WITHOUT default bottom offset — add bottom-* via className or style.',
  "demo.docsA.bttPropVisible":
    "Controlled visibility override — when !== undefined, window scroll listener is not attached and internal visibility state is bypassed.",
  "demo.docsA.bttPropOnJump":
    "Custom jump action override — click calls onJump() and returns immediately without running default window animateScroll.",
  "demo.docsA.bttPropStyle":
    "Inline CSSProperties forwarded to the underlying IconButton (useful for bottom offset or container-specific positioning).",
  "demo.docsA.bttPropClassName":
    "Merged on IconButton via cn() after GLASS and position classes — e.g. bottom-4 for absolute placement.",
  "demo.docsA.bttInhIconButton":
    'Built on IconButton variant="ghost" with class composition [pos classes, size-10 rounded-full, GLASS, fixed-only FAB_STACK.baseBottom, animate-glass-in / closing classes] — circular 40px glass disc with label prop for aria-label.',
  "demo.docsA.bttInhFabStack":
    'FAB_STACK.baseBottom shares bottom offset with TOC collapse FAB so back-to-top and TOC collapse buttons never overlap in the bottom-right corner (only applied for position="fixed").',
  "demo.docsA.bttBehExitPresence":
    "Uses useExitPresence(effectiveVisible) — closing phase keeps button mounted while applying animate-glass-out, pointer-events-none, inert, aria-hidden=true and tabIndex={-1} so keyboard users never tab into an exiting disc. Visible phase uses animate-glass-in.",
  "demo.docsA.bttBehScrollListener":
    "Uncontrolled scroll listener attaches to window with { passive: true } and calls onScroll() immediately on mount to sync initial state — removes listener on cleanup or when visible prop becomes controlled.",
  "demo.docsA.bttBehReducedMotion":
    "Default jump uses animateScroll(window, ...) from hooks (respects prefers-reduced-motion per family motion contract — animates scroll smoothly when allowed, jumps instantly under reduced motion).",
  "demo.docsA.bttMatSummary":
    "Floating glass disc above page content — one of the legitimate uses of GLASS (floating chrome above reading surfaces, never behind reading text).",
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
    "Dashboard primitives page is a composition bench rather than one single widget — it demonstrates CARD_FLAT surfaces, TitleWithTips headings with info tooltips, LabelWithKey shortcut rows, StatTile definition-list tiles, CodeCard snippets and the PageSkeleton → loaded dashboard swap. Keep this existing composition in Playground and use the notes below when wiring dashboard panels.",
  "demo.docsA.dashVarStatTile":
    'Each StatTile renders a <div> containing <dt> label and <dd> value — mount inside a <dl> (as the demo\'s <dl className="grid ..."> does) for valid HTML definition-list semantics.',
  "demo.docsA.dashVarMono":
    "mono switches dd to font-mono for counters/timings; dd always has truncate — pass title prop with the full unrounded value so hover shows exact figure (demo passes 128,409,931,200 in title).",
  "demo.docsA.dashVarTips":
    'tips prop switches element: non-empty tips wraps Button variant="bare" inside Tooltip (interactive trigger with Info icon); omitted/empty tips renders plain non-interactive <span> with the same Info icon.',
  "demo.docsA.dashVarSkel":
    'PageSkeleton carries aria-busy="true" and fixed h-64 bottom panel + 4 stat cells matching loaded grid — do not leave any aria-busy=true wrappers mounted after switching to loaded content (host removes them on state toggle).',
  "demo.docsA.dashBehUnitFont":
    'StatTile unit span resets typography from the value line to font-sans text-xs font-normal text-ink-3 with ms-1 spacing — put units in unit prop (e.g. "ms", "tokens") rather than concatenating into value string so font pairing stays consistent.',
  "demo.docsA.dashBehLabelWithKey":
    'LabelWithKey renders left label (text-sm font-medium text-ink) and right flex row of <Kbd> chips separated by aria-hidden "+" — duplicate keys in keys array (e.g. ["Ctrl", "Ctrl"]) get counted keys so React never warns on duplicate keys.',
  "demo.docsA.dashBehCardFlat":
    "CARD_FLAT fragment is flat paper (rounded-card border border-line bg-surface, no shadow-card / paper-optics) — dashboard setting panels stack cleanly on page bg without competing card elevation.",
  "demo.docsA.dashBehNoCodeInsideCards":
    "CodeCard snippet cards in this bench show host AppShell wiring and install commands — remember consumer projects pin an exact @hezhijie0327/zjdesign version rather than latest.",
  "demo.docsA.dashRelStat": "Serif large-numeral Statistic KPI alternative to compact border-box StatTile.",
  "demo.docsA.dashRelSkeleton": "Skeleton atom primitives that PageSkeleton composes with fixed geometry.",
  "demo.docsA.dashRelTooltip": "Tooltip surface that TitleWithTips wraps around its bare Button trigger.",
  "demo.docsA.dashRelConsole":
    "Console primitives page also composing LabelWithKey and PageSkeleton in an admin frame.",
  "demo.docsA.edWhen":
    "Editor chrome page covers the four floating/attached TipTap palettes — TipTapToolbar, TipTapBubbleMenu, TipTapMentionMenu and TipTapSlashMenu — alongside their MentionMenu extension and full TipTapEditor convenience wiring. Use custom chrome pieces when composing your own useEditor surface, or simply set toolbar + mentionPeople on TipTapEditor which already wires all four internally.",
  "demo.docsA.edVarToolbar":
    'Persistent opaque paper format bar (role="toolbar" on bg-surface border-b paper bar — never glass) with horizontal overflow scroll and SCROLLBAR_NONE — place directly above <EditorContent>.',
  "demo.docsA.edVarBubble":
    "Floating selection bubble for inline marks (bold, italic, strike, code, link) — appears only on non-empty selection while editor or bubble retains focus (or link input open), floating MENU glass above text.",
  "demo.docsA.edVarMention":
    "Mention palette pair: register MentionMenu.configure({ people }) PM extension in useEditor extensions AND render <TipTapMentionMenu editor people /> (people prop can hot-update separately from initial directory).",
  "demo.docsA.edVarSlash":
    "Slash command listbox reading slashKey plugin state — included inside TipTapEditor base extensions automatically and its UI mounted by TipTapEditor when toolbar && !plainMode.",
  "demo.docsA.edPropEditor":
    "TipTap Editor instance from useEditor (or passed editor prop) — pass the SAME editor instance shared with <EditorContent editor={editor}>. Guard with {editor ? ... : null} since useEditor can return null before mount.",
  "demo.docsA.edPropClassName":
    "Merged via cn() on the role=toolbar bar after base recipe and SCROLLBAR_NONE — e.g. rounded-t-card to sit flush on top of rounded editor card (as in this page's custom bench).",
  "demo.docsA.edInhSameInstance":
    "All four chrome components receive the single shared TipTap Editor instance (from @tiptap/core / @tiptap/react) and read live state via useEditorState — never create a second editor for menus or pass an editor from a different surface.",
  "demo.docsA.edInhEditorPropsNote":
    "Sibling chrome props interfaces are small and closed (documented verbatim under Types above): BubbleMenu and SlashMenu take editor only; MentionMenu takes editor + people. Only TipTapToolbar accepts className among these four.",
  "demo.docsA.edInhLazyNote":
    "Heavy TipTap/ProseMirror runtime stays in ./editor domain chunks — lazy-load editor routes in apps where bundle budget matters rather than statically importing TipTapEditor into landing shells.",
  "demo.docsA.edBehToolbarState":
    "TipTapToolbar selects active states via useEditorState for bold, italic, strike, code, link, heading levels 1/2 (h1, h2), bulletList (ul) and orderedList (ol) — actions chain from editor.chain().focus() so selection returns to content after toolbar click.",
  "demo.docsA.edBehBubbleShow":
    'TipTapBubbleMenu shouldShow returns false when editorState.selection.empty (unless link editor linkOpenRef is open) and otherwise requires view.hasFocus() or bubbleEl containing document.activeElement — prevents bubble lingering over non-focused selections. Rendered inside <BubbleMenu className="z-90">.',
  "demo.docsA.edBehMentionSlashState":
    "TipTapMentionMenu reads mentionKey.getState(ctx.editor.state) and filters people via filterPeople(state.query, people) — opens listbox only when state exists and items.length > 0 (empty search results do not show an empty box). Position uses computeFloatingMenuPos with 224px width and estimated height capped at 224px (34px rows + 8 padding).",
  "demo.docsA.edBehSlashLabels":
    'TipTapSlashMenu localizes slash command labels from SLASH_ITEMS via package t("editor.<id>") and pushes them into plugin state with setSlashMenuLabels in useEffect — labels follow live locale changes without recreating editor. Selected row kept visible by scrolling menu container (scrollIntoView block nearest behavior instant).',
  "demo.docsA.edBehTipTapEditorInternal":
    'TipTapEditor extension array always includes SlashMenu (plus MentionMenu.configure({ people }) when mentionPeople is truthy); render gates are toolbar && !plainMode for Toolbar/SlashMenu/BubbleMenu and mentionPeople ?? [] for MentionMenu, where plainMode = singleLine || format === "text". mentionPeople changes hot-update via setMentionMenuPeople without editor recreation.',
  "demo.docsA.edMatSummary":
    "Toolbar bar is opaque paper (bg-surface border-line) above content; floating selection/mention menus are elevated MENU/MENU_ROW overlays — glass on floating menus, paper on persistent toolbars.",
  "demo.docsA.edMatBar":
    'Toolbar container uses flex flex-nowrap overflow-x-auto border-b border-line bg-surface px-2 py-1.5 with role="toolbar" and scroll-hint-free SCROLLBAR_NONE.',
  "demo.docsA.edMatMenu":
    "BubbleMenu inner panel and mention/slash rows use MENU (glass-strong rounded-menu) and MENU_ROW row recipes for floating chrome.",
  "demo.docsA.edMatDivider": "Toolbar separator fragment separating format groups inside the horizontal strip.",
  "demo.docsA.edMatNote":
    "TOOLBAR_DIVIDER and SCROLLBAR_NONE come from TipTapToolbar.tsx; MENU/MENU_ROW from TipTapBubbleMenu.tsx and TipTapMentionMenu.tsx — all four are real exports of styles/fragments.ts.",
  "demo.docsA.edRelEditor": "Canonical TipTapEditor page for controlled markdown/text editing with built-in chrome.",
  "demo.docsA.edRelMarkdown": "Read-only Markdown rendering counterpart to TipTapEditor authoring surfaces.",
  "demo.docsA.edRelIslands": "Markdown block islands (code cards, math, embeds) rendered in document output.",
  "demo.docsA.mapcWhen":
    "Map-intent results come from the isolated @hezhijie0327/zjdesign/results/map subpath (optional peer ol / OpenLayers externalized from main bundles). MapCard wraps a result wire item with address/meta chips, text excerpt and inline collapsible map; MapResult is the standalone OpenLayers viewport block for direct coordinates/bbox/GeoJSON.",
  "demo.docsA.mapcVarAutoMap":
    "Forwards directly to MapResult autoOpen — when omitted/undefined MapResult's destructuring default autoOpen = false applies, so map stays collapsed behind its toggle button until user opens it (or pass autoOpenMap={true} for map-intent pages).",
  "demo.docsA.mapcVarAuto":
    "Initial open state useState(autoOpen) (default false). Closing plays Collapse transition and unmounts children afterward (unmountAfterHide) so OpenLayers tears down cleanly and re-creates on next open.",
  "demo.docsA.mapcVarHasMap":
    "hasMap = Boolean(longitude && latitude) || Boolean(boundingbox?.length) || Boolean(geojson). When hasMap is false, MapResult returns early WITHOUT the show/hide map button — rendering only actions (if given) or null!",
  "demo.docsA.mapcVarPeer":
    "OpenLayers is an optional peer dependency: host must install ol to render live maps when opened — if dynamic import fails, loadError shows retry Alert instead of crashing.",
  "demo.docsA.mapcPropResult":
    "Search result wire item — MapCard reads address, data, map_links, content_html, latitude, longitude, boundingbox, geojson (passed to TextResultCard and child MapResult).",
  "demo.docsA.mapcPropGlobals":
    "Search globals configuration object passed through to TextResultCard frame (favicon/cdn/url helpers context).",
  "demo.docsA.mapcPropAutoOpenMap":
    "Initial map expansion flag — forwarded as autoOpen to inner MapResult (undefined → MapResult default false).",
  "demo.docsA.mapcInhLabelOnMapResult":
    'MapResult requires label: string — used on the toggle Button while closed (when open, button label switches to package i18n t("hide_map")). MapCard passes label={t("show_map")} automatically from its internal label key.',
  "demo.docsA.mapcInhMapCardText":
    'MapCard composes TextResultCard with address line built from [name, road, house_number, postcode, locality, country] joined by ", " (skipping empty fields, dir="auto"), result.data label/value bits and a 46px preview collapse of content_html above MapResult.',
  "demo.docsA.mapcBehLazyOl":
    "Map mount happens via state ref callback setMapEl so OpenLayers instantiates only when Collapse actually mounts the map div (and setTarget(undefined) + cleanup runs on detach/unmount) — dynamic imports load ol/ol.css, ol/Map.js, ol/View.js, ol/layer/Tile.js, ol/source/OSM.js, ol/proj.js only inside the open effect.",
  "demo.docsA.mapcBehBboxOrder":
    'boundingbox array order is [minLon, minLat, maxLon, maxLat] — destructured explicitly as [minLon, minLat, maxLon, maxLat] when length === 4 for extent fitting (4 vertices or view extent). Longitude and latitude props themselves are strings (e.g. "30.2741") parsed when building OL view.',
  "demo.docsA.mapcBehOverMapControls":
    'When map open and BOTH longitude and latitude are non-empty, two overlays render on the map well: recenter glass IconButton (variant="glass", Crosshair icon, calls restoreRef current) at start-3 top-18 and a CopyButton pill with GLASS classes copying latitude + ", " + longitude with toast feedback. bbox-only/geojson-only maps omit these two coordinate overlays.',
  "demo.docsA.mapcBehMapLinks":
    'MapCard builds mapActions from result.map_links as external <a className={CHIP_META_OUTLINE} href={link.url} rel="noreferrer" target="_blank"> chips with leading ExternalLink size-3 icon — ExternalLink glyph follows family icon rule for third-party resource URLs.',
  "demo.docsA.mapcMatSummary":
    "Map well is an opaque bg-surface frame (.zjs-map) with OpenLayers controls token-themed; over-map floating controls and external link chips use registered fragments.",
  "demo.docsA.mapcMatChip":
    "Outline meta chip skin used by MapResult show/hide Button (alongside MapPin size-3 icon) and MapCard external map link chips.",
  "demo.docsA.mapcMatGlass":
    "GLASS classes merged onto the pill CopyButton over the map well (copy coordinates floating above map imagery — over-map chrome).",
  "demo.docsA.mapcMatNote":
    "CHIP_META_OUTLINE is imported by both MapCard.tsx and MapResult.tsx; GLASS is imported by MapResult.tsx for its over-map copy pill. Both are real styles/fragments.ts exports.",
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
    'Narrow padded container tip: the fixed size-36 (144px) shrink-0 ring plus gap-6 (24px) leaves only a narrow Legend column when inner width drops under ~230px — and Legend\'s base flex-wrap + flex-col combo can push li min-content wider than its 52px column. Stack ring above legend with className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6" on tight cards.',
  "demo.docsA.pieBehNarrowStack":
    'Narrow padded container tip: like DonutChart, PieChart\'s flex row pairs a fixed 144px shrink-0 svg with a min-w-0 flex-1 Legend — in narrow example stages pass className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6" so the legend gets full width on mobile and sits beside the pie at sm+.',
} as const;
