// Domain wordbook module: docsD — owned exclusively by detail-page agent D.
// Append-only entries prefixed demo.docsD.*, composed into EN -> StringKey.
// Keep exact EN/ZH key parity with zh/docsD.ts.
export const enDocsD = {
  "demo.docsD.agenda.behBar":
    "Each row carries an aria-hidden 2px start bar that scales open with dur-base motion on active rows and stays collapsed otherwise; logical start mirrors in RTL.",
  "demo.docsD.agenda.behStaticList":
    "Rows render as semantic ul/li list items separated by hairlines, not buttons or selectable options, so screen readers announce list position without implying row clickability.",
  "demo.docsD.agenda.behTime":
    "The time column uses a fixed 48px (w-12) track with tabular-nums monospace text, keeping HH:MM labels vertically aligned; longer labels can overflow the fixed width.",
  "demo.docsD.agenda.exCompactTitle": "Compact slots without a header",
  "demo.docsD.agenda.exCompactWhy":
    "Omitting title drops the header, while slots with only time and title stay single-line for narrow sidebars and tight cards.",
  "demo.docsD.agenda.exDayTitle": "Past, active and upcoming slots",
  "demo.docsD.agenda.exDayWhy":
    "Demonstrates the three slot states together, with past muting, the active accent band and a custom meta node on the current session.",
  "demo.docsD.agenda.inhStandalone":
    "AgendaCardProps is standalone; className merges on the root article. No slot onClick, activeKey or onSelect props — highlight rows via slot active.",
  "demo.docsD.agenda.inhTypes":
    "AgendaSlot ({ time, title, description?, meta?, active?, past? }, each text or ReactNode) is exported from the main package entry alongside AgendaCard.",
  "demo.docsD.agenda.matActive":
    "The active row sits on an accent-soft ground with a solid accent start bar and accent text, an editorial marker that keeps text contrast high without heavy fills.",
  "demo.docsD.agenda.matFrag":
    "Import these shared card fragments from @hezhijie0327/zjdesign/styles when composing custom schedule headers on the same paper surface.",
  "demo.docsD.agenda.matSummary":
    "A flat hairline-ruled CARD paper surface: all rows share bg-surface and only the active row takes an accent-soft band, clipped cleanly to the rounded card corners.",
  "demo.docsD.agenda.propSlots":
    "Schedule rows rendered in order (keyed by index). Empty arrays render an empty list rather than null; guard in the host to hide empty schedules.",
  "demo.docsD.agenda.propTitle":
    "Optional heading above the schedule, separated from the rows by a bottom hairline. Omitted when empty or falsy.",
  "demo.docsD.agenda.relBadge": "Place inside slot.meta for room, track or speaker tags that fit a small inline badge.",
  "demo.docsD.agenda.relEvent":
    "Choose for a single dated event with a postmark date disc rather than a multi-slot daily schedule.",
  "demo.docsD.agenda.relSteps":
    "Use for ordered workflow stages or completion steps rather than clock-time schedule entries.",
  "demo.docsD.agenda.relTag":
    "Use inside slot.meta for removable or interactive tags when meta items need click or close behavior.",
  "demo.docsD.agenda.varActive":
    "Marks the current row with an accent-soft band, expanded start bar and accent time/title text. Takes visual precedence over past when both flags are set.",
  "demo.docsD.agenda.varMeta":
    "Two independent optional lines below the slot title: description sits directly under the title, and meta wraps extra chips or nodes below it.",
  "demo.docsD.agenda.varPast":
    "Mutes the title and description to ink-3 when the slot is not active, indicating elapsed sessions without removing them from the list.",
  "demo.docsD.agenda.varTitle":
    "When omitted, no heading element renders and the first slot begins directly below the card top edge.",
  "demo.docsD.agenda.when":
    "Use AgendaCard for timed agendas and itineraries with past and active states. Rows are passive list items; for workflow stages choose Steps, for a single event EventCard.",
  "demo.docsD.audio.behEvents":
    "Playback, time and duration state sync from native audio events, so OS media-key pauses or blocked autoplay never desync the play icon.",
  "demo.docsD.audio.behPlayCatch":
    "Play calls catch both synchronous errors and play() promise rejections, so blocked autoplay or headless environments simply stay paused.",
  "demo.docsD.audio.behSeek":
    "Seeking writes audio.currentTime and local time state only once metadata gives a finite duration; before that the slider clamps to a fallback max of 1.",
  "demo.docsD.audio.exCompactTitle": "Compact inline audio bar",
  "demo.docsD.audio.exCompactWhy":
    "compact removes the visible title line while keeping the play button, seek slider and elapsed/total readouts unchanged.",
  "demo.docsD.audio.exDefaultTitle": "Default titled bar",
  "demo.docsD.audio.exDefaultWhy":
    "Renders with title visible and autoPlay off, so the audio waits for user interaction before playing.",
  "demo.docsD.audio.inhStandalone":
    "AudioPlayerProps is standalone; className merges on the outer bar div. Native attributes like loop or muted do not forward — use src and onError props.",
  "demo.docsD.audio.matNote":
    "The bar uses theme paper tokens (bg-surface, border-line) with a primary IconButton and family Slider; fixed dark stays reserved for picture wells.",
  "demo.docsD.audio.propAutoPlay":
    "Attempts playback on mount and whenever src changes while true. Browser autoplay policies can still block audible playback until a user gesture.",
  "demo.docsD.audio.propCompact":
    "Hides the visible title row for tight inline or overlay toolbars while keeping identical playback controls and bar material.",
  "demo.docsD.audio.propOnError":
    "Called without arguments on native audio error events, after internal playing state resets to false. Reads the latest callback via a ref without rebinding listeners.",
  "demo.docsD.audio.propSrc":
    'Media URL bound to the visually hidden native audio element with preload="metadata"; the host is responsible for a valid, reachable source.',
  "demo.docsD.audio.propTitle":
    "Visible track label rendered above the seek row when compact is false. Hidden entirely in compact mode; button labels come from locale strings.",
  "demo.docsD.audio.relEmbed":
    "Use for third-party platform pages (YouTube, bilibili) hosted in a sandboxed iframe rather than a direct media file URL.",
  "demo.docsD.audio.relMonitor":
    "Wraps live AV or remote-desktop feeds in status and control chrome rather than standalone file playback.",
  "demo.docsD.audio.relSlider":
    "The underlying seek control, exposed directly for custom players that need their own transport layout.",
  "demo.docsD.audio.relVideo":
    "Sibling player for video files, adding a fixed-black picture well, poster and fullscreen toggle.",
  "demo.docsD.audio.varAutoPlay":
    "Starts playback on mount and on src changes without a click. Rejections are swallowed quietly, so blocked autoplay simply stays paused.",
  "demo.docsD.audio.varCompact":
    "Drops only the title line for narrow sidebars or floating bars; seek track, clock and play stamp keep the same density and size.",
  "demo.docsD.audio.varDefault":
    "Shows a single-line truncating track title above the seek row, suiting standalone cards and sidebars.",
  "demo.docsD.audio.when":
    "Use AudioPlayer for direct audio files like voice notes or podcasts needing a compact themed bar with seek. Third-party embeds use MediaEmbed, video files VideoPlayer.",
  "demo.docsD.block.behLayout":
    "The section clips overflow to keep dividers inside card corners. bare removes the CARD background and radius, so place bare blocks on an existing paper surface or open layout.",
  "demo.docsD.block.behMaterials":
    'Disabling motion via MotionProvider, data-motion="off" or reduced-motion preference stops CSS animations and JS timers while static paper-optics layers stay painted.',
  "demo.docsD.block.behRefCount":
    'Disabled providers reference-count <html data-motion="off">. Nested enabled={true} restores context/useMotionAllowed locally; global CSS stays off until all disabled providers re-enable.',
  "demo.docsD.block.exMotionTitle": "MotionProvider enabled toggle",
  "demo.docsD.block.exMotionWhy":
    'Starts enabled so initial page load keeps motion. Toggling off sets data-motion="off" on <html> through reference counting; unmounting restores the root automatically.',
  "demo.docsD.block.exShellTitle": "Card shell vs bare section",
  "demo.docsD.block.exShellWhy":
    "Compares the default CARD shell with hairline-divided header against bare with compact EYEBROW title and p-3 body padding.",
  "demo.docsD.block.inhStandalone":
    "BlockProps and MotionProviderProps are standalone interfaces requiring children. Block merges className on its section root; MotionProvider renders no wrapper DOM node.",
  "demo.docsD.block.matFrag":
    "Import these fragments from @hezhijie0327/zjdesign/styles to reuse the card shell and compact eyebrow heading outside Block.",
  "demo.docsD.block.matSummary":
    "Default Block sits on CARD (bg-surface paper with paper-optics, shadow and no hover lift), while bare mode keeps only overflow-hidden clipping on the section.",
  "demo.docsD.block.matTitle":
    "Default titles render as medium-weight ink text inside a hairline-ruled bar; bare titles use the tracked uppercase-style EYEBROW fragment for lighter grouping.",
  "demo.docsD.block.propBare":
    "Drops the CARD shell and hairline divider, switching the title row to compact margin and an EYEBROW heading. Use for nested sections inside an existing card.",
  "demo.docsD.block.propChildren":
    "Body content placed in the padded wrapper below the optional header row. When title is omitted in non-bare mode, pt-5 is appended to keep top spacing.",
  "demo.docsD.block.propExtra":
    "Trailing slot aligned to the end of the header row for buttons or meta text. Rendered only when title is truthy.",
  "demo.docsD.block.propMotionEnabled":
    "MotionProvider gate (default true): when false, sets MotionContext false for useMotionAllowed and reference-counts <html data-motion='off'> to stop CSS animations.",
  "demo.docsD.block.propPadding":
    "Tailwind spacing classes for the body wrapper only, merged via cn(); header padding stays fixed. Note pt-5 is appended when title is omitted in non-bare mode.",
  "demo.docsD.block.propTitle":
    "Header content rendered in an h3. Omit it to remove the entire header row, including extra, and switch non-bare body spacing to append pt-5.",
  "demo.docsD.block.relAlert": "Choose for status or feedback callouts rather than neutral titled content sections.",
  "demo.docsD.block.relCollapse":
    "Choose when section content needs to expand and collapse rather than stay always visible.",
  "demo.docsD.block.relFrame": "Page-level layout shell that organizes body measure and rails above section blocks.",
  "demo.docsD.block.relSwitch": "Pair with host state to drive a MotionProvider enabled toggle in settings UI.",
  "demo.docsD.block.varBare":
    "Strips CARD background, border and shadow down to overflow-hidden clipping. Header loses its bottom rule and padding, using an EYEBROW title with mb-3 spacing.",
  "demo.docsD.block.varMotion":
    "Disabling MotionProvider stops CSS animations document-wide via <html data-motion='off'> — including portaled overlays — and disables JS motion timers through context.",
  "demo.docsD.block.varNoTitle":
    "No header row mounts, so extra is skipped too. In non-bare mode the body appends pt-5 after padding, which overrides the top component of custom p-* values.",
  "demo.docsD.block.varTitled":
    "Renders a CARD section with a hairline-divided header bar — title on the left, extra on the right — above the padded body.",
  "demo.docsD.block.when":
    "Block is a titled section panel on CARD. MotionProvider toggles CSS and JS motion for a subtree or globally without unmounting children. The two compose freely or work alone.",
  "demo.docsD.camera.behLifecycle":
    "Changing constraints, onError or onStream identity restarts the stream — memoize them. Cleanup and late resolution after unmount stop all tracks and clear srcObject.",
  "demo.docsD.camera.behMediaFailed":
    "Failed camera access leaves the black video box empty and reports the error via onError only; the host owns error copy, retry buttons and fallback panels.",
  "demo.docsD.camera.behVideoDom":
    "Keeps one muted, autoPlay, playsInline video element mounted and swaps only srcObject. play() rejections are ignored so headless or policy-blocked playback never throws.",
  "demo.docsD.camera.exGateTitle": "Consent-gated camera mount",
  "demo.docsD.camera.exGateWhy":
    "Mounts CameraPreview only after a button click so opening the page never prompts for permission; toggling off unmounts the preview and releases tracks.",
  "demo.docsD.camera.inhStandalone":
    "CameraPreviewProps is standalone; className merges on the video. autoPlay, muted, playsInline and aria-label are fixed and cannot be overridden.",
  "demo.docsD.camera.matNote":
    "Sits on a fixed-black rounded picture ground (object-contain, aspect-video) across theme tiers; outer borders, spacing and error panels belong to the host.",
  "demo.docsD.camera.propConstraints":
    "Passed to getUserMedia; defaults to the user-facing camera with audio off. Request microphone constraints explicitly only when audio capture is expected.",
  "demo.docsD.camera.propOnError":
    "Receives Error('getUserMedia unavailable') where the API is missing (insecure context), or the getUserMedia rejection reason such as NotAllowedError while still mounted.",
  "demo.docsD.camera.propOnStream":
    "Called with the live MediaStream once attached and play() is requested. Unmounting stops all tracks, so borrow frames only while mounted.",
  "demo.docsD.camera.relModel":
    "Similar gated-heavy surface for WebGL 3D assets, adding a poster gate and lazy loading.",
  "demo.docsD.camera.relMonitor":
    "Place inside the media well when a camera feed needs surrounding status bars or remote-session chrome.",
  "demo.docsD.camera.relSwitch":
    "Pair in host settings to toggle camera enablement or pass audio-enabled constraints on the next mount.",
  "demo.docsD.camera.relTouch":
    "Pair with camera or screen previews in remote control sessions that also need pointer input.",
  "demo.docsD.camera.varConsent":
    "Render conditionally after a user gesture so permission is requested intentionally; unmounting is the stop mechanism.",
  "demo.docsD.camera.varConstraints":
    "Reference changes re-run the camera effect and re-request media. Keep the constraints object in a constant or useMemo.",
  "demo.docsD.camera.varStreamHandover":
    "Gives the caller access to the MediaStream for frame capture or recording, while the preview still stops every track on unmount.",
  "demo.docsD.camera.when":
    "Use CameraPreview for a lightweight live camera feed with automatic track cleanup. Gate mounting behind a user click and keep permission and error UI in the host.",
  "demo.docsD.checkbox.behDisabled":
    "Passes disabled to the native input so clicks, change events and Tab focus are blocked, and dims the box and label text while switching the cursor to not-allowed.",
  "demo.docsD.checkbox.behGroup":
    "No CheckboxGroup wrapper exists — manage selected values in host state. Inside a form, native name and value submit checked boxes with standard form data.",
  "demo.docsD.checkbox.behVisual":
    'Visual box is a separate aria-hidden <span> sibling of the sr-only peer <input type="checkbox">. Keyboard focus on the native input lights the box ring via peer-focus-visible:ring-2 peer-focus-visible:ring-accent/25, while box background and border swap with transition-colors dur-base ease-standard (bg-accent-strong border-accent-strong when checked or indeterminate, border-ink-3/50 bg-surface otherwise). Inside, the single SVG carries text-accent-contrast transition-opacity dur-base ease-spring and toggles between opacity-0 and opacity-100 — the visible tick/minus transition is an opacity fade. The path\'s strokeDashoffset={on || indeterminate ? 0 : 20} (with fixed strokeDasharray="20") and d (tick M3 8.5 L6.5 12 L13 4.5, or minus M3.5 8 L12.5 8 when indeterminate) switch IMMEDIATELY with state because path has no transition class: there is no stroke-dashoffset draw animation.',
  "demo.docsD.checkbox.exAllTitle": "Select-all with indeterminate state",
  "demo.docsD.checkbox.exAllWhy":
    "Derives indeterminate as someChecked && !allChecked; toggling the parent selects every item or clears the list, resolving the mixed state on the next render.",
  "demo.docsD.checkbox.exRowTitle": "Labelless checkbox in a row",
  "demo.docsD.checkbox.exRowWhy":
    "Leaves children undefined so only the box renders inside the label, naming the control with aria-label when row text sits outside the label element.",
  "demo.docsD.checkbox.inhNative":
    "Extends native input attributes minus onChange and children. name, value, form and aria-* pass to the input; checked, disabled and type are managed internally. className merges on the outer label.",
  "demo.docsD.checkbox.inhRef":
    "forwardRef over InputHTMLAttributes forwards the HTMLInputElement while a composed callback ref sets .indeterminate, keeping focus and form APIs reachable.",
  "demo.docsD.checkbox.propChecked":
    "Controlled checked value; omit to run uncontrolled with defaultChecked seeding state. Resolved as checked ?? inner, so pass a boolean rather than null when controlling.",
  "demo.docsD.checkbox.propChildren":
    "Visible label text beside the box inside the label element. Omit (leave undefined) to render only the box in a compact inline-flex label.",
  "demo.docsD.checkbox.propDefaultChecked":
    "Initial value for uncontrolled mode, read once by useState. Later updates after mount are ignored, matching native uncontrolled input behavior.",
  "demo.docsD.checkbox.propIndeterminate":
    "Mixed state for select-all parents: writes the DOM node.indeterminate property via ref and switches the glyph to a dash, independent of checked.",
  "demo.docsD.checkbox.propOnCheckedChange":
    "Receives the next boolean checked value from native input changes. Replaces native onChange, which is omitted from CheckboxProps.",
  "demo.docsD.checkbox.relField":
    "Wraps form controls with label, hint and error text when a checkbox needs external field chrome.",
  "demo.docsD.checkbox.relRadio":
    "Choose for mutually exclusive one-of choices with arrow-key navigation instead of independent toggles.",
  "demo.docsD.checkbox.relSwitch":
    "Choose for immediate-effect on/off preferences that do not wait for a form submission.",
  "demo.docsD.checkbox.relToggle":
    "Choose for pressed-state toolbar buttons or filter pills using aria-pressed instead of checkboxes.",
  "demo.docsD.checkbox.varControlled":
    "Parent owns checked and updates it from onCheckedChange; internal state is bypassed because on resolves as checked ?? inner.",
  "demo.docsD.checkbox.varLabelless":
    "Renders just the 18px box inside an inline-flex label. Always pass aria-label through rest props when no visible label text accompanies the control.",
  "demo.docsD.checkbox.varMixed":
    "Shows the amber fill and dash glyph for partial selection. Pair with checked={false} and derive from child state for select-all headers.",
  "demo.docsD.checkbox.varUncontrolled":
    "Internal state handles toggling automatically after the initial defaultChecked seed, while onCheckedChange still fires for side effects.",
  "demo.docsD.checkbox.when":
    "Use Checkbox for boolean opt-ins or multi-select with select-all; native input handles Space and form submit. Use Switch for instant settings, RadioGroup for one-of choices.",
  "demo.docsD.colorPicker.behCustomSurfaces":
    "Pointer-draggable SV square and hue bar use pointer capture for continuous tracking; keyboard and precise entry go through preset swatches and the hex input inside the dialog.",
  "demo.docsD.colorPicker.behHex":
    "The hex Input accepts #rgb, #rrggbb or var(--token) syntax. Invalid drafts flag invalid styling and aria-invalid and pause emission; typing a valid draft emits immediately.",
  "demo.docsD.colorPicker.behTrigger":
    'Field-style trigger shows a live preview dot and mono color label — bare token var values display as --token names — with aria-haspopup="dialog" and aria-expanded.',
  "demo.docsD.colorPicker.exBrandTitle": "Controlled brand accent with presets",
  "demo.docsD.colorPicker.exBrandWhy":
    "Host state holds the hex through value and onValueChange while colors supplies presets; an external dot and label mirror the live value.",
  "demo.docsD.colorPicker.exOpenTitle": "Controlled popover open state",
  "demo.docsD.colorPicker.exOpenWhy":
    "With open controlled, trigger clicks and popover close requests only emit onOpenChange; host setOpen state keeps the panel open or closed.",
  "demo.docsD.colorPicker.inhStandalone":
    'ColorPickerProps is standalone; className merges on the outer inline-flex span. Trigger id comes from useId, no DOM rest spread; popover uses align="start" at w-72.',
  "demo.docsD.colorPicker.matFrag":
    'Reference token fragment from @hezhijie0327/zjdesign/styles — ColorPicker composes Button variant="field" and the Input atom rather than hand-applying these classes.',
  "demo.docsD.colorPicker.matInput":
    "Uses the family Input atom so field skin, invalid border and aria-invalid state stay consistent with other form fields.",
  "demo.docsD.colorPicker.matSummary":
    "Trigger wears the field Button skin with a preview dot. The headerless Popover uses strong-glass chrome (GLASS_STRONG via MENU), holding swatches, SV/hue controls and the hex Input.",
  "demo.docsD.colorPicker.propColors":
    "Preset swatches rendered above the SV square via ColorSwatches. Clicking one emits its color and clears any hex draft; colors[0] also seeds the initial uncontrolled value.",
  "demo.docsD.colorPicker.propDefaultValue":
    "Seeds uncontrolled color once. Resolution order is defaultValue, then colors[0]?.color, then the internal default #875b06.",
  "demo.docsD.colorPicker.propDisabled":
    "Disables the field trigger Button so it cannot open the popover. An already-open controlled popover is not closed by this flag alone.",
  "demo.docsD.colorPicker.propLabel":
    "Shared accessible name applied to the trigger button, popover dialog, preset ColorSwatches radiogroup and hex Input.",
  "demo.docsD.colorPicker.propOnOpenChange":
    "Receives the resolved next open boolean whenever trigger clicks or popover dismissal request a state change.",
  "demo.docsD.colorPicker.propOnValueChange":
    "Fires on SV drag, hue drag, valid hex input or preset click. SV and hue drags emit lowercase six-digit hex via hsvToHex; presets and hex input emit their string as-is.",
  "demo.docsD.colorPicker.propOpen":
    "Controlled open state (isOpen = open ?? innerOpen). Supply onOpenChange to update host state, since internal innerOpen is not mutated while controlled.",
  "demo.docsD.colorPicker.propValue":
    "Controlled color string. Drives the preview dot directly and resolves hex or CSS colors (including var(--token)) through a hidden probe span for the HSV editor.",
  "demo.docsD.colorPicker.relButton":
    'variant="field" supplies the input-like trigger shell; reuse for custom color triggers.',
  "demo.docsD.colorPicker.relField":
    "Adds external label, hint or validation error text above and below the color field.",
  "demo.docsD.colorPicker.relInput":
    "Field atom behind the hex editor, adding field-optics skin and invalid-state styling.",
  "demo.docsD.colorPicker.relSwatches":
    "Choose for inline preset selection without a popover, hue controls or hex editing.",
  "demo.docsD.colorPicker.varControlled":
    "value overrides inner for display; emit writes inner only when value is undefined and always calls onValueChange.",
  "demo.docsD.colorPicker.varCssColor":
    "Non-hex CSS colors and var(--token) values resolve to sRGB hex via a hidden probe element for HSV positioning; until resolved, the last tokenSeed is used.",
  "demo.docsD.colorPicker.varOpenState":
    "Defaults to internal open state starting closed. Passing open delegates control to the host through onOpenChange.",
  "demo.docsD.colorPicker.varSeedChain":
    "Initial value follows defaultValue ?? colors[0]?.color ?? '#875b06'. Pass defaultValue for a fixed seed that does not depend on preset ordering.",
  "demo.docsD.colorPicker.when":
    "Use ColorPicker to author custom colors (SV, hue, hex or token input) plus presets in a token-skinned popover instead of the OS dialog. Preset-only inline choice uses ColorSwatches.",
  "demo.docsD.colorSwatches.behKeys":
    "ArrowRight/ArrowDown and ArrowLeft/ArrowUp wrap modulo the swatch count, Home and End jump to first and last; each handled key prevents default, selects that color and focuses its button.",
  "demo.docsD.colorSwatches.behRing":
    "The selected swatch shows a ring with p-1 group padding reserving space against overflow clipping. Values absent from colors give currentIndex -1, leaving no ring.",
  "demo.docsD.colorSwatches.behRoving":
    "Only the swatch at Math.max(currentIndex, 0) has tabIndex 0 while the rest are -1, giving one Tab stop with arrow keys moving selection and focus together.",
  "demo.docsD.colorSwatches.exMixedTitle": "Uncontrolled swatches and hex label fallback",
  "demo.docsD.colorSwatches.exMixedWhy":
    "defaultValue seeds state without host useState. The swatch without a name falls back to its raw hex color for aria-label.",
  "demo.docsD.colorSwatches.exTokenTitle": "Controlled swatches with named presets",
  "demo.docsD.colorSwatches.exTokenWhy":
    "String names label each radio button for screen readers, and value must equal a swatch color string exactly to show the selection ring.",
  "demo.docsD.colorSwatches.inhStandalone":
    "ColorSwatchesProps is standalone with no rest spread; className merges on the radiogroup div, which keeps p-1 padding to leave room for selection and focus rings.",
  "demo.docsD.colorSwatches.propColors":
    "Swatch list in render and keyboard order. Each color string is applied directly as background style and matched for selection; name is optional.",
  "demo.docsD.colorSwatches.propDefaultValue":
    "Seeds uncontrolled selection once on mount and sets the initial roving tab stop when it matches a swatch color.",
  "demo.docsD.colorSwatches.propLabel": 'Accessible group name applied as aria-label on the role="radiogroup" wrapper.',
  "demo.docsD.colorSwatches.propOnValueChange":
    "Called with the chosen swatch color on click or arrow/Home/End navigation, which moves focus and selects in one step.",
  "demo.docsD.colorSwatches.propValue":
    "Controlled selected color compared by strict string equality against swatch.color, so casing and format must match exactly for the ring to appear.",
  "demo.docsD.colorSwatches.relField":
    "Adds shared hint or error text; group naming still comes from label and keyboard focus stays on swatches.",
  "demo.docsD.colorSwatches.relPicker":
    "Use when users also need hue, saturation or hex editing beyond a fixed preset list.",
  "demo.docsD.colorSwatches.relSelect": "Use when options need visible text labels or outgrow a small swatch grid.",
  "demo.docsD.colorSwatches.relToggle":
    "For non-color presets, use labelled outline chips rather than bare color squares.",
  "demo.docsD.colorSwatches.varControlled":
    "Host owns the selected string through value and updates it in onValueChange; internal state is not written while value is set.",
  "demo.docsD.colorSwatches.varNamed":
    "String names become each radio's aria-label. Non-string ReactNode names are visual only for labeling — aria-label falls back to the swatch color string.",
  "demo.docsD.colorSwatches.varUncontrolled":
    "Seeds inner selection once. Omitting both value and defaultValue starts with nothing selected and the first swatch tabbable.",
  "demo.docsD.colorSwatches.when":
    "Use ColorSwatches for choosing one color from a small curated preset palette, such as accent, chart series or tag colors. It is a keyboard-friendly radiogroup of color squares. When custom hues or hex entry are needed, choose ColorPicker.",
  "demo.docsD.combobox.behAria":
    'The native input has role="combobox", aria-autocomplete="list" and aria-haspopup="listbox". aria-expanded is true only when open with results; aria-controls and aria-activedescendant render conditionally on matching options.',
  "demo.docsD.combobox.behBlur":
    "Focus moving into the root or portaled listbox is ignored so option clicks complete. Focus truly leaving commits trimmed text when allowFreeText is active, or discards the draft and closes.",
  "demo.docsD.combobox.behCommit":
    "Committing an option clears draft text and highlight, updates inner when uncontrolled, calls onValueChange then onPick, closes the list and returns focus to the input (skipped on blur free-text commits).",
  "demo.docsD.combobox.behEnter":
    "Enter commits the highlighted option or, when none is highlighted, the first result while open. ArrowDown/ArrowUp wrap around the results and open the list; Escape closes, clears the draft and resets highlight.",
  "demo.docsD.combobox.behIme":
    "Key handling returns early when event.nativeEvent.isComposing or keyCode is 229, so IME candidate confirmation and candidate navigation never trigger option commits.",
  "demo.docsD.combobox.exFreeTitle": "Free-text entry with preset options",
  "demo.docsD.combobox.exFreeWhy":
    "Typing a name not in the list commits trimmed text on blur via allowFreeText. Pressing Enter alone never commits unmatched text, and the readout tracks committed value only.",
  "demo.docsD.combobox.exSugTitle": "Typeahead with suggestions provider",
  "demo.docsD.combobox.exSugWhy":
    "A suggestions function supplies filtered options per keystroke without options. Results commit on option click or Enter and ignore Enter during IME composition.",
  "demo.docsD.combobox.inhStandalone":
    "ComboboxProps is standalone and spreads nothing extra onto the input: name, onBlur or data-* props are neither accepted nor forwarded. className merges on the outer span.",
  "demo.docsD.combobox.matFrag":
    "Reusable field and menu fragments from @hezhijie0327/zjdesign/styles. Host wrappers should provide width or layout only, leaving field skin to the component.",
  "demo.docsD.combobox.matInput":
    "INPUT supplies the recessed field-optics shell; INPUT_IDLE or INPUT_INVALID styles the border and focus ring according to the invalid state.",
  "demo.docsD.combobox.matRow":
    "MENU_ROW gives each option row shared menu hover geometry, with the active row highlighted in accent-soft and accent text.",
  "demo.docsD.combobox.matSummary":
    'The input sits on the recessed INPUT field shell. Its listbox floats in a strong-glass Popover (variant="strong", MENU shell) matched to trigger width with a 256px max height.',
  "demo.docsD.combobox.propAllowFreeText":
    "Commits non-empty trimmed draft text on outside blur as both value and label without refocusing. Only active after a user edit, and does not change Enter behavior.",
  "demo.docsD.combobox.propDefaultValue":
    "Initial committed value for uncontrolled mode, used for display until the user types a draft.",
  "demo.docsD.combobox.propDisabled":
    "Disables the native input, prevents focus from opening the list and dims the field shell to opacity-40.",
  "demo.docsD.combobox.propId":
    "DOM id for the input (defaults to an internal useId value); pass a stable id to pair with Field htmlFor.",
  "demo.docsD.combobox.propInvalid":
    "Applies invalid border and danger focus ring styling and sets aria-invalid on the combobox input.",
  "demo.docsD.combobox.propLabel":
    "Accessible name set on the input aria-label and shared by the listbox label; pass a localized non-empty string.",
  "demo.docsD.combobox.propOnPick":
    "Fires after onValueChange on every commit, including allowFreeText blur commits — not just option picks. Filter by known option values in host code if you need pick-only tracking.",
  "demo.docsD.combobox.propOnValueChange":
    "Fires on commits — option mousedown, Enter on a result, or allowFreeText blur. Keystrokes update the draft display only, never emitting this callback.",
  "demo.docsD.combobox.propOptions":
    "Static option list filtered client-side by draft text. Pass either options or suggestions; string labels echo after commit while non-string ReactNode labels display their value in the input.",
  "demo.docsD.combobox.propPlaceholder": "Native placeholder attribute shown when the input display value is empty.",
  "demo.docsD.combobox.propSuggestions":
    "Called synchronously during render with the current draft (or empty string when idle); returned options render verbatim without extra filtering. Use instead of options.",
  "demo.docsD.combobox.propValue":
    "Controlled committed value. External changes clear any uncommitted draft and highlight so the input echoes the committed label or value.",
  "demo.docsD.combobox.relDropdown":
    "Menu primitives for custom pickers that do not follow the text-input combobox pattern.",
  "demo.docsD.combobox.relField":
    "Pair Field htmlFor with this input's id to connect a visible label and hint or error text.",
  "demo.docsD.combobox.relInput": "Plain text field on the same INPUT shell when no listbox or filtering is needed.",
  "demo.docsD.combobox.relSelect": "Browse-and-pick single select when users should not filter options by typing.",
  "demo.docsD.combobox.varFieldId":
    "Links a visible Field label via htmlFor using the same id; label still sets aria-label on the input.",
  "demo.docsD.combobox.varFreeText":
    "Only blur commits unmatched trimmed draft text (without pulling focus back). Enter always commits a list option or nothing. Turning it off restores committed display on blur.",
  "demo.docsD.combobox.varStatic":
    "Draft text filters options by case-insensitive substring on string label (or value for node labels). Empty draft shows all options; seen labels are cached for echo.",
  "demo.docsD.combobox.varSuggestions":
    'Queries suggestions(text ?? "") on every render and displays its array verbatim without client filtering. Returned labels are cached so committed values still echo their label.',
  "demo.docsD.combobox.when":
    "Use Combobox for a type-to-filter single-choice field with static options or a suggestions provider, optionally allowing free text. Supply exactly one option source. For non-typing dropdowns choose Select; for multi-tag entry compose chips with an input in the host.",
  "demo.docsD.datePicker.behGrid":
    "Sunday-first grid pads cross-month days to full weeks (still clickable). Narrow weekday labels use Intl.DateTimeFormat(locale), with weekend labels in warning color.",
  "demo.docsD.datePicker.behLocale":
    "Dates format from local calendar components to YYYY-MM-DD via a shared iso helper. Convert server UTC timestamps explicitly to local calendar-day strings before passing value.",
  "demo.docsD.datePicker.behTrigger":
    'Field Button trigger uses type="button", aria-haspopup="dialog" and aria-expanded. Without a value it displays label (or from → … in range mode); the headerless Popover opens align="start" at w-72.',
  "demo.docsD.datePicker.behViewSeed":
    "Initial month view seeds once at mount from value ?? defaultValue (parsed at local noon) or today, ignoring rangeValue.from. Pass value or defaultValue to open range mode on a specific month.",
  "demo.docsD.datePicker.exBoundedTitle": "Bounded days with ISO week numbers",
  "demo.docsD.datePicker.exBoundedWhy":
    "min and max bound selection to December 2026 and disable out-of-range days natively, while weekNumbers adds the ISO week gutter.",
  "demo.docsD.datePicker.exRangeTitle": "Controlled range with preselected span",
  "demo.docsD.datePicker.exRangeWhy":
    "range with rangeValue and onRangeChange drives { from, to }, passing value={range.from} so the calendar initially opens on the range month.",
  "demo.docsD.datePicker.inhStandalone":
    "DatePickerProps is standalone: id comes from internal useId, and extra props like style, onClick or data-* are neither accepted nor forwarded. className merges on the outer span.",
  "demo.docsD.datePicker.matDay":
    "Day discs use bg-accent-strong with accent-contrast text for endpoints, accent-soft tint for days inside a span, and a hollow accent ring for today. Out-of-range days are dimmed and disabled.",
  "demo.docsD.datePicker.matField":
    'Button variant="field" supplies the field-optics INPUT shell and rounded-field geometry; w-full and font-mono keep ISO date strings aligned.',
  "demo.docsD.datePicker.matFrag":
    'Reference field fragment from @hezhijie0327/zjdesign/styles, applied through Button variant="field". Use className for outer width and layout rather than restyling the popover.',
  "demo.docsD.datePicker.matSummary":
    'Trigger uses the field-optics Button variant="field" shell, while the calendar floats in a headerless strong-glass Popover (MENU shell) — matching Select\'s field-to-menu split.',
  "demo.docsD.datePicker.propDefaultValue":
    "Uncontrolled initial ISO day string. Seeds innerDay and also seeds the initial calendar month view when present.",
  "demo.docsD.datePicker.propDisabled":
    "Disables the field trigger Button so the popover cannot open. To disable individual calendar days, use min and max bounds.",
  "demo.docsD.datePicker.propLabel":
    "Accessible name used for both the trigger Button aria-label and the calendar dialog aria-label; also shown as fallback trigger text when empty.",
  "demo.docsD.datePicker.propMax":
    "Inclusive upper ISO date bound (YYYY-MM-DD). Later days receive native disabled and dimmed styling and cannot be picked or focused.",
  "demo.docsD.datePicker.propMin":
    "Inclusive lower ISO date bound (YYYY-MM-DD). Earlier days receive native disabled and dimmed styling and cannot be picked or focused.",
  "demo.docsD.datePicker.propOnRangeChange":
    "Called on the first click ({ from: day, to: '' }) and ordered second click, as well as full week clicks in range mode. Half-open ranges report immediately.",
  "demo.docsD.datePicker.propOnValueChange":
    "Single-day callback receiving the ISO day when a day is clicked (closes popover) or a week number is clicked (emits that row's Sunday).",
  "demo.docsD.datePicker.propOnWeekSelect":
    "Called only in single-day mode on week-gutter clicks with { from, to, sunday } after onValueChange(sunday). In range mode week clicks call onRangeChange instead.",
  "demo.docsD.datePicker.propRange":
    "Enables date-range selection with accent-soft span fill and two-click from/to commits. Omit for single-day selection driven by value and onValueChange.",
  "demo.docsD.datePicker.propRangeValue":
    "Controlled { from, to } range object; falls back to internal state when undefined. During two-click selection to stays empty string until the second click.",
  "demo.docsD.datePicker.propValue":
    "Controlled single-day ISO string (YYYY-MM-DD); current resolves as value ?? innerDay. Also anchors the roving day tab stop and initial month view.",
  "demo.docsD.datePicker.propWeekNumbers":
    "Adds a W column with mono ISO week numbers (W## in button title). Clicking a week button selects that displayed Sunday–Saturday row and closes the popover.",
  "demo.docsD.datePicker.relField":
    "Adds a visible label, required marker, hint or error line around the trigger, since DatePicker itself has no visible label element.",
  "demo.docsD.datePicker.relInput":
    "Simpler for known date strings typed directly when a calendar grid adds little value.",
  "demo.docsD.datePicker.relSelect": "Choose for discrete named options rather than calendar days.",
  "demo.docsD.datePicker.relTime":
    "Compose in host state when a booking or window needs hours and minutes alongside the date.",
  "demo.docsD.datePicker.varBounded":
    "Out-of-range days are natively disabled. Arrow-key roving focus skips disabled days and clamps to the displayed grid without crossing into adjacent months.",
  "demo.docsD.datePicker.varDay":
    "Default single-day selection: picking a day updates innerDay when uncontrolled, emits onValueChange and closes the calendar immediately.",
  "demo.docsD.datePicker.varRange":
    "First click seats from with empty to and keeps popover open; second click orders from/to and closes. Clicking again after a full range starts a new range.",
  "demo.docsD.datePicker.varWeek":
    "Adds an ISO week gutter with clickable row buttons. In single mode it selects Sunday and calls onWeekSelect; in range mode it fills from/to and calls onRangeChange.",
  "demo.docsD.datePicker.when":
    "Use DatePicker for day-precision dates or ranges picked from a calendar popover, emitting timezone-stable YYYY-MM-DD strings. Pair TimePicker for time; month-only or year-only fields use Input or Select.",
  "demo.docsD.dossier.behContainer":
    "The cotton PAPER_CARD article declares @container; every grid, timeline rail and contact/stats split uses container-query variants (@sm/@md/@lg) only, so sheet width drives layout on desktop, phone and paper alike. Stats show 2 columns below @lg and 3–4 columns (matching item count) at @lg and up.",
  "demo.docsD.dossier.behPhotoFacts":
    "The letterhead (dossier-plate) sits open on the cotton sheet (no nested panel box; one shared paper-optics field on the article): an eager Image portrait at the inline end, EYEBROW tag, font-serif text-display h1, accent rule, text-body headline, inline icon facts in text-caption with live-computed age/experience, and a 2-column mono contact grid at @md.",
  "demo.docsD.dossier.behPrint":
    "Action rows and the Postmark carry zjs-print-hide. The sheet uses container queries and unprefixed break-inside/break-after rules with zero print: spacing overrides, so screen preview and paper render identical geometry; print.css clears outer card chrome on both. Root lacks data-print-source: wrap or pass getSource/sourceSelector for PrintButton.",
  "demo.docsD.dossier.behTrust":
    "Security boundary: headline, statement, facts text, contact html and stat label/value render via dangerouslySetInnerHTML. Sanitize untrusted HTML at the host layer before passing sheet data.",
  "demo.docsD.dossier.exFallbackTitle": "Empty name fallback without postmark",
  "demo.docsD.dossier.exFallbackWhy":
    "Empty letterhead.name falls back to fallbackName in the h1 via ||, and omitting postmark removes the closing footer entirely.",
  "demo.docsD.dossier.exSheetTitle": "Compact dossier with actions and postmark",
  "demo.docsD.dossier.exSheetWhy":
    'Combines letterhead facts and statement with prose/chip bands, Markdown htmlMode="allow" as renderProse, a print-hidden Download action and a closing date Postmark.',
  "demo.docsD.dossier.inhSheetTypes":
    'DossierBlock, DossierBand, DossierSection, DossierEntry and DossierIconName export from the main barrel. Custom icons receive size and aria-hidden="true" props and should accept both.',
  "demo.docsD.dossier.inhStandalone":
    "DossierSheetViewProps is standalone; className merges on the outer wrapper div, which always carries data-dossier-sheet for print rules and selectors. Other DOM props are not spread.",
  "demo.docsD.dossier.matBands":
    "EYEBROW styles letterhead and compact-section eyebrows; META styles small mono period, unit and date metadata inside the section layout.",
  "demo.docsD.dossier.matFrag":
    "PAPER_CARD and EYEBROW are applied directly by DossierSheetView; META is used by its internal section layout for mono metadata rows.",
  "demo.docsD.dossier.matSummary":
    "Cotton PAPER_CARD carries the whole dossier with no card-in-card stacking: open editorial letterhead, gold-ruled Statement lede (text-lead), Statistic figures sized with text-title/text-caption, Tag skill chips, hairline-ruled numbered grid/list entries (CARD_FLAT matte cards only on cards/compact), timeline rails and ledger dl rows. Type sizes ride semantic LEGO roles (text-display/title/lead/subtitle/body/caption) and body runs use .dossier-body sans at --text-sm. Host actions sit above in flow; closing Postmark is an ink seal.",
  "demo.docsD.dossier.propActions":
    "Action nodes in an in-flow right-aligned row above the sheet (non-sticky, never overlapping the letterhead). Wrapper already has zjs-print-hide, so content here never prints.",
  "demo.docsD.dossier.propFallbackName":
    "Displayed in the serif h1 whenever letterhead.name is falsy, resolved as letterhead.name || fallbackName.",
  "demo.docsD.dossier.propIcons":
    "Optional icon override map: Partial<Record<DossierIconName, ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>>> applied per name over DEFAULT_ICONS via icons?.[name] ?? DEFAULT_ICONS[name] (an undefined entry falls back to the default). All 12 DossierIconName keys already have built-in defaults: 10 lucide-react icons ('cake', 'briefcase', 'graduation-cap', 'map-pin', 'calendar-clock', 'house', 'flag', 'phone', 'mail', 'message-circle') PLUS the brand marks github: SiGithub and wechat: SiWechat from the simple-icons brand package. Hosts do NOT need to supply github or wechat icons for them to render — pass icons only to override a specific glyph (this page's Playground custom SVG is an optional override demo, not a requirement).",
  "demo.docsD.dossier.propPostmark":
    "Date string for the closing Postmark (e.g. YYYY.MM.DD viewing date), rendered with animate and decorative={false} inside a zjs-print-hide footer. Omit to hide the footer.",
  "demo.docsD.dossier.propPostmarkLabel":
    'Used both for the letterhead § eyebrow tag and as the label on the closing Postmark seal (defaults to "RESUME").',
  "demo.docsD.dossier.propRenderProse":
    "Custom renderer for prose block HTML. Receives (html, needsKatex) from the sheet so the host can render Markdown typography, math and lightboxes.",
  "demo.docsD.dossier.propSheet":
    "Structured letterhead and bands model; the view never parses HTML strings itself. Pre-format or sanitize HTML-marked fields upstream before passing them in.",
  "demo.docsD.dossier.propUnits":
    "Unit words merged over { age: 'yrs', experience: 'yrs', year: 'years' } for computed age, experience and ISO-start stat figures. Omit undefined keys rather than passing explicit undefined.",
  "demo.docsD.dossier.relMarkdown":
    'Pass as renderProse with htmlMode="allow" for typeset prose, math and links on trusted HTML.',
  "demo.docsD.dossier.relPostmark":
    "The stamp seal rendered at the sheet tail when postmark is set; exported via the ./paper subpath.",
  "demo.docsD.dossier.relPrint":
    "Pairs with a data-print-source wrapper or getSource prop, since the sheet root uses data-dossier-sheet.",
  "demo.docsD.dossier.relSealed":
    "Encrypted unlock wrapper that renders this view after unlock and supplies data-print-source and live postmark date.",
  "demo.docsD.dossier.varBands":
    "Explicit layout directives form custom bands; auto sections with entries form narrative bands; consecutive entry-less auto sections pair into compact bands of two. Indices run 01, 02…",
  "demo.docsD.dossier.varBlocks":
    "Three block kinds: prose (rendered via renderProse), defs (term and description list) and chips (labelled groups). Section blocks precede entries; entry blocks render inside their own entry.",
  "demo.docsD.dossier.varProse":
    "renderProse is optional and forwards needsKatex as its second argument; omitting it uses the default plain HTML path. Both expect pre-sanitized HTML.",
  "demo.docsD.dossier.when":
    "Renders a prebuilt DossierSheet data object on cotton paper. DossierSheet is the data type and DossierSheetView the component: parsing happens in the host. Use SealedDossier for encrypted files.",
  "demo.docsD.embed.behReferrer":
    'iframe uses referrerPolicy="strict-origin-when-cross-origin" so cross-origin requests send origin only. The black outer shell prevents white flashes while the frame loads.',
  "demo.docsD.embed.behThirdParty":
    "Target URLs must permit framing via X-Frame-Options and CSP frame-ancestors (use YouTube /embed/<id> URLs, not watch pages). Sandbox and permissions treat embedded origins as trusted content.",
  "demo.docsD.embed.exEagerTitle": "Eager loading with square inner corners",
  "demo.docsD.embed.exEagerWhy":
    'lazy={false} sets loading="eager" and iframeClassName="rounded-none" squares the inner frame, using local HTML so sandbox and referrer policy stay fixed.',
  "demo.docsD.embed.inhStandalone":
    "MediaEmbedProps is standalone; className merges on the outer 16:9 shell. sandbox, allow and referrerPolicy are fixed by the package and cannot be overridden.",
  "demo.docsD.embed.matNote":
    "Outer shell is a fixed-black rounded-card picture ground (bg-black, 1px border-line) across theme tiers; inner iframe radius subtracts the 1px border so corners align flush.",
  "demo.docsD.embed.propIframeClass":
    "Extra classes merged onto the inner iframe after its default full-size and border-compensated radius; pass rounded-none to remove inner rounding.",
  "demo.docsD.embed.propLazy":
    'Maps to native iframe loading="lazy" or "eager" — the browser schedules loading with no IntersectionObserver, and src is always bound from first render.',
  "demo.docsD.embed.propSrc":
    "Embeddable iframe page URL (player embed page or any iframe URL), always bound to src; changing it navigates the frame.",
  "demo.docsD.embed.propTitle":
    "Accessible iframe title attribute identifying the embedded content to assistive technology.",
  "demo.docsD.embed.relAudio": "Use for direct audio files (mp3, opus, wav) rather than provider iframe pages.",
  "demo.docsD.embed.relHtmlPreview":
    "Choose for rendering raw HTML snippets or generated markup inside a sandbox rather than external player URLs.",
  "demo.docsD.embed.relMonitor":
    "Adds status bars and control chrome around a feed when embedding needs surrounding session context.",
  "demo.docsD.embed.relVideo": "Use for direct .mp4/.webm files with family transport controls and fullscreen support.",
  "demo.docsD.embed.varFrame":
    "Styles only the inner iframe, overriding default full-bleed sizing and radius. Outer border, black well and overflow clipping stay on the wrapper.",
  "demo.docsD.embed.varLazy":
    "Default lazy loading defers frame fetch until near the viewport; lazy={false} loads immediately for above-the-fold embeds. src stays bound in both modes.",
  "demo.docsD.embed.varSandbox":
    "Fixed sandbox grants scripts, same-origin, presentation and popups; forms and top navigation stay blocked. Permissions allow autoplay, fullscreen, picture-in-picture and related media features.",
  "demo.docsD.embed.when":
    "Use MediaEmbed for third-party embeddable player pages (YouTube or bilibili embed URLs) in a sandboxed 16:9 frame with native lazy loading. For direct media files use VideoPlayer or AudioPlayer.",
  "demo.docsD.emptyMeta.behCachePrecedence":
    "CapChip expansion is managed by useCapExpand: collapsed shows the first engine badge and +N chip, expanding reveals the remaining engine badges. Missing cacheUrl hides only the cache link.",
  "demo.docsD.emptyMeta.behCacheUrl":
    "EnginesLine appends a cache link (cacheUrl + result.url, new tab) from CacheUrlProvider when set. It returns null early when engines, leading and trailing are all empty, even if score is set.",
  "demo.docsD.emptyMeta.behGroupHeader":
    "GroupHeader is controlled by collapsed and onToggle, rendering an h2 bare button with aria-expanded, icon, label, count and chevron. Hiding group rows below is the host's job.",
  "demo.docsD.emptyMeta.behSuggestions":
    'SuggestionsBox and Corrections render null for empty arrays. Clicking a chip calls onSearch(item.q) with the query string q, not the label; Corrections sets dir="auto" for RTL queries.',
  "demo.docsD.emptyMeta.behSuggestionsBox":
    "Paging buttons stay mounted with fixed sizes and toggle disabled at scroll ends (±2px threshold), so chips never shift. Arrows scroll the strip by 80% of visible width via animateScroll.",
  "demo.docsD.emptyMeta.exEnginesTitle": "Engine badges, +N cap and cache links",
  "demo.docsD.emptyMeta.exEnginesWhy":
    "Five engines collapse to one badge plus +3 inside a CacheUrlProvider, comparing default and compact cache links side by side; clicking CapChip expands the rest.",
  "demo.docsD.emptyMeta.exNoResultsTitle": "Deep empty page recovery states",
  "demo.docsD.emptyMeta.exNoResultsWhy":
    "Steps page 3 to page 2 to page 1 via callbacks: both buttons at 3+, Previous alone at 2, and the reload action at page 1 (clicking refresh reloads the document).",
  "demo.docsD.emptyMeta.matChips":
    "Corrections use warm CHIP_ACCENT_SOFT amber-tinted chips on bare buttons while engine metadata stays quiet in neutral CHIP_META badges.",
  "demo.docsD.emptyMeta.matFrag":
    "Shared surface and chip fragments from @hezhijie0327/zjdesign/styles, reused across NoResults, SuggestionsBox, Corrections and EnginesLine.",
  "demo.docsD.emptyMeta.matInfoBar":
    "CARD_FLAT is a flat bordered surface strip without diffuse light or shadow — a quieter notice than EmptyState when the sidebar infobox already answers the query.",
  "demo.docsD.emptyMeta.matSummary":
    "Material weight follows search semantics: open EmptyState for true empty pages, quiet CARD_FLAT when infobox answers, accent-soft chips for spelling fixes and small meta badges for engines.",
  "demo.docsD.emptyMeta.propHasInfobox":
    "Whether a sidebar infobox is present. Affects only pageno === 1, switching from full EmptyState to a compact CARD_FLAT notice; ignored on later pages.",
  "demo.docsD.emptyMeta.propOnFirstPage":
    "Jump-to-first-page action rendered as an outline button only when pageno > 2. At page 2, Previous page alone suffices.",
  "demo.docsD.emptyMeta.propOnPrev":
    "Previous-page action rendered as the primary button on pages greater than 1. On page 1 the refresh button reloads the browser instead.",
  "demo.docsD.emptyMeta.propPageno":
    "Current 1-based result page number; pageno === 1 selects the first-page branch and larger values the empty later-page recovery branch.",
  "demo.docsD.emptyMeta.relCards": "Result card templates rendered around these empty states and group headers.",
  "demo.docsD.emptyMeta.relFlow": "Parent search feed that mounts NoResults, GroupHeader and EnginesLine.",
  "demo.docsD.emptyMeta.relRow": "Result rows whose footers place EnginesLine attribution and cache links.",
  "demo.docsD.emptyMeta.relSidebar": "Sidebar surfaces whose infobox presence drives the hasInfobox prop on NoResults.",
  "demo.docsD.emptyMeta.typesBundle":
    "All components on this route plus CacheUrlProvider import from @hezhijie0327/zjdesign/results. Sibling inline prop signatures are listed verbatim in the Types section below.",
  "demo.docsD.emptyMeta.varEngines":
    "Leads with optional score badge and the first engine badge, folding the rest into a +N CapChip. Supports leading/trailing nodes and default, compact (single-line) or swipe layout.",
  "demo.docsD.emptyMeta.varNoResultsFirst":
    "With no infobox on page 1, renders EmptyState with SearchX icon, sorry/no-results copy and a primary refresh button calling window.location.reload(). onPrev is unused here.",
  "demo.docsD.emptyMeta.varNoResultsInfobox":
    "On page 1 with infobox, renders only a quiet CARD_FLAT strip with an accent Info icon and no_web_results text — no EmptyState and no refresh button.",
  "demo.docsD.emptyMeta.varNoResultsLater":
    "Pages above 1 show EmptyState with Previous (when onPrev) and Back to first page (when pageno > 2 and onFirstPage). Without usable callbacks no action button renders.",
  "demo.docsD.emptyMeta.when":
    "Results-page helper bundle: NoResults (empty pages), GroupHeader, SuggestionsBox, Corrections and EnginesLine with CacheUrlProvider. Main props table covers NoResults; sibling signatures appear in Types.",
  "demo.docsD.engine.behFenceCustom":
    "Without custom code/pre overrides, open code fences render CodeCard with highlight={false} in the exact closed .code-card shell, showing plain text immediately while highlighter preloads.",
  "demo.docsD.engine.behMathFreeze":
    "Anti-stutter freeze has two separate layers (no module-level parse-tree cache and no cached element tree): (1) Per-instance segmentation cache — useIncrementalBlocks(content, settled) in src/markdown/blockCache.ts creates ONE StreamBlockCache per mounted streaming surface in a useRef (createStreamBlockCache is not a module-level singleton). It is an append-only line state machine scanning only newly completed lines since scanPos (O(delta) chars rather than full-document remarkParse per tick) and stores frozen blocks as raw markdown slices plus character startOffset ({ raw, startOffset }), whose values never change once frozen at confirmed top-level boundaries; on settled it reconciles once against exact remark splitBlocks. (2) Render skip — MemoMarkdownBlock in StreamingMarkdown.tsx is a React memo wrapper around a plain function returning <Markdown>{raw}</Markdown> with NO useMemo inside it and no cached element tree. React's default shallow props comparison skips re-rendering a frozen block when raw (and className/components/normalize) props are unchanged, and key={block.startOffset} keeps its mounted identity so React reuses the rendered Markdown (itself also memo()) without re-parsing.",
  "demo.docsD.engine.behReduced":
    "useStreamReveal enables buffering only when unsettled, preset is not realtime and useMotionAllowed() is true; reduced motion or disabled MotionProvider returns the full text immediately.",
  "demo.docsD.engine.behTailClasses":
    "Prose tails carry zjs-stream-tail and zj-streaming-tail classes and paint a caret on the last text element's ::after; open code/math branches render an explicit .zjs-inline-caret span below. Both hide on print.",
  "demo.docsD.engine.exOpenFenceTitle": "Immediate open code fence preview",
  "demo.docsD.engine.exOpenFenceWhy":
    "Passing settled={false} to StreamingBlocks routes the unclosed ts fence to openTailView's code branch, rendering plain code inside CodeCard with a single tail caret.",
  "demo.docsD.engine.exRealtimeTitle": "Realtime smoothing preset",
  "demo.docsD.engine.exRealtimeWhy":
    'smoothing="realtime" skips jitter buffering so text appears verbatim on arrival, while the tail caret stays visible because settled is omitted (false).',
  "demo.docsD.engine.inhStandalone":
    "Both props interfaces are standalone with no ref forwarding or rest spread. className merges on StreamingBlocks' outer wrapper div (StreamingMarkdown forwards it there).",
  "demo.docsD.engine.propComponents":
    "Tag component overrides forwarded to each frozen block and open-tail renderer. Supplying code or pre also switches open fences to customCode reconciliation.",
  "demo.docsD.engine.propContent":
    "Full cumulative markdown prefix. StreamingMarkdown applies jitter-buffer smoothing to it; StreamingBlocks treats it as already-revealed text directly.",
  "demo.docsD.engine.propNormalize":
    "Normalizes model emphasis outside code in each block. Set false to render source markdown verbatim without emphasis cleanup.",
  "demo.docsD.engine.propSettled":
    "Marks the stream complete. StreamingMarkdown bypasses buffering immediately; StreamingBlocks switches to settled blocks once smooth text equals content.",
  "demo.docsD.engine.propSmoothing":
    "Reveal pacing preset — balanced (80ms target window), silky (96ms softer window) or realtime (0ms lag) — forwarded to useStreamReveal.",
  "demo.docsD.engine.relIslands": "CodeCard and diagram islands used inside blocks and open code fence shells.",
  "demo.docsD.engine.relMarkdown":
    "Use for settled, non-streaming markdown content without reveal buffering or tail carets.",
  "demo.docsD.engine.relStreamdown":
    "Preset over StreamingMarkdown with normalize locked on, intended for AI answer bubbles.",
  "demo.docsD.engine.typeProps":
    "StreamingMarkdownProps, StreamingBlocksProps and SmoothPreset export from @hezhijie0327/zjdesign/markdown. StreamingBlocksProps drops smoothing and adds showCaret.",
  "demo.docsD.engine.varBalanced":
    "Default preset spreading character release over an 80ms target window with a hard 120ms maxLagMs cap and 16ms tick interval, accelerating as lag approaches the deadline.",
  "demo.docsD.engine.varBlocks":
    "Takes an already-revealed prefix without running useStreamReveal, for hosts with their own smoothing pipeline or direct block-tree inspection.",
  "demo.docsD.engine.varCaret":
    "Caret renders only when (showCaret ?? !settled) && !settled, so settled={true} always suppresses it regardless of showCaret.",
  "demo.docsD.engine.varCustomCode":
    "Custom code or pre mappings keep open fences on MemoMarkdownBlock with synthesized closed fence text so the same component reconciles in place without remounting or Shiki downloads.",
  "demo.docsD.engine.when":
    "Two-layer LLM stream engine behind Streamdown: StreamingMarkdown smooths wire text via useStreamReveal, then StreamingBlocks freezes blocks and renders the open tail. Use StreamingBlocks alone only when text is already smoothed.",
  "demo.docsD.entity.behAlignLeft":
    'With align="start", chips, attributes, stats and actions rows drop justify-center and align to inline-start; bio, chips and attributes keep their mt-3 spacing and stats/actions keep mt-4.',
  "demo.docsD.entity.behAvatarMd":
    'Uses Avatar size="md" without center mode\'s large ring, falling back to name initials, custom icon or UserRound glyph when src is absent or fails.',
  "demo.docsD.entity.behTruncate":
    "In start alignment the h3 name truncates to one line with ellipsis inside a min-w-0 flex-1 column, keeping long organization or repo names from widening the header.",
  "demo.docsD.entity.exCompareTitle": "Centered profile vs start-aligned entity",
  "demo.docsD.entity.exCompareWhy":
    'Identical name, headline and bio render side by side with default align omitted on the left and align="start" on the right to isolate layout differences.',
  "demo.docsD.entity.exStartTitle": 'Entity header with align="start"',
  "demo.docsD.entity.exStartWhy":
    'ProfileCard with align="start" and chips forms an entity header: horizontal size="md" avatar and name block above left-aligned bio and compact tags.',
  "demo.docsD.entity.inhBoundary":
    'EntityCard was removed as a package export and is blocked by convergence tests. Migrate old usages mechanically to ProfileCard with align="start" and the same props.',
  "demo.docsD.entity.inhProps":
    "Use ProfileCard and ProfileCardProps from the main entry. All shared ProfileCard props — name, avatar, headline, bio, chips, attributes, stats, actions and className — work unchanged.",
  "demo.docsD.entity.propAlign":
    'Switches layout anatomy: "start" renders the horizontal entity header used on this route, while "center" renders the classic centered personal card.',
  "demo.docsD.entity.relAuthor": "Choose for byline attribution emphasizing role and follow relationship.",
  "demo.docsD.entity.relProfile": "Full ProfileCardProps reference with all props, defaults and shared examples.",
  "demo.docsD.entity.relTag": "Each entry in chips renders as a compact xs Tag below the bio.",
  "demo.docsD.entity.varChips":
    "chips auto-wraps each item in an xs Tag, while attributes renders a custom node slot. Both can coexist below bio and align to start.",
  "demo.docsD.entity.varFullApi":
    "Beyond align, all props and behaviors are standard ProfileCardProps — see the ProfileCard route for full reference instead of a separate entity API.",
  "demo.docsD.entity.varStart":
    'Horizontal flex header with a size="md" Avatar and truncating name/role block on a p-5 text-start CARD surface.',
  "demo.docsD.entity.when":
    'Entity headers (organizations, repos, topics) use ProfileCard with align="start": horizontal avatar and truncated name block above bio and tags. The old EntityCard name is retired; classic personal cards use default align="center".',
  "demo.docsD.eventCard.behA11y":
    'Interactive cards get role="button" on an article. Avoid placing nested buttons or links inside description or meta, which would create nested interactive targets.',
  "demo.docsD.eventCard.behDisc":
    "The date disc holds real text (day and month) exposed to assistive technology, with ring graphics painted behind a relative z-10 content layer.",
  "demo.docsD.eventCard.behKeys":
    "With onClick, Enter or Space on the focused card prevents default scrolling and calls onClick, matching native button keyboard behavior.",
  "demo.docsD.eventCard.exInteractiveTitle": "Interactive card with keyboard activation",
  "demo.docsD.eventCard.exInteractiveWhy":
    'Supplying onClick adds role="button", tabIndex 0 and keyboard support, with a live counter below showing callback invocations.',
  "demo.docsD.eventCard.exPassiveTitle": "Passive cards without click handlers",
  "demo.docsD.eventCard.exPassiveWhy":
    "Without onClick cards render as plain articles without button role or lift. Omitted description and meta rows leave no empty spacing.",
  "demo.docsD.eventCard.inhStandalone":
    "EventCardProps is standalone; className merges on the root article. No DOM rest spread or href prop — call router navigation inside onClick for page links.",
  "demo.docsD.eventCard.matFrag":
    "Card, title and meta fragments from @hezhijie0327/zjdesign/styles; the date disc additionally uses the token paper-postmark CSS class.",
  "demo.docsD.eventCard.matInteractive":
    "CARD_HOVER_LIFT composes CARD with hover lift physics, enabled only for clickable cards and suppressed by reduced-motion or motion-off while keeping paper optics.",
  "demo.docsD.eventCard.matPassive":
    "Passive cards use static CARD (bg-surface paper-optics, border-line, shadow-card) and CARD_TITLE typography without hover lift.",
  "demo.docsD.eventCard.matSummary":
    "Passive cards sit still on CARD paper; only cards given an onClick handler receive CARD_HOVER_LIFT hover pickup, matching their interactive role.",
  "demo.docsD.eventCard.propDay":
    "Main date figure rendered in bold serif inside the postmark disc; also readable by screen readers as part of the disc text.",
  "demo.docsD.eventCard.propDescription":
    "Muted summary line below the title, clamped to two lines so longer summaries keep card heights aligned in grids.",
  "demo.docsD.eventCard.propMeta":
    "Optional wrapping meta row in META styling for time, venue or small chips below description.",
  "demo.docsD.eventCard.propMonth":
    "Small uppercase mono label beneath day inside the disc (e.g. DEC or localized short month); omitted when absent.",
  "demo.docsD.eventCard.propOnClick":
    'Enables the full interactive mode — role="button", tabIndex 0, Enter/Space handling and hover lift — and receives clicks with no event argument.',
  "demo.docsD.eventCard.propTitle":
    "Event heading in CARD_TITLE typography, truncated to a single line with ellipsis when long.",
  "demo.docsD.eventCard.relAgenda":
    "For multi-slot day schedules with time gutters and past/active states rather than single events.",
  "demo.docsD.eventCard.relModal": "Open inside onClick to show full event details and registration actions.",
  "demo.docsD.eventCard.relWeather": "Another passive scene card sharing the same CARD paper grounding.",
  "demo.docsD.eventCard.varInteractive":
    "Root uses CARD_HOVER_LIFT and cursor-pointer with button role and keyboard activation for whole-card navigation or detail opening.",
  "demo.docsD.eventCard.varMinimal":
    "Only day and title are required; omitting month, description or meta cleanly skips those nodes.",
  "demo.docsD.eventCard.varPassive":
    "Root stays a static article on CARD with no button role, tabIndex or hover lift for pure schedule display.",
  "demo.docsD.eventCard.when":
    "Use EventCard for calendar events or release dates shown with a postmark date disc, truncated title and two-line summary. Pass onClick only when the whole card acts as a button; omit it for passive displays.",
  "demo.docsD.export.behCopyHook":
    "Copy resolves CopyValue via CopyButton: functions are awaited before clipboard writeText. markdown wins over markdownUrl via ?? even when markdown is an empty string.",
  "demo.docsD.export.behNoMountFetch":
    "Neither markdownUrl fetching nor printing happens on mount — the fetch runs inside a lazy value function on copy click and printing runs in PrintButton's click handler.",
  "demo.docsD.export.behPrint":
    'Inner PrintButton uses its default sourceSelector: [data-print-source] for paper="a4" and [data-print-deck] for paper="deck", since ExportActions exposes no selector prop.',
  "demo.docsD.export.exInlineTitle": "Inline Markdown without network fetch",
  "demo.docsD.export.exInlineWhy":
    "markdown supplies in-memory content directly, working offline or for unlocked content with no disk file, while title sets the print heading and filename.",
  "demo.docsD.export.exUrlTitle": "Lazy markdownUrl fetch and label overrides",
  "demo.docsD.export.exUrlWhy":
    "Omitting markdown fetches markdownUrl on click and checks resp.ok; copyLabel and print label overrides customize accessible names without fetching on mount.",
  "demo.docsD.export.inhStandalone":
    "ExportActionsProps is standalone; className merges on the outer TOOLBAR glass capsule (rounded-full, print-hide, shrink-0). Extra DOM props are not spread.",
  "demo.docsD.export.matNote":
    "The cluster sits in one shared glass TOOLBAR capsule (GLASS with glass-sheen) separated by a TOOLBAR_DIVIDER hairline, holding icon CopyButton and PrintButton chrome above content.",
  "demo.docsD.export.propLabels":
    "Label overrides: copyLabel sets CopyButton's accessible label (default t('post.copyMarkdown')), while printLabel, printCloseLabel and printHint forward to PrintButton label, closeLabel and hint.",
  "demo.docsD.export.propMarkdown":
    "Markdown string or lazy getter function returning string or Promise<string>, copied on demand. Takes precedence over markdownUrl whenever non-nullish.",
  "demo.docsD.export.propMarkdownUrl":
    "Markdown endpoint URL (typically <slug>/index.md) fetched on copy click. Non-OK responses throw an Error with the status code so CopyButton shows failure feedback.",
  "demo.docsD.export.propPaperWordmark":
    'Forwarded to PrintButton: paper selects "a4" (default) or "deck" print layout, and wordmark toggles the brand line above printed content.',
  "demo.docsD.export.propTitleBrand":
    "Forwarded to PrintButton: title (required) is the printed heading and PDF filename base; brand sets the wordmark text and lowercase filename prefix.",
  "demo.docsD.export.relCopy": "Underlying copy primitive with async CopyValue resolution and copied feedback states.",
  "demo.docsD.export.relDossier":
    "Its actions slot is a natural host for this glass TOOLBAR capsule, and already hides it on print.",
  "demo.docsD.export.relPrint":
    "Use PrintButton directly when printing alone is needed with full selector and preview control.",
  "demo.docsD.export.varChrome":
    "Both the TOOLBAR root and CopyButton carry print-hide so export controls stay off paper. PrintButton's title always receives ExportActions' title prop.",
  "demo.docsD.export.varMarkdownProp":
    'Uses markdown via nullish coalescing (markdown ?? lazyFetch): even markdown="" wins and skips fetching markdownUrl. Pass a function to defer serialization to click time.',
  "demo.docsD.export.varUrlProp":
    "When markdown is nullish, copy fetches markdownUrl and rejects on non-2xx rather than copying an error page. Omitting both fetches an empty URL and fails — supply one source.",
  "demo.docsD.export.when":
    "Use ExportActions in article or dossier headers for paired Markdown copy and print actions in one glass TOOLBAR capsule. Supply markdown (string or async getter) or markdownUrl; hide all controls from paper output.",
  "demo.docsD.field.behFocus":
    "Label clicks ignore clicks on interactive elements (buttons, links, inputs) and fall back to focusing the first enabled input, textarea or contenteditable inside the control box — non-input widgets like Select need their own id or aria-label.",
  "demo.docsD.field.behNativeLabel":
    "The label and control box are siblings, not nested, so controls with their own label (like Checkbox) never create nested labels. Native htmlFor handles native focus; onClick supplements contenteditable and missing htmlFor.",
  "demo.docsD.field.exErrorTitle": "Required label, error over hint and invalid input",
  "demo.docsD.field.exErrorWhy":
    'Passing error replaces hint visually with role="alert" text; the child Input carries invalid and a matching id itself because Field does not inject either.',
  "demo.docsD.field.exHorizTitle": "Horizontal label track and affixed input",
  "demo.docsD.field.exHorizWhy":
    "horizontal stacks on narrow screens and uses a 10rem label column from sm up; Input's span shell stretches full width via the control box rule.",
  "demo.docsD.field.inhStandalone":
    "FieldProps is standalone; className merges on the outer wrapper div only. Children render verbatim without cloneElement, so id, invalid, aria-describedby and ref go on the child directly.",
  "demo.docsD.field.propChildren":
    "Control node rendered inside a min-w-0 box whose rule also stretches direct span children (like Input's shell) to full width; hint or error renders below it.",
  "demo.docsD.field.propError":
    'Error message in danger color with role="alert" replacing hint when truthy. Announced by screen readers, but does not set aria-invalid on the control for you.',
  "demo.docsD.field.propHint":
    "Muted helper text below the control when error is absent. Purely visual — wire aria-describedby on the control yourself if it should be read on focus.",
  "demo.docsD.field.propHorizontal":
    "Places label and control in a 10rem + fluid grid from sm up while staying stacked below sm, suiting settings forms and filter bars.",
  "demo.docsD.field.propHtmlFor":
    "Native label htmlFor targeting the child control's id. When omitted (or child is contenteditable), label clicks explicitly focus the first matching field inside the control box.",
  "demo.docsD.field.propLabel":
    "Label content inside a w-fit cursor-pointer label element; concise plain text keeps accessible naming and click targeting clean.",
  "demo.docsD.field.propRequired":
    "Shows an aria-hidden danger asterisk beside the label. Purely visual: pass native required or aria-required to the control itself for validation and AT.",
  "demo.docsD.field.relCombobox":
    "Pass its id prop to htmlFor to link the visible Field label with the combobox input.",
  "demo.docsD.field.relInput":
    "Single-line native input whose span shell stretches cleanly inside Field's control box.",
  "demo.docsD.field.relSettings":
    "Use SettingRow for preference rows with left description and right Switch instead of form labels.",
  "demo.docsD.field.relTextarea": "Multiline plain-text control that already fills field width on its own root.",
  "demo.docsD.field.varError":
    'Replaces hint with danger role="alert" copy. Add invalid and matching aria-describedby on the child control yourself for full error semantics.',
  "demo.docsD.field.varHorizontal":
    "Below sm labels stay above controls at full control width; from sm up the label occupies a fixed 10rem column beside the control and its hint or error.",
  "demo.docsD.field.varRequired":
    "Appends a decorative asterisk in danger color without adding HTML required validation or ARIA attributes to the child.",
  "demo.docsD.field.varVertical":
    "Stacks label, control and hint/error vertically with consistent 6px (gap-1.5) spacing, the default form field rhythm.",
  "demo.docsD.field.when":
    "Use Field to give form controls a consistent label, hint/error line and click-to-focus behavior in vertical or sm-up horizontal layouts. For preference rows pairing description with a Switch, choose SettingRow.",
  "demo.docsD.guide.behKeys":
    "React keys derive from label plus occurrence count via a fresh Map each render (string steps use their text, node steps use step-index), keeping keys unique even with duplicate labels while numbering stays 1-based.",
  "demo.docsD.guide.behOrdered":
    "Steps render as an ordered list (ol/li) because sequence matters. Decorative mono numbers are aria-hidden so screen readers announce list position without reading numbers twice.",
  "demo.docsD.guide.exDupTitle": "Duplicate step labels handled safely",
  "demo.docsD.guide.exDupWhy":
    'Two identical "Review changes" strings receive distinct #2/#3 keys via the occurrence counter and render in order from 01 to 04 with no duplicate-key warning.',
  "demo.docsD.guide.exMinimalTitle": "Compact leadless guide card",
  "demo.docsD.guide.exMinimalWhy":
    'Omitting lead skips the intro paragraph and className="p-4" overrides default p-6 through cn() while keeping PAPER_CARD cotton optics.',
  "demo.docsD.guide.inhStandalone":
    "GuideCardProps is standalone; className merges on the root article on top of PAPER_CARD and p-6 (pass p-4 or p-5 for tighter padding). No ref forwarding or rest spread.",
  "demo.docsD.guide.matFrag":
    "Cotton card and title fragments from @hezhijie0327/zjdesign/styles; paper-optics diffuse lighting is already built into PAPER_CARD.",
  "demo.docsD.guide.matSteps":
    "CARD_TITLE heading, muted text-control lead and text-sm ink rows with accent mono numerals form a quiet hierarchy without callout fills, accent bars or glass.",
  "demo.docsD.guide.matSummary":
    "Uses warm cotton PAPER_CARD (bg-paper, paper-optics, shadow-card) rather than ivory surface CARD, distinguishing an instruction sheet on the desk from dashboard widgets, with whitespace instead of row dividers.",
  "demo.docsD.guide.propLead":
    "Optional muted intro paragraph between the title and the step list; skipped when empty or omitted.",
  "demo.docsD.guide.propSteps":
    "Ordered step nodes in an ol with baseline-aligned accent numbers. Passing an empty array still renders an empty ol.",
  "demo.docsD.guide.propTitle": "Guide heading rendered in an h3 with the shared CARD_TITLE typography fragment.",
  "demo.docsD.guide.relAgenda": "Choose when steps happen at clock times and need past or active state highlights.",
  "demo.docsD.guide.relPaperSheet": "Physical stationery sheet surface with tape and ruled options for larger notes.",
  "demo.docsD.guide.relSteps": "Interactive multi-stage wizard or progress indicator rather than a static how-to list.",
  "demo.docsD.guide.relTag": "Compose inline small tags inside a step ReactNode to mark difficulty or category.",
  "demo.docsD.guide.varDefault":
    "Combines required title and steps on padded cotton paper with an optional lead and hairline-free step spacing (space-y-2.5).",
  "demo.docsD.guide.varDuplicates":
    "Repeated string labels get occurrence suffixes in their keys so every step renders without React key collisions; node steps fall back to index-based labels.",
  "demo.docsD.guide.varNumbers":
    "Generates two-digit padded numbers (01, 02…) automatically in aria-hidden accent mono text — keep numbers out of step strings to avoid duplicates.",
  "demo.docsD.guide.when":
    "Use GuideCard for short ordered instructions — quick starts, checklists or troubleshooting steps — on a clean cotton sheet without times or progress states. For timed programs use AgendaCard and for live wizard progress use Steps.",
  "demo.docsD.imgFail.behAria":
    'Failure tile adapts ARIA to alt: non-empty alt gives role="img" and aria-label={alt} on the span, while empty alt sets aria-hidden. Default ImageOff icon is decorative so labels never double-announce.',
  "demo.docsD.imgFail.behChained":
    "Native handlers chain internal state before caller callbacks: onLoad marks loaded and clears grace clock then calls onLoad(event); onError marks failed then calls onError(event).",
  "demo.docsD.imgFail.behDelegate":
    "For non-React HTML (Prose or deck islands), ./media also exports delegateImgFallback for existing DOM images and the standalone FailedImage primitive. In React trees use Image instead of inline onerror scripts.",
  "demo.docsD.imgFail.behFadeSlot":
    "With default fade=true the live image stays opacity-0 until load, which hides pixels without sizing the box — give explicit dimensions via className or width/height attributes to prevent a 0-size pre-load box.",
  "demo.docsD.imgFail.exCaptionHideTitle": "Alt caption on failure vs hideOnError",
  "demo.docsD.imgFail.exCaptionHideWhy":
    'Left tile shows alt below the glyph inside a role="img" span (caption=true); right tile returns null (hideOnError), leaving one data-media-failed node.',
  "demo.docsD.imgFail.exCustomFailTitle": "Custom fallback glyph and slot classes",
  "demo.docsD.imgFail.exCustomFailWhy":
    "Empty src enters failure state immediately with zero network requests, demonstrating a custom fallback glyph and fallbackClassName sizing without waiting for timeouts.",
  "demo.docsD.imgFail.inhNative":
    "Extends img attributes omitting src, onLoad and onError (re-declared with typed handlers). width, srcSet, style and data-* spread onto live img only; failed span gets no rest spread. className styles only the live img.",
  "demo.docsD.imgFail.inhRef":
    "Ref is composed via mergedRef (callback or RefObject) with internal load tracking and cleanup — Image is a plain function component taking ref prop. Pass className for live img and fallbackClassName for the failed tile.",
  "demo.docsD.imgFail.matFragNote":
    "Shared token-driven failed-media surface fragment from @hezhijie0327/zjdesign/styles, used by both Image's failure slot and FailedImage.",
  "demo.docsD.imgFail.matNote":
    "Failure slots use MEDIA_FAILED token surface plus fallbackClassName — an opaque paper/surface tile instead of a broken browser icon. Live images use object-fit and dur-base opacity transitions.",
  "demo.docsD.imgFail.propCaption":
    "When true and alt is non-empty, prints alt below the glyph inside the failed tile — helpful on article figures so readers know which image failed.",
  "demo.docsD.imgFail.propEager":
    'Maps loading to eager or lazy (default lazy) and decoding to async; explicit loading prop overrides eager. Add fetchPriority="high" via native rest props for LCP heroes.',
  "demo.docsD.imgFail.propFade":
    "Fades the live image from opacity-0 to opacity-100 with dur-base transition once loaded. Set false to show progressively decoded pixels immediately.",
  "demo.docsD.imgFail.propFallback":
    "Custom node rendered inside the failure tile instead of the default 16px aria-hidden ImageOff glyph (pass your own aria-hidden decorative icon).",
  "demo.docsD.imgFail.propFallbackClass":
    "Classes merged onto the failed tile span. Mirror the same width, height and aspect classes used on the live img so swapping to fallback never shifts layout.",
  "demo.docsD.imgFail.propFit":
    "Chooses object-cover (default) or object-contain on the live image for filling or fitting inside its slot.",
  "demo.docsD.imgFail.propGrace":
    "Optional timeout in ms for hung requests. Arms only once a request starts (loadstart, in-flight currentSrc or cached load) and never for untouched lazy offscreen images; omit for no timeout.",
  "demo.docsD.imgFail.propHideOnError":
    "Returns null on failure instead of rendering the MEDIA_FAILED tile. Use when surrounding layout already preserves the slot.",
  "demo.docsD.imgFail.propLoading":
    "Explicit native loading value (\"eager\" or \"lazy\") taking precedence over eager in loading ?? (eager ? 'eager' : 'lazy').",
  "demo.docsD.imgFail.propSrc":
    "Optional image URL. Undefined or empty string renders failure immediately; changing src resets failure state synchronously during render so a new URL never sticks on the old error tile.",
  "demo.docsD.imgFail.relFailedImage": "Standalone failure tile primitive for static or already-known failure states.",
  "demo.docsD.imgFail.relImgMedia": "Square media tile wrapping Image with built-in failure slot geometry.",
  "demo.docsD.imgFail.relLightbox": "Gallery viewing and zoom controls to pair with healthy image figures.",
  "demo.docsD.imgFail.relProgressive":
    "Two-stage thumbnail-to-full loader that builds on Image and its failure pipeline.",
  "demo.docsD.imgFail.varCustomFail":
    "Customizes the failure body: fallback replaces the default glyph, and caption adds the alt string below it when alt is non-empty.",
  "demo.docsD.imgFail.varDefaultFail":
    "Renders MEDIA_FAILED tile with a size-4 ImageOff glyph on load error or initial empty src (seeded failed without fetching).",
  "demo.docsD.imgFail.varFade":
    "Controls live image presentation: fit sets object-fit, fade gates pre-load opacity and eager/loading pick native fetch priority timing.",
  "demo.docsD.imgFail.varHide":
    "Removes failure from the DOM entirely (returns null). Caller is responsible for preserving the layout box to avoid reflow.",
  "demo.docsD.imgFail.when":
    "Use Image from the main entry for load-aware images with an automatic failure tile (tuned via fallback, fallbackClassName, caption). FailedImage in ./media renders a standalone failure tile; FallbackImage is retired.",
  "demo.docsD.input.behControlled":
    "Adds no internal state: use value with onChange for controlled inputs or defaultValue alone for uncontrolled. Controlled value without onChange or readOnly triggers React's warning.",
  "demo.docsD.input.behFocus":
    "Focus ring and accent border render on the outer shell via focus-within; focus-within:hover:border-accent ensures the accent focus border wins over neutral hover.",
  "demo.docsD.input.behReadOnly":
    "Prefix and suffix are plain muted span wrappers without pointer-event blocking. Keep decorative icons aria-hidden and give interactive suffix actions clear labels.",
  "demo.docsD.input.exAffixTitle": "Domain affixes and icon prefix",
  "demo.docsD.input.exAffixWhy":
    "prefix and suffix sit on the same baseline inside the focus-within shell; w-full on className stretches the shell while size-4 icons inherit muted ink.",
  "demo.docsD.input.exMonoTitle": "Monospace uppercase code field",
  "demo.docsD.input.exMonoWhy":
    "inputClassName styles only the inner input with mono font and tracking while className sizes the shell; maxLength and inputMode pass natively.",
  "demo.docsD.input.exStateTitle": "Live invalid state and readOnly field",
  "demo.docsD.input.exStateWhy":
    "Derives invalid from host state to apply danger styling and aria-invalid, pairing with external error text; the second field shows readOnly text selection.",
  "demo.docsD.input.inhClass":
    "className merges on the outer span INPUT shell (pass w-full to fill columns); inputClassName merges on the inner input. Typed text inherits shell font styling.",
  "demo.docsD.input.inhNative":
    "Extends InputHTMLAttributes omitting prefix and suffix. Other native props — name, value, defaultValue, type, placeholder, autoComplete, required, aria-* and data-* — spread onto the inner input.",
  "demo.docsD.input.inhRef":
    "forwardRef points ref directly at the inner native input rather than the span shell, so ref.current.focus() and selection APIs work.",
  "demo.docsD.input.inhType":
    'No default type prop is forced — native input defaults to text unless you pass type="email", "password", "search" or similar. For dedicated search use SearchBox.',
  "demo.docsD.input.matFocus":
    "INPUT_FOCUS_WITHIN merges only when invalid is falsy so neutral accent focus rings never mix with the danger focus treatment from INPUT_INVALID.",
  "demo.docsD.input.matFrag":
    "Field fragments from @hezhijie0327/zjdesign/styles. Prefer Input props for standard forms and reuse these fragments only when composing custom field shells.",
  "demo.docsD.input.matShell":
    "INPUT provides field-optics recess, rounded-field corners, border and color transitions, plus pointer-event blocking and dimming when disabled — transitioning colors only.",
  "demo.docsD.input.matSummary":
    "A recessed paper field (field-optics, bg-surface) rather than glass or a raised card. Amber focus rings light up on the outer shell on focus-within while labels and reading text sit outside.",
  "demo.docsD.input.propInputClass":
    "Classes merged onto the inner native input only, for text alignment, monospace tracking or casing without changing shell padding or width.",
  "demo.docsD.input.propInvalid":
    "Applies INPUT_INVALID danger borders and focus ring and sets aria-invalid on the inner input when truthy. Pair with Field error or external text for the message.",
  "demo.docsD.input.propPrefix":
    "Leading adornment inside the shell before the input (icon, @, currency). Rendered muted and shrink-0 so the input keeps flex-1 min-w-0.",
  "demo.docsD.input.propSuffix":
    "Trailing adornment after the input (unit, domain suffix or small action), sharing the focus-within shell and muted slot styling.",
  "demo.docsD.input.relCombobox": "Choose when typed text should also filter a dropdown option list.",
  "demo.docsD.input.relField": "Wrap to add a visible label, required marker and hint or error messaging linked by id.",
  "demo.docsD.input.relSearch": "Use for search inputs needing TipTap editing, suggestions or shortcut hints.",
  "demo.docsD.input.relTextarea": "Multiline counterpart sharing the same INPUT field-optics material.",
  "demo.docsD.input.varAffix":
    "Renders muted leading and trailing slots on the text baseline, suited for @ handles, URL origins or measurement units.",
  "demo.docsD.input.varBasic":
    "Plain h-10 field-optics shell around a native input; supply Field label or aria-label for an accessible name.",
  "demo.docsD.input.varDisabled":
    "disabled blocks pointer events and dims the whole shell while disabling the input; readOnly keeps text selectable and copyable without editing.",
  "demo.docsD.input.varInvalid":
    "Switches the shell to danger border and focus ring with aria-invalid; error border takes precedence over neutral hover.",
  "demo.docsD.input.when":
    "Use Input for single-line form values — names, emails, domains or keys — needing the recessed INPUT skin on a native input with browser autofill and form semantics. Chat, search-suggestion and rich-text fields use Composer, SearchBox or TipTapEditor.",
  "demo.docsD.islands.behGeometry":
    "Plain and highlighted states share identical .code-card shell, header and mono body geometry so Shiki never jumps layout. HTML uses a 240-entry cache and themes cross-fade via CSS vars.",
  "demo.docsD.islands.behHighlighter":
    "Subscribes to the shared highlighter store via useSyncExternalStore and preloads createCodeHighlighter() in an effect for supported languages even when highlight={false}, rendering plain pre/code until ready.",
  "demo.docsD.islands.behMermaidGeo":
    "MermaidBlock lazy-loads mermaid on a paper card with floating TOOLBAR glass actions (or paper header + Collapse when fullFeatured); keeps last SVG while re-rendering, falls back to CodeCard on error and supports lightbox galleries. GeoBlock renders geojson/topojson to local SVG with bundled land unless -nobasemap — no tile requests.",
  "demo.docsD.islands.behPeer":
    "mermaid and three are optional peer dependencies loaded lazily via dynamic import — bundles without those blocks pay zero bytes for them. GeoBlock projects locally without a map tile runtime.",
  "demo.docsD.islands.behPlantStl":
    "PlantUmlBlock gates external server image behind near-viewport useInView with skeleton and CodeCard fallback on error. StlBlock validates ASCII STL before WebGL, falls back to CodeCard on failure, pauses offscreen rAF and stays static with motion off.",
  "demo.docsD.islands.exReadOnlyTitle": "Filename label without highlight or copy",
  "demo.docsD.islands.exReadOnlyWhy":
    "Shows filename in place of the language tag, pins plain text via highlight={false} and removes the header CopyButton with noCopy.",
  "demo.docsD.islands.exWrapTitle": "Soft wrap on plain text language",
  "demo.docsD.islands.exWrapWhy":
    'lang="text" is excluded from Shiki support so lines never tokenize, and wrap enables whitespace-pre-wrap plus wrap-anywhere with hidden horizontal overflow.',
  "demo.docsD.islands.inhStandalone":
    "CodeCardProps is standalone; className merges on the outer .code-card div, which has default my-3 margins (override with my-0 in tight stacks). No rest spread or ref forwarding.",
  "demo.docsD.islands.propCode":
    "Source text rendered verbatim as plain text or highlighted through Shiki using the normalized lang mapping.",
  "demo.docsD.islands.propFilename":
    "Header label overriding the default language label (lowercased lang or text), rendered in a truncating span with title tooltip.",
  "demo.docsD.islands.propHighlight":
    "Enables Shiki token HTML once language is supported and the shared highlighter is ready; false pins plain <pre><code> rendering even after preload.",
  "demo.docsD.islands.propLang":
    "Fence language tag (lowercased). Highlighting runs only for supported CODE_LANGS other than text or empty; unknown languages stay plain with their tag shown.",
  "demo.docsD.islands.propNoCopy":
    "Omits the header CopyButton (which otherwise copies code with localized copy labels) for read-only quotations.",
  "demo.docsD.islands.propWrap":
    "Soft-wraps long lines inside the card instead of horizontal scrolling — applies to both plain pre and highlighted line markup.",
  "demo.docsD.islands.relEngine":
    "Streaming block engine that renders open code fences through CodeCard with highlight={false}.",
  "demo.docsD.islands.relHighlighter": "Language support list, Shiki engine and theme configuration details.",
  "demo.docsD.islands.relMarkdown":
    "Dispatches fenced code blocks to CodeCard and diagram or 3D islands via its fence mapping.",
  "demo.docsD.islands.relModel": "Interactive WebGL orbit viewer for larger glTF or model assets behind a poster gate.",
  "demo.docsD.islands.typeGeo":
    "GeoBlock lang accepts geojson, topojson or their -nobasemap variants (typed string by JSDoc contract); code holds the raw JSON fence body.",
  "demo.docsD.islands.typeMermaid":
    "MermaidBlock requires chart string and accepts fileName, label, lightbox, copyable, fullFeatured, defaultExpand, zoomable, bare, className and isDark. When lightbox is true it opens in a lightbox; bare strips card chrome for slides.",
  "demo.docsD.islands.typePlant":
    "PlantUmlBlock takes code (raw PlantUML source) and optional label, used for image alt when a non-empty string and falling back to the localized ai_figure label otherwise.",
  "demo.docsD.islands.typeStl":
    "StlBlockProps declares only code (ASCII STL source string) — className and label are not part of its interface.",
  "demo.docsD.islands.varFilename":
    "Swaps the header language tag for a filename string and lets noCopy remove copy affordance while code stays highlighted as usual.",
  "demo.docsD.islands.varHighlight":
    "Default highlight=true swaps in Shiki tokens once ready without geometry shift; highlight={false} locks plain rendering for open streaming fences.",
  "demo.docsD.islands.varIslands":
    "Companion islands consume raw fence strings: MermaidBlock (chart), GeoBlock (code, lang), StlBlock (code) and PlantUmlBlock (code, label). See Types below for signatures.",
  "demo.docsD.islands.varWrap":
    "Changes body overflow from horizontal auto-scroll to hidden and adds whitespace wrapping across pre, code and .line elements.",
  "demo.docsD.islands.when":
    "This page covers the five block islands dispatched by Markdown fences: CodeCard, MermaidBlock, GeoBlock, StlBlock and PlantUmlBlock. Use CodeCard directly for standalone code snippets outside Markdown, and Markdown itself when prose and fences mix.",
  "demo.docsD.markdown.behMath":
    "Lazy-loads KaTeX plugins and CSS only when text contains a $$ token (even unclosed) or a math code fence. Inline math uses $$..$$ only (single $ stays literal) and sanitize runs before KaTeX.",
  "demo.docsD.markdown.behSlug":
    "rehypeHeadingIds runs at the end of the rehype chain (after sanitize and math, before streamChars) using the same slug rules as extractToc, so outline links land on matching heading ids.",
  "demo.docsD.markdown.behTableMemo":
    "Table component mapping memoizes on primitive label strings rather than the labels object, and family maps on codeWrap/lightbox. Inline labels={{}} literals are safe, but hoist custom components maps with useMemo to avoid tree rebuilds.",
  "demo.docsD.markdown.behTableTd":
    'th and td drop className in favor of MD.th/MD.td while forwarding other props (colSpan, align); raw <table> under htmlMode="allow" also routes through MarkdownTable.',
  "demo.docsD.markdown.exHtmlTitle": "HTML escape default vs allow mode",
  "demo.docsD.markdown.exHtmlWhy":
    'Same markdown in both columns: default escape shows <u> and <mark> as literal source text, while htmlMode="allow" renders allow-listed tags as real elements.',
  "demo.docsD.markdown.exTableTitle": "Table labels, escaped pipe and codeWrap",
  "demo.docsD.markdown.exTableWhy":
    "labels customizes the table copy capsule, GFM colons set column alignment, and an escaped \\| stays literal inside its cell instead of splitting a column.",
  "demo.docsD.markdown.inhStandalone":
    "MarkdownProps is standalone and Markdown is memo() without ref forwarding; className applies on the root wrapper div (inside LightboxRoot when lightbox is on). Extra DOM props like style or data-* are not spread.",
  "demo.docsD.markdown.propChildren":
    "Raw markdown string to render; must be a string rather than ReactNode and is memo-compared by value.",
  "demo.docsD.markdown.propCodeWrap":
    "Builds a codeWrapping family component map so code fence lines wrap softly instead of scrolling horizontally.",
  "demo.docsD.markdown.propComponents":
    "Tag renderer overrides shallow-merged after the family map ({ ...tableMap, ...components }). Overriding table replaces MarkdownTable chrome unless you render it yourself.",
  "demo.docsD.markdown.propHtmlMode":
    'Raw HTML policy: "escape" turns inline HTML into text and block HTML into code blocks via remark fallback; "allow" parses through rehype-raw under the package sanitize schema.',
  "demo.docsD.markdown.propLabels":
    "Customizes copyTable and copied strings on table copy capsules; omitted fields fall back to built-in locale strings.",
  "demo.docsD.markdown.propLightbox":
    "Wraps output in a LightboxRoot and switches to lightbox-aware family mapping so body images and figures open as one gallery.",
  "demo.docsD.markdown.propLightboxLabels":
    "Accessible label overrides forwarded to the internal LightboxRoot (used only when lightbox is enabled).",
  "demo.docsD.markdown.propNormalize":
    "Cleans stray spaces inside ** emphasis outside code (before and during remark parsing) so CJK spacing does not break bold; code stays verbatim.",
  "demo.docsD.markdown.propStreamChars":
    "Wraps prose characters in individual reveal spans via rehypeStreamChars. Keep off on settled blocks and prefer Streamdown for production AI streams.",
  "demo.docsD.markdown.relProse":
    "Editorial typography wrapper for content that is already HTML rather than markdown text.",
  "demo.docsD.markdown.relStreamdown":
    "Streaming renderer preset with block freezing and visible open tails for live LLM output.",
  "demo.docsD.markdown.relTables": "Details on GFM alignment, escaped pipes and the remark extension chain.",
  "demo.docsD.markdown.relToc": "Extract a matching outline with extractToc and render a TableOfContents rail.",
  "demo.docsD.markdown.varAllow":
    "For trusted editorial HTML only: drops remarkHtmlFallback and enables rehype-raw under the sanitize schema so allow-listed article tags render as elements.",
  "demo.docsD.markdown.varEscape":
    "Default safe policy for untrusted model output: raw HTML never executes — inline tags show as literal text and HTML blocks render as visible code.",
  "demo.docsD.markdown.varLabelsWrap":
    "Combines custom copy strings on tables, soft-wrapped code fences and per-tag overrides from components.",
  "demo.docsD.markdown.varLightbox":
    "Binds markdown images and data-zjs-figure blocks into a single document-order LightboxRoot gallery with optional label overrides.",
  "demo.docsD.markdown.when":
    "Settled-document markdown renderer with family typography, tables, callouts and code islands. Use for static or completed markdown; for live token streams choose Streamdown or StreamingMarkdown instead of re-parsing on every tick.",
  "demo.docsD.model.behAutoRotateMotion":
    "Motion and turntable wiring: OrbitControls is configured once at creation with enableDamping=true, dampingFactor=0.08, autoRotateSpeed=1.2 and initial controls.autoRotate = motionAllowedRef.current && autoRotateRef.current. In tick, while motionAllowedRef.current is true it sets controls.autoRotate = autoRotateRef.current (the prop, default true), calls controls.update() and renderOnce() and schedules the next frame; kick() (invoked when [inView, motionAllowed, autoRotate] change, on reset and initially) sets controls.autoRotate = motionAllowedRef.current && autoRotateRef.current and schedules/renders once. Drag pausing is NOT implemented by toggling the autoRotate property off during drag and back on release — ModelViewer adds no OrbitControls start/end drag listeners for autoRotate. Instead OrbitControls.update() gates auto-rotation in its own internal state: 'if (this.autoRotate && this.state === _STATE.NONE)' before _rotateLeft(...), so during a drag (this.state is ROTATE or other non-NONE state) rotation is skipped internally while controls.autoRotate stays true, resuming when state returns to NONE. Under reduced motion / MotionProvider off, tick's !motionAllowedRef.current branch sets controls.autoRotate = false, runs controls.update() + renderOnce() once and returns WITHOUT scheduling another rAF frame (loop parks); a 'change' listener on controls calls renderOnce() only when !motionAllowedRef.current so manual user orbiting still repaints on demand.",
  "demo.docsD.model.behInView":
    "Viewport gate and in-view ref: useInView({ rootMargin: '200px', once: false }) provides inView, mirrored every render into inViewStateRef (inViewStateRef.current = inView). An effect sets mounted=true when (inView || explicitLoad) && activated — sticky once true, so WebGL is not unmounted on scroll-out; pausing happens on the rAF loop instead. With a poster and no autoLoad, activated starts false until Load is clicked (which sets BOTH explicitLoad=true and activated=true); without a poster, autoLoad defaults true but mounted still waits for inView (within 200px rootMargin). Offscreen loop gating reads inViewStateRef.current (NOT visibleRef — visibleRef does not exist in ModelViewer): tick early-returns on if (disposed || !inViewStateRef.current) return before rendering or scheduling, and schedule() and kick() likewise require inViewStateRef.current before requestAnimationFrame, so offscreen stages stop scheduling frames and resume via kick() when scrolled back into view.",
  "demo.docsD.model.behLoaderRetry":
    "Dynamic-imports three and format loaders only after activation while a pointer-events-none Skeleton covers the stage. Failure renders an inline retry button that bumps attempt to re-run from clean state, and cleanup disposes renderer, controls and geometries.",
  "demo.docsD.model.exFormatGateTitle": "Explicit format on extensionless URL",
  "demo.docsD.model.exFormatGateWhy":
    'Pairs format="stl" (for a URL without extension) with poster and autoLoad={false}, so format resolution is deterministic once the user clicks Load.',
  "demo.docsD.model.exPosterGlbTitle": "GLB poster gate before WebGL",
  "demo.docsD.model.exPosterGlbWhy":
    "With poster set and autoLoad omitted, initial render shows only poster Image and a Load button — no three.js download or model fetch until clicked.",
  "demo.docsD.model.inhStandalone":
    "ModelViewerProps is standalone; className merges on the root div (default aspect-video — override with aspect-square or h-* classes) alongside permanent data-model-viewer. No onError prop; failure UI is built in.",
  "demo.docsD.model.matFrag":
    "Standard glass fragment from @hezhijie0327/zjdesign/styles — the only fragment imported directly for the floating stage toolbar.",
  "demo.docsD.model.matSummary":
    "Stage chrome follows theme tokens on bg-surface-2/40 with border-line (not a fixed dark ground). Once ready, controls sit in a bottom-end GLASS pill with glass IconButtons (reset and Maximize2 expand), adapting automatically across light, dark and black tiers.",
  "demo.docsD.model.matToolbar":
    "Standard glass (GLASS, lighter than menu GLASS_STRONG) in a rounded-full pill at bottom-end above the canvas, holding glass-variant reset and expand icon buttons.",
  "demo.docsD.model.propAlt":
    "Accessible label used for poster Image alt and the LightboxViewer item alt; falls back to the localized t('model_viewer_label') string, not URL filename.",
  "demo.docsD.model.propAutoLoad":
    "Activation override resolved as autoLoad ?? !poster. GOTCHA verified in source: NEVER pass autoLoad={false} WITHOUT poster — the poster gate branch renders the Load button only when poster && !activated, while activation effect requires activated to load. With no poster and autoLoad=false neither branch loads, leaving an untriggerable loading Skeleton. Omit autoLoad (default) or pair autoLoad=false with a poster.",
  "demo.docsD.model.propAutoRotate":
    "Idle turntable rotation flag. Applied as controls.autoRotate = motionAllowed && autoRotate so reduced-motion or MotionProvider off disables it automatically.",
  "demo.docsD.model.propFormat":
    'Explicit loader format ("glb", "gltf", "stl" or "obj") for extensionless or signed CDN URLs; otherwise inferred from src extension with glb fallback.',
  "demo.docsD.model.propLightbox":
    'Shows the Maximize2 expand IconButton in the ready toolbar and opens a lazy LightboxViewer with a kind="model" item for full-screen orbit viewing.',
  "demo.docsD.model.propPoster":
    "Poster image URL displayed contain-fitted with a centered Load button before WebGL starts; its presence makes autoLoad default to false.",
  "demo.docsD.model.propSrc":
    "Model asset URL. Changing src synchronously resets activation and explicitLoad to autoLoad ?? !poster during render, returning poster-gated models back to their poster.",
  "demo.docsD.model.relHtmlPreview":
    "Sandboxed iframe runner for custom three/WebGL HTML snippets instead of model file URLs.",
  "demo.docsD.model.relIslands":
    "Inline Markdown fence blocks such as StlBlock for code-level STL rendering with plain code fallback.",
  "demo.docsD.model.relLightbox": "Viewer surface that expands this stage into a larger orbit lightbox item.",
  "demo.docsD.model.relMonitor": "Matte housing frame when a 3D or canvas viewport needs surrounding console bars.",
  "demo.docsD.model.varFormat":
    "Explicit format overrides URL inference for CDN links without extensions; when omitted, extension lookup falls back to glb.",
  "demo.docsD.model.varLightbox":
    "When true, the bottom-end glass toolbar includes an expand button opening the model in LightboxViewer; false keeps only the reset view button.",
  "demo.docsD.model.varPosterGate":
    "Poster present (with autoLoad omitted) defers all WebGL and model downloads behind a poster Image and Load button; posterless stages auto-load by default.",
  "demo.docsD.model.varRotate":
    "Turntable runs only while motionAllowed and stage is in view (autoRotateSpeed 1.2). OrbitControls pauses rotation during pointer drags via its idle-state check without toggling autoRotate.",
  "demo.docsD.model.when":
    "Lazy three.js orbit stage for glTF/GLB, STL or OBJ URLs with poster gate, reset view and lightbox expansion. three is an optional peer loaded only on activation. Use StlBlock for inline Markdown STL fences.",
  "demo.docsD.monitor.behFitAttrs":
    "Non-fit root exposes data-fullscreen and MONITOR_FRAME; fit mode wraps an outer data-aspect-box flex centerer around an inner card with data-frame-aspect and fitted well height.",
  "demo.docsD.monitor.behFitResize":
    "ResizeObserver watches both the parent box and each mounted chrome strip so wrapped tabs or longer badges re-fit well height without overflow; falls back to window resize when unsupported.",
  "demo.docsD.monitor.behSeams":
    "Bars keep transparent grounds with hairline seams (border-b or border-t border-line) so one continuous MONITOR_FRAME paper-optics background spans the whole housing without per-bar banding.",
  "demo.docsD.monitor.exCompactTitle": "Compact density status and control bars",
  "demo.docsD.monitor.exCompactWhy":
    'Uses density="compact" bar minimum heights with status and controls slots mounted, leaving transparent seams over the single housing paper-optics layer.',
  "demo.docsD.monitor.exFitTitle": "4:3 integer-pixel well fit",
  "demo.docsD.monitor.exFitWhy":
    "In a bounded h-64 flex parent, aspectRatio={4/3} sizes the black well to exact 4:3 integer pixels after subtracting the compact chrome heights.",
  "demo.docsD.monitor.inhMobileSheet":
    'MobileSheet companion on this page: title renders a sticky PanelHeader with close button, variant="menu" uses strong-glass SHEET while variant="content" uses cotton paper, and Escape closes via useDialogFocus overlay stack.',
  "demo.docsD.monitor.inhStandalone":
    "MonitorFrameProps is standalone. className merges on the frame card (inner card in fit mode, not outer data-aspect-box) and mediaClassName on the MONITOR_WELL div; children renders required inside the well.",
  "demo.docsD.monitor.inhTypesMobile":
    "MobileSheetProps (companion on this page) exports from the main barrel and is listed in Types below; here MobileSheet opens from controlActions buttons.",
  "demo.docsD.monitor.matFrag":
    "Monitor housing fragments from @hezhijie0327/zjdesign/styles for one diffuse field and a clean well; MobileSheet companion uses SCRIM and SHEET on its menu variant.",
  "demo.docsD.monitor.matSummary":
    "Matte paper housing (MONITOR_FRAME on bg-surface with paper-optics) wraps transparent seam bars and a pure-black optical-free media well (MONITOR_WELL). Glass stays off the media; portals host floating sheets above.",
  "demo.docsD.monitor.matWell":
    "MONITOR_WELL stays pure black with zero optical layers across light, dark and black tiers — letterbox ground, not a dark theme card. Overlay nodes sit above at z-20.",
  "demo.docsD.monitor.propAspectRatio":
    "Target well width/height ratio (excluding chrome bars). Measures parent box, subtracts borders and bar heights and floors well dimensions to integer pixels — parent needs definite height (e.g. h-64 or flex-1 min-h-0).",
  "demo.docsD.monitor.propDensity":
    "Sets bar minimum heights for status and controls (compact: min-h-8/min-h-10; default: min-h-9/min-h-12).",
  "demo.docsD.monitor.propFlags":
    "Independent visual flags: fullscreen removes card radius/border/shadow via data-fullscreen and disables ratio fit (without calling requestFullscreen); immersive hides all status, tab, control and dock bars.",
  "demo.docsD.monitor.propOverlay":
    "Node layered above media inside MONITOR_WELL in a z-20 pointer-events-none shell; give interactive children pointer-events-auto.",
  "demo.docsD.monitor.propSlots":
    "Chrome slots: status and statusActions on the status strip, tabs between bars, controls and controlActions on the control bar, and dock at the bottom. A bar mounts only when its slots are non-empty and not in immersive mode.",
  "demo.docsD.monitor.relDrawer":
    "Related bottom-sheet and drawer surfaces for mobile takeover panels like MobileSheet.",
  "demo.docsD.monitor.relStatusChip": "Compact status indicator suited for the status slot in MonitorFrame.",
  "demo.docsD.monitor.relTouchpad": "Virtual input companion to dock alongside remote KVM or monitor surfaces.",
  "demo.docsD.monitor.relVideo":
    "Self-contained media player with built-in transport bar and fullscreen handling, unlike slot-driven chrome.",
  "demo.docsD.monitor.varDensity":
    "default gives full console strip heights while compact trims status and control minimum heights for narrow rails.",
  "demo.docsD.monitor.varFit":
    "When aspectRatio is positive and fullscreen is false, fits an integer-pixel well inside the parent box; otherwise the well stretches naturally.",
  "demo.docsD.monitor.varFullscreen":
    "Visual-only fullscreen flag: flushes housing edges without radius or shadow and disables ratio fit, while native Fullscreen API calls belong to the host.",
  "demo.docsD.monitor.varImmersive":
    "Hides all chrome bars even when their slots are passed, leaving only the media well and overlay for picture-first takeovers.",
  "demo.docsD.monitor.varOverlay":
    "Blank areas of the overlay never block clicks on the remote screen underneath because its wrapper is pointer-events-none; opt interactive cards back in individually.",
  "demo.docsD.monitor.when":
    "Matte paper housing for KVM feeds, browser mirrors and canvas streams, keeping one continuous optical field over chrome seams and a pure-black media well. Put opaque video/canvas children in the well (not reading prose) and pair with MobileSheet for mobile takeovers.",
  "demo.docsD.polaroid.behConcentric":
    "Mat padding p-3 (12px) pairs with inner media radius calc(var(--radius-card) - 0.75rem) so inner and outer corners stay concentric around a fixed aspect-square photo slot.",
  "demo.docsD.polaroid.behReceiptPair":
    "Companion ReceiptCard on this route also supports tape (wider w-28) rendered as a sibling before .paper-contour so sawtooth masks never clip it, switching leading rows to items-center. It uses w-fit contour width unlike Polaroid's mat.",
  "demo.docsD.polaroid.behTiltExact":
    'tilt maps "ccw" to -0.35deg, "cw" to +0.35deg, and "auto" to cardTilt(firstTapeSeed ?? seed ?? src) only for a single non-center tape — deterministic by hash and computed synchronously at render with zero mount shift.',
  "demo.docsD.polaroid.exOverlaysTitle": "Two corner tapes and all overlay slots",
  "demo.docsD.polaroid.exOverlaysWhy":
    'Two tapes make tilt="auto" keep the print straight (0°), while fit="contain" shows the icon uncropped and badge, badgeEnd and photoOverlay fill separate corners.',
  "demo.docsD.polaroid.exTorqueTitle": "Corner tape tilts vs center tape straight",
  "demo.docsD.polaroid.exTorqueWhy":
    'Left single start-corner tape triggers deterministic cardTilt rotation under tilt="auto", while right center tape keeps the print level at 0°.',
  "demo.docsD.polaroid.inhSlots":
    "PolaroidCardProps is standalone without ref forwarding: className merges on the inner PAPER_CARD mat, bodyClassName on the caption wrapper, mediaClassName on the square media box and id on the outer relative wrapper.",
  "demo.docsD.polaroid.matFrag":
    "PAPER_CARD comes from @hezhijie0327/zjdesign/styles; Tape is an internal atom and group-lift/group-lift-face are token CSS utilities in paper.css.",
  "demo.docsD.polaroid.matSummary":
    "Cotton-paper PAPER_CARD mat with group-lift-face shadow transition inside a group-lift wrapper: hover translates the whole print (tape included) up 2px via CSS translate, leaving rotate transform untouched so tilt and lift compose.",
  "demo.docsD.polaroid.matTape":
    "Tape strips render as siblings outside the PAPER_CARD mat inside the relative outer wrapper so they overhang edges naturally without being clipped.",
  "demo.docsD.polaroid.propAlt":
    "Accessible image description passed to Image and carried over to its failure tile if loading fails.",
  "demo.docsD.polaroid.propBadge":
    "Overlay node at the top-start corner of the photo; style its own background so text stays legible over imagery.",
  "demo.docsD.polaroid.propBadgeEnd":
    "Overlay node at the top-end corner of the photo for count pills or status marks.",
  "demo.docsD.polaroid.propChildren":
    "Caption or body nodes below the photo inside the mat; omitted entirely when not passed.",
  "demo.docsD.polaroid.propFit":
    'Object fit inside the square media slot passed to Image ("cover" crops to fill, "contain" shows full artwork).',
  "demo.docsD.polaroid.propLoading":
    'Native image loading strategy forwarded to Image — pass "eager" for above-the-fold hero prints.',
  "demo.docsD.polaroid.propPhotoOverlay":
    "Bottom-center banner over the photo inside a pointer-events-none wrapper so it never intercepts clicks.",
  "demo.docsD.polaroid.propSeed":
    'Fallback seed for cardTilt, used only when tilt="auto" already meets its single non-center tape condition — seed alone without tape never tilts the card.',
  "demo.docsD.polaroid.propSrc":
    "Image URL forwarded to Image — pass a complete literal path so host bundler asset rewriting can see it.",
  "demo.docsD.polaroid.propTape":
    "Single tape shorthand object (corner, seed, className); renders at w-20 on a soft accent ground outside the mat.",
  "demo.docsD.polaroid.propTapes":
    "Multiple tape strips taking precedence over tape when provided (even tapes={[]} suppresses tape). Each needs a unique seed because keys use t.seed.",
  "demo.docsD.polaroid.propTilt":
    "Rotation mode applied as transform class on the outer lift group: none (0°), ccw (-0.35°), cw (+0.35°) or torque-aware auto.",
  "demo.docsD.polaroid.relImageAtom": "Underlying load-aware image atom handling fit modes and failure tiles.",
  "demo.docsD.polaroid.relPaperSheet": "Larger stationery sheet sharing the same tape, seed and torque tilt model.",
  "demo.docsD.polaroid.relReceipt": "Full reference for the ReceiptCard companion showcased alongside PolaroidCard.",
  "demo.docsD.polaroid.relTape": "Physical washi tape atom and its seed-based rotation and placement physics.",
  "demo.docsD.polaroid.varFit":
    "Choose cover for edge-to-edge photographs or contain for non-square stickers and logos on the bg-surface-2 backing.",
  "demo.docsD.polaroid.varOverlays":
    "Three independent photo overlays — top-start badge, top-end badgeEnd and bottom-center photoOverlay (pointer-transparent).",
  "demo.docsD.polaroid.varTape":
    "Single-tape convenience prop; tapes wins whenever it is not nullish, so pass only one to avoid surprise suppression.",
  "demo.docsD.polaroid.varTilt":
    "Auto mode micro-tilts only a single off-center tape (±0.35–0.45°) and leaves pairs, center-taped and untaped cards straight.",
  "demo.docsD.polaroid.when":
    "Physical instant-photo print with concentric square frame on cotton paper, optional washi tape and torque-aware tilt plus badges and caption. Use for memories, art cards or stickers; ReceiptCard is paired on this page as a second showcase.",
  "demo.docsD.poster.behCapabilities":
    "Client-only capability probes run in useEffect after mount so SSR and hydration first paint agree (initial canShare=false, canShareFile=false): canShare checks typeof navigator.share === 'function'; canShareFile builds a tiny probe File in a try/catch and calls navigator.canShare({ files: [probe] }). Native link share and native file share errors (e.g. AbortError on user cancel) are swallowed via .catch(() => {}). Before shareImage it also re-verifies navigator.canShare({ files: [file] }) on the actual Blob file.",
  "demo.docsD.poster.behComposeLifecycle":
    "useComposedShareCard serializes the QR <svg> inside qrBoxRef via serializeQrSvgForCanvas(svg) before passing to compose. If the SVG is not in DOM yet (lazy render), a MutationObserver on document.body (childList+subtree) waits until it appears and then disconnects on start. Once resolved it calls URL.createObjectURL(blob), revokes the previous URL before replacing, stores cardBlob + cardUrl, and sets cardMaking=false. Unmount or [open, compose] change cancels in-flight work (cancelled flag prevents stale setState) and revokes the URL so blob URLs never leak.",
  "demo.docsD.poster.behMobileOrder":
    "Mobile-first DOM order puts the actions/QR/summary column BEFORE the poster preview visually using order-1 / order-2 classes: action column is <div className='order-1 space-y-4 sm:order-2'> and preview is <div className='... order-2 ... sm:order-1'> — so on narrow phones users reach Save/Copy buttons without scrolling past a tall poster, while on sm+ preview sits on the left and controls on the right.",
  "demo.docsD.poster.behSaveStates":
    "Save action toggles by cardUrl: while composing (cardUrl null) a disabled primary Button shows labels.cardMaking; once composed a primary DownloadButton (variant='primary' className='w-full justify-center' download={fileName} href={cardUrl}) downloads the PNG directly. Preview box similarly shows labels.cardMaking pulsing text until Image src={cardUrl} renders.",
  "demo.docsD.poster.exOpenTitle": "Closed-by-default PosterShareSheet with memoized composer",
  "demo.docsD.poster.exOpenWhy":
    "compose uses useCallback with composePolaroidPoster and POLAROID_POSTER_ASPECT locks the preview frame ratio; open starts false so Modal mounts nothing and zero canvas composition runs until the visitor clicks Open. qrProps customizes rounded dots while value/size stay sheet-controlled.",
  "demo.docsD.poster.inhStandalone":
    "PosterShareSheetProps is standalone (no className prop on PosterShareSheetProps!): modal width comes from fixed className='max-w-3xl' on inner Modal and content padding p-5 sm:p-7. Customize inner summary/qr areas via summary and qrProps rather than hunting for a root className prop.",
  "demo.docsD.poster.inhTypesLabels":
    "PosterShareSheetLabels full shape: { title: string; eyebrow?: string; hint: string; saveCard: string; copyLink: string; copied: string; systemShare: string; cardMaking: string; cardAlt: string; qrHint?: string; sendImage?: string } — exported type from main package barrel.",
  "demo.docsD.poster.propAspectRatio":
    "Required CSS aspect-ratio string for the preview frame (style={{ aspectRatio }}), e.g. POLAROID_POSTER_ASPECT ('1080 / 1580') from @hezhijie0327/zjdesign. Match it to your composer's canvas pixel ratio.",
  "demo.docsD.poster.propCompose":
    "Required async composer (qrSvg: string) => Promise<Blob>. MUST be memoized with React.useCallback: useComposedShareCard's effect depends on [open, compose], so an inline un-memoized arrow creates a new reference each render and re-composes the poster repeatedly. Errors thrown/rejected by compose are caught (setCardMaking(false)) leaving the making placeholder state cleanly.",
  "demo.docsD.poster.propFileName":
    "Download filename for the composed PNG Blob (used on DownloadButton download attribute and new File([cardBlob], fileName, { type: 'image/png' }) for native image share). Default 'share-card.png' in destructuring.",
  "demo.docsD.poster.propHref":
    "Required absolute URL shared by all three channels: encoded into QRCode value (both live and print QR), copied by Copy link, and passed as url to navigator.share.",
  "demo.docsD.poster.propLabels":
    "Required PosterShareSheetLabels: title, hint, saveCard, copyLink, copied, systemShare, cardMaking, cardAlt are required strings; eyebrow, qrHint, sendImage optional strings. Note sendImage ALSO gates whether the native image-file share button renders.",
  "demo.docsD.poster.propOnClose": "Required close callback invoked by Modal's close button, scrim click or Escape.",
  "demo.docsD.poster.propOpen":
    "Required controlled open boolean passed to Modal. Opening triggers the compose lifecycle; closing revokes blob object URLs and resets state.",
  "demo.docsD.poster.propQrProps":
    "Optional Partial<QRCodeProps> spread onto BOTH QRCodes before fixed overrides. On live QR <QRCode {...qrProps} size={136} value={href} /> forces size=136 and value=href after spread. On hidden poster QR, after {...qrProps} the sheet forces size=136, value=href, bg=QR_BG, color=QR_INK, eyeColor=QR_INK and alignmentColor=QR_INK — so qrProps cannot override those fields. Style fields like dotStyle, eyeStyle, icon, cornerIcon DO apply to both. If iconBadgeBg is omitted it falls back per QRCode (iconBadgeBg ?? bg) so badge backing matches each face's own ground.",
  "demo.docsD.poster.propShare":
    "shareTitle and shareText are optional strings passed directly into navigator.share({ url, title: shareTitle, text: shareText }) and navigator.share({ files, title: shareTitle, text: shareText }) — unlike ShareSheet they do NOT default to card title/subtitle fields because PosterShareSheet has none.",
  "demo.docsD.poster.propSummary":
    "Optional ReactNode rendered above the QR card in the right-hand (desktop) / top (mobile) column — typically a summary Box explaining poster mode, print count or format dimensions (as in the live demo's paper summary card).",
  "demo.docsD.poster.relPolaroid":
    "PolaroidCard physical photo mat whose corner math and print aesthetic match composePolaroidPoster output.",
  "demo.docsD.poster.relPrint":
    "PrintButton for paper/PDF printing workflows rather than PNG image export and native file sharing.",
  "demo.docsD.poster.relQr":
    "The QRCode component rendered live and in the hidden print source inside PosterShareSheet (qrProps target).",
  "demo.docsD.poster.relShareSheet":
    "Simpler ShareSheet modal with built-in cover-mosaic card, stamp and card template (host provides cardTitle/cardSubtitle/covers instead of custom compose).",
  "demo.docsD.poster.varAspect":
    "aspectRatio CSS string (such as POLAROID_POSTER_ASPECT = '1080 / 1580') locks the preview box ratio BEFORE the blob arrives, preventing layout jump when the PNG finishes composing.",
  "demo.docsD.poster.varCompose":
    "compose(qrSvg) is an async (qrSvg: string) => Promise<Blob> supplied by host (e.g. composePolaroidPoster bound via useCallback) — it receives the serialized hidden print QR SVG markup and returns the poster PNG Blob.",
  "demo.docsD.poster.varOpen":
    "Controlled open/onClose over a paper Modal (Modal className='max-w-3xl' showClose). When open is false, useComposedShareCard does ZERO canvas work and revokes any cached object URL.",
  "demo.docsD.poster.varQrOverride":
    "qrProps customizes dot/eye/icon styles on both the live QR and hidden poster QR — but value and size stay sheet-controlled and print colors are pinned on the hidden poster source.",
  "demo.docsD.poster.when":
    "PosterShareSheet is a controlled share modal for rich canvas-composed posters (photo collages, receipts, summary posters with a scannable QR): it pairs a fixed-aspect poster preview and live themed QR with Save PNG, Copy link, native link share and native PNG-file share actions. Use it when sharing a designed image artifact (like composePolaroidPoster output); use ShareSheet for its simpler built-in cover-mosaic card template.",
  "demo.docsD.postmark.behRoles":
    "Unlike Badge/StatusChip, Postmark is purely visual <span> with no interactive role, no button behavior and default aria-hidden. When decorative={false} it remains a plain text span (reads naturally in document flow via inner date/label text, matching DossierSheetView's closing stamp usage).",
  "demo.docsD.postmark.behScale":
    "Typography inside ring uses fixed text-micro rather than scaling font size with container — enlarging className (size-36) makes more white space inside double ring rather than bigger text (by design: 'mono caps, ≥10px text-micro floor' so ring labels never blur). If label is long and wraps unexpectedly, shorten label rather than increasing font size.",
  "demo.docsD.postmark.exInfoTitle": "Informative decorative={false} stamp beside animate stamp",
  "demo.docsD.postmark.exInfoWhy":
    "Left stamp sets decorative={false} so aria-hidden is omitted and screen readers read date and VERIFIED label; right adds animate (animate-stamp one-shot press on mount, motion-gated by CSS).",
  "demo.docsD.postmark.exToneTitle": "Accent and warning tones with date and angle override",
  "demo.docsD.postmark.exToneWhy":
    "Left stamp uses default tone='accent' and default size-28 / -rotate-12 classes; right passes tone='warning' and className='size-24 rotate-3' where cn() tailwind-merge overrides size-28 with size-24 and -rotate-12 with rotate-3.",
  "demo.docsD.postmark.inhSpan":
    "PostmarkProps is standalone: className merges on the outer <span> root (cn('paper-postmark size-28 ...', TONE[tone], className)). Inner text wrapper is fixed relative z-10 flex w-[78%] flex-col items-center justify-center gap-0.5 text-center font-mono text-micro font-semibold uppercase leading-tight tracking-wider (width 78% of ring diameter keeps text inside inner circle; text lines longer than 78% wrap or overflow — keep words short). id/data-* not forwarded.",
  "demo.docsD.postmark.matNote":
    "Postmark is drawn by CSS .paper-postmark language class in tokens (double circular ring via border + pseudo-element ring, ink color from TONE border/text classes) on paper/surface — flat ink imprint with no box-shadow or glass blur. Contrast with ink-stamp (solid satin crest primary Button material): Postmark is stamped ink ring on light paper, ink-stamp is solid amber stamp fill for buttons.",
  "demo.docsD.postmark.propAnimate":
    "Default false: when true appends animate-stamp class on root span. CSS reduced-motion gate disables stamp animation automatically for motion-sensitive users.",
  "demo.docsD.postmark.propDate":
    "Optional metadata date line above label (<span className='block tabular-nums'>) inside the flex-col inner stack — keeps date aligned tabular-nums and separate from label line.",
  "demo.docsD.postmark.propDecorative":
    "Default true: decorative ONLY toggles ARIA hiding via aria-hidden={decorative || undefined} — when false the expression is undefined so the aria-hidden attribute is omitted entirely (never the string 'false'), while default true renders aria-hidden='true'. It does NOT change pointer events: the .paper-postmark root span stays hit-testable (only the inner ring ::before pseudo-element in paper.css has pointer-events: none; the component root classes contain no pointer-events-none). If click-through is desired, pass className=\"pointer-events-none\" yourself (merged via cn onto the root). Set decorative={false} for informational stamps carrying real status or date (e.g. 'PAID' or 'VERIFIED').",
  "demo.docsD.postmark.propLabel":
    "Required seal text (label: string) rendered uppercase (uppercase utility on inner span; CSS text-transform, not string mutation) in font-mono text-micro font-semibold tracking-wider — text-micro token keeps glyph size at the ≥10px floor. Keep label short (2–10 chars best inside ring).",
  "demo.docsD.postmark.propTone":
    "'accent' (default) or 'warning' mapped through TONE record to border-accent text-accent or border-warning text-warning — drives both ring border color and text ink color from tokens.",
  "demo.docsD.postmark.relDossier":
    "DossierSheetView renders Postmark at its closing footer with decorative={false} when postmark date is supplied.",
  "demo.docsD.postmark.relPaperNote": "Paper stationery family where seals, tape and ruled sheets compose together.",
  "demo.docsD.postmark.relReceipt":
    "ReceiptCard stamp slot is a common host for Postmark (pass Postmark inside stamp or a custom span).",
  "demo.docsD.postmark.relTape":
    "Washi Tape strips paired with seals on receipts and polaroid mats (seed-driven tape physics).",
  "demo.docsD.postmark.varAnimate":
    "animate (default false) adds animate-stamp one-shot stamp-press animation on mount — composes with -rotate-12 transform via CSS animation transform rules and respects reduced-motion CSS gate.",
  "demo.docsD.postmark.varDecorative":
    "decorative defaults to true and toggles ONLY aria-hidden: the root span renders aria-hidden='true' by default, and decorative={false} omits the attribute (aria-hidden={decorative || undefined}). CSS never disables pointer events on the stamp root — .paper-postmark has no pointer-events declaration so the root span still receives hit-testing, and only .paper-postmark::before (the decorative inner solid ring) sets pointer-events: none. For click-through stamps layered over links or buttons, pass className=\"pointer-events-none\" explicitly. With decorative={false} screen readers read the inner date and label text in document flow.",
  "demo.docsD.postmark.varSizeTilt":
    "Root default classes: paper-postmark size-28 shrink-0 -rotate-12 font-mono — default 112px size (size-28) and -12deg angle. Override via className (size-24, rotate-3 or rotate-0) because cn() tailwind-merge resolves size-* and rotate-* conflicts in favor of later className.",
  "demo.docsD.postmark.varTone":
    "tone 'accent' (default from destructuring: border-accent text-accent) or 'warning' (border-warning text-warning). Only two tones exist in PostmarkTone.",
  "demo.docsD.postmark.when":
    "Postmark is the unified circular ink stamp seal (.paper-postmark double ring: dashed outer ring + solid inner ring via CSS) with mono uppercase text-micro label, optional date line above, default -12deg ink angle and accent ring color. Use it for document seals, receipt stamps and closing marks. IMPORTANT: Postmark is exported ONLY from '@hezhijie0327/zjdesign/paper' — it is intentionally NOT exported from main '.' entry (never re-exported through matter/index.ts so main-entry surface stays unchanged).",
  "demo.docsD.printButton.behClonePrep":
    "Clone preparation BEFORE strip steps (so content hidden by UI controls appears on paper): opens all closed <details> (setAttribute('open', '')), expands grid-template-rows: 0fr Collapse tracks to '1fr' (removing aria-hidden and inert), clears maxHeight on [aria-controls] panels referenced by button[aria-controls] and removes [data-zjs-clamp-scrim] inside them (ClampReveal expansion!). Also re-renders dark or unrendered Mermaid diagrams ([data-zjs-mermaid]) offscreen in light SVG and swaps them into the clone so dark-theme mermaid never prints unreadable dark-on-dark or an empty placeholder box. Finally sets clone.style.paddingTop = '0' and paddingBottom = '0' on a4 (avoid doubling injected divider spacing) and escapes wordmark/heading/source text (escapeHtml).",
  "demo.docsD.printButton.behPaperIsView":
    "'THE PAPER IS THE VIEW' model in printDocument: instead of printing invisible DOM, it appends a VISIBLE white #zjs-print-view-root.zjs-print-sheet element to <body> and adds body.zjs-print-view (print.css hides all other body > *:not(#zjs-print-view-root) children from display AND paper). root.classList.add('zjs-print-preview') shows white paper face with close chip ([data-zjs-print-close], class zjs-print-close zjs-print-hide) and hint line on screen — preview furniture hides on paper via @media print. window.print() fires via double-rAF OR a 400ms fallback timer (single printed flag guards both so it fires only once!). afterprint NEVER tears down the sheet — user closes via close chip or Escape, or starting a new print (previous teardown called) or unmounting PrintButton (effect cleanup calls teardownRef.current).",
  "demo.docsD.printButton.behTitleCleanup":
    "Teardown function returned by printDocument clears all tracked timers/RAFs, removes afterprint and keydown listeners, removes root node from DOM, removes zjs-print-view from body and restores previous document.title verbatim. PrintButton stores teardown in ref and runs prior teardown on re-print and current teardown on unmount.",
  "demo.docsD.printButton.exDeckTitle": "Deck paper PrintButton with custom sourceSelector",
  "demo.docsD.printButton.exDeckWhy":
    "paper='deck' switches printDocument to 1280×720 landscape @page rules without wordmark chrome; sourceSelector overrides default selector so it finds [data-doc-slide-sheet] instead of [data-print-deck].",
  "demo.docsD.printButton.exRefTitle": "Scoped getSource ref with reference rows (icon-only PrintButton)",
  "demo.docsD.printButton.exRefWhy":
    "Passing getSource={() => ref.current} prints ONLY this sheet even when other data-print-source blocks exist on the page. Sources append [n] reference rows and Filter button inside the source is stripped from cloned paper.",
  "demo.docsD.printButton.inhClass":
    "className merges on the IconButton root (print-hide is always included so the PrintButton itself never prints!). Because it renders IconButton you cannot pass variant or children (IconButton props variant is not exposed on PrintButtonProps — skin fixed).",
  "demo.docsD.printButton.matNote":
    "Print sheet is always white paper with theme ink (#zjs-print-view-root paper rules: white background, shadows disabled on dossier descendants, print-color-adjust: exact, palette tokens reset to light/paper values under print) — screen dark/OLED themes never bleed dark backgrounds onto paper. Interactive PrintButton itself uses print-hide and standard IconButton skin on host page.",
  "demo.docsD.printButton.propBrand":
    "Optional brand wordmark text and filename prefix (e.g. 'ZJBlog' -> PDF filename prefix 'zjblog_'). Used in wordmark line only when brand && wordmark both truthy, rendered serif with accent-strong dot span.",
  "demo.docsD.printButton.propDrop":
    "Selectors removed from CLONED preview (defaults to DEFAULT_DROP_SELECTORS = ['.print-hide', '.zjs-print-hide', 'aside'] in destructuring). Separate from dropSelectors, printDocument ALWAYS removes .zjs-print-hide and <button> elements from clone (except buttons inside .zjs-answer-body which are citation chips that ARE content on paper!).",
  "demo.docsD.printButton.propHeadingTag":
    "heading?: string | null optional serif 24px heading line on a4 (passed through to printDocument heading, default null in printDocument; note heading={null} and heading='' both omit heading div); fileTag appends '.' + fileTag extension suffix extension suffix to document.title filename base when non-empty (default empty).",
  "demo.docsD.printButton.propLabelCloseHint":
    "Optional string overrides for package i18n defaults: label (IconButton accessible label & tooltip, defaults t('print.button')), closeLabel (preview close chip aria-label/title, defaults t('print.close')), hint (preview hint text, defaults t('print.hint') — non-empty default hint renders hint line on preview unless overridden).",
  "demo.docsD.printButton.propSize":
    "size passthrough to the rendered IconButton ('xs' | 'sm' | 'md', default 'md') — hosts' action clusters mount it beside their own size=\"sm\" icon buttons (the overview card's regenerate/copy row).",
  "demo.docsD.printButton.propSelector":
    "sourceSelector CSS selector string (default '[data-print-deck]' for deck paper, '[data-print-source]' for a4); getSource () => HTMLElement | null custom element resolver that OVERRIDES selector when function is truthy (getSource ? getSource() : document.querySelector(selector)).",
  "demo.docsD.printButton.propSources":
    "Optional sources: PrintSource[] ({ n: number; title: string; netloc: string }) trailing reference rows and sourcesLabel heading above them. Each row renders an anchor target id='ref-' + n with [n] title — netloc text (exact count as passed, NO cap so paper numbering never desyncs from body citations). Tail block renders only when sources.length > 0 or sourcesLabel !== ''.",
  "demo.docsD.printButton.propTitle":
    "Required print heading / PDF filename base string. In printDocument filename becomes <brandPrefix>_<safeTitle> (string concatenation) where brandPrefix is brand.toLowerCase() (or 'zjs' when brand omitted) and safeTitle replaces characters / \\ : * ? \" < > | with '_' and truncates to 64 chars (empty falls back to brandPrefix).",
  "demo.docsD.printButton.propWordmark":
    "Boolean default true: injects brand wordmark line above content (only when brand non-empty too) for a4; note deckPaper branch NEVER injects wordmark or heading even if wordmark=true (deck is pure slides + optional sources tail).",
  "demo.docsD.printButton.relDossier":
    "DossierSheetView paper sheet printing with zjs-print-hide actions and PAPER_CARD layout.",
  "demo.docsD.printButton.relExport": "ExportActions pairs PrintButton with Markdown CopyButton in one header cluster.",
  "demo.docsD.printButton.relMarkdown":
    "Markdown article rendering inside a data-print-source region to print editorial pages cleanly.",
  "demo.docsD.printButton.varIconButton":
    "Renders <IconButton className={cn('print-hide', className)} label={text}> with <Printer className='size-4'> — there is NO visible text label! label sets accessible label and tooltip (title attribute on IconButton), whereas title prop is the print sheet heading/PDF filename base (different meanings — do not confuse!).",
  "demo.docsD.printButton.varMissing":
    "When neither getSource nor selector finds an element (!source), onClick returns early silently — clicking button does nothing and no toast/error is shown. Always ensure a matching source element is mounted (or hide/disable PrintButton in host when source absent).",
  "demo.docsD.printButton.varPaper":
    "paper='a4' (default) targets sourceSelector default '[data-print-source]' and prepends optional wordmark + heading + hairline divider; paper='deck' targets '[data-print-deck]', omits wordmark/heading chrome (cover slide IS title page), adds .zjs-print-deck class and forces landscape @page { size: 1280px 720px; margin: 0; } style after print.css.",
  "demo.docsD.printButton.varSource":
    "getSource callback overrides sourceSelector (defaults when omitted to [data-print-source] for a4 or [data-print-deck] for deck). Default document.querySelector(selector) grabs the FIRST matching element in the whole document — when multiple print sources exist on a page, use getSource={() => ref.current} for precise scoping.",
  "demo.docsD.printButton.when":
    "PrintButton is the compact icon-only print action (an IconButton with Printer icon and print-hide class) wired to the package print pipeline printDocument: it clones a source DOM subtree into a dedicated white paper print view, strips interactive chrome, opens window.print() and leaves a dismissible paper sheet on screen. Use it for articles, dossier sheets and slides (paper='deck'); for paired Markdown copy + print action use ExportActions.",
  "demo.docsD.profile.behAvatarInitials":
    "Avatar fallback resolves to icon first, otherwise undefined for a non-blank string name (letting Avatar derive initials), otherwise a UserRound glyph so empty names never show a blank disc.",
  "demo.docsD.profile.behPassive":
    "Root is always a passive article on static CARD without hover lift or whole-card onClick, so buttons and links inside actions never nest inside an interactive role.",
  "demo.docsD.profile.exPersonTitle": "Centered personal card with stats and actions",
  "demo.docsD.profile.exPersonWhy":
    "Default centered alignment with ring-accent-soft Avatar, a top-ruled stats list and a Follow button in actions, demonstrating actions inside a passive card.",
  "demo.docsD.profile.exRoleTitle": "Headline over subtitle precedence",
  "demo.docsD.profile.exRoleWhy":
    "Left card passes both headline and subtitle (only headline renders via ??), while right card omits headline so subtitle appears.",
  "demo.docsD.profile.inhStandalone":
    "ProfileCardProps is standalone; className merges on the root article after default padding/alignment classes (via cn(), so overrides work), with no rest spread or ref forwarding.",
  "demo.docsD.profile.matFrag":
    "Surface card and title typography fragments from @hezhijie0327/zjdesign/styles — override background or border via className only for specific hierarchy needs.",
  "demo.docsD.profile.matShell":
    "CARD gives rounded ivory paper with diffuse optics and border, while CARD_TITLE sets shared heading type with truncate added only for start alignment.",
  "demo.docsD.profile.matSummary":
    "Grounded identity card on ivory CARD (bg-surface, paper-optics) that never lifts on hover. Identity accents come from the avatar's accent-soft ring in center mode and compact Tag chips.",
  "demo.docsD.profile.propActions":
    "Wrapping action row below stats (or bio) holding buttons or links, centered or start-aligned to match align.",
  "demo.docsD.profile.propAttributes":
    "Custom node slot below chips (also flex-wrap with mt-3) for badges, links or custom chips that should not be auto-wrapped in Tag.",
  "demo.docsD.profile.propAvatar": "Avatar image URL forwarded to Avatar src; omit to show initials or fallback icon.",
  "demo.docsD.profile.propBio": "One-paragraph muted description below the role line; omitted when falsy.",
  "demo.docsD.profile.propChips":
    "Items rendered as xs Tags in a wrapping row when non-empty. Can coexist with attributes (chips row renders first).",
  "demo.docsD.profile.propHeadline":
    "Role line in accent text below name; wins over subtitle via headline ?? subtitle (an empty string suppresses subtitle too).",
  "demo.docsD.profile.propIcon":
    "Custom avatar fallback node (such as an organization brand mark) used before initials or the default UserRound glyph.",
  "demo.docsD.profile.propName":
    "Name in h3 CARD_TITLE (truncated in start mode). Pass a string so Avatar also gets a name string for initials.",
  "demo.docsD.profile.propStats":
    "Label/value pairs in a hairline-ruled dl with uppercase dt and bold serif tabular-nums dd; omitted when empty.",
  "demo.docsD.profile.propSubtitle":
    "Fallback role line shown only when headline is nullish (undefined or null), rendered in the same accent style.",
  "demo.docsD.profile.relAuthor":
    "Compact byline attribution card when you need role or follow framing rather than full profile sections.",
  "demo.docsD.profile.relAvatar": "Avatar atom handling src, initials and fallback content.",
  "demo.docsD.profile.relEntity": 'Route preset demonstrating align="start" anatomy on the same ProfileCard component.',
  "demo.docsD.profile.relTag": "Tag atom wrapped around each chips item at xs size.",
  "demo.docsD.profile.varAvatar":
    "URL avatar or initials fallback: without avatar, Avatar derives initials from string name (or icon/UserRound when blank).",
  "demo.docsD.profile.varCenter":
    "Classic centered card (p-6) with a 64px avatar ringed in accent-soft and centered chips, stats and actions rows.",
  "demo.docsD.profile.varRoleLine":
    "Shows at most one accent role line: headline if non-nullish, else subtitle — never both stacked together.",
  "demo.docsD.profile.varStart":
    'Start alignment ("start") renders the horizontal entity header (compact md avatar, truncating name, left-aligned rows); default "center" keeps stacked centered layout.',
  "demo.docsD.profile.when":
    'Identity summary card combining avatar, serif name, accent role line, bio, tags, stats and actions on passive CARD. Use default align="center" for personal profiles and align="start" for organization or repository headers.',
  "demo.docsD.prog.behCleanup":
    "Effect cleanup clears timer (clearTimeout) and detaches image.onload = null; image.onerror = null; on thumbnail/full/delayMs change or unmount — so rapid thumbnail scrolling never swaps in stale full images after component unmounted or row recycled for a different URL.",
  "demo.docsD.prog.behSelect":
    "Live image gets select-none class (user-select: none) so image search grids and lightbox thumbnails do not highlight blue text/image selections during drag/multi-select gestures.",
  "demo.docsD.prog.behSyncSrc":
    "Initial src comes from useState(thumbnail): thumbnail is rendered on the very first paint with no flash of empty box. If thumbnail itself fails to load, Image's native onError marks failure and shows failed tile.",
  "demo.docsD.prog.exEmptyTitle": "Empty thumbnail renders failure tile without fetching full",
  "demo.docsD.prog.exEmptyWhy":
    "thumbnail='' is falsy so full is never requested and Image receives undefined src -> renders its failed span immediately. Deterministic offline and zero broken-image requests.",
  "demo.docsD.prog.exStagedTitle": "Two-stage thumbnail-to-full preload swap (short delay)",
  "demo.docsD.prog.exStagedWhy":
    "thumbnail paints immediately as initial img src; after delayMs=200ms the full URL preloads off-DOM and swaps on load without fade flash (fade=false on inner Image). Both URLs here are real local assets.",
  "demo.docsD.prog.inhStandalone":
    "ProgressiveImageProps is standalone: className and fallbackClassName go to inner Image's <img> and failure span respectively. Inner Image is hard-wired with eager (loading='eager'), fade={false} (no opacity fade) and fit='contain' merged with your className (cn('select-none object-contain', className) — note className can override fit class if object-cover needed via cn tailwind-merge conflict resolution). No native onLoad/onError props accepted.",
  "demo.docsD.prog.propAlt":
    "Alt text string passed to inner Image atom (also used as aria-label if failure tile renders — failure branch uses Image's alt-based aria-label). Default '' in destructuring.",
  "demo.docsD.prog.propDelay":
    "Delay in milliseconds before starting off-DOM full-image fetch, giving thumbnail a beat to paint first (default 600 in destructuring). Note timer starts AFTER delayMs — actual swap happens after fetch+decode on top of delayMs (full network decode duration adds to perceived time).",
  "demo.docsD.prog.propFallbackClass":
    "Fallback tile classes forwarded to Image fallbackClassName. Keep geometry matched to your live className slot so failure does not jump layout.",
  "demo.docsD.prog.propFull":
    "Full-resolution image URL swapped in only after off-DOM Image.onload confirms it decoded. Failure (image.onerror) falls back to keeping thumbnail.",
  "demo.docsD.prog.propGlyph":
    "Custom failure tile glyph ReactNode passed as Image's fallback (children ?? <ImageOff aria-hidden='true' className='size-10' /> — default ImageOff is size-10 = 40px, larger than plain Image's size-4 default).",
  "demo.docsD.prog.propThumbnail":
    "Instant placeholder thumbnail URL. Also resets displayed src whenever thumbnail identity changes (useEffect calls setSrc(thumbnail) on [thumbnail, full, delayMs] changes).",
  "demo.docsD.prog.relFallbackImage": "Single-source Image atom with full fallback/caption/hideOnError/fade controls.",
  "demo.docsD.prog.relImageGrid":
    "Image grid layout for results pages pairing progressive thumbnails with responsive columns.",
  "demo.docsD.prog.relLightbox": "Lightbox surfaces for zoomable full-resolution viewing after selecting a thumbnail.",
  "demo.docsD.prog.relMediaTile":
    "Picker square tile using Image atom directly for thumbnail grids with selection state.",
  "demo.docsD.prog.varSameOrEmpty":
    "When thumbnail equals full (or full is empty) the preload timer is skipped (!thumbnail || !full || full === thumbnail), so single-source URLs never double-fetch. When thumbnail is empty/missing, ProgressiveImage passes undefined src to Image which renders the failed tile right away — passing full alone without a thumbnail NEVER loads full.",
  "demo.docsD.prog.varStaged":
    "thumbnail and full DIFFER: thumbnail paints on first render (useState(thumbnail)), timer starts after delayMs (default 600ms), off-DOM new window.Image() loads full — swaps on load, keeps thumbnail on error.",
  "demo.docsD.prog.when":
    "ProgressiveImage is the two-stage thumbnail-then-full image (the image-results lightbox pattern): it paints the thumbnail immediately through the Image atom (fade={false}, eager) and after delayMs preloads full off-DOM, swapping src only once full has decoded (onload) with zero blank flash. Use it for search image grids or lightbox transitions where a low-res thumbnail is already in memory; use Image directly for single-source images.",
  "demo.docsD.radio.behCheckedGate":
    "Change handler returns early unless event.target.checked is true. Inside a group, group.onValueChange is called instead of Radio's own onValueChange prop.",
  "demo.docsD.radio.behDot":
    "The 18px ring turns border-accent-strong on selection while a 10px solid dot scales from 0 to 1 with dur-base ease-spring; focus ring comes from peer-focus-visible.",
  "demo.docsD.radio.behLabel":
    "Each Radio wraps its sr-only input and ring in a native label; when children is provided a text span renders beside the ring so clicking text selects it.",
  "demo.docsD.radio.behNativeKeys":
    'Native input[type="radio"] elements sharing one name give browser keyboard behavior for free: Tab enters at the checked radio and arrow keys move selection, firing change into the group.',
  "demo.docsD.radio.exPlanTitle": "Controlled plan group with one disabled option",
  "demo.docsD.radio.exPlanWhy":
    "Group supplies shared name and value through context while label names the radiogroup; only the Enterprise Radio is disabled.",
  "demo.docsD.radio.exVerticalTitle": "Vertical uncontrolled group from defaultValue",
  "demo.docsD.radio.exVerticalWhy":
    "Omitting value keeps selection in internal state seeded by defaultValue while onValueChange updates external readout state; vertical stacks options top to bottom.",
  "demo.docsD.radio.inhRadio":
    "Radio forwards ref to its sr-only input and spreads native props except onChange, while group context overrides name and checked and disabled comes only from Radio itself.",
  "demo.docsD.radio.inhStandalone":
    'RadioGroupProps is standalone without div rest spread. Root renders role="radiogroup" and aria-label={label} with className merged on it; wrap in Field or div for fieldset or data-* needs.',
  "demo.docsD.radio.propChildren":
    "Radio items (optionally inside layout wrappers, since context passes through React tree). Each Radio keeps its value, label children and disabled state.",
  "demo.docsD.radio.propDefaultValue":
    "Seeds internal selection state once for uncontrolled groups; ignored whenever value is provided.",
  "demo.docsD.radio.propLabel":
    "Accessible group name set as aria-label on the radiogroup container; pass a concise localized string.",
  "demo.docsD.radio.propName":
    "Shared native name given to all child radio inputs (defaults to a generated rg-* id). Pass an explicit name for native form submission.",
  "demo.docsD.radio.propOnValueChange":
    "Called with the newly checked string value on user selection; uncontrolled groups also update internal state.",
  "demo.docsD.radio.propValue":
    "Controlled selected string value. When defined it overrides internal state; match one child's value or pass an unmatched string for none selected.",
  "demo.docsD.radio.propVertical":
    "Stacks radios in a vertical flex column (items-start, gap-2.5) instead of the default wrapping horizontal row.",
  "demo.docsD.radio.relCheckbox": "Independent multi-selection using the same sr-only native input pattern.",
  "demo.docsD.radio.relSegmented": "Segmented pill switch for compact toolbar view modes rather than form fields.",
  "demo.docsD.radio.relSelect": "Dropdown select when options are too numerous to display all at once.",
  "demo.docsD.radio.relToggle":
    "Chip-styled aria-pressed toggles for pressed-button filters instead of circular radios.",
  "demo.docsD.radio.typeRadioProps":
    "RadioProps extends InputHTMLAttributes omitting children and onChange, adding onValueChange and ReactNode children. Pass string value on each Radio.",
  "demo.docsD.radio.varControlled":
    "Controlled mode is active when value !== undefined and updates via onValueChange; otherwise internal state handles selection from defaultValue.",
  "demo.docsD.radio.varOptionDisabled":
    "disables just one Radio option. There is no group-level disabled prop on RadioGroup, so disable each option or wrap the group when disabling everything.",
  "demo.docsD.radio.varRow":
    "Default horizontal flex row with 20px column gaps wraps onto multiple lines on narrow containers.",
  "demo.docsD.radio.varVertical":
    "Left-aligned vertical stack with 10px gaps, suited to long option labels or options with supporting text.",
  "demo.docsD.radio.when":
    "Use RadioGroup with Radio children for mutually exclusive choices among a few visible options (plans, layouts, delivery modes) with native arrow-key grouping. Long lists use Select or Combobox; multi-select uses Checkbox.",
  "demo.docsD.rate.behControlled":
    "current resolves as value ?? inner; commit updates inner only when value is undefined and always calls onChange. Hover preview moves independently without committing.",
  "demo.docsD.rate.behHover":
    "Pointer entering a star sets hover so fill follows hover ?? current and the hovered star scales to 1.1; leaving the root clears hover without firing onChange.",
  "demo.docsD.rate.behKeys":
    "ArrowRight/ArrowUp add 1 and ArrowLeft/ArrowDown subtract 1 from current (clamped to 0..count), Home sets 0 and End sets count; handled keys prevent default and commit.",
  "demo.docsD.rate.exClearTitle": "Clearable rating with live readout",
  "demo.docsD.rate.exClearWhy":
    "Controlled value and onChange sync stars to host state while allowClear lets a click on the active star reset to 0; Home and arrows cover keyboard clearing.",
  "demo.docsD.rate.exReadOnlyTitle": "Read-only image vs seven-star scale",
  "demo.docsD.rate.exReadOnlyWhy":
    'Contrasts a readOnly rate exposed as role="img" (not slider, no tab stop) with an interactive 7-point count scale in host state.',
  "demo.docsD.rate.inhStandalone":
    "RateProps is standalone with no DOM rest spread or ref forwarding. className merges on the root div; query by role slider (or img when readOnly) named by label.",
  "demo.docsD.rate.propAllowClear":
    "Clicking the currently selected star commits 0 instead of its index. Keyboard clearing uses Home or arrow keys (Delete is not bound).",
  "demo.docsD.rate.propCount":
    "Number of stars rendered and maximum scale value (aria-valuemax and End key target). Pass a positive integer.",
  "demo.docsD.rate.propDefaultValue":
    "Initial uncontrolled score (defaults to 0) read once by useState; ignored when value is supplied.",
  "demo.docsD.rate.propLabel":
    "Accessible name applied as aria-label; falls back to the localized built-in score label from useZjT when omitted.",
  "demo.docsD.rate.propOnChange":
    "Receives the committed integer value clamped to [0, count] from clicks or keyboard steps, never from hover preview.",
  "demo.docsD.rate.propReadOnly":
    'Switches to non-interactive display: role="img", tabIndex -1, no aria-valuemin/max/now and pointer/key handlers return early.',
  "demo.docsD.rate.propValue":
    "Controlled score (value ?? inner). Commit clamps to [0, count]; aria-valuenow also clamps to bounds while star fill uses n <= shown directly.",
  "demo.docsD.rate.relField":
    "Adds form hint or error copy, but Field's label-click focus fallback targets inputs only — keep aria naming on Rate's own label.",
  "demo.docsD.rate.relSlider": "Continuous numeric input when fractional or non-star steps are required.",
  "demo.docsD.rate.relStatistic":
    "Display a score as numeric text with a label when interactive stars are unnecessary.",
  "demo.docsD.rate.relSwitch": "Use for yes/no preferences rather than graded scores.",
  "demo.docsD.rate.varClear":
    "Toggles a commit back to 0 when clicking star n === current; hover preview behavior stays unchanged.",
  "demo.docsD.rate.varCount":
    "Renders count stars in a single inline-flex row; default 5 suits standard ratings while 7 or 10 fit wider scales.",
  "demo.docsD.rate.varInteractive":
    'One focusable role="slider" container with aria-valuemin 0, aria-valuemax count and clamped aria-valuenow, surrounded by a focus-visible ring.',
  "demo.docsD.rate.varReadOnly":
    'Exposes role="img" with the accessible label and removes range attributes, tab stop and interaction styling for pure score summaries.',
  "demo.docsD.rate.when":
    'Use Rate for integer star ratings or score summaries in a single Tab-stop role="slider" (or role="img" when readOnly). Steps are whole integers — half-star precision is unsupported; use Slider for fractional values.',
  "demo.docsD.receipt.behMono":
    "The slip base font is font-mono text-sm text-ink, while the title uses CARD_TITLE_SM (font-serif text-base font-semibold) and total uses font-serif text-lg font-bold text-accent; line values stay tabular-nums so decimals align cleanly.",
  "demo.docsD.receipt.behNoCalc":
    "ReceiptCard is purely presentational: it sums nothing and formats no currency. Host computes total from lines (including muted discount rows) and passes formatted strings for every value and total.",
  "demo.docsD.receipt.behTruncate":
    "Labels are capped at max-w-[60%] with truncate so long labels ellipsize instead of crushing the dotted leader or pushing values out of the slip. Keep values concise or put long details in a preceding paragraph.",
  "demo.docsD.receipt.exBareTitle": "Bare receipt without tape or stamp footer",
  "demo.docsD.receipt.exBareWhy":
    "With tape omitted root stays w-fit (wrap content) on .paper-contour and stamp/stampNote omitted removes the footer row completely — keep title, lines and total focused.",
  "demo.docsD.receipt.exTapeTitle": "Taped receipt with leading icons, muted line and stampNote",
  "demo.docsD.receipt.exTapeWhy":
    "Passing tape moves className to the outer relative group and renders Tape w-28 above the unclipped contour; a leading slot centers that row while stampNote and stamp share a space-between footer.",
  "demo.docsD.receipt.inhClassName":
    "className target changes with tape! Without tape, className merges on the outer .paper-contour max-w-full w-fit wrapper; WITH tape, className merges on the outer <div className={cn('relative w-full', className)}> while inner .paper-contour gets fixed 'w-full'. Root <article> itself keeps fixed paper-receipt classes.",
  "demo.docsD.receipt.matFrag":
    "CARD_TITLE_SM and RECEIPT_LEADER are exported from @hezhijie0327/zjdesign/styles; .paper-contour and .paper-receipt are token CSS paper-physics classes from tokens/paper.css.",
  "demo.docsD.receipt.matLines":
    "Dashed header/total rules (border-line dashed) contrast with the dotted flex-1 leader line (RECEIPT_LEADER: mx-1 min-w-4 flex-1 border-b border-dotted border-line/80) between each label and value.",
  "demo.docsD.receipt.matSummary":
    "ReceiptCard's material is punched thermal paper, NOT a standard rounded card: .paper-contour (unclipped wrapper carrying drop-shadow contour filter) holds .paper-receipt (serrated top/bottom sawtooth mask) so shadow follows the torn-paper silhouette rather than a rectangle. Receipts drop CARD and paper-optics intentionally.",
  "demo.docsD.receipt.propLines":
    "Required readonly ReceiptLine[] items in the <dl> body. Label <dt> truncates at max-w-[60%] with text-control size; value <dd> is shrink-0 tabular-nums (formatted money strings like '¥1.16' or '-¥0.12' supplied by host, with currency/unit decided by host); aria-hidden dotted leader span (RECEIPT_LEADER) fills the middle.",
  "demo.docsD.receipt.propMeta":
    "Optional mono line under title (mt-1 text-xs tracking-[0.15em] text-ink-3) for date, order number or terminal info.",
  "demo.docsD.receipt.propStamp":
    "Trailing stamp/seal slot ReactNode at the foot of the receipt (e.g. a circular PAID stamp, Badge or Postmark component).",
  "demo.docsD.receipt.propStampNote":
    "Optional mono serial/note line to the left of the stamp (font-mono text-xs tracking-wider text-ink-3, e.g. 'NO. 20261225-0042').",
  "demo.docsD.receipt.propTape":
    "Optional PaperTapeProps ({ corner?: TapeCorner; seed: string; className?: string }). Renders <Tape className={cn('w-28 bg-accent-soft/80', tape.className)} corner={tape.corner} seed={tape.seed} /> above the receipt sheet; seed is required and drives deterministic tape placement.",
  "demo.docsD.receipt.propTitle":
    "Receipt head title (merchant or order label) in <h3 className={cn(CARD_TITLE_SM, 'tracking-wide')}> centered inside a bottom-dashed header.",
  "demo.docsD.receipt.propTotal":
    "Required final amount ReactNode rendered in <span className='font-serif text-lg font-bold tabular-nums text-accent'> on the total row above the dashed top border. Rendered verbatim (pass unit/currency in the string if desired).",
  "demo.docsD.receipt.propTotalLabel":
    "Optional label beside total (<span className='text-control font-medium text-ink'>, defaults to undefined — pass a string like 'Total' so the left cell is not empty).",
  "demo.docsD.receipt.relDescriptions":
    "Structured label/value metadata list when you need plain aligned fields without the serrated paper metaphor.",
  "demo.docsD.receipt.relPolaroid":
    "Combined showcase page pairing PolaroidCard print mats with ReceiptCard (and taped receipt examples).",
  "demo.docsD.receipt.relPostmark":
    "Circular postmark component (from ./paper) for a stamp slot that is actually decorative vs informational.",
  "demo.docsD.receipt.relTable": "Multi-column row data table when receipts exceed a two-column label/value slip.",
  "demo.docsD.receipt.varBare":
    "Omit tape, stamp and meta for a clean compact till slip (root is .paper-contour w-fit max-w-full, sized to content width unless you pass className='w-full').",
  "demo.docsD.receipt.varLines":
    "Line items support label, value plus optional muted (discount/gift row in text-ink-3) and leading (thumbnail/icon span — switches row from items-baseline to items-center).",
  "demo.docsD.receipt.varStamp":
    "Stamp row renders only when stamp or stampNote is truthy: stampNote sits left and stamp sits right (justify-between) when both present, otherwise stamp aligns end (justify-end).",
  "demo.docsD.receipt.varTape":
    "tape={{ seed, corner? }} renders a washi Tape as a SIBLING above .paper-contour inside an outer relative w-full wrapper so the sawtooth mask never cuts the tape.",
  "demo.docsD.receipt.when":
    "Use ReceiptCard for itemized totals, token-usage cost breakdowns, order summaries or invoice-like receipts where mono figures, dotted leaders and serrated paper communicate a till-printed slip. Its root IS punched paper (.paper-receipt sawtooth mask inside unclipped .paper-contour), not a rounded card — do not wrap it in CARD fragments. Use Descriptions or Table for general key-value data without a receipt metaphor.",
  "demo.docsD.recipe.behA11y":
    "Because clickable RecipeCard sets role='button' on the root article, cover Badge and ingredient Tags are non-interactive visual chips (Tag/Badge without onClick) — never pass interactive links/buttons as title/ingredients ReactNodes on an onClick card.",
  "demo.docsD.recipe.behImageLoad":
    "Cover rides the family Image atom: load-failure swaps to the opaque failure tile at the exact same size-full geometry (no collapsed cover box). Pass stable cover URLs; cover changes reset load state through Image's useImgFallback pipeline.",
  "demo.docsD.recipe.exCoverTitle": "Interactive recipe card with photo, tag, meta and ingredients",
  "demo.docsD.recipe.exCoverWhy":
    "String title also names cover alt; minutes and servings format as 25m and ×2 beside their icons, and ingredients map to xs Tag chips.",
  "demo.docsD.recipe.exRuledTitle": "Passive coverless recipe with ruled-paper fallback cover",
  "demo.docsD.recipe.exRuledWhy":
    "Omitting cover uses the project-cover ruled div and omitting minutes/servings removes the meta row while title, tag and ingredients stay cleanly spaced.",
  "demo.docsD.recipe.inhStandalone":
    "RecipeCardProps is standalone: className merges on the root <article> (overflow-hidden group) via cn() — no href or DOM rest spread. Use onClick for navigation or wrap in a link card only if you restructure interactive roles cleanly (prefer onClick).",
  "demo.docsD.recipe.matCover":
    "The media slot is aspect-phi (golden-ratio height/width frame) and tag chip is an opaque neutral Badge on bg-surface text-ink so label legibility never depends on the underlying photo's brightness.",
  "demo.docsD.recipe.matFrag":
    "All three fragments are from @hezhijie0327/zjdesign/styles; .project-cover ruled-paper CSS language lives in tokens CSS rather than fragments.ts.",
  "demo.docsD.recipe.matLift":
    "CARD_HOVER_LIFT vs CARD is selected purely by onClick presence — hosts never toggle hover-lift via className hacks on passive cards.",
  "demo.docsD.recipe.matSummary":
    "RecipeCard is an overflow-hidden CARD surface (group) with an aspect-phi media header that overflows cleanly: passive cards use CARD (paper-optics surface) while clickable cards use CARD_HOVER_LIFT for pickup on hover, with title color transition only on clickable cards.",
  "demo.docsD.recipe.propCover":
    "Cover image URL string (resolved via Image atom so host asset URLs work normally). Omit to render the ruled-paper .project-cover div instead of an image.",
  "demo.docsD.recipe.propIngredients":
    "Optional ingredient strings/nodes (readonly ReactNode[]) rendered as <ul className='mt-2.5 flex flex-wrap gap-1.5'> of <Tag size='xs'> items when ingredients.length > 0.",
  "demo.docsD.recipe.propMinutes":
    "Optional numeric prep minutes rendered as {minutes}m beside a size-3 Clock icon (formatted verbatim, so pass 25 not '25 min'). Check uses !== undefined so minutes={0} still renders.",
  "demo.docsD.recipe.propOnClick":
    "Optional () => void handler making the whole card clickable and keyboard-activatable (Enter and Space with preventDefault). Keep inner tags/badge non-interactive so there are no nested buttons.",
  "demo.docsD.recipe.propServings":
    "Optional numeric serving count rendered as ×{servings} beside a size-3 Users icon (uses !== undefined check so servings={0} also renders).",
  "demo.docsD.recipe.propTag":
    "Optional cuisine/category chip rendered as <Badge tone='neutral' variant='soft' className='absolute start-2.5 top-2.5 bg-surface text-ink'> over the top-start corner of the cover — opaque bg-surface keeps contrast AA over any photo (never translucent glass over food photos).",
  "demo.docsD.recipe.propTitle":
    "Required card heading <h3 className={cn(CARD_TITLE, onClick && 'transition-colors group-hover:text-accent')}> and source of Image alt when title is a string (ReactNode title yields alt='' on cover image).",
  "demo.docsD.recipe.relEvent":
    "Companion schedule/event card in the matter scene family with passive vs clickable lift parity.",
  "demo.docsD.recipe.relImageAtom":
    "The underlying Image atom powering RecipeCard covers with fallbackClassName and fit.",
  "demo.docsD.recipe.relProject":
    "Project portfolio card with similar cover + meta card rhythm for non-food project showcases.",
  "demo.docsD.recipe.relTag": "The Tag primitive used for ingredient chips (size='xs').",
  "demo.docsD.recipe.varCover":
    "cover URL renders load-aware Image atom (fit='cover', size-full, fallbackClassName='size-full') with alt taken from string title (or '' when title is a ReactNode); failed image falls back to family failed tile.",
  "demo.docsD.recipe.varInteractive":
    "onClick presence switches article to role='button' tabIndex=0 with Enter/Space key handling and CARD_HOVER_LIFT (plus group-hover:text-accent on title); passive cards stay on CARD.",
  "demo.docsD.recipe.varMeta":
    "minutes and servings render conditionally per item: {minutes}m with Clock icon and ×{servings} with Users icon — pass either one alone or both; omitting both removes the whole meta row.",
  "demo.docsD.recipe.varRuled":
    "cover omitted renders decorative ruled-paper cover <div aria-hidden='true' className='project-cover size-full' /> in the same aspect-phi media slot so card heights stay aligned.",
  "demo.docsD.recipe.when":
    "RecipeCard is the kitchen/recipe card scene: a golden-ratio (aspect-phi) cover photo or ruled-paper fallback, an AA-safe opaque label chip over the photo, serif title, prep-time/serving mono meta and ingredient Tag chips. Use it for cooking recipes, menu cards or food-blog grids. Pass onClick for detail navigation (adds card lift and keyboard activation); leave cover empty only when the decorative ruled-paper cover is desired.",
  "demo.docsD.scroll.behObserver":
    "ResizeObserver (when available) observes BOTH the scroller element and the inner content box and disconnects on unmount; initial measurement runs on mount and when maxHeight changes. Each scroll event updates edge state (setEdges) so inline maskImage reflects current start/end overflow (4px threshold). Keep scrolled list children lightweight because scrolling re-renders the wrapper component on each scroll event.",
  "demo.docsD.scroll.behRtl":
    "RTL support: horizontal edge direction string flips between 'to left' (rtl) and 'to right' (ltr) using getComputedStyle(el).direction === 'rtl', and horizontal offset reads Math.abs(el.scrollLeft).",
  "demo.docsD.scroll.behTouch":
    "Edge fades use CSS mask-image (alpha channel only) — zero extra positioned overlay elements sit over rows so text selection, links and button clicks inside scrolled content are never intercepted by mask layers.",
  "demo.docsD.scroll.exHorizTitle": "Horizontal ScrollShadow with fade and hidden scrollbar",
  "demo.docsD.scroll.exHorizWhy":
    "orientation='horizontal' puts content in a w-max track with overflow-x-auto overflow-y-hidden on the scroller itself — tags scroll sideways inside the card without ever widening the 320px page. scrollbarNone hides the scrollbar track.",
  "demo.docsD.scroll.exReachTitle": "Vertical ScrollShadow with onReachBottom callback",
  "demo.docsD.scroll.exReachWhy":
    "maxHeight='10rem' caps scroll height while onReachBottom fires when scrollTop + clientHeight comes within 24px of scrollHeight — host guards repeated calls with a state flag.",
  "demo.docsD.scroll.inhStandalone":
    "ScrollShadowProps is standalone: className merges on the scroll container div itself (cn overflow classes, scrollbar class, className) — so rounded-card border border-line and max-w constraints go straight onto the scrolling box. Inline style with maskImage/maxHeight is set by component — do not pass custom style (not in props) to avoid conflict.",
  "demo.docsD.scroll.matFrag":
    "SCROLLBAR_NONE is imported directly by ScrollShadow.tsx from src/styles/fragments.ts (scrollbar-hiding utility fragment).",
  "demo.docsD.scroll.matMask":
    "Inline linear-gradient maskImage fades the CONTENT pixels themselves into transparency at masked edges (alpha mask, not a colored gradient box painted over rows) — works correctly over any card background or dark tier without halo mismatch, and is RTL-direction aware.",
  "demo.docsD.scroll.matSummary":
    "ScrollShadow is a pure scroll behavior shell with NO background, border or surface color of its own: resting classes are only overflow + scrollbar classes (overflow-y-auto + THIN_SCROLLBAR, or overflow-x-auto overflow-y-hidden + SCROLLBAR_NONE). It relies on host card surface underneath (e.g. wrap in CARD or rounded-card border-line bg-surface).",
  "demo.docsD.scroll.propChildren":
    "Scrollable content rendered inside the scroller (wrapped in an inner <div className='w-max'> track when horizontal). Keep rows width-constrained by parent (min-w-0) so the scroller itself never expands wider than its host card.",
  "demo.docsD.scroll.propMaxHeight":
    "CSS length string (e.g. '12rem' or '320px') applied as inline style.maxHeight on vertical scroller — provides the height cap that makes content overflow vertically. Optional (undefined = no max-height cap unless constrained by host flex parent); effect re-measures when maxHeight changes.",
  "demo.docsD.scroll.propOnReach":
    "Optional callback fired on scroll events when user is within 24px of end along active axis: vertical scrollTop + clientHeight >= scrollHeight - 24, horizontal maxOffset - Math.abs(scrollLeft) <= 24. NO built-in debounce and fires on EVERY qualifying scroll event — host should guard with its own loading/hasMore flag (e.g. only fetch next page if !loading && hasMore).",
  "demo.docsD.scroll.propOrientation":
    "'vertical' (default) or 'horizontal' — decides scroller overflow classes, inner wrapper w-max, edge measurement along axis (Math.abs(scrollLeft) so negative RTL scrollLeft also measures correctly) and mask direction (to right or to left when RTL, to bottom vertical).",
  "demo.docsD.scroll.propScrollbarNone":
    "Boolean (default undefined = false): applies SCROLLBAR_NONE instead of THIN_SCROLLBAR class while keeping native overflow scroll behavior.",
  "demo.docsD.scroll.relFlow":
    "Infinite/mixed result stream where ScrollShadow or main scroll onReachBottom can drive next-page fetch (host guards loading state).",
  "demo.docsD.scroll.relList": "List rows inside a bounded scroll panel paired with ScrollShadow fade cues.",
  "demo.docsD.scroll.relTable":
    "Data table inside ScrollShadow when a data table sits inside a fixed-height scrolling panel (or MarkdownTable's built-in horizontal scroller).",
  "demo.docsD.scroll.varEdgeOnly":
    "Mask applies ONLY on edges that actually have hidden overflow (threshold 4px: start = offset > 4, end = maxOffset - offset > 4): at initial top position top fade is OFF (content starts crisp) and only bottom fade shows; scrolled to bottom bottom fade turns off. When neither end overflows maskImage is undefined (no mask at all!).",
  "demo.docsD.scroll.varFade":
    "fade is fade edge size in px along active axis (default 14 from destructuring). Mask gradient linear-gradient(direction, transparent 0, black <fade>px, black calc(100% - <fade>px), transparent 100%) paints via inline maskImage and WebkitMaskImage.",
  "demo.docsD.scroll.varOrientation":
    "orientation='vertical' (default) scrolls Y (overflow-y-auto) and masks along to bottom (or rtl=false); orientation='horizontal' sets overflow-x-auto overflow-y-hidden and puts children inside an inner <div className='w-max'> track so flex/inline items lay on one wide line.",
  "demo.docsD.scroll.varScrollbar":
    "scrollbarNone switches scrollbar class from component default thin scrollbar to SCROLLBAR_NONE (hides scrollbar track while content still scrolls via wheel/touch/trackpad — never disables scrolling itself).",
  "demo.docsD.scroll.when":
    "ScrollShadow wraps an overflowing list, table strip or horizontal chip row with alpha mask-image edge fades (not overlay divs) and optional reach-bottom pagination callback. It owns the scroll container (overflow-y-auto or overflow-x-auto overflow-y-hidden) and measures overflow via scroll events and ResizeObserver. Use for scrollable panels where partial fade signals more content without hard clipping; use Table/ProTable when you need column headers and pagination controls.",
  "demo.docsD.sealed.behActions":
    "Unlocked sheet action bar (top-right of DossierSheetView, host-supplied actions slot) renders unlocked?.markdown !== undefined && <CopyButton value={unlocked.markdown} label={labels.copyMarkdown ?? t('copy.markdown')} /> plus <PrintButton brand={brand} closeLabel={labels.printClose} hint={labels.printHint} label={labels.print} title={post.title} wordmark={false} /> — Markdown copy button appears only when decrypted envelope carries a markdown sibling payload; PrintButton uses the sheet's own [data-print-source] container as print source.",
  "demo.docsD.sealed.behCryptoSafety":
    "Decryption runs browser-side WebCrypto (PBKDF2/AES-GCM envelope via ./crypto primitives — node seal side is never imported into browser). Session unlock cache stores unlocked bundles in memory for the page session (getCachedUnlock / unlockCachedEnvelope with empty passphrase after first unlock — key material cached so sibling variants sharing key material open silently without re-deriving from passphrase on every switch).",
  "demo.docsD.sealed.behRevealScroll":
    "When unlock succeeds via LockScreen onSubmit (createUnlockSubmit(unlockKeyFor(lang), post.locked, bundle => { revealSheet.current = true; setBundles(...) }, { assetSlug: base.slug })), it marks revealSheet ref and stores bundle; an effect on sheet then checks if sheet top sits above sticky app bar + 40px clearance (.app-bar rect height + 40) and smoothly scrolls window via animateScroll only if hidden under header — under reduced motion animateScroll jumps instantly. Language switches from initial cached mounts do NOT set revealSheet so revisiting unlocked variants never yanks scroll.",
  "demo.docsD.sealed.behUnlockParse":
    "Unlocked bundles map variant -> UnlockedBundle: sheet is memoized unlocked ? parseDossierSheet(unlocked.html) : null — decrypted HTML is parsed into the structured DossierSheet model (letterhead + bands) and handed to DossierSheetView with fallbackName={post.title}, unitLabels (labels.units with catalog fallbacks), postmark (current viewing date YYYY.MM.DD), renderProse and needsKatex={post.needsKatex}.",
  "demo.docsD.sealed.exOpenTitle": "Unsealed public brief branch (contentHtml without locked envelope)",
  "demo.docsD.sealed.exOpenWhy":
    "base carries contentHtml and no locked envelope so SealedDossier renders SectionHeading plus renderProse(contentHtml) immediately with no LockScreen, PBKDF2 work or network call. The encrypted sibling-unlock workflow stays in the interactive Playground above.",
  "demo.docsD.sealed.inhStandalone":
    "SealedDossierProps is standalone: root is <div className={className}> (optional className merges on that outer div). Inside it always renders <SectionHeading className='print-hide' en={labels.sectionEn} title={labels.sectionTitle} variant='plain' /> first, followed by either the unlocked [data-print-source] sheet div (containing DossierSheetView) or the <div className='mx-auto max-w-3xl'> LockScreen/unsealed wrapper.",
  "demo.docsD.sealed.inhVariantTypes":
    "DossierVariant, LockedEnvelope (from crypto/types or ./crypto types via package exports) and SealedDossierLabels types are exported; LockScreen labels type LockScreenLabels comes from package main barrel. Use Partial<LockScreenLabels> inside labels.lock — partial means omitted keys let LockScreen use its own built-in defaults.",
  "demo.docsD.sealed.propActive":
    "Controlled active variant selector ('base' default or 'alt' when alt exists) — host connects Segmented/tab state to switch language; switching updates displayed post/labels date and triggers silent sibling unlock if eligible.",
  "demo.docsD.sealed.propAlt":
    "Optional sibling-language DossierVariant sealed with compatible key material so cached session unlock can open it without re-prompting passphrase.",
  "demo.docsD.sealed.propBase":
    "Required DossierVariant for primary document ({ slug: string; title: string; date?: string; locked?: LockedEnvelope; contentHtml?: string; needsKatex?: boolean }). slug identifies variant for cache keys and LockScreen seed; title is used for sheet fallbackName and print title; date formats closing postmark.",
  "demo.docsD.sealed.propBrand":
    "Brand wordmark text & filename prefix forwarded to print actions (DossierSheetView PrintButton gets brand={brand} and wordmark={false} so bare-sheet paper print omits an extra brand header line while keeping filename prefix).",
  "demo.docsD.sealed.propLabels":
    "Required SealedDossierLabels — ONLY sectionTitle: string is strictly required; optional: sectionEn, copyMarkdown (falls back t('copy.markdown')), print, printClose, printHint, lock (Partial<LockScreenLabels> passed to LockScreen labels), units ({ age?, experience?, year? } defaulting to package i18n dossier unit labels). Always supply complete lock labels for a polished localized unlock form.",
  "demo.docsD.sealed.propNamespace":
    "Session unlock cache key namespace prefix (default 'dossier' in destructuring). Use a host/slug-specific namespace to avoid cache-key collisions when multiple different sealed dossiers appear on the same page.",
  "demo.docsD.sealed.propPostmarkLabel":
    "Label stamped on the sheet's tail postmark (default 'RESUME' in destructuring); stamp date text is the current viewing date (local date when the sheet is unlocked, YYYY.MM.DD format, computed dynamically rather than the variant publish date).",
  "demo.docsD.sealed.propRenderProse":
    "Required renderer (html: string, needsKatex?: boolean) => ReactNode for HTML prose runs inside unlocked DossierSheetView (passed to DossierSheetView's renderProse) and unsealed fallback branch (called with post.contentHtml and post.needsKatex). Use host's Markdown/HTML pipeline (e.g. Markdown htmlMode='allow') with KaTeX binding when needsKatex is true.",
  "demo.docsD.sealed.relDossierSheet":
    "Unencrypted DossierSheetView component for hosts that already hold a parsed DossierSheet object (and custom print/copy header slots).",
  "demo.docsD.sealed.relLockScreen":
    "Standalone LockScreen passphrase prompt component embedded by SealedDossier before unlock.",
  "demo.docsD.sealed.relMarkdown":
    "Markdown renderer used in this demo's renderProse pipeline for HTML/markdown content inside the sheet.",
  "demo.docsD.sealed.relPrint": "PrintButton used inside unlocked dossier action bar for bare-sheet PDF printing.",
  "demo.docsD.sealed.varActive":
    "active ('base' | 'alt', default 'base') selects lang = active === 'alt' && alt ? 'alt' : 'base' — passing active='alt' without alt prop safely falls back to base variant rather than rendering undefined.",
  "demo.docsD.sealed.varLocked":
    "Locked variant (base.locked LockedEnvelope): before unlock renders <LockScreen onSubmit={createUnlockSubmit(...)} />; unlocked bundle caches in session memory via getCachedUnlock/setCachedUnlock namespace keys (namespace:slug and namespace:slug-alt).",
  "demo.docsD.sealed.varOpen":
    "Unsealed public variant (base has contentHtml and no locked): post.locked is falsy so fallback branch calls renderProse(post.contentHtml ?? '', post.needsKatex) directly — zero WebCrypto PBKDF2/AES work and zero passphrase UI. Note: unsealed branch renders renderProse HTML directly under the SectionHeading (it does NOT run parseDossierSheet or wrap in DossierSheetView, because DossierSheetView only mounts for decrypted envelopes!).",
  "demo.docsD.sealed.varSibling":
    "Sibling language switching (alt + active='alt'): once either variant is unlocked in this session (Object.keys(bundles).length > 0), switching to a sibling variant that still lacks a bundle runs unlockCachedEnvelope(cacheKey, target.locked, '', { assetSlug: base.slug }) to open it silently from cached key material (rejection caught safely and stays locked).",
  "demo.docsD.sealed.when":
    "SealedDossier is the bilingual encrypted-resume controller over LockScreen, WebCrypto envelope unlock and DossierSheetView: it renders a passphrase LockScreen until the active variant is unlocked, silently unlocks a sibling-language variant sealed under the same key material, and once decrypted renders DossierSheetView with Markdown copy + bare-sheet print actions. It also supports a public unsealed branch (contentHtml with no locked envelope) that renders host renderProse immediately without any password prompt — useful for public briefs and prefaces.",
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
  "demo.docsD.share.behComposeCard":
    "Hidden QR inside <div aria-hidden='true' className='sr-only' ref={qrBoxRef}> uses fixed canvas ink/ground pair QR_INK ('#1e1b16') and QR_BG ('#fffefb') plus alignmentColor=QR_INK (crosshairs pure ink, not green --ok) and size={120} — fixed high-contrast light ground makes QR reliably scannable in every app theme including dark/black (canvas cannot read CSS variables). serializeQrSvgForCanvas passes serialized SVG to composeShareCard.",
  "demo.docsD.share.behPlaceholders":
    "Preview area shows <img alt={labels.cardAlt} className='max-h-80 rounded-card border border-line shadow-card'> once cardUrl Blob URL resolves; before that a fixed h-80 w-56 placeholder box on bg-surface-2 shows labels.cardMaking (with animate-pulse while cardMaking true, empty text if compose finished/failed without url). composeShareCard is async — failure rejects promise which useComposedShareCard catches and resets making=false without crashing modal.",
  "demo.docsD.share.behSaveFallback":
    "Share button calls navigator.share({ text: shareText ?? cardSubtitle, title: shareTitle ?? cardTitle, url: href }).catch(() => {}) — AbortError from user dismissing native sheet is silently ignored by design, no error toast. Copy uses useCopy(2000) giving a 2000ms 'copied' feedback window on CopyLinkButton.",
  "demo.docsD.share.exOpenTitle": "Closed-by-default ShareSheet with same-origin covers",
  "demo.docsD.share.exOpenWhy":
    "Covers use local same-origin images (safe for canvas toBlob without CORS taint) and memoized array reference. Open starts false so Modal renders nothing and no canvas compose runs until clicking Share.",
  "demo.docsD.share.inhStandalone":
    "ShareSheetProps is standalone (no className prop): modal width fixed max-w-sm, body padding p-6, preview image max-h-80. Because modal portals to body via Modal, page CSS scoping that assumes ancestor selectors won't reach inside; style via props.",
  "demo.docsD.share.propBrandLines":
    "Brand/template strings required by ShareSheetProps: kicker (mono brand name beside gold dot at card top), footer (mono domain/host line at card bottom), scanLabel (caption under QR tile on card), stamp (seal text stamped in accent on card). All four are plain strings with NO defaults — ShareSheet never renders a card missing its chrome labels unless you pass empty strings explicitly.",
  "demo.docsD.share.propCardSubtitle":
    "Required subtitle line on card AND default native-share text (shareText ?? cardSubtitle).",
  "demo.docsD.share.propCardTitle":
    "Required serif display title on the composed card AND default native-share title (shareTitle ?? cardTitle — nullish fallback preserves explicit empty string).",
  "demo.docsD.share.propCovers":
    "Cover mosaic image URLs (same-origin/CORS-safe URLs, 1–9 items per contract). Drawn by composeShareCard into offscreen canvas at package fixed W×H — host only supplies URLs, never ImageBitmaps.",
  "demo.docsD.share.propFileName":
    "Download filename for Save card (download={fileName} on DownloadButton). Default 'share-card.png' from destructuring.",
  "demo.docsD.share.propHref":
    "Required absolute share URL string: encoded in hidden QR (size={120} value={href}), composed onto card, copied by CopyLinkButton and passed as url to navigator.share.",
  "demo.docsD.share.propLabels":
    "Required ShareSheetLabels: title (also Modal accessible label), hint, saveCard, copyLink, copied, systemShare, cardMaking, cardAlt are 8 required strings; optional eyebrow adds mono flourish above heading via ShareSheetHeading variant='compact'. All labels host-localized (no built-in label defaults inside ShareSheet).",
  "demo.docsD.share.propOnClose":
    "Required () => void callback passed to Modal (triggered by Escape, scrim click or Modal close control).",
  "demo.docsD.share.propOpen":
    "Required boolean controlling Modal visibility; false -> Modal not open and useComposedShareCard clears cardUrl/cardMaking and revokes blob URL.",
  "demo.docsD.share.propShareMeta":
    "Optional shareTitle/shareText override native share title/text only; copy-link and QR always use href. Pass undefined to inherit cardTitle/cardSubtitle.",
  "demo.docsD.share.relCopy":
    "CopyButton primitive powering copy affordances — ShareSheet uses dedicated CopyLinkButton wrapper with copied feedback labels.",
  "demo.docsD.share.relPoster":
    "PosterShareSheet for fully custom poster layouts via host compose(qrSvg) callback (wider max-w-3xl layout with live QR face beside poster).",
  "demo.docsD.share.relPostmark":
    "Postmark visual cousin: ShareSheet stamps text directly into canvas card via stamp, whereas Postmark is a DOM/CSS stamp component.",
  "demo.docsD.share.relQr": "QRCode component inside ShareSheet's hidden fixed-print QR source (value=href, size=120).",
  "demo.docsD.share.varActions":
    "Action strip behavior flips by readiness: before cardUrl exists CopyLinkButton renders as PRIMARY (primary={!cardUrl}) and Save DownloadButton is hidden; once cardUrl ready Save DownloadButton appears primary and CopyLink demotes to secondary. System share button appears only when navigator.share is function.",
  "demo.docsD.share.varCovers":
    "covers is readonly string[] of cover image URLs (JSDoc contract: full URLs, same-origin, 1–9 images for the mosaic). Pass same-origin local paths or CORS-enabled URLs — cross-origin images without CORS taint canvas and make toBlob composition fail. Keep array reference stable (useMemo/constant) so open card does not re-compose on unrelated parent re-renders.",
  "demo.docsD.share.varOpen":
    "Controlled open/onClose over paper Modal. While closed useComposedShareCard does no canvas work and revokes prior object URL. covers/text/stamp changes while open re-trigger compose via memoized composeCard deps.",
  "demo.docsD.share.when":
    "ShareSheet is a compact controlled share dialog (Modal max-w-sm) that composes a Moments-style cover-mosaic share card with QR, seal stamp and brand lines on canvas, plus Save card PNG, Copy link and native link share. Use it for sharing articles/pages from a standard template (cardTitle, cardSubtitle, covers, stamp). Use PosterShareSheet when you already have a custom poster canvas composer of your own.",
  "demo.docsD.streamdown.behCaret":
    "One caret per open tail: prose tails paint an ::after bar on the last block element via zj-streaming-tail (no DOM span), while code/math tails render an explicit .zjs-inline-caret span in an aria-hidden row below. useExitPresence fades idle carets out and print hides all.",
  "demo.docsD.streamdown.behFreeze":
    "Completed blocks go through useIncrementalBlocks and render as memoized Markdown keyed by block.startOffset — never re-parsed or remounted on later ticks, with zero per-character DOM spans.",
  "demo.docsD.streamdown.behInlineClose":
    "Open text tails pass through softCloseInlineTail to balance unclosed ** bold, ~~ strike and code delimiters in the view only — content source stays untouched and settled blocks render raw.",
  "demo.docsD.streamdown.behOpenTail":
    "openTailView shows received content immediately instead of holding lines back: open fences stream into plain CodeCard from the first character, unclosed $$ shows quiet mono source until KaTeX runs once at close, and partial links keep label text visible.",
  "demo.docsD.streamdown.behReveal":
    "Revealed length starts at initial content length so first paint shows the full initial prefix; only later growth buffers, and hidden tabs flush straight to target to avoid slow-motion catch-up.",
  "demo.docsD.streamdown.exOpenTitle": "Open tail with soft-closed bold",
  "demo.docsD.streamdown.exOpenWhy":
    "An unclosed ** delimiter renders as bold immediately via view-only soft closing while the active prose tail shows one CSS-drawn breathing caret.",
  "demo.docsD.streamdown.exSettledTitle": "Settled verbatim answer without caret",
  "demo.docsD.streamdown.exSettledWhy":
    "settled bypasses reveal buffering and hides the tail caret once caught up, with Streamdown's always-on emphasis normalization still active.",
  "demo.docsD.streamdown.inhStandalone":
    "StreamdownProps omits normalize and does not accept Markdown-only props like htmlMode, lightbox or codeWrap. className merges on the outer wrapper div with no rest spread.",
  "demo.docsD.streamdown.propComponents":
    "Tag component overrides forwarded to frozen blocks and open-tail views; providing code or pre also selects custom fence reconciliation.",
  "demo.docsD.streamdown.propContent":
    "Cumulative wire markdown prefix. Prefix-appending growth smooths; non-prefix replacement or shorter text resets immediately to verbatim text.",
  "demo.docsD.streamdown.propSettled":
    "Marks host stream complete. Reveal buffering bypasses immediately and final exact block splitting runs once revealed text equals content.",
  "demo.docsD.streamdown.propSmoothing":
    "Reveal preset passed to useStreamReveal. Automatically bypassed (verbatim) when settled, preset is realtime, motion is disabled or reduced-motion is preferred.",
  "demo.docsD.streamdown.relCitation":
    "Compose via custom components mappings for citation links and inline source chips.",
  "demo.docsD.streamdown.relEngine":
    "Drives StreamingMarkdown and StreamingBlocks directly to inspect pacing and block freezing.",
  "demo.docsD.streamdown.relIslands":
    "CodeCard and diagram islands rendered inside frozen blocks and open-fence shells.",
  "demo.docsD.streamdown.relMarkdown":
    "Static document renderer with full HTML policy, table label and lightbox options.",
  "demo.docsD.streamdown.typeSmooth":
    "StreamdownProps is exported as Omit<StreamingMarkdownProps, 'normalize'>, and SmoothPreset ('realtime' | 'balanced' | 'silky') from the markdown subpath.",
  "demo.docsD.streamdown.varBalanced":
    "Default balanced preset spreads releases over an 80ms window with fractional carry, accelerating oldest chunks before they pass the 120ms lag ceiling.",
  "demo.docsD.streamdown.varRealtime":
    "Zero reveal lag: skips jitter buffering and paints each received prefix verbatim on every tick while stream state still follows settled.",
  "demo.docsD.streamdown.varSettled":
    "Turns on end-of-stream reconciliation: caret hides, full text flushes verbatim and settled block geometry aligns.",
  "demo.docsD.streamdown.varSilky":
    "Softer bursts using a 96ms release window instead of 80ms while keeping the same 120ms hard max-lag guarantee.",
  "demo.docsD.streamdown.when":
    "AI streaming preset rendering <StreamingMarkdown {...props} normalize /> with emphasis normalization locked on. Use for live LLM answers and tool summaries; use Markdown for settled static documents.",
  "demo.docsD.table.behCapsule":
    "Copy capsule sits on the non-scrolling outer wrapper so horizontal scrolling leaves it fixed. It hides by opacity until hover/focus and stays always visible on coarse touch pointers.",
  "demo.docsD.table.behCopyLazy":
    "Copy value is a lazy getter on click: serializes HAST nodeRef.current first, falling back to DOM table serialization when node is missing. Zero work happens until copy.",
  "demo.docsD.table.behEdgeCue":
    "Tables scroll inside the wrapper without widening the page. An 18px alpha mask fades only sides with over 4px hidden overflow (RTL-aware, tracked via ResizeObserver and scroll), setting data-edge-cue — no overlay sits over text.",
  "demo.docsD.table.behEscape":
    "Serializer keeps inline markdown formatting, encodes code spans with longer backtick runs, escapes | as \\| and turns newlines into <br>. Missing cells pad ragged rows rectangular.",
  "demo.docsD.table.exMdLabelsTitle": "Automatic table mapping via Markdown labels",
  "demo.docsD.table.exMdLabelsWhy":
    "Normal usage never mounts MarkdownTable directly — passing labels to Markdown gives GFM tables the scroll frame, edge masks and copy capsule automatically.",
  "demo.docsD.table.exStandaloneTitle": "Standalone MarkdownTable with row children",
  "demo.docsD.table.exStandaloneWhy":
    "Wraps thead and tbody directly inside MarkdownTable's own table with custom labels; since node is omitted, copy serializes the rendered DOM table.",
  "demo.docsD.table.inhStandalone":
    "MarkdownTableProps is standalone. className merges on the inner table via cn(MD.table, className) and style applies to that table element; neither targets the outer group/table wrapper.",
  "demo.docsD.table.propChildren":
    "Row sections (thead, tbody, tr) placed inside the component's own table element — pass sections only, never another outer table element.",
  "demo.docsD.table.propLabels":
    "Optional copyTable and copied strings forwarded to CopyButton label and copiedLabel, defaulting to built-in i18n labels.",
  "demo.docsD.table.propNode":
    "HAST table node provided by react-markdown, stored in a ref and serialized lazily on copy click for higher-fidelity Markdown than DOM scraping.",
  "demo.docsD.table.relComparison": "Structured feature matrix for side-by-side product or plan comparison.",
  "demo.docsD.table.relDataTable": "App data grid with sorting and interactive rows rather than prose tables.",
  "demo.docsD.table.relMarkdown":
    "Maps GFM and allowed HTML tables to MarkdownTable automatically with memoized labels.",
  "demo.docsD.table.relProse": "Editorial wrapper when tables are plain HTML strings rather than Markdown.",
  "demo.docsD.table.varExtensions":
    "Page also shows shared remark extensions: emoji shortcodes, definition lists, ==mark== highlights, callouts and GFM with singleTilde disabled.",
  "demo.docsD.table.varGfm":
    "Alignment colons become cell text-align styles that serialize back into matching GFM divider colons; escaped \\| stays inside the cell.",
  "demo.docsD.table.varLabels": "Customizes idle and copied labels on the floating copy capsule independently.",
  "demo.docsD.table.varRawHtml":
    'Under htmlMode="allow" raw tables with colSpan/rowspan render through the allow-list and still get MarkdownTable chrome; default escape mode shows block tables as code.',
  "demo.docsD.table.when":
    "MarkdownTable provides the horizontal scroll frame, edge fade cues and copy-as-markdown capsule. Normally render through <Markdown labels={...}> rather than directly — mount it yourself only for custom react-markdown mappings or standalone table shells.",
  "demo.docsD.tag.behCollapse":
    "Internal collapsed state (starts false — TagGraphCard does NOT accept a collapsed prop) toggled by the header IconButton (aria-controls={graphRegionId}, expanded={!collapsed}). Content sits inside <Collapse id={graphRegionId} open={!collapsed} unmountAfterHide={false}>: unmountAfterHide=false keeps the <canvas> mounted so node positions and user pan/zoom survive folding, and simulation loop parks when collapsed without teardown.",
  "demo.docsD.tag.behFocusMissing":
    "focusNode(tag) looks up the tag in simRef nodes: if found it wakes simulation and centers viewRef pan on that node (zoom = Math.max(currentZoom, 0.9), panX = cw/2 - node.x*zoom); even when tag is NOT in the current snapshot (outside coTagGraph's top-40 nodes so node undefined), it still updates selection and calls onSelectTag(tag) so host filter applies anyway.",
  "demo.docsD.tag.behNeighbors":
    "When selected tag is non-null, panel shows tag label (dir='auto' for bidi script safety) + clear IconButton (onSelectTag(null)) and, if incident edges exist, neighbor buttons filtered to edges touching selected and sliced to the FIRST 8 (slice(0, 8)) with CHIP_OUTLINE + CHIP_OUTLINE_IDLE skin; clicking a neighbor calls onSelectTag(neighbor).",
  "demo.docsD.tag.behReduced":
    "Motion contract: under prefers-reduced-motion or MotionProvider enabled={false} (!motionAllowed) the simulation computes a pre-settled layout drawn ONCE as a static canvas frame — no live force ticks and no continuous requestAnimationFrame loop; external activeTag/query updates trigger a single redraw without starting an animation loop.",
  "demo.docsD.tag.behSeed":
    "Simulation uses a deterministic mulberry32 seeded PRNG (mulberry32 function at bottom of TagGraphCard.tsx) so initial node positions seed identically per layout pass instead of Math.random jitter. Canvas hit-testing, drag pinning (node.pinned), wheel zoom and pan run through native pointer/wheel listeners on the canvas (touch-none prevents browser touch scrolling interference on the canvas).",
  "demo.docsD.tag.exFilterTitle": "Controlled filter with external focusTag handover",
  "demo.docsD.tag.exFilterWhy":
    "activeTag starts on 'tokens' showing neighbor chips immediately; Focus paper node sets focusTag and onFocusConsumed clears it back to null after camera focus, while useMemo keeps graph reference stable across state renders.",
  "demo.docsD.tag.exStatesTitle": "graph null (loading), empty nodes and error precedence",
  "demo.docsD.tag.exStatesWhy":
    "Three labeled sections compare skeleton rows for graph={null}, EmptyState for nodes=[], and error winning over graph={null} when error is true — none of these states mounts a canvas.",
  "demo.docsD.tag.inhStandalone":
    "TagGraphCardProps is standalone: NO className prop exists on TagGraphCardProps — root is <section aria-label={title ?? t('taggraph.title')}> with internal layout classes only. Wrap in an outer layout div if you need margins, width or max-w constraints.",
  "demo.docsD.tag.matChips":
    "Neighbor chips reuse CHIP_OUTLINE + CHIP_OUTLINE_IDLE on Button variant='bare' so they match the outline chip language used across tag filter bars.",
  "demo.docsD.tag.matFrag":
    "CARD, CHIP_OUTLINE, CHIP_OUTLINE_IDLE and EYEBROW are the four style fragments imported directly by TagGraphCard.tsx from @hezhijie0327/zjdesign/styles.",
  "demo.docsD.tag.matSummary":
    "TagGraphCard layers paper card + canvas ground cleanly: section eyebrow header (EYEBROW mono muted) above a CARD (bg-surface paper-optics) shell wrapping a bg-surface rounded-field canvas ground — flat matte paper surfaces, never glass behind nodes. Co-occurrence links and node fills read theme tokens at canvas-tuned alphas so light/dark/black tiers all stay legible.",
  "demo.docsD.tag.propActiveTag":
    "Controlled active tag string or null (default null in destructuring). Displayed as selected = activeTag in the selection panel below canvas when truthy.",
  "demo.docsD.tag.propError":
    "Error flag (default false) overriding null/empty/graph states to render the error EmptyState line t('taggraph.error').",
  "demo.docsD.tag.propFocusTag":
    "External handover tag (default null). Non-null focusTag runs two effects: one immediately calls setCollapsed(false) so the graph surfaces even if folded by the reader; a second effect (when focusTag && graph) sets a 0ms timeout (cleared on cleanup) to run focusNode(focusTag) after the simulation layout effect has initialized nodes, then calls onFocusConsumed?.(). Host MUST clear focusTag in onFocusConsumed.",
  "demo.docsD.tag.propGraph":
    "TagGraph ({ nodes: TagGraphNode[]; edges: TagGraphEdge[] }) or null for loading state. Expected node tags referenced by edges (a, b) should exist in nodes — simulation union-find/edge pass checks parent.has(edge.a)/parent.has(edge.b) and skips unknown edge endpoints. Node/edge arrays are inputs to deterministic simulation.",
  "demo.docsD.tag.propOnSelectTag":
    "Required (tag: string | null) => void callback. Fired with toggled tag or null from canvas hit-testing, neighbor chip clicks, clear button (onSelectTag(null)) and focusTag handover (focusNode calls onSelectTag(tag)). Pass a stable useCallback reference to avoid focusNode identity churn.",
  "demo.docsD.tag.propQuery":
    "Search filter string from host (default '' in destructuring): effect stores query.trim().toLowerCase() in queryRef and wakes redraw so matching tags stay lit while non-matching dim — it does NOT hide nodes from layout.",
  "demo.docsD.tag.propTitle":
    "Eyebrow heading text in <p className={cn(EYEBROW, 'min-w-0 truncate')}> (defaults to package catalog t('taggraph.title')) and root <section aria-label={title ?? t('taggraph.title')}> label. When graph is non-null a muted stats span · tags/links counts (t('taggraph.stats')) appends beside it.",
  "demo.docsD.tag.relInput":
    "Pair with a search Input in host state wired to TagGraphCard's query prop for lit-tag filtering (as this page's Playground does).",
  "demo.docsD.tag.relResultsFlow":
    "Results filter/list integration patterns when combining tag selection with result filtering.",
  "demo.docsD.tag.relTag": "Tag primitive for listing the underlying tags alongside the graph lens.",
  "demo.docsD.tag.varError":
    "error={true} takes precedence over graph states (checked before !graph and empty nodes) and renders <EmptyState bare className='px-4' line={t('taggraph.error')} /> centered inside the shared h-[240px] sm:h-[300px] stage box — even when graph is null or non-null.",
  "demo.docsD.tag.varFilter":
    "activeTag is the host-controlled active tag filter (default null): clicking canvas nodes or neighbor chips calls onSelectTag, and clicking an already-selected tag toggles back to null (deselect). External activeTag changes sync internal ref and redraw WITHOUT calling onSelectTag again.",
  "demo.docsD.tag.varGraphData":
    "graph prop takes TagGraph | null: graph={null} means LOADING (skeleton bars centered inside the stage box), { nodes: [], edges: [] } means EMPTY (EmptyState with Network icon and empty copy centered in the stage box), and non-empty nodes mounts the canvas network. All four states share the identical p-3 + h-[240px] sm:h-[300px] stage + hint-line track so card outer height never jumps when data lands.",
  "demo.docsD.tag.varHandover":
    "focusTag hands a tag over from elsewhere in the host (like an inspector's tag chip): expands the card if collapsed, centers camera on the node once layout initializes and calls onFocusConsumed so host can clear focusTag.",
  "demo.docsD.tag.when":
    "TagGraphCard is the GraphRAG / co-occurrence tag lens: a canvas force-directed network of concept tags sized by use count, paired with an active-tag filter chip/neighbor panel. Use it to explore tag relationships in tagged datasets (memories, threads, research notes) and filter a parent list via onSelectTag. Build graph data client-side from tagged rows with coTagGraph(rows) (top 40 tags by use count, edges weighted by shared rows) or pass server-aggregated TagGraph data.",
  "demo.docsD.textarea.behControlled":
    "Keeps no internal draft: controlled value updates only through onChange, defaultValue seeds initial uncontrolled text once, and external value resets apply immediately.",
  "demo.docsD.textarea.behDisabled":
    "Native disabled attribute blocks editing and focus, while INPUT's built-in disabled styles dim the field and disable pointer events.",
  "demo.docsD.textarea.behFixed":
    "Never auto-grows with content: height follows rows until the user drags the resize-y handle or passes a height class. Growing chat composers belong to TipTap-based inputs.",
  "demo.docsD.textarea.exDraftTitle": "Controlled draft with maxLength counter",
  "demo.docsD.textarea.exDraftWhy":
    "maxLength caps input natively at 280 characters while the external counter reads the same controlled draft value; rows stays fixed at 5.",
  "demo.docsD.textarea.exGridTitle": "Two-row compact vs six-row brief",
  "demo.docsD.textarea.exGridWhy":
    "Two uncontrolled Textareas with different rows and aria-labels sit in a responsive grid, each resizing vertically within its own column.",
  "demo.docsD.textarea.inhNative":
    "Extends TextareaHTMLAttributes with nothing omitted. value, defaultValue, name, placeholder, maxLength, readOnly, wrap and aria-* all spread onto the native textarea.",
  "demo.docsD.textarea.inhRef":
    "forwardRef points ref at the native textarea, and className merges via cn() directly on that same textarea — no wrapper span sits between.",
  "demo.docsD.textarea.inhRows":
    "rows defaults to 4 via destructuring and is applied directly on textarea after extraction from props, so rows={undefined} still renders 4.",
  "demo.docsD.textarea.matFrag":
    "Field state fragments from @hezhijie0327/zjdesign/styles. Because className lands on the textarea itself, apply layout overrides through props directly.",
  "demo.docsD.textarea.matIdle":
    "INPUT_IDLE supplies resting and hover border colors matching Input when invalid is false.",
  "demo.docsD.textarea.matInvalid":
    "INPUT_INVALID combines with danger focus ring classes and aria-invalid so multiline errors match wrapped Input's error treatment.",
  "demo.docsD.textarea.matSummary":
    "The native textarea itself carries INPUT field-optics with no wrapper element, so w-full or flex-1 classes apply directly to the field box.",
  "demo.docsD.textarea.propInvalid":
    "Adds danger border and focus ring plus aria-invalid on the textarea when true. Pair with Field error to show the message text.",
  "demo.docsD.textarea.relField":
    "Adds visible label, hint or error line around Textarea without adding wrapper styles of its own.",
  "demo.docsD.textarea.relInput": "Single-line field sharing the same INPUT optical material.",
  "demo.docsD.textarea.relSearch": "For single-line search with suggestions and shortcut hints instead of plain notes.",
  "demo.docsD.textarea.relTiptap":
    "Rich Markdown editing, mention menus and AI ghost text require the TipTap engine rather than a plain textarea.",
  "demo.docsD.textarea.varInvalid":
    "Replaces INPUT_IDLE with INPUT_INVALID and danger focus ring styling, setting aria-invalid on the native element.",
  "demo.docsD.textarea.varManual":
    "Built-in resize-y lets users drag vertical height only while horizontal resize stays locked.",
  "demo.docsD.textarea.varRows":
    "Default four-row height via native rows; pass integer rows (2 for comments, 6–8 for longer briefs) to set initial height.",
  "demo.docsD.textarea.when":
    "Use Textarea for plain multiline notes and comments on a recessed INPUT field with manual vertical resize and native form behavior. For chat composers, rich Markdown or AI autocomplete use TipTap-based Composer or TipTapEditor.",
  "demo.docsD.tile.behButtonA11y":
    "Root is Button atom variant='bare' with aria-label={label} and aria-pressed={selected} — image alt inside button may or may not be announced alongside aria-label depending on SR, since explicit aria-label on button wins accessible-name computation for the button itself.",
  "demo.docsD.tile.behSquare":
    "Square geometry is enforced at BOTH levels: Button has aspect-square w-full and Image failure fallback uses fallbackClassName='aspect-square w-full' with MEDIA_FAILED — broken thumbnails never stretch into rectangles and ring-1/ring-2 outlines stay consistent.",
  "demo.docsD.tile.exPickerTitle": "Multi-select media picker grid (toggle selection with onClick)",
  "demo.docsD.tile.exPickerWhy":
    "Host owns selected id array; MediaTile reflects membership via selected + aria-pressed. One video tile uses default Film badge while another kind='video' tile passes custom badge (HD pill) replacing the Film icon.",
  "demo.docsD.tile.exSelectedOmitTitle": "selected={false} explicit aria-pressed vs omitted selected",
  "demo.docsD.tile.exSelectedOmitWhy":
    "Left tile passes selected={false} so Button renders aria-pressed='false' (announced as toggle button); right tile omits selected so aria-pressed is not set at all.",
  "demo.docsD.tile.inhStandalone":
    "MediaTileProps is standalone: className merges on Button root after group relative block aspect-square w-full overflow-hidden rounded-lg bg-surface-2 transition-all and ring classes (cn tailwind-merge resolves custom ring/rounded overrides). Button variant fixed 'bare'.",
  "demo.docsD.tile.matNote":
    "MediaTile surface is bg-surface-2 rounded-lg (rounded-lg rather than rounded-card — compact media grid tile geometry) with neutral ring hairline and accent-strong selection ring (ring-2 ring-accent-strong). It intentionally does NOT use glass; over-media custom badges should bring their own opaque/paper backing if placed on bright photos.",
  "demo.docsD.tile.propAlt":
    "Required image alt text passed to inner Image atom (Image carries alt onto failed tile aria-label too).",
  "demo.docsD.tile.propKind":
    "'image' (default) or 'video' — controls ONLY the default corner badge (does NOT render <video> element itself! MediaTile always renders a still <Image> thumbnail — it is a static cover button, never an inline video player!).",
  "demo.docsD.tile.propLabel":
    "Required caller-localized accessible button label (aria-label on Button, e.g. 'photo 3 of 12' or file name) — distinct from alt (button label names the ACTION control).",
  "demo.docsD.tile.propOnClick":
    "Optional () => void click handler on the bare Button (state lives entirely in host via selected). Keyboard Enter/Space works natively because root IS a real Button.",
  "demo.docsD.tile.propSrc":
    "Required thumbnail URL string (src doc: caller picks size — pass pre-sized thumbnail URLs from your media service rather than multi-megapixel originals for 4-column grids). Loaded inside Image atom with object-cover and built-in failure fallback (fallback={<ImageOff className='size-6'>} fallbackClassName='aspect-square w-full') so dead tiles keep square shape.",
  "demo.docsD.tile.relFailedImg": "Image failure behavior shared by MediaTile's internal Image atom.",
  "demo.docsD.tile.relImageGrid": "Image results grid surface pairing MediaTile-style thumbnails with lightbox.",
  "demo.docsD.tile.relLightbox":
    "Lightbox viewer opened when clicking a gallery tile (compose in host onClick when opening preview rather than selecting).",
  "demo.docsD.tile.relProgImage": "Progressive thumbnail-to-full image for higher-fidelity single tiles or lightboxes.",
  "demo.docsD.tile.varBadge":
    "badge REPLACES default badge completely (badge ?? (kind === 'video' ? <Film .../> : null)) and is rendered AS-IS without positioning wrapper — caller positions the custom node itself (use absolute classes like absolute right-2 bottom-2 inside the relative tile).",
  "demo.docsD.tile.varImage":
    "kind='image' (default) renders no default corner badge — clean photo tile unless badge is supplied.",
  "demo.docsD.tile.varSelected":
    "selected drives ring (ring-2 ring-accent-strong vs ring-1 ring-line group-hover:ring-ink-3/50) and passes aria-pressed={selected} to Button. Omitting selected (undefined) omits aria-pressed attribute; pass boolean false explicitly for a toggle button that starts unpressed.",
  "demo.docsD.tile.varVideo":
    "kind='video' renders default <Film aria-hidden='true' className='absolute right-2 bottom-2 size-4 text-ink-2' /> badge at bottom-right when badge is NOT supplied.",
  "demo.docsD.tile.when":
    "MediaTile is a square picker tile for selectable media grids (image/video picker grids, gallery multi-select): a bare Button aspect-square surface containing an Image cover, optional selection ring (ring-2 ring-accent-strong when selected, ring-1 ring-line resting), and one corner badge slot (default Film icon for kind='video'). It carries aria-label={label} and aria-pressed={selected} for picker toggle semantics.",
  "demo.docsD.toc.behExtract":
    "extractToc(markdown, maxDepth: 2 | 3 = 3) lives in @hezhijie0327/zjdesign/markdown (NOT in layout): it scans lines skipping fenced blocks ( or ~~~ toggled by fence marker lines), matches ATX # lines, strips backticks from heading text, slugs via createHeadingSlugger() (same github-slugger origin as rehypeHeadingIds so body anchors and TOC ids never drift), and keeps only level 2 or 3 (and level <= maxDepth).",
  "demo.docsD.toc.behJump":
    "Clicking a link calls jumpToSection(event, item.id) and (for collapse) setTocOpen(false). jumpToSection returns WITHOUT preventDefault on modified clicks (meta/ctrl/shift/alt or non-left button) OR when document.getElementById(id) is missing; otherwise it preventDefault()s, runs scrollIntoViewAnimated(target, 'start') (respects reduced motion) and calls window.history.replaceState(null, '', '#' + id) — writing a BARE #id hash! On hash-routed SPA shells (where '#/...' is the router state) a bare #id replaceState can look like a route change to a naive hash listener: keep TableOfContents on article/document pages (like ZJBlog or Reader) and use hash-safe routing guards in hash-based hosts.",
  "demo.docsD.toc.behScrollSpy":
    "Active section comes from useScrollSpy(ids) (band intersection plus page-bottom fallback so the last short section still highlights at page bottom); ids memoizes on items via useMemo(() => items.map(i => i.id), [items]) — keep items array identity stable across renders where possible.",
  "demo.docsD.toc.exExtractTitle": "extractToc + Markdown with matching heading anchors",
  "demo.docsD.toc.exExtractWhy":
    "extractToc(source, 3) extracts only ## and ### headings (ignoring the #### heading and fenced blocks) with github-slugger IDs that match Markdown's rehypeHeadingIds — every TOC link resolves to a real rendered heading ID.",
  "demo.docsD.toc.exRailTitle": "Rail TOC with depth 2 and depth 3 indentation",
  "demo.docsD.toc.exRailWhy":
    "variant omitted defaults to 'rail': depth 2 links use pl-4 and depth 3 links indent to pl-7 under a custom label. The host or PageFrame aside owns sticky positioning.",
  "demo.docsD.toc.inhStandalone":
    "TableOfContentsProps is standalone: className merges on the outer <nav> (both variants) via cn(), no rest spread (no id/style/data-* props). The rail variant nav has class 'py-2' merged with className; PageFrame's aside owns sticky positioning and the single overflow-y-auto container — passing extra sticky classes via className can create nested stickies.",
  "demo.docsD.toc.matEyebrow":
    "EYEBROW fragment (mb-3 spacing in component) styles the rail's small uppercase-tracked section label consistently with other rail labels.",
  "demo.docsD.toc.matFrag":
    "EYEBROW is exported from @hezhijie0327/zjdesign/styles and is the only style fragment imported directly by TableOfContents.tsx.",
  "demo.docsD.toc.matSummary":
    "Every TOC variant shares the same TocList row core on quiet reading paper — a 1px left rail (border-l border-line), muted text-ink-3 links, and ONE shared vertical liquid indicator bar (liquid-indicator axis=y) flowing along the rail to the active item while its label crossfades to text-accent (no static per-row accent border fork, never a boxed card on rail). The collapse/floating FAB is glass chrome over content; titled Popovers open as opaque paper panels with PanelHeader.",
  "demo.docsD.toc.propItems":
    "Outline items array ({ id, text, depth }[] where depth is strictly 2 | 3). If items.length === 0 the component returns null immediately — zero empty nav chrome rendered.",
  "demo.docsD.toc.propLabel":
    "Accessible nav label, rail EYEBROW heading, collapse Tooltip/FAB label and titled Popover header title (title={heading}). Omit to use package catalog default ('On this page' in English). Always pass host-localized copy when app UI language differs from package catalog default.",
  "demo.docsD.toc.propVariant":
    "'rail' (default) or 'collapse'. Choose by layout slot, NOT by viewport JS condition: render rail inside a desktop rail slot and collapse in a small-screen container, or compose like Reader (renders PageFrame aside rail plus an lg:hidden collapse block).",
  "demo.docsD.toc.propActiveId":
    "Optional controlled active section id (string | null). Omit (undefined) to let built-in useScrollSpy plus immediate click tracking drive aria-current; pass a value to override from host state such as a ?section= route parameter.",
  "demo.docsD.toc.propOnSelect":
    "Optional custom unmodified left-click navigation callback (id, event) invoked after preventDefault — hash-router hosts use it to scroll and write ?section= via replaceState without bare #id hash jumps. Omit to use default jumpToSection. Modifier clicks always stay native.",
  "demo.docsD.toc.relBackToTop":
    "Bottom-end scroll utility stacked below the collapse TOC FAB (FAB_STACK coordinates their order).",
  "demo.docsD.toc.relMarkdown":
    "Produces heading anchors with rehypeHeadingIds from the exact same slugger origin as extractToc.",
  "demo.docsD.toc.relPageFrame":
    "Owns the aside rail track (sticky position and scroll container) when embedding variant='rail'.",
  "demo.docsD.toc.relReader":
    "Full reading view composing PageFrame + end-side sticky TOC rail + lg:hidden collapse TOC + 72ch measure automatically.",
  "demo.docsD.toc.typeTocItem":
    "TocItem is exported from @hezhijie0327/zjdesign/layout ({ id: string; text: string; depth: 2 | 3 }); extractToc returns the same TocItem shape (re-exported as SlugTocItem type alias from ./markdown).",
  "demo.docsD.toc.varCollapse":
    "variant='collapse' renders a fixed bottom-end floating trigger (fixed end-6 z-40 with FAB_STACK.abovePageNav bottom-40 positioned above the unified PageNavDock bottom-6 slot) — a Tooltip-wrapped glass IconButton (variant='glass', size-10 rounded-full) toggling a titled Popover (title={heading}, role='dialog', focusOnOpen, side='top', align='end') holding the SAME TocList row core inside p-3 text-sm and closing on link click. Outer nav carries print-hide.",
  "demo.docsD.toc.varExtract":
    "The demo pairs extractToc(DEMO_BODY, 2) (maxDepth=2 keeps only ## headings) with extractToc default (maxDepth=3 keeps ## and ###). Call extractToc(markdown, 3) for two-level outlines.",
  "demo.docsD.toc.varLabel":
    "label is optional string; omitted falls back to package i18n catalog t('toc.label') (used as nav aria-label, rail eyebrow text and Tooltip/FAB accessible label).",
  "demo.docsD.toc.varRail":
    "Default variant='rail' renders <nav className='py-2 ...'> with an EYEBROW heading and the shared TocList (size='md') border-l border-line list: depth 2 links use pl-4, depth 3 links pl-7, active link gets text-accent and aria-current='location' while ONE vertical liquid rail bar flows to its row position. No internal sticky or overflow-y scroll container.",
  "demo.docsD.toc.when":
    "Use TableOfContents to render a heading outline from extractToc (or a host-supplied TocItem[]) beside an article or longform reading view. It renders plain anchor links into heading element IDs and tracks the active section with useScrollSpy. Use variant='rail' (default) inside PageFrame's aside rail and variant='collapse' for the small-screen floating section button. Note: links target document element IDs (href='#id'), distinct from DemoDoc's route-safe ?section= links.",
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
    "With multiple false and value as string, selecting an inactive chip emits its value string while re-clicking the active chip does nothing (guard else if (!on)).",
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
  "demo.docsD.tooltip.behA11y":
    "Escape closes open tooltip only when open is true and !event.defaultPrevented (cooperates with inner overlays whose Escape already handled the event — though bubble itself is pointer-events-none so inner overlays usually live on trigger). Bubble carries role='tooltip' with id and pointer-events-none, never traps focus and never receives hover itself. While closed, trigger's aria-describedby reverts to its original value (no dangling id pointing to an unmounted tooltip!).",
  "demo.docsD.tooltip.behClamp":
    "Position measured via getBoundingClientRect on wrapper and offsetWidth/offsetHeight on tip; initial style { visibility: 'hidden' } prevents a wrong-position flash before measurement, then sets integer left/top with visibility: 'visible' after clamping horizontally via clampViewportX(left, tipW, FLOAT_MARGIN) and vertically within [FLOAT_MARGIN, innerHeight - FLOAT_MARGIN - tipH].",
  "demo.docsD.tooltip.behIntent":
    "Timing, ARIA unlink and exit: enter() clears the pending timer in its single timer ref and starts a 180ms timeout before setOpen(true), so quick pass-overs never flash the bubble. leave() clears that timer and calls setOpen(false) immediately. Because show = Boolean(always || open) and describedBy is computed from show (not from useExitPresence's render flag), the trigger's aria-describedby unlinks IMMEDIATELY when open becomes false (restoring childDescribedBy or omitting it), before the bubble leaves the DOM. useExitPresence(show) with default window DUR.fast (150ms) only delays bubble unmount: while closing, the bubble still renders with inert and animate-glass-out but is no longer referenced by aria-describedby. When motion is not allowed (prefers-reduced-motion or MotionProvider enabled={false}, read via useMotionAllowed inside useExitPresence) the exit timer is skipped and the bubble unmounts immediately.",
  "demo.docsD.tooltip.exPreserveTitle": "Rich content node and existing aria-describedby preservation",
  "demo.docsD.tooltip.exPreserveWhy":
    "Trigger has aria-describedby='doc-tip-existing' pointing to a real sr-only note. When Tooltip opens it APPENDS tooltip id instead of clobbering the existing description reference, and content renders a ReactNode with inline formatting.",
  "demo.docsD.tooltip.exSidesTitle": "Four placement sides with hover/focus intent (closed until interaction)",
  "demo.docsD.tooltip.exSidesWhy":
    "Examples intentionally omit always so no fixed-position bubble covers the page on mount. Hover or Tab-focus a button for 180ms to open; Escape closes immediately with exit fade.",
  "demo.docsD.tooltip.inhStandalone":
    "TooltipProps is standalone: className merges on the OUTER trigger wrapper <span className={cn('relative inline-flex', className)}> — NOT on the portaled tooltip bubble itself (bubble classes are fixed GLASS_STRONG + size/type utilities, no bubbleClassName prop exists!). No rest spread onto wrapper span (handlers onPointerEnter/Leave, onFocus/BlurCapture and onKeyDown are internal — do not try to override them via props).",
  "demo.docsD.tooltip.matFrag":
    "GLASS_STRONG is imported directly by Tooltip.tsx from src/styles/fragments.ts and exported from @hezhijie0327/zjdesign/styles. Bubble base skin is fixed (pointer-events-none fixed z-90 w-max max-w-64 rounded-field px-2.5 py-1.5 text-xs).",
  "demo.docsD.tooltip.matMotion":
    "Entry/exit animations are animate-glass-in / animate-glass-out with per-side origin (ORIGIN[side]) and --glass-in-x/--glass-in-y custom vars (±0.25rem directional glide plus liquid droplet surface-tension settle: scale .965 -> 1.006 -> 1 on glass-in, monotonic retract on glass-out — never a bouncy pop). Under data-motion='off' or reduced motion CSS gates suppress animation while glass material layers stay painted.",
  "demo.docsD.tooltip.matSummary":
    "Tooltip uses GLASS_STRONG (strong glass: glass-optics + bg-glass-strong + backdrop-blur-glass backdrop-saturate-125 shadow-glass) — a textbook floating chrome material above content. It is NOT paper because a tooltip floats over unrelated content without reading prose, and never uses ink-stamp or card lift.",
  "demo.docsD.tooltip.propAlways":
    "Optional boolean (Boolean(always || open) determines show) forcing visible state regardless of hover/focus. Defaults undefined/false. Do not leave always={true} on interactive production controls without host toggle.",
  "demo.docsD.tooltip.propChildren":
    "Trigger ReactNode. If isValidElement(children) it cloneElements child merging aria-describedby (preserving child's own aria-describedby before Tooltip's id while open, restoring child's original aria-describedby when closed); otherwise wraps children in <span className='inline-flex' aria-describedby={...}>. Always pass a single focusable element so keyboard focus triggers tip.",
  "demo.docsD.tooltip.propContainer":
    "Portal container HTMLElement | null (default document.body via container ?? document.body). Pass a native modal <dialog> element to render tooltip inside top layer.",
  "demo.docsD.tooltip.propContent":
    "Tip body ReactNode (plain string or formatted nodes) rendered inside <span role='tooltip' className='... text-xs leading-relaxed text-ink'>. Keep text short: max width is max-w-64 (256px) and reading long prose inside pointer-events-none glass is discouraged.",
  "demo.docsD.tooltip.propSide":
    "'top' (default from destructuring side = 'top') / 'bottom' / 'left' / 'right' (TooltipSide union). Note placement is computed in useLayoutEffect once per open/side change without continuous flip/re-position on window resize or scroll (position is viewport fixed coordinates captured when opening).",
  "demo.docsD.tooltip.relButton":
    "Buttons wrapping inside Tooltip trigger — prefer single Button element as direct child so cloneElement can attach aria-describedby cleanly.",
  "demo.docsD.tooltip.relIconButton":
    "The classic Tooltip pairing: icon-only action buttons always need label for accessible name and Tooltip for sighted hover hint.",
  "demo.docsD.tooltip.relPopover":
    "Use Popover for floating panels containing buttons, links or form fields that users need to click or tab into.",
  "demo.docsD.tooltip.varAlways":
    "always forces bubble visible without hover/focus (show = Boolean(always || open)), mainly for static illustration/testing. Note Escape handler checks state open not show, so Escape does not override host-controlled always — toggle always from host to hide.",
  "demo.docsD.tooltip.varContainer":
    "container overrides portal host (default document.body): pass an open native <dialog> element in the browser TOP LAYER so tooltip renders above a native modal dialog (body-portaled fixed z-90 can never paint above top layer).",
  "demo.docsD.tooltip.varSides":
    "side='top' (default) / 'bottom' / 'left' / 'right' places bubble at 8px offset from trigger with matching transform origin (origin-bottom for top, origin-top for bottom, etc.) and directional --glass-in-x/y entry nudge.",
  "demo.docsD.tooltip.when":
    "Use Tooltip for short supplementary hints on hover and keyboard focus (icon-only button explanations, truncated label expansion, unfamiliar controls). It portals a strong-glass role='tooltip' bubble to document.body (or container) with 180ms intent delay, viewport clamping and aria-describedby linking. Do NOT use Tooltip for interactive content, forms or rich cards — use Popover (or Dropdown) when the floating surface itself must receive clicks/focus.",
  "demo.docsD.upload.behHidden":
    "The native <input type='file'> is className='sr-only' tabIndex={-1}: it stays in the DOM for native dialog behavior and form semantics but never creates a duplicate Tab stop. Keyboard users Tab to the dropzone Button and press Enter/Space to open the picker.",
  "demo.docsD.upload.behPhrasing":
    "Upload wraps children inside a Button (phrasing content model). Put plain text or inline icons/spans in hint — avoid block-level divs, headings or nested interactive buttons/links inside hint.",
  "demo.docsD.upload.behReset":
    "After every native input change emit runs, the handler resets event.target.value = '' on the file input so selecting the exact same file path a second time still fires a fresh change event (a classic file-input pitfall solved by design).",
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
    "Passed as multiple={multiple} to the hidden file input AND used strictly (multiple === false) to slice drop/pick lists down to the first file. Explicit true allows multiple in both paths; explicit false forces one file from drops too.",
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
    "Drag-and-drop: onDragOver preventDefault() sets over=true (border-accent bg-accent-soft highlight), onDragLeave clears it, onDrop preventDefault() emits dataTransfer.files. Drop does NOT filter by accept — validate dropped file types in host code.",
  "demo.docsD.upload.varPicker":
    "Click-to-browse: clicking the dropzone Button (when !disabled) calls ref.current?.click() on the hidden native file input, applying native accept and multiple filtering in the OS file dialog.",
  "demo.docsD.upload.varSingle":
    "Pass multiple={false} explicitly for single-file policy: emit() checks multiple === false to return only [list[0]] even if the user drops several files. Omitting multiple leaves native picker single-select, but multi-file drops would still pass Array.from(list).",
  "demo.docsD.upload.when":
    "Use Upload as the dropzone plus file-picker trigger when users select local files (images, PDFs, attachments) for the host to upload or process. It renders a Button variant='bare' dashed dropzone button and a hidden sr-only native <input type='file'>, invoking onFiles with File[] — Upload NEVER uploads bytes itself and keeps no file list state. For image-only tile selection with previews use ImageSelect instead.",
  "demo.docsD.video.behControls":
    "Native controls attribute is intentionally NOT set on <video>: play/pause is driven by the center Button and bottom transport strip (Slider seek min 0 max duration-or-1 step 0.1, formatClock readout), with <track kind='captions' /> empty track element satisfying media track hygiene. Playback state syncs from video play/pause/ended events (ended triggers onPause setting playing=false).",
  "demo.docsD.video.behFsModes":
    "useMediaFullscreen tracks nativeFs (fullscreenchange event checks document.fullscreenElement === root element) and pseudoFs separately (fullscreen = nativeFs || pseudoFs): requestFullscreen success sets nativeFs and clears pseudoFs, rejection sets pseudoFs(true), and when native fullscreen activates pseudoFs resets to false. Exit calls document.exitFullscreen().catch(noop) and clears pseudoFs.",
  "demo.docsD.video.behPseudoEscape":
    "Pseudo-fullscreen (no browser fullscreen session to swallow Escape) consumes Escape on window keydown CAPTURE phase with event.preventDefault() and event.stopPropagation() — so Escape exits pseudo-fullscreen cleanly without also closing an enclosing Modal/Drawer or navigating back.",
  "demo.docsD.video.exPosterTitle": "VideoPlayer with poster frame and descriptive play label",
  "demo.docsD.video.exPosterWhy":
    "poster sets the initial frame inside the black well and label names the full-stage play/pause button (query by role='button' and name). Auto-play is never attempted; transport bar and paper frame follow theme tokens.",
  "demo.docsD.video.inhStandalone":
    "VideoPlayerProps is standalone: className merges on the outer root frame div (my-3 overflow-hidden rounded-card border border-line bg-surface p-1.5 shadow-card, overridden by fullscreen fixed classes when in fullscreen). No native <video> props (muted, loop, playsInline) are accepted — VideoPlayer is deliberately opinionated basic transport; build custom players on <video> directly when you need loop/mute/PiP.",
  "demo.docsD.video.matConcentric":
    "Outer frame p-1.5 (6px = 0.375rem) pairs inner stage and <video> radius rounded-[calc(var(--radius-card)-0.375rem)] — exact concentric corner math like PolaroidCard.",
  "demo.docsD.video.matFrag":
    "TILE_CENTER_ACTION is imported from @hezhijie0327/zjdesign/styles for the over-media center action disc (one of the registered fixed-dark over-media exemptions).",
  "demo.docsD.video.matSummary":
    "VideoPlayer follows DESIGN.md media law precisely: outer frame is theme bg-surface border-line text-ink paper with p-1.5 hairline mat, bottom transport strip is solid recessed bg-surface-2 rounded-field paper, ONLY the inner picture well (bg-black aspect-video) stays fixed black in every palette (also in fullscreen), and center disc uses over-media TILE_CENTER_ACTION.",
  "demo.docsD.video.propLabel":
    "Required accessible label applied to the full-stage play/pause overlay Button's aria-label (NOT a caption on <video> itself — <video> has no native controls attribute). Pass a descriptive video name such as 'Flower bloom video' so screen readers announce a meaningful play button.",
  "demo.docsD.video.propOnError":
    "Optional () => void failure callback attached directly to <video onError={onError}> (React passes native SyntheticEvent to a 0-arg handler harmlessly); host decides fallback or error message because VideoPlayer has no built-in failed overlay branch.",
  "demo.docsD.video.propPoster":
    "Optional poster frame URL passed to <video poster={poster}> — shown before first frame loads, inside the concentric rounded bg-black well.",
  "demo.docsD.video.propSrc":
    "Required video source URL string bound to <video src={src} preload='metadata'> (always metadata preload, no autoPlay prop exists — playback is user-initiated via toggle).",
  "demo.docsD.video.relAudio": "Theme-following bar for audio-only tracks without a black picture well.",
  "demo.docsD.video.relEmbed":
    "Use MediaEmbed instead when src is an external provider embed page URL (YouTube/bilibili) rather than a direct video file.",
  "demo.docsD.video.relFullscreenIcon": "Maximize2/Minimize2 icon convention shared by VideoPlayer fullscreen toggle.",
  "demo.docsD.video.relMonitor":
    "MonitorFrame provides status/control/dock chrome around a video or canvas feed with aspect-ratio well fitting.",
  "demo.docsD.video.varCenterDisc":
    "Center overlay is an invisible full-stage <Button variant='bare'> carrying aria-label={label} and aria-pressed={playing}, painting a fixed-dark TILE_CENTER_ACTION disc in its center. When playing the disc hides (opacity-0) until group-hover/stage or group-focus-within/stage lights it back — picture stays unobscured while playing.",
  "demo.docsD.video.varFullscreen":
    "Fullscreen toggle button (Maximize2 / Minimize2 per registered icon map — never Maximize/Minimize) uses useMediaFullscreen: tries native Fullscreen API on the outer frame and falls back to a fixed CSS pseudo-fullscreen overlay if unavailable or rejected.",
  "demo.docsD.video.varPoster":
    "poster is optional first-frame image URL passed to <video poster>; omit to start on black well until first frame decodes. Pass className override like my-0 if stacking flush (default root carries my-3).",
  "demo.docsD.video.when":
    "Use VideoPlayer for local/self-hosted video files (mp4/webm URLs) where you want the family paper player chrome, big center play/pause disc, custom seek Slider and fullscreen control — instead of browser-default native controls. It follows theme tokens on its outer paper frame and transport strip while keeping ONLY the picture letterbox well fixed black (bg-black). For YouTube/bilibili embed URLs use MediaEmbed; for audio-only use AudioPlayer.",
  "demo.docsD.weather.behAria":
    "Header icon disc is aria-hidden and the default detail Droplets icon also carries aria-hidden — only semantic text (place, temperature, condition, dt label, dd value) is exposed to assistive tech. Each detail pair sits in its own <div className='flex items-center gap-1.5'> wrapping <dt> and <dd> inside the outer <dl> — valid HTML description-list grouping (div children of dl may wrap dt/dd pairs per HTML spec).",
  "demo.docsD.weather.behUnits":
    "temperature and detail.value are opaque ReactNodes: hosts own unit symbols, sign characters and rounding (pass formatted strings like '18°', '62%', '12 km/h' from your weather API mapper rather than raw numbers expecting formatting).",
  "demo.docsD.weather.exDefaultTitle": "Default Sun icon with no details row",
  "demo.docsD.weather.exDefaultWhy":
    "Omitting icon falls back to <Sun /> and omitting details skips the <dl> block entirely, leaving the clean header-only weather card.",
  "demo.docsD.weather.exDetailsTitle": "Custom weather glyph with mixed detail icons",
  "demo.docsD.weather.exDetailsWhy":
    "Main icon sits in the accent-soft icon tile; first detail uses its explicit Wind icon while the second detail omits icon and gets the default Droplets glyph.",
  "demo.docsD.weather.inhStandalone":
    "WeatherCardProps is standalone: className merges on root <article className={cn(CARD, 'relative overflow-hidden p-5', className)}>; no rest spread or ref forwarding. Icons passed in icon/details[].icon sit inside aria-hidden containers so decorative SVGs need no extra labels.",
  "demo.docsD.weather.matFrag":
    "Fragments CARD, EYEBROW and ICON_TILE_SOFT come from @hezhijie0327/zjdesign/styles and are the exact imports of WeatherCard.tsx.",
  "demo.docsD.weather.matSummary":
    "WeatherCard is a matte passive snapshot on CARD (bg-surface paper-optics) with soft accent-tinted icon disc (ICON_TILE_SOFT: grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent) — quiet, readable at a glance and never glass or heavy gradient weather art.",
  "demo.docsD.weather.matType":
    "Typography hierarchy rides EYEBROW (place) -> font-serif text-5xl font-bold tabular-nums text-ink (temperature) -> font-serif text-base text-ink-2 (condition), with details separated by hairline border-t border-line/60.",
  "demo.docsD.weather.propCondition":
    "Condition text <p className='mt-2.5 font-serif text-base text-ink-2'> in upright serif (font-synthesis weight policy means CJK never faux-italicizes).",
  "demo.docsD.weather.propDetails":
    "Optional metric pairs readonly { icon?: ReactNode; label: ReactNode; value: ReactNode }[] rendered in <dl> where each entry has a leading icon (default <Droplets className='size-3.5' aria-hidden>), <dt> label (text-xs text-ink-3) and <dd> mono tabular value (font-mono tabular-nums text-ink-2).",
  "demo.docsD.weather.propIcon":
    "Main weather glyph node inside aria-hidden <span className={cn(ICON_TILE_SOFT, 'size-12 [&>svg]:size-6')}>: wrapper is aria-hidden so decorative glyph is ignored by screen readers while condition text states the weather in words. Default icon is <Sun /> when omitted.",
  "demo.docsD.weather.propPlace":
    "Location line rendered in <p className={cn(EYEBROW, 'truncate')}> above temperature — small tracked muted eyebrow that ellipsizes on overflow.",
  "demo.docsD.weather.propTemperature":
    "Hero temperature figure <p className='mt-2 font-serif text-5xl font-bold leading-none tracking-tight tabular-nums text-ink'> rendered verbatim (pass '18°' or '18°C' — component never converts Kelvin/Celsius/Fahrenheit).",
  "demo.docsD.weather.relDetailsComp":
    "Descriptions component for structured weather forecast tables with more fields.",
  "demo.docsD.weather.relEvent": "Companion passive CARD scene card for scheduled context beside ambient weather.",
  "demo.docsD.weather.relIcon":
    "Lucide icon primitives and Text.Typography.Icon sizing when supplying custom weather glyphs.",
  "demo.docsD.weather.relStat":
    "Statistic / StatTile readouts when weather metrics should sit inside a dense metric grid rather than a dedicated scene card.",
  "demo.docsD.weather.varDefaultIcon":
    "icon omitted renders <Sun /> inside the size-12 ICON_TILE_SOFT circle ([&>svg]:size-6 scales the glyph automatically).",
  "demo.docsD.weather.varDetails":
    "details render only when details.length > 0 as a bordered-top <dl> flex-wrap row; each item defaults its icon to <Droplets className='size-3.5'> when detail.icon is omitted (even for non-humidity metrics — pass explicit icons for wind/UV!).",
  "demo.docsD.weather.varStatic":
    "Always static passive CARD (no hover lift, no interactive role): values are ReactNodes so localized strings like '62%' or '12 km/h' render verbatim.",
  "demo.docsD.weather.when":
    "WeatherCard is a compact ambient snapshot card (place eyebrow, large serif temperature, upright serif condition, optional detail metrics like humidity/wind) on a passive CARD surface. Use it in dashboards, travel/planning widgets or home automation panels where weather is read-only context. It is purely passive (no onClick, no temperature unit conversion): include '°' or '°C' in the temperature string yourself.",
} as const;
