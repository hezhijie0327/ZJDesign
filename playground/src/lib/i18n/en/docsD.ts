// Domain wordbook module: docsD — owned exclusively by detail-page agent D.
// Append-only entries prefixed demo.docsD.*, composed into EN -> StringKey.
// Keep exact EN/ZH key parity with zh/docsD.ts.
export const enDocsD = {
  "demo.docsD.checkbox.behDisabled":
    "disabled forwards to the native input (blocking change events and Tab focus) and applies cursor-not-allowed on the label, opacity-50 on the box and opacity-40 on label text.",
  "demo.docsD.checkbox.behGroup":
    "There is no CheckboxGroup component: host state owns an array/Set of checked values and maps checkboxes. Inside <form>, native name and value attributes submit checked boxes with the browser's standard form data.",
  "demo.docsD.checkbox.behVisual":
    "Visual box is a separate aria-hidden <span> sibling of the sr-only input. It uses peer-focus-visible:ring-2 peer-focus-visible:ring-accent/25 so keyboard focus on the invisible native input lights the box, while SVG stroke dashoffset animates the tick or minus with dur-base ease-spring.",
  "demo.docsD.checkbox.exAllTitle": "Select-all parent with live indeterminate",
  "demo.docsD.checkbox.exAllWhy":
    "indeterminate is derived from partial child selection and cleared in the parent's onCheckedChange handler, matching the component contract for native mixed state.",
  "demo.docsD.checkbox.exRowTitle": "Labelless checkbox in a list row",
  "demo.docsD.checkbox.exRowWhy":
    "Without children the outer label collapses to inline-flex items-center; aria-label on the input names each control when the visible row text sits outside the label.",
  "demo.docsD.checkbox.inhNative":
    "Extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'children'>. name, value, required, form, aria-label, data-* pass through {...rest} (spread first on the <input>), while checked, disabled, type='checkbox' and onChange are controlled by Checkbox after the spread. className merges on the outer <label>, not the input.",
  "demo.docsD.checkbox.inhRef":
    "forwardRef<HTMLInputElement, InputHTMLAttributes...> composes caller ref with the internal callback ref that applies .indeterminate, forwarding a live HTMLInputElement reference for focus or form APIs.",
  "demo.docsD.checkbox.propChecked":
    "Controlled checked state. When undefined the component is uncontrolled and uses its internal state seeded by defaultChecked. Note on = checked ?? inner, so passing null is not typed; pass a real boolean for controlled mode.",
  "demo.docsD.checkbox.propChildren":
    "Optional visible label rendered in a <span className='leading-6'> beside the box inside the outer <label>. Omitting children switches the label class from items-start gap-2 text-control to plain inline-flex items-center with no text node.",
  "demo.docsD.checkbox.propDefaultChecked":
    "Seeds the internal uncontrolled state once via useState(defaultChecked ?? false). Later changes to defaultChecked are ignored after mount, matching native uncontrolled input semantics.",
  "demo.docsD.checkbox.propIndeterminate":
    "Mixed visual and DOM state for parent checkboxes. A composed ref callback sets node.indeterminate = Boolean(indeterminate) on the native input (React cannot set this via JSX attribute), and the SVG path switches to the minus stroke.",
  "demo.docsD.checkbox.propOnCheckedChange":
    "Callback fired from the native input's change event with the next boolean checked value. Preferred over native onChange (which CheckboxProps omits from its type) because it delivers the boolean directly rather than an event.",
  "demo.docsD.checkbox.relField":
    "Wraps labelled form sections; for Checkbox prefer its built-in children label or Field with horizontal layout.",
  "demo.docsD.checkbox.relRadio": "Exclusive one-of choice group with native radio keyboard arrow-key navigation.",
  "demo.docsD.checkbox.relSwitch":
    "Immediate on/off preference switch with animated track and knob rather than a form check box.",
  "demo.docsD.checkbox.relToggle":
    "Toolbar-style pressed toggle chips (aria-pressed) for formatting or multi-filter pills without a square check box.",
  "demo.docsD.checkbox.varControlled":
    "checked plus onCheckedChange makes the box fully controlled: inner state is bypassed (on = checked ?? inner) and the parent updates checked in response to onCheckedChange.",
  "demo.docsD.checkbox.varLabelless":
    "Omit children to render only the 18px (size-4.5) box in an inline-flex label with no text span. Always supply aria-label via native rest props when no visible label text is given.",
  "demo.docsD.checkbox.varMixed":
    "indeterminate shows the minus bar glyph and gold box fill for partial child selection. Keep checked={false} and compute indeterminate from children, clearing indeterminate in onCheckedChange (as checkboxSnippet does).",
  "demo.docsD.checkbox.varUncontrolled":
    "Omit checked and seed initial state with defaultChecked (default false): inner state updates automatically on toggle while onCheckedChange still fires for side effects.",
  "demo.docsD.checkbox.when":
    "Use Checkbox for independent boolean opt-ins (agreements, filters, notification toggles in lists) or multi-row selection with a parent select-all control. It wraps a real native <input type='checkbox' className='sr-only peer'> inside a <label>, so Space toggling, form name/value submission and screen-reader checkbox semantics come from the browser. Use Switch for immediate settings that take effect without form submit, and RadioGroup for exclusive one-of choices.",
  "demo.docsD.colorPicker.behCustomSurfaces":
    "SV square (h-36, cursor-crosshair) and hue bar (h-3, cursor-ew-resize) track pointer drags with rounded surface-ring thumbs (bg-surface shadow-card rings), plus a ColorSwatches-like preset row region below. Keyboard users have the hex Input field inside the dialog for precise text entry.",
  "demo.docsD.colorPicker.behHex":
    "Hex field is the family Input atom with h-9 min-w-0 flex-1 font-mono and inputClassName='px-0 font-mono' (uppercased when current is uppercase). While hexDraft is non-null it must match COLOR_INPUT_RE or Input gets invalid={!hexValid} (danger border + aria-invalid). Valid hex input emits live via emit(c); submitting the form clears the draft when valid.",
  "demo.docsD.colorPicker.behTrigger":
    "Trigger is Button variant='field' (font-mono) containing a size-4 rounded-full border border-line preview dot painted with inline background: current and a font-mono text-control trigger text label, plus aria-haspopup='dialog' and aria-expanded={isOpen}.",
  "demo.docsD.colorPicker.exBrandTitle": "Controlled brand accent picker with presets",
  "demo.docsD.colorPicker.exBrandWhy":
    "value and onValueChange keep color in host state; colors supplies preset swatches and the closed trigger immediately reflects the chosen hex on its preview dot and mono label.",
  "demo.docsD.colorPicker.exOpenTitle": "Controlled open state synchronized via onOpenChange",
  "demo.docsD.colorPicker.exOpenWhy":
    "Because open is supplied, the picker never mutates innerOpen itself: clicking the trigger or closing the Popover requests changes through onOpenChange(setOpen), which updates host state. Initial open is false so no popover covers the page on mount.",
  "demo.docsD.colorPicker.inhStandalone":
    "ColorPickerProps is standalone: internal id comes from useId() for the trigger Button; no DOM rest spread. className merges on the outer <span className='relative inline-flex'> wrapper. Popover opens with align='start', className 'w-72 space-y-3 p-3' and role='dialog' inside.",
  "demo.docsD.colorPicker.matFrag":
    "Reference fragment names above are from @hezhijie0327/zjdesign/styles; ColorPicker delegates its field skin to Button variant='field' and Input rather than re-declaring INPUT classes on a raw input.",
  "demo.docsD.colorPicker.matInput":
    "The hex input is the real Input atom so it composes INPUT / INPUT_INVALID automatically and keeps native keyboard editing.",
  "demo.docsD.colorPicker.matSummary":
    "Trigger is the field-optics field Button face (INPUT) with a compact preview dot; the floating Popover uses glass chrome above content while SV/hue controls sit inside with token borders and bg-paper/bg-surface ring accents on thumbs.",
  "demo.docsD.colorPicker.propColors":
    "Preset swatch rows shown below the SV/hue/hex controls ({ color: string; name?: ReactNode }[]). ColorSwatch-style entries select their color via emit on click; used also as fallback seed when defaultValue is omitted.",
  "demo.docsD.colorPicker.propDefaultValue":
    "Optional uncontrolled initial color string; overrides colors[0]?.color and '#875b06' fallback in the seed chain.",
  "demo.docsD.colorPicker.propDisabled":
    "Disables the field trigger Button (cannot open the popover). Existing open popover is not forcibly closed by toggling disabled on a controlled host — prefer closing via open/onOpenChange first.",
  "demo.docsD.colorPicker.propLabel":
    "Required accessible string applied to the field trigger's aria-label and the popover dialog's aria-label.",
  "demo.docsD.colorPicker.propOnOpenChange":
    "Called with the resolved boolean open state on every setOpen request (accepts boolean or updater internally from trigger click).",
  "demo.docsD.colorPicker.propOnValueChange":
    "Fires with the next color string from SV drag, hue bar drag, valid hex draft input, or preset swatch click. Lowercase hex is produced by hsvToHex when dragging surfaces.",
  "demo.docsD.colorPicker.propOpen":
    "Controlled open flag (boolean). When supplied, trigger clicks and Escape/outside-close Popover callbacks only call onOpenChange rather than mutating innerOpen — host must update state in onOpenChange.",
  "demo.docsD.colorPicker.propValue":
    "Controlled color value (hex or CSS color string). Drives trigger swatch dot background (style={{ background: current }}) and HSV position (resolving via hidden probe span when not already hex).",
  "demo.docsD.colorPicker.relButton":
    "Field face of Button used for the ColorPicker trigger (h-10 field-optics shell).",
  "demo.docsD.colorPicker.relField": "Label, hint and error wrapper around a ColorPicker field.",
  "demo.docsD.colorPicker.relInput":
    "Underlying Input atom used for hex draft editing with font-mono inputClassName and invalid state.",
  "demo.docsD.colorPicker.relSwatches": "Lighter inline preset-only radiogroup without popover, hue bar or hex input.",
  "demo.docsD.colorPicker.varControlled":
    "value + onValueChange: current = value ?? inner; emit(next) updates inner only when value === undefined and always calls onValueChange(next) (hex emitted lowercase 6-digit via hsvToHex for hue/SV drags).",
  "demo.docsD.colorPicker.varCssColor":
    "value may be a non-hex CSS color (token var or named/rgb): toHexSeed(current, probeRef.current) resolves computed rgb via a hidden probe span when currentHex is null so the HSV square/hue bar stays in sync.",
  "demo.docsD.colorPicker.varOpenState":
    "Uncontrolled open state defaults to false (innerOpen). Passing open makes it controlled: isOpen = open ?? innerOpen, and internal setOpen requests resolved next values via onOpenChange.",
  "demo.docsD.colorPicker.varSeedChain":
    "Initial uncontrolled value resolution is defaultValue ?? colors[0]?.color ?? '#875b06' (internal DEFAULT_ACCENT_HEX constant). Pass defaultValue explicitly if you want a fixed seed independent of colors order.",
  "demo.docsD.colorPicker.when":
    "Use ColorPicker when users need to author a custom color (hue, saturation/value and hex entry) plus optional preset swatches from a field-style trigger. It opens a paper-skinned popover palette (deliberately not the OS native color popup, which cannot wear family tokens) and supports token/CSS color strings as well as hex values. Use ColorSwatches when preset-only swatches suffice without opening a popover.",
  "demo.docsD.colorSwatches.behKeys":
    "ArrowRight/ArrowDown compute (index + 1) % count and ArrowLeft/ArrowUp compute (index - 1 + count) % count (wrapping around both ends), Home selects index 0 and End selects count - 1. Each handled key calls preventDefault, select(swatch.color) and focuses that button.",
  "demo.docsD.colorSwatches.behRing":
    "Selected swatch gets a ring treatment plus p-1 wrapper spacing so its ring and focus-visible outline stay inside overflow-clipped popover or card bodies; values like current not present in colors leave currentIndex = -1 (no selected ring).",
  "demo.docsD.colorSwatches.behRoving":
    "tabIndex is 0 only on Math.max(currentIndex, 0) and -1 on all other swatches: exactly one tab stop in the radiogroup, while selection follows arrow focus.",
  "demo.docsD.colorSwatches.exMixedTitle": "Uncontrolled swatches with hex aria-label fallback",
  "demo.docsD.colorSwatches.exMixedWhy":
    "defaultValue seeds uncontrolled state without host useState; the swatch without name demonstrates aria-label falling back to swatch.color.",
  "demo.docsD.colorSwatches.exTokenTitle": "Controlled preset palette with string names",
  "demo.docsD.colorSwatches.exTokenWhy":
    "String name values become each radio's aria-label, and value must match a swatch.color string exactly for the selected ring to appear.",
  "demo.docsD.colorSwatches.inhStandalone":
    "ColorSwatchesProps is standalone: only colors, value, defaultValue, onValueChange, className and label are accepted, with no rest spread. className merges on the role='radiogroup' div which defaults to 'flex flex-wrap items-center gap-2 p-1' (p-1 reserves 4px ring room).",
  "demo.docsD.colorSwatches.propColors":
    "Readonly ColorSwatch[] ({ color: string; name?: ReactNode }). color is any CSS color string the host supplies (hex, var(...) or rgb) applied as swatch background style; render order equals keyboard order and modulo wrap count.",
  "demo.docsD.colorSwatches.propDefaultValue":
    "Initial uncontrolled selected color string passed to useState(defaultValue). Also resolves roving tabindex when matched in colors.",
  "demo.docsD.colorSwatches.propLabel":
    "Required accessible group name set as aria-label on the role='radiogroup' wrapper div.",
  "demo.docsD.colorSwatches.propOnValueChange":
    "Fires with the chosen swatch.color string on click and on keyboard arrow/Home/End selection (keyboard navigation selects AND focuses in one step).",
  "demo.docsD.colorSwatches.propValue":
    "Controlled selected color string compared strictly to swatch.color (colors.findIndex(swatch => swatch.color === current)). Use the exact same string casing/format as colors entries to highlight selection.",
  "demo.docsD.colorSwatches.relField":
    "Wrap ColorSwatches in Field when shared form hint/error copy is needed; ColorSwatches' own label prop supplies the radiogroup aria-label and arrow keys focus swatches directly.",
  "demo.docsD.colorSwatches.relPicker":
    "Full picker with SV/hue surfaces, hex input and preset swatches for free color authoring instead of preset-only picks.",
  "demo.docsD.colorSwatches.relSelect":
    "Text-labeled option select when color swatches are not meaningful without labels (or options exceed a small palette).",
  "demo.docsD.colorSwatches.relToggle":
    "Non-color preset options rendered as labelled outline chips instead of color squares.",
  "demo.docsD.colorSwatches.varControlled":
    "value + onValueChange controls selection (current = value ?? inner; select() only writes inner state when value === undefined).",
  "demo.docsD.colorSwatches.varNamed":
    "Give each swatch a string name: aria-label on each role='radio' button is swatch.name when typeof name === 'string', falling back to the raw swatch.color string otherwise. Never pass ReactNode-only names without accessible fallback intent (ReactNode names fall back to hex aria-label).",
  "demo.docsD.colorSwatches.varUncontrolled":
    "defaultValue seeds uncontrolled inner state; omit both value and defaultValue to start with no selection (currentIndex = -1, first swatch gets tabIndex 0).",
  "demo.docsD.colorSwatches.when":
    "Use ColorSwatches when the user picks one color from a small curated preset palette and only preset colors are allowed (theme accent presets, chart palette series, tag colors). It is a compact ARIA radiogroup of square color pads with roving tabindex and arrow-key selection. When users also need custom hues or hex entry, use ColorPicker (which can embed ColorSwatches-like presets via colors). Keep swatch values sourced from approved brand/chart tokens rather than ad-hoc UI chrome colors.",
  "demo.docsD.combobox.behAria":
    "Native <input role='combobox' aria-autocomplete='list' aria-haspopup='listbox'> carries aria-expanded={open && filtered.length > 0} (false when open but zero filtered matches), aria-controls only while open with results, and aria-activedescendant set to `<listboxId>-<activeIndex>` (string concatenation of listboxId, '-' and active index) only when active >= 0 and an option exists there.",
  "demo.docsD.combobox.behBlur":
    "Blur inside the widget (or into the portaled listbox, checked via rootRef.contains and document.getElementById(listboxId).contains on relatedTarget) is ignored so clicking an option completes. Focus truly leaving runs allowFreeText commit or clears draft text and closes the menu.",
  "demo.docsD.combobox.behCommit":
    "commit(option, focusBack = true) clears text draft and highlight, updates inner when uncontrolled, calls onValueChange(option.value) then onPick(option.value), closes the list (setOpen(false)) and (by default) returns focus to the input. The blur free-text branch passes focusBack = false so focus is not pulled back.",
  "demo.docsD.combobox.behEnter":
    "Enter commits only `active >= 0 ? filtered[active] : open ? filtered[0] : undefined` (with preventDefault only when an option exists): with no matching filtered items Enter is a no-op even under allowFreeText. ArrowDown clamps at filtered.length - 1 (no bottom wrap), ArrowUp clamps at -1 (can clear highlight), and Escape closes the list, clears text draft and resets active to -1. Option rows commit in onMouseDown with preventDefault() so input blur never interrupts a pick, with tabIndex={-1}, role='option' and aria-selected={i === active}.",
  "demo.docsD.combobox.behIme":
    "Key handling starts with `if (event.nativeEvent.isComposing || event.keyCode === 229) return;` — during IME composition (Pinyin, Japanese, Korean) Enter confirms the IME candidate and Arrow keys navigate candidates without Combobox prematurely committing or moving highlight.",
  "demo.docsD.combobox.exFreeTitle": "Controlled options combobox with allowFreeText",
  "demo.docsD.combobox.exFreeWhy":
    "Picking a list option commits on mousedown or Enter; typing an unmatched name and then blurring outside the field commits the trimmed free text via allowFreeText (Enter alone never commits unmatched free text). The readout tracks committed value only.",
  "demo.docsD.combobox.exSugTitle": "suggestions-driven typeahead (no options prop)",
  "demo.docsD.combobox.exSugWhy":
    "Passes suggestions(query) as the single option source; filtering runs synchronously per keystroke and commits only on pick/Enter, keeping IME composition safe.",
  "demo.docsD.combobox.inhStandalone":
    "ComboboxProps is a standalone interface and Combobox spreads NO extra props onto the <input>: name, onBlur, onKeyDown or data-* passed by a caller are TypeScript excess-property errors and are not forwarded. In current source <input> has NO name attribute set (native <form> name submission is not wired despite the stale engine comment — serialize value in host state or a hidden input if form posts need it). className merges on the outer relative inline-flex w-full <span>.",
  "demo.docsD.combobox.matFrag":
    "Fragments above are real exports in @hezhijie0327/zjdesign/styles imported directly by Combobox.tsx. Host positioning wrappers should use plain layout classes (w-full max-w-xs) and let Combobox own the field skin.",
  "demo.docsD.combobox.matInput":
    "INPUT sets the base field-optics rounded-field skin and h-10 w-full sizing, paired with INPUT_IDLE when valid and INPUT_INVALID when invalid.",
  "demo.docsD.combobox.matRow":
    "MENU_ROW is imported for the option rows rendered inside the combobox listbox, giving consistent hover/active affordances shared with menu and dropdown surfaces.",
  "demo.docsD.combobox.matSummary":
    "The combobox text field itself sits on the recessed INPUT shell (field-optics) while its option list floats as a dropdown menu surface with MENU_ROW option rows — keeping the field grounded and only the transient list elevated.",
  "demo.docsD.combobox.propAllowFreeText":
    "When truthy, the blur branch (after focus leaves root/listbox) commits non-empty text.trim() as { value: free, label: free } with focusBack=false. Whitespace-only text never commits via blur (free is falsy, falls into the discard branch). Does not change Enter handling.",
  "demo.docsD.combobox.propDefaultValue":
    "Initial value for uncontrolled mode (seeds useState(defaultValue ?? '')); omitted defaults to empty string ''.",
  "demo.docsD.combobox.propDisabled":
    "Sets native disabled on the <input> and blocks onFocus from opening the list; applies opacity-40 to the INPUT field shell.",
  "demo.docsD.combobox.propId":
    "Explicit DOM id for the <input> element. When omitted Combobox generates autoId via useId(); pass a stable id when linking a Field label via htmlFor.",
  "demo.docsD.combobox.propInvalid":
    "Swaps INPUT_IDLE for INPUT_INVALID and sets aria-invalid on the combobox input (danger focus ring via focus:border-danger focus:ring-2 focus:ring-danger/20).",
  "demo.docsD.combobox.propLabel":
    "Required string applied as aria-label on the native combobox input. Always non-empty and localized.",
  "demo.docsD.combobox.propOnPick":
    "Called inside commit(option) right after onValueChange(option.value), for EVERY commit path — including allowFreeText blur commits of custom text (which also pass through commit). Despite its name it is not restricted to clicked list options; to track only picks from known options, compare value against your option set in host code.",
  "demo.docsD.combobox.propOnValueChange":
    "Called inside commit() with option.value: fires on option mousedown, Enter on a filtered option, and free-text blur commit when allowFreeText is set. Typing keystrokes only update local text and never fire onValueChange.",
  "demo.docsD.combobox.propOptions":
    "Static option list ({ value: string; label: ReactNode }[]). Optional in type only because suggestions can drive the list instead — pass exactly one source. Option label ReactNodes render inside rows, while string labels are cached for trigger/input echo.",
  "demo.docsD.combobox.propPlaceholder": "Native placeholder shown when the input display text is empty.",
  "demo.docsD.combobox.propSuggestions":
    "Suggestion provider called with the current query string. Exactly one of options / suggestions should be supplied; the provider returns filtered/suggested options that the component presents in the listbox.",
  "demo.docsD.combobox.propValue":
    "Controlled committed value string (default value shown when not typing). value ?? inner resolves current; when controlled value prop changes externally, an effect clears uncommitted text draft and active highlight.",
  "demo.docsD.combobox.relDropdown":
    "Underlying menu list and trigger patterns when building custom non-APG-combobox pickers.",
  "demo.docsD.combobox.relField":
    "Field label wrapper: pair Field htmlFor with Combobox id to associate the visible label and hint/error.",
  "demo.docsD.combobox.relInput":
    "Plain single-line field shell without listbox semantics when no option list is attached.",
  "demo.docsD.combobox.relSelect":
    "Non-typing single-pick field select when users should browse a list rather than filter by typing.",
  "demo.docsD.combobox.varFieldId":
    "id sets the DOM id on the <input> (defaults to an internal autoId), enabling <Field htmlFor={id}> label association; label always supplies aria-label on the input.",
  "demo.docsD.combobox.varFreeText":
    "allowFreeText commits non-empty text.trim() ONLY on blur when focus truly leaves the widget (onBlur branch), via commit({ value: free, label: free }, false). Pressing Enter never commits unmatched free text — Enter only commits a filtered option. Without allowFreeText, blur discards draft text and restores committed value display.",
  "demo.docsD.combobox.varStatic":
    "options mode: pass readonly { value, label }[] where label is ReactNode. While typed draft text is non-empty, options filter case-insensitively via .includes(text.toLowerCase()) on string labels (or on value when label is a non-string ReactNode); when draft text is empty the full list is shown. labelCacheRef caches seen labels so committed values display their label rather than raw value.",
  "demo.docsD.combobox.varSuggestions":
    "suggestions mode: pass (query: string) => readonly ComboboxOption[] called synchronously during render with current draft text (suggestions(text)); Combobox uses the returned array verbatim with no extra client filter. Omit options; labels from both source and returned suggestion lists are cached for post-commit display.",
  "demo.docsD.combobox.when":
    "Use Combobox for an input-backed single-choice field where users type to filter options (or fetch suggestions per keystroke) or optionally enter free text. It is one of the registered native APG form inputs: a real <input role='combobox'> on the INPUT shell wired to a listbox. Pass exactly one of options (static client-filtered list) or suggestions (per-keystroke source). For plain non-filtering dropdowns use Select; for multi-tag entry compose host chips + input rather than Combobox.",
  "demo.docsD.datePicker.behGrid":
    "Month grid is Sunday-first and includes cross-month leading/trailing days to fill complete 7-day rows; narrow weekday labels are derived via Intl.DateTimeFormat from useZjLocale().locale (Chinese labels when locale is zh, English otherwise), while emitted values stay ISO English-free digits.",
  "demo.docsD.datePicker.behLocale":
    "Calendar month grid reads `new Date(view.y, view.m, ...)` local calendar components via a shared `iso(date)` formatter producing YYYY-MM-DD local calendar days — hosts comparing server UTC timestamps should convert explicitly to calendar-day strings before passing value.",
  "demo.docsD.datePicker.behTrigger":
    "Trigger is Button variant='field' with aria-haspopup='dialog', aria-expanded={open} and type='button' (never accidentally submits a host form). DatePicker has no placeholder prop: empty trigger text falls back to label in single mode (or 'from → …' / label in range mode) while Popover aligns start with className 'w-72 p-3' and role='dialog'.",
  "demo.docsD.datePicker.behViewSeed":
    "Initial calendar month view seeds from (value ?? defaultValue) only — NOT rangeValue.from. In controlled range mode pass value or defaultValue (e.g. value={range.from}) as well if you want the popover to open on the month containing your initial range instead of today's month.",
  "demo.docsD.datePicker.exBoundedTitle": "Bounded single-day picker with week numbers",
  "demo.docsD.datePicker.exBoundedWhy":
    "min/max constrain clickable days to December 2026 while value/onValueChange emits ISO YYYY-MM-DD strings and weekNumbers adds the ISO week gutter.",
  "demo.docsD.datePicker.exRangeTitle": "Controlled range picker with preselected span",
  "demo.docsD.datePicker.exRangeWhy":
    "range and rangeValue drive { from, to }; the accent-soft band paints between ordered endpoints and onRangeChange reports half-open states during selection.",
  "demo.docsD.datePicker.inhStandalone":
    "DatePickerProps is a standalone interface: id is generated internally with useId() (not a prop), and unknown props like onClick, data-* or style are not accepted or spread. className merges onto the outer <span className='relative inline-flex w-full'> wrapper. Trigger text uses font-mono.",
  "demo.docsD.datePicker.matDay":
    "Calendar day buttons render rounded-full day discs: selected endpoints fill bg-accent-strong text-accent-contrast while mid-range days sit on the accent-soft sweep; out-of-range days mute to text-ink-3 and ignore clicks.",
  "demo.docsD.datePicker.matField":
    "Button variant='field' composes the INPUT field-optics shell with h-10 height and rounded-field radius; DatePicker adds w-full font-mono so ISO dates align cleanly.",
  "demo.docsD.datePicker.matFrag":
    "INPUT is from @hezhijie0327/zjdesign/styles via the field Button face; customize trigger width/layout with className on DatePicker (wrapper span) rather than replacing the Popover menu surface.",
  "demo.docsD.datePicker.matSummary":
    "DatePicker trigger reuses Button variant='field' (the field-optics INPUT shell, not an outline pill) and opens a floating glass Popover calendar surface above content — matching Select's field + glass menu material split.",
  "demo.docsD.datePicker.propDefaultValue":
    "Uncontrolled initial single-day ISO string, used to seed internal innerDay state.",
  "demo.docsD.datePicker.propDisabled":
    "Disables the field trigger Button so the calendar popover cannot be opened. (It does not disable individual days — use min/max for bounds.)",
  "demo.docsD.datePicker.propLabel":
    "Required string used for the trigger Button aria-label (Button variant='field') and the calendar dialog aria-label.",
  "demo.docsD.datePicker.propMax":
    "Inclusive upper ISO date bound: any day with iso > max is marked outOfRange and cannot be committed.",
  "demo.docsD.datePicker.propMin":
    "Inclusive lower ISO date bound: any day with iso < min is marked outOfRange and pickDay refuses it (string comparison is safe on ISO YYYY-MM-DD).",
  "demo.docsD.datePicker.propOnRangeChange":
    "Range callback receiving { from, to }. Fires on the first click ({ from: day, to: '' }) and on the ordered second click ({ from, to } with from <= to), and on week-cell clicks in range mode.",
  "demo.docsD.datePicker.propOnValueChange":
    "Single-day callback fired with the ISO day when a day cell or week cell is picked in single-day mode (day clicks also close the popover). Not the primary range callback — use onRangeChange for ranges.",
  "demo.docsD.datePicker.propOnWeekSelect":
    "In single-day mode a week-cell click emits onValueChange(sunday) AND onWeekSelect({ from, to, sunday }) before closing. In range mode the week click emits onRangeChange({ from, to }) directly and does NOT call onWeekSelect.",
  "demo.docsD.datePicker.propRange":
    "Switches the picker into date-range mode (accent-soft sweep between endpoints and gold circle endpoints). Omit / false keeps single-day behavior and value/onValueChange.",
  "demo.docsD.datePicker.propRangeValue":
    "Controlled DateRange ({ from: string; to: string }) in range mode; when undefined falls back to internal innerRange. Half-open states carry to: '' while the second click is pending.",
  "demo.docsD.datePicker.propValue":
    "Single-day controlled ISO date string ('YYYY-MM-DD'). When value !== undefined it controls the displayed selection; omit for uncontrolled mode. Also set to full.sunday when a week cell is clicked in single-day mode.",
  "demo.docsD.datePicker.propWeekNumbers":
    "Renders an extra W column (grid-cols-8 instead of grid-cols-7) with quiet mono week numbers (W01..W53) plus interactive week buttons for every row.",
  "demo.docsD.datePicker.relField":
    "Provides visible label, required asterisk, hint or error line around the DatePicker trigger wrapper.",
  "demo.docsD.datePicker.relInput":
    "Plain ISO/date string text field when typing a known date is faster than opening a calendar grid.",
  "demo.docsD.datePicker.relSelect":
    "Option-list single pick when the value domain is discrete labels rather than calendar days.",
  "demo.docsD.datePicker.relTime":
    "Time-of-day picker companion when a date selection must also carry hours and minutes (compose explicitly in host state).",
  "demo.docsD.datePicker.varBounded":
    "min and max are inclusive ISO strings: days outside [min, max] are treated as outOfRange and ignored by pickDay (no value change on click).",
  "demo.docsD.datePicker.varDay":
    "Single-day mode (default range=false): controlled value / uncontrolled defaultValue + onValueChange emits the picked ISO day and closes the popover immediately.",
  "demo.docsD.datePicker.varRange":
    "range mode uses rangeValue + onRangeChange ({ from, to }): first click seats { from: day, to: '' } and already reports it; second click orders from/to and closes.",
  "demo.docsD.datePicker.varWeek":
    "weekNumbers adds a leading W gutter with ISO week numbers; clicking a week cell selects the displayed Sunday–Saturday row (see onWeekSelect behavior note for exact callbacks per mode).",
  "demo.docsD.datePicker.when":
    "Use DatePicker for day-precision dates and date ranges that should be picked from a visual calendar popover (booking dates, release days, sprint windows, week selection). Values are ISO calendar strings ('YYYY-MM-DD'), never Date objects or timestamps, so serialization and comparisons stay timezone-stable. For time-of-day pair TimePicker, and for year-only or month-only input use a plain Input/Select with explicit formatting.",
  "demo.docsD.field.behFocus":
    'focusControlFromLabel clicks on label only intervene when event.target is NOT inside `button, a, input, select, textarea` (so interactive elements inside a label still work normally). Fallback query selector is `\'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), [contenteditable="true"]\'` — non-input widgets like Select/Combobox buttons or RadioGroup need their own id/keyboard handling rather than relying on Field label clicks.',
  "demo.docsD.field.behNativeLabel":
    "Field renders <label> and the children wrapper as sibling nodes (children are NOT nested inside <label>), so controls that render their own <label> such as Checkbox never create nested labels. Native browser label activation handles id matching via htmlFor, while the React onClick focus fallback mainly serves contenteditable (TipTap) and inputs without htmlFor.",
  "demo.docsD.field.exErrorTitle": "Required label, error overriding hint and explicit input invalid",
  "demo.docsD.field.exErrorWhy":
    "Field shows error (role='alert') instead of hint only when error prop is passed; the sibling Input explicitly carries invalid and matching id for Field htmlFor so both visual and native semantics align.",
  "demo.docsD.field.exHorizTitle": "Horizontal label track from sm: up with affixed Input",
  "demo.docsD.field.exHorizWhy":
    "horizontal stacks below 640px for narrow mobile widths and uses the 10rem label column on sm+; Input stretches to the column via Field's [&>span]:w-full rule and its own w-full class.",
  "demo.docsD.field.inhStandalone":
    "FieldProps is standalone: className merges on the outer wrapper div only; id, aria-* or data-* are not spread. Because children are rendered verbatim ({children}, no cloneElement), any invalid, aria-invalid, aria-describedby, id or ref on the child must be provided by the caller on that child element.",
  "demo.docsD.field.propChildren":
    "Required control node(s) rendered inside `<div className='min-w-0 [&>span]:w-full' ref={controlBoxRef}>`. The [&>span]:w-full rule stretches a direct span child (such as Input's inline-flex shell) to full field width.",
  "demo.docsD.field.propError":
    "Error message rendered as `<p className='mt-1 text-xs text-danger' role='alert'>` below the control, overriding hint display (ternary `error ? ... : hint ? ...`). role='alert' causes screen readers to announce it when it mounts/updates; it does not set aria-invalid on inputs for you.",
  "demo.docsD.field.propHint":
    "Helper copy rendered as `<p className='mt-1 text-xs text-ink-3'>` below the control only when error is falsy. Purely visual text — Field does not generate an id or wire aria-describedby on children, so supply aria-describedby on the control yourself if screen readers must announce it with focus.",
  "demo.docsD.field.propHorizontal":
    "Switches wrapper to responsive 10rem label + fluid control CSS grid from sm: up (stacked flex-col below sm:). Useful for settings-like form panels and filter bars.",
  "demo.docsD.field.propHtmlFor":
    "Sets native htmlFor on the <label>. Also affects the custom label onClick focus fallback: when htmlFor is omitted (or target is contenteditable), label clicks explicitly call .focus() on the first matching input/textarea inside controlBoxRef; when htmlFor IS set and a non-contenteditable input matches native label activation handles focus.",
  "demo.docsD.field.propLabel":
    "Required ReactNode rendered inside the <label className='w-fit cursor-pointer text-sm font-medium text-ink'>. Keep label text concise and plain so label-click and screen readers read cleanly; required asterisk appends after it.",
  "demo.docsD.field.propRequired":
    "Optional boolean for the decorative danger asterisk. No form constraint, no aria-required attribute is set by Field — forward required to Input/Textarea or aria-required to custom controls yourself.",
  "demo.docsD.field.relCombobox":
    "Combobox with explicit id prop pairing directly with Field htmlFor={id} label association.",
  "demo.docsD.field.relInput":
    "Native input with explicit aria-label / aria-invalid and outer INPUT shell stretched by Field's [&>span]:w-full rule.",
  "demo.docsD.field.relSettings":
    "Use SettingRow/SettingsCard instead when building label+description left and control right preference rows rather than labelled form fields.",
  "demo.docsD.field.relTextarea": "Multiline native textarea that stretches w-full directly on its own root.",
  "demo.docsD.field.varError":
    "Pass error to replace the hint slot visually with role='alert' danger copy. Pair it with invalid on the child Input/Select/Combobox yourself — Field does not inject invalid automatically.",
  "demo.docsD.field.varHorizontal":
    "horizontal={true} switches from stacked to `flex flex-col gap-1.5 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-x-4 sm:gap-y-1`: still stacked below sm: so narrow 320px phones keep full control width, and a 10rem label track on sm+.",
  "demo.docsD.field.varRequired":
    "required adds an aria-hidden danger asterisk (<span aria-hidden='true' className='ms-0.5 text-danger'>*</span>) beside the label. Purely visual — pass native required / aria-required on the control itself when forms or assistive tech need it.",
  "demo.docsD.field.varVertical":
    "Default vertical stack (flex flex-col gap-1.5): label w-fit above, control wrapper below, then hint or error message underneath.",
  "demo.docsD.field.when":
    "Use Field to label and annotate a form control with one consistent vertical rhythm (label on top, control below, hint or error underneath) or an inline-left label track from sm: upward (horizontal). It is a presentational label/control wrapper — pair with Input, Textarea, Select, Combobox (via id/htmlFor) or Upload. For settings rows with description text on the left and a Switch on the right, use SettingRow instead of Field.",
  "demo.docsD.input.behControlled":
    "Input adds no internal value cache: pass value with onChange(event.target.value) for controlled use, or defaultValue alone for uncontrolled native state. Controlled value without onChange and without readOnly triggers the standard React warning.",
  "demo.docsD.input.behFocus":
    "Focus lives on the wrapper, not the inner input: the inner <input> has outline-none and the outer shell uses focus-within accent border/ring (INPUT_FOCUS_WITHIN) plus focus-within:hover:border-accent so accent focus always beats neutral hover even while hovered.",
  "demo.docsD.input.behReadOnly":
    "prefix and suffix are plain <span> wrappers (pointer events are not disabled by the component, but the slots are styled non-interactive text-ink-3). Avoid embedding nested interactive controls that trap Tab focus without clear labels; plain icons and text units are the intended content.",
  "demo.docsD.input.exAffixTitle": "Domain handle with prefix/suffix and search field",
  "demo.docsD.input.exAffixWhy":
    "prefix and suffix sit inside the INPUT focus-within shell on one baseline; className='w-full' stretches the shell while icons size to 4 (size-4) and inherit text-ink-3.",
  "demo.docsD.input.exMonoTitle": "Mono verification code via inputClassName",
  "demo.docsD.input.exMonoWhy":
    "inputClassName targets the inner <input> for tracking and uppercase text while className sizes the outer shell; maxLength and inputMode pass through native rest props.",
  "demo.docsD.input.exStateTitle": "Live invalid check and read-only field",
  "demo.docsD.input.exStateWhy":
    "invalid derives from value state and sets aria-invalid on the native input; Field/inline text explains the error because Input does not render its own error message.",
  "demo.docsD.input.inhClass":
    "className merges on the outer <span> INPUT shell (default h-10 inline-flex items-center gap-2; pass className='w-full' to fill a column). inputClassName merges on the inner flex-1 <input>; typed text inherits wrapper font via font: inherit, so font-mono on className also styles input text.",
  "demo.docsD.input.inhNative":
    "InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'suffix'>. All other native attributes (value, defaultValue, type, placeholder, name, autoComplete, maxLength, readOnly, disabled, aria-*, data-*) spread after the internal shell classes onto the inner <input>.",
  "demo.docsD.input.inhRef":
    "forwardRef<HTMLInputElement, InputProps> forwards ref directly to the inner native <input>, never to the outer <span> wrapper. Use ref.current.focus() for imperative focus.",
  "demo.docsD.input.inhType":
    "Input does not force a default type attribute (type passes through {...props} to the native <input>, whose browser default is text). Pass type='email' | 'password' | 'number' | 'search' explicitly when you want native semantics or keyboards; SearchBox is preferred for search experiences.",
  "demo.docsD.input.matFocus":
    "INPUT_FOCUS_WITHIN is merged only when invalid is falsy, so neutral focus ring styles are replaced cleanly by the danger treatment in INPUT_INVALID when invalid is true.",
  "demo.docsD.input.matFrag":
    "All three fragments come from @hezhijie0327/zjdesign/styles and are exported fragment constants. Compose overrides with cn(INPUT, ...) only when building custom field shells; prefer Input props for normal forms.",
  "demo.docsD.input.matShell":
    "INPUT supplies field-optics rounded-field border bg-surface px-3 text-sm text-ink transition-colors and disabled:pointer-events-none disabled:opacity-40. Only bg/border/ring transition (transition-colors), never transform or blur filters.",
  "demo.docsD.input.matSummary":
    "Input is a recessed field (field-optics), never floating glass or a raised paper card: the ivory bg-surface recess sits on the desk and lights an amber ring on focus-within, keeping reading text and labels outside the optical layer.",
  "demo.docsD.input.propInputClass":
    "Extra classes merged onto the inner native <input> only (which already has min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3). Use for text alignment, tracking or input-specific overrides without touching shell padding.",
  "demo.docsD.input.propInvalid":
    "Visual and ARIA error flag: renders INPUT_INVALID border classes plus focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20 and aria-invalid=true on the native input. Only truthy values emit the attribute; pair with Field error for the message.",
  "demo.docsD.input.propPrefix":
    "Leading adornment slot inside the shell before the input (icon, @ symbol, currency unit). Muted text-ink-3 and shrink-0 so the typed area keeps min-w-0 flex-1; decorative icons should carry aria-hidden.",
  "demo.docsD.input.propSuffix":
    "Trailing adornment slot after the input (unit such as ms / kg, domain suffix or status glyph). It sits inside the focus-within shell so clicking it focuses via the label/wrapper only if wrapped; keep interactive buttons in suffix non-overlapping and labelled.",
  "demo.docsD.input.relCombobox":
    "Text field paired with a filtered listbox and optional free-text commit when the user chooses from known options.",
  "demo.docsD.input.relField":
    "Wrap Input in Field to attach a visible label, required marker, hint or error message with label-click focus.",
  "demo.docsD.input.relSearch":
    "Search field with TipTap input engine, suggestions and keyboard shortcuts rather than a plain native input.",
  "demo.docsD.input.relTextarea":
    "Multiline plain notes on the same INPUT optical shell when single-line Input is too short.",
  "demo.docsD.input.varAffix":
    "prefix and suffix render muted non-interactive slots (text-ink-3, [&>svg]:size-4, shrink-0) inside the shell on one baseline with the typed text, ideal for @ handles, units or URL origins.",
  "demo.docsD.input.varBasic":
    "Default text input on an h-10 field-optics rounded-field shell; pair value + onChange (controlled) or defaultValue (uncontrolled) with a visible Field label or aria-label.",
  "demo.docsD.input.varDisabled":
    "Native disabled disables the inner input and applies pointer-events-none opacity-40 on the shell; readOnly keeps text selectable/copyable without edit changes and pairs well with invalid for locked-error display.",
  "demo.docsD.input.varInvalid":
    "invalid switches the shell to INPUT_INVALID plus danger focus-within ring and sets aria-invalid on the inner input; neutral hover never overrides the error border.",
  "demo.docsD.input.when":
    "Use Input for single-line form values such as names, emails, domains, API keys or quantities that need the family recessed paper field skin. It is the INPUT (field-optics) shell around a real native <input>, so form submission, mobile keyboards, browser autofill and validation attributes keep native behavior. For chat composers, search suggestion boxes or rich markdown input, use Composer / SearchBox / TipTapEditor instead of raw Input.",
  "demo.docsD.radio.behCheckedGate":
    "Radio's onChange guard `if (!event.target.checked) return` ensures onValueChange and Radio's standalone onValueChange never fire with a stale unchecked click. In group mode group.onValueChange(value) wins over a Radio's own onValueChange prop.",
  "demo.docsD.radio.behDot":
    "Visual ring is size-4.5 rounded-full with a size-2.5 rounded-full bg-accent-strong inner dot that scales 0 -> 1 with dur-base ease-spring when resolvedChecked. Focus ring uses peer-focus-visible:ring-2 peer-focus-visible:ring-accent/25 on the box span.",
  "demo.docsD.radio.behLabel":
    "Radio with children renders a <label> wrapper containing both the sr-only input and a text span, so clicking either the ring or the label text selects the option.",
  "demo.docsD.radio.behNativeKeys":
    "Because Radio renders a native input type='radio' with the shared group name, browser radio-group keyboard behavior works unchanged: Tab enters the group at the checked (or first) radio and Arrow keys move selection within the group, firing native change -> group onValueChange.",
  "demo.docsD.radio.exPlanTitle": "Controlled plan RadioGroup with one disabled option",
  "demo.docsD.radio.exPlanWhy":
    "Group label is required and exposed as radiogroup aria-label while each Radio value maps into context; one disabled Radio proves per-option disabling without disabling the group.",
  "demo.docsD.radio.exVerticalTitle": "Vertical uncontrolled RadioGroup seeded by defaultValue",
  "demo.docsD.radio.exVerticalWhy":
    "With value omitted, RadioGroup keeps current in internal state from defaultValue and reports selections via onValueChange; name='delivery-cadence' makes native form grouping explicit.",
  "demo.docsD.radio.inhRadio":
    "Each Radio forwards ref to its native <input type='radio' className='peer sr-only'> and spreads native input attributes, EXCEPT inside RadioGroup the group context overrides name, checked and onChange (and disabled is only disabled={model.disabled || undefined} from caller, not group-merged).",
  "demo.docsD.radio.inhStandalone":
    "RadioGroupProps is a standalone interface (does not extend div attributes) and does not spread rest props: role='radiogroup' and aria-label={label} are fixed on the root div, and className merges on that root div. Wrap in a div or Field when you need data-* hooks or fieldset semantics.",
  "demo.docsD.radio.propChildren":
    "The <Radio value='...'> elements (or arbitrary wrappers around them — context passes through React tree boundaries, not DOM depth). Radio children keep their own value, label children and disabled props while group name/checked/change handling win.",
  "demo.docsD.radio.propDefaultValue":
    "Initial selected value used only in uncontrolled mode (seeds internal useState(defaultValue)). Ignored once value is passed.",
  "demo.docsD.radio.propLabel":
    "Accessible group name applied as aria-label on the role='radiogroup' container. Required on RadioGroupProps — pass a localized visible-label string (not a ReactNode, because aria-label expects text).",
  "demo.docsD.radio.propName":
    "Shared native name for all child inputs (RadioGroupContext provides name to each Radio). Defaults to 'rg-' + useId() when omitted; pass an explicit name when the group participates in native <form> submission so the server receives the expected field key.",
  "demo.docsD.radio.propOnValueChange":
    "Fires with the newly selected Radio's string value when a radio transitions to checked; uncontrolled groups also update internal state before invoking this callback.",
  "demo.docsD.radio.propValue":
    "Controlled selected option value. When value !== undefined the group treats value as authoritative and ignores internal state; keep it matched to one child Radio's value prop (or '' / undefined for no selection).",
  "demo.docsD.radio.propVertical":
    "Switches group layout from horizontal flex-wrap row to vertical flex-col stack (items-start gap-2.5). Optional; omitting is equivalent to false.",
  "demo.docsD.radio.relCheckbox":
    "Independent multi-selection on the same visually-hidden native input + peer ring pattern.",
  "demo.docsD.radio.relSegmented":
    "Compact segmented pill switcher for view modes where the choice is a persistent toolbar state rather than a form field.",
  "demo.docsD.radio.relSelect": "Single-pick dropdown when the option list is too long to show all radios comfortably.",
  "demo.docsD.radio.relToggle":
    "Pressed chip group (aria-pressed) for one-of or multi-of toggle choices with chip styling instead of circular radios.",
  "demo.docsD.radio.typeRadioProps":
    "RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'onChange'> and adds onValueChange?: (value: string) => void and children?: ReactNode. Radio requires value (in practice pass a string value on every Radio inside RadioGroup — Radio falls back to valueProp ?? '').",
  "demo.docsD.radio.varControlled":
    "Controlled via value + onValueChange (isControlled = value !== undefined), or uncontrolled via defaultValue with internal inner state.",
  "demo.docsD.radio.varOptionDisabled":
    "Pass disabled on an individual <Radio> to disable one option without disabling the whole group; pass disabled on all Radios or handle group state in the host when every option is unavailable (RadioGroup itself has no group-level disabled prop).",
  "demo.docsD.radio.varRow":
    "Default horizontal group: flex flex-wrap items-center gap-x-5 gap-y-2 keeps options on one row on wide screens and wraps cleanly on narrow viewports.",
  "demo.docsD.radio.varVertical":
    "vertical switches the group to flex-col items-start gap-2.5, the right choice when option labels are long or each option carries secondary explanation.",
  "demo.docsD.radio.when":
    "Use RadioGroup with Radio children for mutually exclusive choices among a small visible set (2–5 plans, layout modes or delivery options) where seeing all options at once matters. Native same-name radio inputs provide arrow-key movement and single Tab stop into the group. For longer option lists use Select or Combobox, and for independent multi-selection use Checkbox or ToggleGroup.",
  "demo.docsD.rate.behControlled":
    "current is value ?? inner and commit updates setInner(next) only when value === undefined before calling onChange. Controlled hosts that ignore onChange leave the rating fixed (hover preview still moves temporarily).",
  "demo.docsD.rate.behHover":
    "Pointer hover sets local hover state on star onPointerEnter (when !readOnly) so displayed stars reflect `hover ?? current` (fill accent for n <= shown) and onPointerLeave on the root clears hover back to current — no onChange is fired during preview.",
  "demo.docsD.rate.behKeys":
    "onKeyDown handles ArrowRight/ArrowUp -> min(count, current + 1), ArrowLeft/ArrowDown -> max(0, current - 1), Home -> 0, End -> count, calls preventDefault() and commit(next). All other keys (including Enter/Space) fall through unhandled because each star is not a separate button.",
  "demo.docsD.rate.exClearTitle": "Interactive rating with allowClear and live readout",
  "demo.docsD.rate.exClearWhy":
    "value/onChange keep score in host state; allowClear makes clicking the current star emit 0, and Home/Arrow keys give keyboard-only users full 0..count control on the single slider tab stop.",
  "demo.docsD.rate.exReadOnlyTitle": "Read-only score summary beside custom-count scale",
  "demo.docsD.rate.exReadOnlyWhy":
    "readOnly renders role='img' (queryable by accessible name, not role='slider') while a second interactive Rate with count={7} demonstrates integer scales other than 5.",
  "demo.docsD.rate.inhStandalone":
    "RateProps is standalone: className merges onto the root inline-flex items-center gap-0.5 rounded-full outline-none div. No DOM rest spread or ref forwarding — use role-based queries (role='slider' or role='img' named by label) in tests.",
  "demo.docsD.rate.propAllowClear":
    "When truthy, clicking star n where n === current calls commit(0); otherwise click always commits n. Keyboard Delete/Backspace are NOT bound — clearing to 0 via keyboard uses Home or ArrowLeft.",
  "demo.docsD.rate.propCount":
    "Number of star icons rendered and maximum of the slider scale (aria-valuemax={count} in interactive mode, Home/End bounds and clamp ceiling). Defaults to 5.",
  "demo.docsD.rate.propDefaultValue":
    "Uncontrolled initial score used by useState(defaultValue) — destructured default is 0 when omitted. Ignored once controlled value is supplied.",
  "demo.docsD.rate.propLabel":
    "Accessible label; defaults to the package i18n catalog's 'score' string via useZjT() when omitted (unlike Select/Field labels which are required strings).",
  "demo.docsD.rate.propOnChange":
    "Callback receiving the clamped next integer value on click or keyboard key commit (not on hover preview).",
  "demo.docsD.rate.propReadOnly":
    "Display-only flag. Renders role='img' with aria-label={label ?? t('score')} and removes all interactive pointer/key handlers' effects and tab stop.",
  "demo.docsD.rate.propValue":
    "Controlled score number (value ?? inner). commit() clamps emitted values to [0, count], and displayed aria-valuenow clamps current to [0, count]; star fill compares n <= shown without extra rounding.",
  "demo.docsD.rate.relField":
    "Wrap interactive Rate in Field when a form error/hint line is needed; note Field's label-click fallback targets input/textarea while Rate is a div[role='slider'], so keep an accessible name on Rate's own label prop.",
  "demo.docsD.rate.relSlider":
    "Continuous numeric slider input when values need arbitrary non-integer steps rather than integer star counts.",
  "demo.docsD.rate.relStatistic":
    "Numeric KPI/stat readout when a score should be displayed as a number alongside a label rather than stars.",
  "demo.docsD.rate.relSwitch":
    "Binary boolean preference control for yes/no settings where star scoring would be misleading.",
  "demo.docsD.rate.varClear":
    "allowClear lets users click the currently active star (n === current) to commit 0 instead of re-committing n. Hover preview is independent of allowClear.",
  "demo.docsD.rate.varCount":
    "count={5} is default; pass another positive integer (e.g. 10) for custom scale lengths. The container is a single inline-flex rounded-full group.",
  "demo.docsD.rate.varInteractive":
    "Default interactive mode (readOnly falsy): role='slider' with aria-valuemin=0, aria-valuemax=count, aria-valuenow and focus-visible ring; Tab focuses once.",
  "demo.docsD.rate.varReadOnly":
    "readOnly switches role to 'img' (removes aria-valuemin/max/now), sets tabIndex={-1}, ignores pointer hover/click and keyboard keys, and uses label as the img accessible name.",
  "demo.docsD.rate.when":
    "Use Rate for integer star-score input or display (product/article rating, satisfaction feedback, score summaries). It renders count star icons inside one focusable role='slider' container (or role='img' when readOnly) rather than per-star buttons, giving clean single-Tab-stop keyboard control. Do not use it for 0.5 half-star precision (keyboard and click steps are whole integers) or for NPS scales > 10 where numeric buttons or Segmented read clearer.",
  "demo.docsD.select.behKeyboard":
    "Keyboard behavior comes from Dropdown's menu engine: arrow keys navigate enabled options, Home/End jump to boundaries, Enter selects and Escape closes; option items with disabled: true are skipped/non-pickable by the menu contract.",
  "demo.docsD.select.behPortal":
    "The option menu portals out of the field (and out of overflow-hidden ancestors) into the overlay layer. Placement opens upward when there is not enough room below (Dropdown flip logic), and menuClassName merges onto that portaled panel.",
  "demo.docsD.select.behSinglePick":
    "Select is deliberately single-pick: current is value ?? inner and Dropdown value is coerced to current ?? ''. Multi-selection belongs to ToggleGroup or Checkbox groups, not Select.",
  "demo.docsD.select.exFilterTitle": "Controlled Select with disabled option",
  "demo.docsD.select.exFilterWhy":
    "options labels are plain strings, label supplies the accessible trigger name and value/onValueChange keep selection in host state; disabled options render but cannot be picked.",
  "demo.docsD.select.exLayerTitle": "Menu stacking override with menuClassName",
  "demo.docsD.select.exLayerWhy":
    "menuClassName='z-110' floats the portaled strong-glass menu above a z-100 Modal scrim without altering the recessed h-10 field trigger.",
  "demo.docsD.select.inhDropdown":
    "SelectProps is standalone and Select does not spread arbitrary props onto Dropdown: only label, ariaLabel, className, disabled, invalid, menuClassName, onChange, options, placeholder, value and variant='field' are passed. wrap in a Field or outer div for data-* attributes, form layout and test hooks; className merges on Dropdown's outer relative container.",
  "demo.docsD.select.matFrag":
    "Fragments above belong to @hezhijie0327/zjdesign/styles (used by Select's Dropdown engine). To change only menu stacking pass menuClassName; to restyle the field pass className, never hand-copy glass classes onto the trigger.",
  "demo.docsD.select.matMenu":
    "MENU combines GLASS_STRONG (glass-optics, bg-glass-strong, backdrop-blur-glass, shadow-glass) with rounded-menu p-1, and MENU_ROW styles option rows at text-control size with selected Check accent icon.",
  "demo.docsD.select.matSummary":
    "Select pairs a recessed paper field trigger (field-optics INPUT via Dropdown variant='field') with a floating strong-glass menu (MENU = GLASS_STRONG + rounded-menu): glass floats above content while the closed field stays grounded on paper.",
  "demo.docsD.select.matTrigger":
    "INPUT and INPUT_IDLE (plus INPUT_INVALID when invalid) form the trigger's recessed field skin through Dropdown variant='field'; trigger height is h-10 (40px), never a pill chip.",
  "demo.docsD.select.propDefaultValue":
    "Initial uncontrolled value used by useState(defaultValue) before any user pick. After mount, changing defaultValue does not update selection; switch to controlled value if external resets are needed.",
  "demo.docsD.select.propDisabled":
    "Disables the trigger button and suppresses opening the menu; passes disabled to Dropdown. Combine with invalid only if a disabled-error state is genuinely meaningful (as one gallery preset demonstrates).",
  "demo.docsD.select.propInvalid":
    "Marks the field trigger visually invalid and passes invalid through to Dropdown's field shell classes (INPUT_INVALID danger border/focus treatment).",
  "demo.docsD.select.propLabel":
    "Required accessible label string. Select forwards it to Dropdown both as label and ariaLabel so the field trigger exposes a stable accessible name independent of selected option text.",
  "demo.docsD.select.propMenuClassName":
    "Class override forwarded verbatim to Dropdown's menu panel. The documented escape hatch for stacking contexts: pass 'z-110' (or other higher z token) when Select lives inside a z-100 Modal.",
  "demo.docsD.select.propOnValueChange":
    "Fires with the picked option's value string (Dropdown onChange adapts next -> value). Fires on user selection; does not fire merely because defaultValue was supplied.",
  "demo.docsD.select.propOptions":
    "Readonly array of SelectOption ({ value: string; label: string; disabled?: boolean }). label must be a plain string (unlike Combobox's ReactNode label) because Dropdown renders it in string-oriented option rows and trigger text.",
  "demo.docsD.select.propPlaceholder":
    "Text shown in the trigger when current value is '' / empty (Dropdown renders placeholder in text-ink-3 when no option matches current). Omit to leave the trigger blank when unselected.",
  "demo.docsD.select.propValue":
    "Controlled selected value string. Pass value together with onValueChange to own selection externally; Select internally uses value ?? inner, so omit value (leave undefined) for uncontrolled behavior.",
  "demo.docsD.select.relCombobox":
    "Switch to Combobox when the list is long enough that typing a query to narrow options is expected.",
  "demo.docsD.select.relDropdown":
    "The underlying menu engine: choose Dropdown's bare, chip or boxed variants when you do not want Select's field trigger.",
  "demo.docsD.select.relField": "Composes label, required marker, hint and error text around the field trigger.",
  "demo.docsD.select.relRadio":
    "Better for 2–5 options when seeing every choice at once without opening a menu is more important than compactness.",
  "demo.docsD.select.varControlled":
    "Controlled value with onValueChange (current = value ?? inner, inner updated only when value === undefined) — parent owns selection truth.",
  "demo.docsD.select.varMenuLayer":
    "menuClassName extends the portaled menu panel (e.g. menuClassName='z-110' to float above a z-100 Modal scrim). It does not restyle the trigger — use className for trigger overrides.",
  "demo.docsD.select.varPlaceholder":
    "placeholder shows muted placeholder copy (text-ink-3) before a value is selected; label remains the required accessible name passed to Dropdown as ariaLabel.",
  "demo.docsD.select.varUncontrolled":
    "Uncontrolled defaultValue seeds Dropdown's starting selection (Select passes value={current ?? ''} with inner state seeded by useState(defaultValue)) and onValueChange reports subsequent picks.",
  "demo.docsD.select.when":
    "Use Select for a single choice from a medium or long option list (typically 5+ options, languages, frameworks, categories) where all options do not need to stay visible. It is the form-control face of the Dropdown engine (variant='field') with a 40px INPUT trigger and a portaled keyboard-navigable menu. Use Combobox when users must type to filter, RadioGroup for 2–5 always-visible choices, and Dropdown directly for chip/bare/boxed non-field triggers.",
  "demo.docsD.textarea.behControlled":
    "Controlled value must be paired with onChange to update text; defaultValue seeds uncontrolled state and is ignored after first render. Because Textarea keeps no internal draft state, external resets of value apply immediately.",
  "demo.docsD.textarea.behDisabled":
    "disabled styling comes from the INPUT fragment itself (disabled:pointer-events-none disabled:opacity-40) rather than extra conditional classes on Textarea; the native disabled attribute also blocks focus and form editing.",
  "demo.docsD.textarea.behFixed":
    "Textarea never auto-sizes to content: line count comes from rows until the user manually drags resize-y (or CSS height overrides are passed in className). Use SearchBox or TipTapEditor when growing chat input is required.",
  "demo.docsD.textarea.exDraftTitle": "Controlled draft with native maxLength counter",
  "demo.docsD.textarea.exDraftWhy":
    "maxLength and rows are native textarea attributes; the counter derives from the same controlled value so both stay in sync while Textarea never auto-resizes rows.",
  "demo.docsD.textarea.exGridTitle": "Compact rows alongside uncontrolled six-row note",
  "demo.docsD.textarea.exGridWhy":
    "Each Textarea sets its own rows and aria-label on a w-full grid column; className='w-full' fills the column and resize-y stays local to each box.",
  "demo.docsD.textarea.inhNative":
    "Extends TextareaHTMLAttributes<HTMLTextAreaElement> (no omitted keys). value/onChange, defaultValue, placeholder, name, maxLength, minLength, required, readOnly, disabled, cols, wrap, spellCheck and aria-*/data-* attributes all spread onto the native <textarea> after className and rows.",
  "demo.docsD.textarea.inhRef":
    "forwardRef<HTMLTextAreaElement, TextareaProps> forwards ref to the native <textarea>; className merges directly on the same <textarea> (not a wrapper) via cn(), so w-full and font-mono apply straight to the field box.",
  "demo.docsD.textarea.inhRows":
    "rows defaults to 4 via destructuring (rows = 4) and is placed before {...props} on the <textarea> — passing rows explicitly overrides it (passing rows={undefined} still leaves native default behavior after override order; use a number for deterministic layout).",
  "demo.docsD.textarea.matFrag":
    "Fragments come from @hezhijie0327/zjdesign/styles. Because className is applied on the <textarea> itself, append layout overrides via cn() rather than wrapping in extra styled boxes.",
  "demo.docsD.textarea.matIdle":
    "INPUT_IDLE supplies the resting border color when invalid is false so hover/focus transitions stay consistent with Input.",
  "demo.docsD.textarea.matInvalid":
    "INPUT_INVALID adds danger border treatment; Textarea pairs it with focus:border-danger and focus:ring-2 focus:ring-danger/20 for parity with wrapped Input's focus-within error ring.",
  "demo.docsD.textarea.matSummary":
    "Textarea is one of the few components whose outer element itself is the INPUT shell: field-optics sits directly on the native <textarea> with no wrapper span to stretch, so host widths like w-full or flex-1 always work predictably.",
  "demo.docsD.textarea.propInvalid":
    "The only custom prop added by TextareaProps over TextareaHTMLAttributes. Applies INPUT_INVALID danger border/focus ring classes and aria-invalid={true} on the native <textarea> when truthy; pair with Field error for visible copy.",
  "demo.docsD.textarea.relField":
    "Adds label, hint or error messaging above/below a Textarea without wrapping its layout.",
  "demo.docsD.textarea.relInput": "Single-line counterpart on the shared INPUT field-optics shell.",
  "demo.docsD.textarea.relSearch":
    "TipTap-backed search field with suggestions when multiline plain text is not the right input model.",
  "demo.docsD.textarea.relTiptap":
    "Rich markdown and plain-text TipTap input engine for editors and chat-style fields that need formatting, ghost text or mention menus.",
  "demo.docsD.textarea.varInvalid":
    "invalid replaces INPUT_IDLE with INPUT_INVALID and adds focus:border-danger focus:ring-2 focus:ring-danger/20 plus aria-invalid on the textarea.",
  "demo.docsD.textarea.varManual":
    "resize-y and px-3 py-2 leading-relaxed are built in: the user can drag the bottom handle vertically while horizontal resize stays off.",
  "demo.docsD.textarea.varRows":
    "rows={4} is the default four-row field height. Override rows with an integer (2 for compact comments, 6–8 for long-form notes); rows is forwarded to the native rows attribute, never a pixel height.",
  "demo.docsD.textarea.when":
    "Use Textarea for plain multiline notes, descriptions, feedback or short comments that belong on a recessed paper field with manual vertical resize. It renders a real <textarea> directly on the INPUT shell. Do not use it for chat composers, inline AI autocomplete or markdown editing (those ride TipTap via Composer / TipTapEditor), and do not expect auto-grow behavior: the retired AutoGrowTextarea name was removed and Textarea never changes its own rows.",
  "demo.docsD.toggle.behAria":
    "Each option is a Button with aria-pressed={on} (true/false boolean attribute) rather than role='radio': assistive tech announces toggle buttons inside a labelled group, and Tab reaches enabled chips in DOM order (native button Tab behavior, not radiogroup roving tabindex).",
  "demo.docsD.toggle.behDisabled":
    "option.disabled sets native disabled on the chip Button (preventing clicks and removing from Tab order) and applies DISABLED fragment classes on top of CHIP_OUTLINE.",
  "demo.docsD.toggle.behPure":
    "ToggleGroup keeps zero internal state: every click derives next solely from props.value and calls onValueChange. Passing a stale or constant value with no state update leaves chips visually unchanged (fully controlled contract).",
  "demo.docsD.toggle.exMultiTitle": "Multi-select formatting chips with option icons",
  "demo.docsD.toggle.exMultiWhy":
    "multiple emits a fresh array on each toggle (including down to empty); option.icon renders before label inside each CHIP_OUTLINE Button and aria-pressed reflects membership.",
  "demo.docsD.toggle.exSingleTitle": "Single-select alignment chips that never self-clear",
  "demo.docsD.toggle.exSingleWhy":
    "With multiple false and value as string, selecting an inactive chip emits its value string while re-clicking the active chip does nothing (guard `else if (!on)`).",
  "demo.docsD.toggle.inhStandalone":
    "ToggleGroupProps is standalone: className merges on the flex flex-wrap items-center gap-2 role='group' div. Individual Button type is fixed to 'button', variant to 'bare', aria-pressed to selection; extra Button attributes are not forwarded per item.",
  "demo.docsD.toggle.matDisabled":
    "DISABLED fragment composes disabled opacity/cursor/pointer treatment alongside native disabled so per-option disabled chips visually recede consistently.",
  "demo.docsD.toggle.matFrag":
    "All four fragments are imported directly from src/styles/fragments.ts by ToggleGroup.tsx and re-exported from @hezhijie0327/zjdesign/styles. Use cn() overrides on wrapper className for layout, not chip replacement.",
  "demo.docsD.toggle.matSummary":
    "ToggleGroup chips are outlined ink/pill controls on paper — CHIP_OUTLINE base with CHIP_OUTLINE_IDLE (muted border, transparent/surface ground) when off and CHIP_OUTLINE_ACTIVE (accent-soft accent-tinted active face) when pressed. Never glass or heavy shadow.",
  "demo.docsD.toggle.propLabel": "Required accessible string applied as aria-label on the role='group' wrapper div.",
  "demo.docsD.toggle.propMultiple":
    "When truthy, toggle() computes an array next state; when falsy/omitted, toggle() emits single option.value strings. Changing multiple in host state without normalizing value can leave mismatched selected list shape (normalize like toToggleGroupProps does).",
  "demo.docsD.toggle.propOnValueChange":
    "Fires with the next string[] array in multiple mode, or the next option.value string in single mode (never fires on single-mode click of an already-selected chip). Note parameter type is the union string | readonly string[]: narrow via multiple or Array.isArray in host handlers.",
  "demo.docsD.toggle.propOptions":
    "Readonly ToggleGroupItem[] ({ value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }). React keys use option.value so values must be unique strings; labels can be text or rich nodes.",
  "demo.docsD.toggle.propValue":
    "Required controlled selection: string or readonly string[]. Internally normalized to an array via selected so chip active state is selected.includes(option.value). Always controlled — there is no defaultValue prop.",
  "demo.docsD.toggle.relCheckbox":
    "Square checkbox selection with native form submission semantics instead of aria-pressed chips.",
  "demo.docsD.toggle.relRadio":
    "Circular radio group with native radio keyboard arrow movement for one-of form values.",
  "demo.docsD.toggle.relSegmented":
    "Continuous tray selector with sliding active segment when one option is active at a time and pill chips are too loose.",
  "demo.docsD.toggle.relToolbar":
    "Button variant='bare' is the exact primitive behind each ToggleGroup chip; use Button directly for standalone one-off actions that are not persistent pressed states.",
  "demo.docsD.toggle.varDisabledOption":
    "Per-item option.disabled disables that chip button and appends the DISABLED fragment without disabling sibling options (ToggleGroup has no group-level disabled prop).",
  "demo.docsD.toggle.varIcon":
    "ToggleGroupItem supports optional icon ReactNode rendered before label inside the chip (e.g. Lucide icons sized by host with size-4), so icon+label or compact tool toggles compose cleanly.",
  "demo.docsD.toggle.varMulti":
    "multiple={true} allows any subset of options to be on simultaneously; value is a string/readonly string[] normalized via selected = typeof value === 'string' ? [value] : value, and toggling an already-on chip removes it (can reach an empty [] array).",
  "demo.docsD.toggle.varSingle":
    "Single mode (multiple omitted/false): value is typically a string and clicking an OFF chip emits its option.value string. Clicking the ALREADY-selected chip is a no-op (else if (!on)) — single mode never deselects to an empty string by itself.",
  "demo.docsD.toggle.when":
    "Use ToggleGroup for compact pressed/unpressed choice chips (text formatting bold/italic/underline, view filter pills, one-of or multi-of attribute toggles) that stay inline on paper. It renders a role='group' strip of Button variant='bare' chips styled with CHIP_OUTLINE and aria-pressed. Use Checkbox for form opt-ins with check marks, RadioGroup for round radio semantics with native arrow keys, and Segmented when options should share one continuous tray track.",
  "demo.docsD.upload.behHidden":
    "The native <input type='file'> is className='sr-only' tabIndex={-1}: it stays in the DOM for native dialog behavior and form semantics but never creates a duplicate Tab stop. Keyboard users Tab to the dropzone Button and press Enter/Space to open the picker.",
  "demo.docsD.upload.behPhrasing":
    "Upload wraps children inside a Button (phrasing content model). Put plain text or inline icons/spans in hint — avoid block-level divs, headings or nested interactive buttons/links inside hint.",
  "demo.docsD.upload.behReset":
    "After every native input change emit runs, the handler resets `event.target.value = ''` on the file input so selecting the exact same file path a second time still fires a fresh change event (a classic file-input pitfall solved by design).",
  "demo.docsD.upload.exAvatarTitle": "Single-file avatar dropzone with picked-name feedback",
  "demo.docsD.upload.exAvatarWhy":
    "multiple={false} guarantees at most one File per onFiles call from both picker and drops; Upload renders no list of its own, so the host maps files to names.",
  "demo.docsD.upload.exDisabledTitle": "Multiple PDF dropzone next to a disabled dropzone",
  "demo.docsD.upload.exDisabledWhy":
    "multiple allows several PDFs from the OS picker while disabled blocks interaction and mutes the dashed field shell with opacity-40.",
  "demo.docsD.upload.inhStandalone":
    "UploadProps is standalone and className merges on the dropzone Button (not the outer relative div, which wraps both Button and hidden input). Native input attributes like capture, onChange or data-* cannot be passed — configure files via accept/multiple and handle File[] in onFiles.",
  "demo.docsD.upload.propAccept":
    "Native accept attribute passed to the hidden <input type='file'> (e.g. 'image/*,.pdf' or '.png,.jpg'). Filters the OS file picker only — never validated against drag-and-dropped files by Upload.",
  "demo.docsD.upload.propDisabled":
    "Boolean flag disabling both picker click and drop emission, native disabled on input/Button, and visual opacity-40.",
  "demo.docsD.upload.propHint":
    "Optional ReactNode rendered as the visible message line (<span className='text-sm text-ink-2'>) below the UploadCloud icon inside the dropzone. The component itself supplies no default hint text — pass localized copy via label/hint or package/host i18n.",
  "demo.docsD.upload.propLabel":
    "Required accessible string set as aria-label on the dropzone Button. Because it is an aria-label on a bare button, make label descriptive ('Upload contract PDF') rather than relying on hint alone for non-sighted users (though hint is visible text too).",
  "demo.docsD.upload.propMultiple":
    "Passed as multiple={multiple} to the hidden file input AND used strictly (`multiple === false`) to slice drop/pick lists down to the first file. Explicit true allows multiple in both paths; explicit false forces one file from drops too.",
  "demo.docsD.upload.propOnFiles":
    "Required callback receiving the picked File[] array (File objects, not URLs or base64). Called per selection/drop that passes the disabled and non-empty list guards; host owns upload, error and progress state.",
  "demo.docsD.upload.relButton":
    "Bare Button primitive powering the dropzone surface; for ordinary non-drop file buttons compose a Button with your own hidden input.",
  "demo.docsD.upload.relField":
    "Wrap Upload in Field to give a settings-style label, required indicator or validation error line above/below the dropzone.",
  "demo.docsD.upload.relImageSelect":
    "Image-focused picker with visual tile previews when uploading photos rather than arbitrary file lists.",
  "demo.docsD.upload.relToast":
    "Lightweight feedback for reporting host upload started/completed/failed messages after onFiles resolves (host owns the async upload).",
  "demo.docsD.upload.varDisabled":
    "disabled applies native disabled to both the Button and file input, adds cursor-default opacity-40 (instead of hover/cursor-pointer states), and guards onClick and emit against firing.",
  "demo.docsD.upload.varDrop":
    "Drag-and-drop: onDragOver preventDefault() sets over=true (border-accent bg-accent-soft highlight), onDragLeave clears it, onDrop preventDefault() emits dataTransfer.files. Drop does NOT filter by `accept` — validate dropped file types in host code.",
  "demo.docsD.upload.varPicker":
    "Click-to-browse: clicking the dropzone Button (when !disabled) calls ref.current?.click() on the hidden native file input, applying native `accept` and `multiple` filtering in the OS file dialog.",
  "demo.docsD.upload.varSingle":
    "Pass multiple={false} explicitly for single-file policy: emit() checks `multiple === false` to return only [list[0]] even if the user drops several files. Omitting multiple leaves native picker single-select, but multi-file drops would still pass Array.from(list).",
  "demo.docsD.upload.when":
    "Use Upload as the dropzone plus file-picker trigger when users select local files (images, PDFs, attachments) for the host to upload or process. It renders a Button variant='bare' dashed dropzone button and a hidden sr-only native <input type='file'>, invoking onFiles with File[] — Upload NEVER uploads bytes itself and keeps no file list state. For image-only tile selection with previews use ImageSelect instead.",
} as const;
