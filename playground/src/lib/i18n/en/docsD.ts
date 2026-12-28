// Domain wordbook module: docsD — owned exclusively by detail-page agent D.
// Append-only entries prefixed demo.docsD.*, composed into EN -> StringKey.
// Keep exact EN/ZH key parity with zh/docsD.ts.
export const enDocsD = {
  "demo.docsD.agenda.behBar":
    "Active bar is `aria-hidden='true'` positioned `absolute inset-y-0 start-0 w-0.5 bg-accent` on the `relative` `<li>` (logical start side so RTL mirrors correctly to the right edge).",
  "demo.docsD.agenda.behStaticList":
    "Rows are semantic `<li>` items in a `<ul>` separated by divide-y hairlines (`divide-line/60`), not aria-selected options or buttons. Screen readers announce list position naturally (e.g. item 2 of 5) without implying clickability.",
  "demo.docsD.agenda.behTime":
    "Time column uses w-12 shrink-0 with font-mono text-xs tabular-nums so equal-length 'HH:MM' strings align vertically across all rows; if times exceed 48px pass compact notation or wrap in your own scaled node.",
  "demo.docsD.agenda.exCompactTitle": "Titleless compact schedule (time + title only)",
  "demo.docsD.agenda.exCompactWhy":
    "Omitting title removes the h3 header and omitting description/meta keeps rows single-line, useful for tight sidebars or compact cards.",
  "demo.docsD.agenda.exDayTitle": "Day schedule with past, active and upcoming slots",
  "demo.docsD.agenda.exDayWhy":
    "Past slot mutes its title/description, active slot gets the accent-soft band plus start bar and custom meta chips, and upcoming slot uses default ink text.",
  "demo.docsD.agenda.inhStandalone":
    "AgendaCardProps is standalone: className merges on root `<article className={cn(CARD, 'overflow-hidden', className)}>`. There is no slot-level onClick/activeKey/onSelect prop — AgendaCard is controlled purely through which slot has active: true.",
  "demo.docsD.agenda.inhTypes":
    "AgendaSlot shape: { time: ReactNode; title: ReactNode; description?: ReactNode; meta?: ReactNode; active?: boolean; past?: boolean } — exported as AgendaSlot from the package barrel.",
  "demo.docsD.agenda.matActive":
    "Active highlight uses bg-accent-soft ground plus a 2px solid bg-accent edge tick (2px = w-0.5) — a classic editorial marker that keeps dark/OLED contrast gentle on text while signaling 'now'.",
  "demo.docsD.agenda.matFrag":
    "CARD and CARD_TITLE come from @hezhijie0327/zjdesign/styles; slot dividers use Tailwind divide-y divide-line/60 directly.",
  "demo.docsD.agenda.matSummary":
    "AgendaCard is a flat hairline-ruled CARD panel (`overflow-hidden` clips the active soft band to card corners): content rows stay on the same bg-surface paper except the single active band — never alternating heavy row fills or glass.",
  "demo.docsD.agenda.propSlots":
    "Required readonly AgendaSlot[] rows in `<ul className='divide-y divide-line/60'>`. Each row has fixed w-12 shrink-0 mono tabular-nums time column (12×4=48px wide — keep time strings short like '09:00' or '14:30' so they never wrap awkwardly; longer labels truncate or overflow the 48px track). Passing [] renders an empty <ul> (AgendaCard does NOT return null on empty slots — guard in host if hiding empty schedules is desired).",
  "demo.docsD.agenda.propTitle":
    "Optional card heading `<h3 className={cn('border-b border-line/70 px-5 py-3', CARD_TITLE)}>` with bottom hairline separating it from the divided slot list.",
  "demo.docsD.agenda.relBadge": "Badge chips useful inside slot.meta for room, track or speaker tags.",
  "demo.docsD.agenda.relEvent":
    "Single-event card with calendar postmark disc for upcoming dated events rather than a multi-slot day schedule.",
  "demo.docsD.agenda.relSteps":
    "Steps progress component when sequence represents completion stages of a flow rather than clock times.",
  "demo.docsD.agenda.relTag": "Tag primitive for compact meta chips inside agenda rows.",
  "demo.docsD.agenda.varActive":
    "active: true gives `<li>` `bg-accent-soft relative` plus an `absolute inset-y-0 start-0 w-0.5 bg-accent` bar (aria-hidden), time `font-medium text-accent` and title `text-accent`. active also wins text color over past if both flags are set on the same slot.",
  "demo.docsD.agenda.varMeta":
    "slot.meta and slot.description are independent optional lines: description renders above meta (`mt-0.5 text-xs` description, `mt-1.5 flex flex-wrap gap-1.5` meta row).",
  "demo.docsD.agenda.varPast":
    "past: true (when not active) mutes title (`text-ink-3` instead of `text-ink`) and description (`text-ink-3` instead of `text-ink-2`); time is already text-ink-3 unless active.",
  "demo.docsD.agenda.varTitle":
    "title is optional: omitting it removes the `<h3>` header row cleanly (first slot starts directly below the card top) — AgendaCard never renders a default title.",
  "demo.docsD.agenda.when":
    "AgendaCard is a schedule/program card with a mono time gutter, title + optional second line and chip meta, where past slots mute to ink-3 and the current (active) slot sits on an accent-soft band with a 2px start accent bar. Use it for conference programs, daily timelines, itinerary stops or production schedules. Rows are list items (<ul>/<li>), not interactive buttons — there is no onClick per slot; add links/buttons via slot.meta if slots need actions.",
  "demo.docsD.audio.behEvents":
    "playing and time/duration state are driven ONLY by native audio events: play/pause/ended toggle playing (`ended` and `pause` both set false), timeupdate sets time (currentTime), loadedmetadata/durationchange set duration (guarded Number.isFinite -> 0 otherwise). Clicking play button calls audio.play()/pause() but state updates only when browser confirms via 'play'/'pause' events — OS media-key pauses and autoplay rejections never desync the icon.",
  "demo.docsD.audio.behPlayCatch":
    "safePlay wraps audio.play() in try/catch and catches promise rejection (`promise.catch(() => {})`): browsers rejecting autoplay or jsdom lacking media playback simply stay paused with zero unhandled promise rejections.",
  "demo.docsD.audio.behSeek":
    "Seek Slider uses min={0} max={duration > 0 ? duration : 1} step={0.1} with value={Math.min(time, maxTime)}; seek() sets audio.currentTime only when Number.isFinite(audio.duration) so scrubbing before metadata loads is safely ignored. Clock readout uses package formatClock(time) / formatClock(duration) with font-mono tabular-nums.",
  "demo.docsD.audio.exCompactTitle": "Compact bar for inline/overlay toolbars",
  "demo.docsD.audio.exCompactWhy":
    "compact=true drops only the title text row while keeping identical play/pause button, Slider seek geometry and mono clock readout.",
  "demo.docsD.audio.exDefaultTitle": "Default titled bar (compact=false, autoPlay=false)",
  "demo.docsD.audio.exDefaultWhy":
    "Omitting compact and autoPlay uses real defaults: title line renders above the seek Slider and nothing plays automatically on page view.",
  "demo.docsD.audio.inhStandalone":
    "AudioPlayerProps is standalone: className merges on the root bar div via cn() after `flex w-full items-center gap-3 rounded-card border border-line bg-surface p-2.5 text-ink shadow-card`. No rest spread onto <audio> (controls native attributes fixed) — use src/onError props or wrap in a host container for data attributes.",
  "demo.docsD.audio.matNote":
    "Material law for standalone players: AudioPlayer root is theme-token `bg-surface border-line text-ink shadow-card rounded-card` paper (reads naturally on light, dark and OLED), primary play stamp is IconButton variant='primary' (`size-9`), seek rides the family Slider on `min-w-0 flex-1` — fixed dark is reserved only for picture wells, never an audio chrome bar.",
  "demo.docsD.audio.propAutoPlay":
    "Boolean (default false from destructuring): triggers safePlay(audio) in a useEffect depending on [autoPlay, src].",
  "demo.docsD.audio.propCompact":
    "Boolean (default false from destructuring): when true renders null for the title row so seek Slider and clock sit directly beside the play stamp.",
  "demo.docsD.audio.propOnError":
    "Optional `() => void` callback invoked on native `<audio>` 'error' event (media decode/network failure). Also sets internal playing=false. Stored in onErrorRef so listener binding never re-subscribes on callback identity changes and always calls the latest prop.",
  "demo.docsD.audio.propSrc":
    "Required audio source URL string passed to `<audio src={src}>` (preload='metadata'). Changing src lets the native element load new metadata; safePlay in autoPlay effect re-triggers if autoPlay is true.",
  "demo.docsD.audio.propTitle":
    "Required track title string rendered above seek row when compact is false (announced/displayed beside controls; still passed even when compact=true — host may use it elsewhere or keep for non-compact toggle). Note compact hides the visible title line only, so label your surrounding landmark separately if compact.",
  "demo.docsD.audio.relEmbed":
    "Sandboxed 16:9 iframe player for external audio/video platforms (YouTube/bilibili/...) rather than direct media file URLs.",
  "demo.docsD.audio.relMonitor": "Monitor housing for KVM/remote audio-video sessions with status and control chrome.",
  "demo.docsD.audio.relSlider": "The family Slider primitive powering AudioPlayer's seek track.",
  "demo.docsD.audio.relVideo":
    "Sibling paper-framed video player with fixed-black picture well and custom transport strip.",
  "demo.docsD.audio.varAutoPlay":
    "autoPlay defaults to false; setting true attempts safePlay on mount and whenever src changes (browser audible-autoplay policy can still block sound without user gesture — rejection is caught quietly and bar stays paused).",
  "demo.docsD.audio.varCompact":
    "compact={true} hides ONLY the title line for tight inline/overlay bars — play IconButton, Slider, clock readout and paper bar material stay identical.",
  "demo.docsD.audio.varDefault":
    "Default bar shows track title (`truncate text-control font-medium text-ink`) above the seek row.",
  "demo.docsD.audio.when":
    "Use AudioPlayer for a compact theme-following audio track bar with play/pause stamp, Slider seek track and mono elapsed/total clock readouts (podcasts, voice notes, sound effects). It wraps a native <audio preload='metadata' className='sr-only'> and listens to real media events so UI state never drifts from actual playback. Unlike video wells it stays on bg-surface paper across light/dark/OLED — never a fixed dark bar.",
  "demo.docsD.block.behLayout":
    "Block's section has `overflow-hidden` — header dividers and body clip to rounded CARD corners cleanly. Because `bare` removes CARD background and radius, keep bare blocks on an existing paper parent or open layout so text contrast remains token-backed.",
  "demo.docsD.block.behMaterials":
    "Material preservation law: disabling motion (MotionProvider off, `html[data-motion='off']` or prefers-reduced-motion) stops animations/transitions and JS motion timers, but static optical layers (`paper-optics`, `glass-optics`, `ink-stamp`) remain painted — paper still looks like paper, just still.",
  "demo.docsD.block.behRefCount":
    "Reference-counted root attribute (`let motionOffCount = 0`): disabled MotionProvider mount effect calls enterMotionOff() (++count, sets attribute); cleanup calls leaveMotionOff() (decrements clamped >=0 and removes attribute ONLY when count reaches 0). Nested MotionProviders never fight over cleanup — outer disabled stays off even if inner re-enables/unmounts, EXCEPT inner enabled={true} does not decrement count (its context value is true for useMotionAllowed inside it, while document CSS stays off until outer re-enables — document-level CSS follows global motionOffCount not inner context!).",
  "demo.docsD.block.exMotionTitle":
    "MotionProvider enabled toggle (starts enabled=true — never disables motion on page view)",
  "demo.docsD.block.exMotionWhy":
    "Initial enabled=true leaves <html data-motion> untouched. Clicking toggle sets enabled=false which reference-counts data-motion='off' on <html>; unmounting restores it automatically. Prose and static paper-optics stay intact.",
  "demo.docsD.block.exShellTitle": "Titled CARD Block with extra slot beside bare EYEBROW Block",
  "demo.docsD.block.exShellWhy":
    "Left Block uses default CARD shell and header divider; right passes bare and padding='p-3' so CARD drops away and header switches to EYEBROW without border. Notice both keep body padding independent from header padding.",
  "demo.docsD.block.inhStandalone":
    "BlockProps and MotionProviderProps are standalone interfaces with children required; Block className merges on `<section>` root while MotionProvider renders NO DOM wrapper element (context provider only — children render in place with zero layout DOM added).",
  "demo.docsD.block.matFrag":
    "CARD and EYEBROW are the two style fragments imported by Block.tsx from src/styles/fragments.ts.",
  "demo.docsD.block.matSummary":
    "Block non-bare uses CARD (ivory bg-surface paper-optics shadow-card) — a surface section card, not cotton PAPER_CARD and not a hover-lift card (`CARD` alone has no hover lift/sheen). Bare mode is layout-only (`overflow-hidden`) with no paper paint. MotionProvider is invisible context with zero material paint.",
  "demo.docsD.block.matTitle":
    "Non-bare h3 is `text-sm font-medium text-ink` inside a hairline-divided header row (`border-b border-line/70`); bare h3 uses EYEBROW fragment (small tracked uppercase-style eyebrow label) for lighter nested grouping.",
  "demo.docsD.block.propBare":
    "Boolean (default undefined/falsy): drops CARD paper shell and switches header/title to compact mb-3 + EYEBROW style. Useful for embedding a sub-block inside an existing paper card without nested double borders.",
  "demo.docsD.block.propChildren":
    "Required panel body content rendered inside the body `<div className={cn(padding, !title && !bare && 'pt-5')}>` below the optional header row.",
  "demo.docsD.block.propExtra":
    "Optional trailing slot ReactNode (buttons, meta mono text) aligned to end of title row (`flex items-center justify-between gap-3`). Rendered ONLY when `title` is truthy.",
  "demo.docsD.block.propMotionEnabled":
    "MotionProvider enabled prop (default true): false gates both React context (`MotionContext.Provider value={enabled}` read by useMotionAllowed) and CSS animations via reference-counted `<html data-motion='off'>`.",
  "demo.docsD.block.propPadding":
    "Body wrapper class (default 'p-5' from destructuring): applied as `<div className={cn(padding, !title && !bare && 'pt-5')}>`. It affects ONLY the body div — header row keeps its own fixed `px-5 py-3` (non-bare) or `mb-3` (bare). Pass Tailwind spacing tokens like 'p-3' or 'px-4 py-3', not raw CSS strings.",
  "demo.docsD.block.propTitle":
    "Optional section title ReactNode rendered inside `<h3>`; truthiness controls whether header row mounts. Pass a string or inline node; omit for headerless body block (note extra is ignored without title).",
  "demo.docsD.block.relAlert":
    "Alert callout surface for status feedback messages rather than neutral titled content blocks.",
  "demo.docsD.block.relCollapse":
    "Collapsible content container alternative when section needs expand/collapse rather than a static header panel.",
  "demo.docsD.block.relFrame": "PageFrame layout shell above Block section cards for page-level rails and measure.",
  "demo.docsD.block.relSwitch":
    "Common host UI for toggling a MotionProvider enabled switch or feature panel (pair with host state).",
  "demo.docsD.block.varBare":
    "`bare={true}` drops CARD shell completely (section class becomes just `overflow-hidden` + className): title row loses border/padding and gets `mb-3`, `<h3>` switches to `EYEBROW` fragment instead of text-sm font-medium.",
  "demo.docsD.block.varMotion":
    "MotionProvider `enabled` defaults to true. Setting enabled={false} provides MotionContext=false AND increments a module-level reference counter setting `<html data-motion='off'>` so CSS enter animations and loops stop document-wide (including portaled overlays).",
  "demo.docsD.block.varNoTitle":
    "Omitting `title` skips the ENTIRE header row — including `extra` (because extra renders only inside `title ? ... : null` block!). Also adds `'pt-5'` after padding on body div when !title && !bare (cn merge can make pt-5 win over p-5's top component; pass explicit pt utility if customizing).",
  "demo.docsD.block.varTitled":
    "Default non-bare Block renders `<section className={cn(CARD, 'overflow-hidden', className)}>` with a header row (`border-b border-line/70 px-5 py-3`) holding `<h3 className='text-sm font-medium text-ink'>` title on left and `extra` on right, then padded body `<div>`.",
  "demo.docsD.block.when":
    "This route pairs Block (titled content section panel on CARD) and MotionProvider (master motion context + document root gate). Use Block as a simple titled panel header/body container in panels and dashboards; use MotionProvider to enable/disable enter/exit animations and JS motion timers for a subtree (or globally) without unmounting children. They are independent components — neither requires the other.",
  "demo.docsD.camera.behLifecycle":
    "Lifecycle cleanup in useEffect (deps `[constraints, onError, onStream]`): returns cleanup setting cancelled=true, stopping every track of resolved stream (`track.stop()`), clearing `video.srcObject = null`. If stream resolves AFTER unmount (`cancelled` true), `.then` stops all tracks immediately and never touches video. Because onStream/onError are in deps, passing fresh inline arrows each render restarts the stream on every render — host must memoize callbacks with useCallback (or stable refs) to prevent repeated camera stop/re-request loops.",
  "demo.docsD.camera.behMediaFailed":
    "CameraPreview itself does NOT render a custom failed panel when getUserMedia fails — it keeps the black video box (no stream) and reports via onError. Host switches state on onError (like this page's Playground switching to `MEDIA_FAILED` slot with ImageOff icon) to show localized error/retry copy.",
  "demo.docsD.camera.behVideoDom":
    "Video DOM stays mounted across stream retries within one mount (`videoRef` fixed `<video>` element with `aspect-video w-full rounded-card bg-black object-contain`, autoPlay, muted, playsInline); play() promise rejections are swallowed (`.catch(() => {})`) because muted autoplay is policy-safe but headless environments may still reject.",
  "demo.docsD.camera.exGateTitle": "Consent-gated camera mount (closed until user clicks)",
  "demo.docsD.camera.exGateWhy":
    "CameraPreview mounts ONLY when `enabled` is true (initial false), so viewing this docs section never triggers a browser permission prompt. Clicking the button opens getUserMedia and unmounting again stops tracks. Callbacks use stable useCallback refs in real apps.",
  "demo.docsD.camera.inhStandalone":
    "CameraPreviewProps is standalone: className merges on `<video>` via cn('aspect-video w-full rounded-card bg-black object-contain', className). Fixed attributes on `<video>`: autoPlay, muted, playsInline and aria-label={t('camera.label')} — host cannot override aria-label through props (wrap in labelled figure/group if needed).",
  "demo.docsD.camera.matNote":
    "Camera picture ground is fixed-dark `bg-black` inside `rounded-card` (`aspect-video w-full object-contain` defaults) — a registered fixed-dark picture ground across light/dark/black tiers. Host's outer wrapper supplies layout spacing and any border; error fallback surfaces use `MEDIA_FAILED` / `bg-surface` token skins (host-owned, not inside CameraPreview).",
  "demo.docsD.camera.propConstraints":
    "Optional MediaStreamConstraints passed directly to navigator.mediaDevices.getUserMedia; default when omitted is `{ video: { facingMode: 'user' }, audio: false }` (exact literal in source). Include audio constraints explicitly only with user expectation since default audio is false.",
  "demo.docsD.camera.propOnError":
    "Optional `(error: unknown) => void` called with an Error('getUserMedia unavailable') when navigator.mediaDevices?.getUserMedia missing (insecure context / unsupported browser), OR with the rejection reason from getUserMedia (NotAllowedError permission denied, NotFoundError no device) when not cancelled.",
  "demo.docsD.camera.propOnStream":
    "Optional `(stream: MediaStream) => void` callback fired inside getUserMedia `.then` after attaching `video.srcObject = media`, `void video.play().catch(() => {})`, when not cancelled. Skip calling when component unmounted before permission resolved (cancelled flag stops tracks instead).",
  "demo.docsD.camera.relModel":
    "Another lazy hardware-ish surface (WebGL/three) that uses explicit gates and poster/retry states rather than silent heavy init.",
  "demo.docsD.camera.relMonitor":
    "MonitorFrame housing where a camera preview or canvas feed can sit inside the media well alongside status chrome.",
  "demo.docsD.camera.relSwitch":
    "Switch control for host settings like mirror mode or audio-enabled next session (passed via constraints on next mount).",
  "demo.docsD.camera.relTouch":
    "Touchpad / virtual keyboard controls for remote sessions where camera or screen input pairs together.",
  "demo.docsD.camera.varConsent":
    "Consent-gated mount (recommended pattern): render CameraPreview conditionally only after user clicks Start — mount triggers getUserMedia, unmount stops every track.",
  "demo.docsD.camera.varConstraints":
    "constraints passes MediaStreamConstraints to getUserMedia (default `{ video: { facingMode: 'user' }, audio: false }` — user-facing front camera, microphone OFF unless explicitly requested). Changing constraints identity re-runs the effect (keep constraints in useMemo/constant to avoid stream restarts on parent renders!).",
  "demo.docsD.camera.varStreamHandover":
    "onStream receives the live MediaStream once ready for caller frame access — but note the unmount cleanup always stops every track of the stream (`track.stop()`), even tracks handed to caller via onStream. Borrowing frames is fine while mounted; unmounting CameraPreview ends them.",
  "demo.docsD.camera.when":
    "CameraPreview is a thin family camera feed surface: it mounts a muted, playsInline <video autoPlay> fed by navigator.mediaDevices.getUserMedia on a fixed-black rounded-card ground and releases tracks on unmount. Permission UX, device enumeration, error copy and explicit user consent stay with the host (typically gate mounting behind a Start button as this page's Playground does — never mount CameraPreview silently on page load).",
  "demo.docsD.checkbox.behDisabled":
    "disabled forwards to the native input (blocking change events and Tab focus) and applies cursor-not-allowed on the label, opacity-50 on the box and opacity-40 on label text.",
  "demo.docsD.checkbox.behGroup":
    "There is no CheckboxGroup component: host state owns an array/Set of checked values and maps checkboxes. Inside <form>, native name and value attributes submit checked boxes with the browser's standard form data.",
  "demo.docsD.checkbox.behVisual":
    'Visual box is a separate aria-hidden <span> sibling of the sr-only peer <input type="checkbox">. Keyboard focus on the native input lights the box ring via peer-focus-visible:ring-2 peer-focus-visible:ring-accent/25, while box background and border swap with transition-colors dur-base ease-standard (bg-accent-strong border-accent-strong when checked or indeterminate, border-ink-3/50 bg-surface otherwise). Inside, the single SVG carries text-accent-contrast transition-opacity dur-base ease-spring and toggles between opacity-0 and opacity-100 — the visible tick/minus transition is an opacity fade. The path\'s strokeDashoffset={on || indeterminate ? 0 : 20} (with fixed strokeDasharray="20") and d (tick M3 8.5 L6.5 12 L13 4.5, or minus M3.5 8 L12.5 8 when indeterminate) switch IMMEDIATELY with state because path has no transition class: there is no stroke-dashoffset draw animation.',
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
  "demo.docsD.dossier.behContainer":
    "Cotton sheet `<article className={cn(PAPER_CARD, '@container px-5 pb-8 pt-5 sm:px-8 sm:pb-10 sm:pt-8 xl:px-12')}>` is a CSS inline-size container (`@container` on non-flex-item block article inside w-full wrapper — the sanctioned container pattern avoiding 0-width flex item trap). Inner stats strip uses `@sm:grid-cols-4` and cards/ledger grids query ARTICLE's own width, so a dossier rendered in a narrow sidebar column never switches to 4-column stats based on browser window width alone.",
  "demo.docsD.dossier.behPhotoFacts":
    "Letterhead is a warm paper panel (`.dossier-plate` + `paper-optics` on `bg-bg` with a `border-line` hairline and `shadow-card` — never a dark ground, never inline vars): upper zone has a bright cotton-mat portrait (`w-24 sm:w-36 bg-paper`, `loading='eager'` + `decoding='sync'` so print embeds pixels), `§` amber eyebrow, serif h1 name, headline, 4px gold bar and ivory paper chips (`.dossier-plate-chip`, `bg-surface` fill + `line` border); lower zone is a full-width mono contact ledger row group on a line hairline. Everything reads standard theme tokens (`--bg`/`--surface`/`--ink`/`--ink-2`/`--accent`/`--line`), so screen and print share one source and print.css's global token reset supplies paper colors with zero dark-to-light remapping. Pass icons from the registered DossierIconName keys (or map custom icons via `icons`).",
  "demo.docsD.dossier.behPrint":
    "Paper printing hygiene built in: actions wrapper has `zjs-print-hide`, postmark has `zjs-print-hide`, entries carry `print:break-inside-avoid` on compact items, and print.css `[data-dossier-sheet] article *` sets box-shadow none. Pair with PrintButton `wordmark={false}` (as SealedDossier does) or ExportActions to print `[data-dossier-sheet]`? Note PrintButton default selector is `[data-print-source]` NOT `[data-dossier-sheet]` — DossierSheetView root does NOT automatically carry `data-print-source` attribute (SealedDossier adds `data-print-source` on its own outer wrapper div around DossierSheetView!). So standalone DossierSheetView hosts must either add `data-print-source` on their own wrapper or pass getSource to PrintButton.",
  "demo.docsD.dossier.behTrust":
    "Trust boundary — raw HTML fields: contact.html, stats label/value and other Inline HTML fields render via dangerouslySetInnerHTML inside DossierSheetView (fact text too where flagged inline HTML), and prose `block.html` passes to host renderProse. DossierSheet is expected to come from host-parsed own/trusted documents (or host-sanitized input); NEVER pass unsanitized untrusted user HTML strings directly into sheet fields — sanitize at parse/host layer or use a sanitizing renderProse like Markdown htmlMode='allow'.",
  "demo.docsD.dossier.exFallbackTitle": "fallbackName when letterhead.name is empty and no postmark",
  "demo.docsD.dossier.exFallbackWhy":
    "letterhead.name='' is falsy so `letterhead.name || fallbackName` displays fallbackName in the h1; postmark omitted removes the closing footer element completely.",
  "demo.docsD.dossier.exSheetTitle": "Compact DossierSheet with prose + chips bands, actions and postmark",
  "demo.docsD.dossier.exSheetWhy":
    "Inline sheet literal satisfies DossierSheet shape; renderProse uses Markdown htmlMode='allow' so prose html renders safely with typography; actions sit inside automatic zjs-print-hide wrapper and postmark renders a decorative={false} Postmark with zjs-print-hide.",
  "demo.docsD.dossier.inhSheetTypes":
    "DossierBlock, DossierBand, DossierSection, DossierEntry, DossierIconName types are exported from package main barrel (dossier.ts types); Postmark is rendered internally from package matter/Postmark with decorative={false}. All icon components receive `{ className: 'size-3.5 shrink-0' (or text-ink-3 on contacts), 'aria-hidden': 'true' }` from DossierIcon wrapper (pass aria-hidden='true' or render icons decoratively).",
  "demo.docsD.dossier.inhStandalone":
    "DossierSheetViewProps is standalone: className merges on outer `<div className={cn('relative w-full', className)} data-dossier-sheet=''>`. Root always carries `data-dossier-sheet=''` attribute (used by print.css shadow-reset rules and host selectors). No id/DOM rest spread.",
  "demo.docsD.dossier.matBands":
    "EYEBROW styles letterhead and compact-section English eyebrows (imported by DossierSheetView.tsx); META styles small mono metadata labels (period/unit/date rows, used by internal DossierSectionLayout.tsx).",
  "demo.docsD.dossier.matFrag":
    "EYEBROW and PAPER_CARD are imported by DossierSheetView.tsx from src/styles/fragments.ts (META is used by the internal section-layout component DossierSectionLayout for mono metadata rows).",
  "demo.docsD.dossier.matSummary":
    "DossierSheetView follows strict material roles: cotton paper PAPER_CARD (`bg-paper paper-optics shadow-card`) is the content sheet; the letterhead is a warm paper panel (`bg-bg` + `paper-optics` + `surface` paper chips, token-driven with no dark ground so screen and print share one source); the action toolbar (glass — SealedDossier passes the translucent `TOOLBAR` optical-glass capsule, the exact recipe ExportActions uses) rides an in-flow right-aligned row on the desk above the sheet (no sticky overlap or clipping); the closing Postmark (ink seal) adds a one-shot stamp press animation. The statement sits on a paper-optics cotton slip; inner cards stay flat matte CARD_FLAT without extra optical layers.",
  "demo.docsD.dossier.propActions":
    "Optional action slot ReactNode placed in an in-flow right-aligned row on the desk above the paper sheet (non-sticky — never overlaps the letterhead or gets clipped by a sticky track; pass a TOOLBAR glass capsule such as ExportActions). The outer wrapper ALREADY carries `zjs-print-hide` — buttons placed in `actions` are automatically hidden from paper printing (never put content that must print into `actions`).",
  "demo.docsD.dossier.propFallbackName":
    "Required fallback name string used when letterhead.name is empty/falsy: `name = letterhead.name || fallbackName` (`||` operator so empty string falls back, and non-empty letterhead.name wins). Rendered in `<h1 className='mt-2 font-serif text-3xl font-bold tracking-editorial sm:text-4xl'>`.",
  "demo.docsD.dossier.propIcons":
    "Optional icon override map: Partial<Record<DossierIconName, ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>>> applied per name over DEFAULT_ICONS via icons?.[name] ?? DEFAULT_ICONS[name] (an undefined entry falls back to the default). All 12 DossierIconName keys already have built-in defaults: 10 lucide-react icons ('cake', 'briefcase', 'graduation-cap', 'map-pin', 'calendar-clock', 'house', 'flag', 'phone', 'mail', 'message-circle') PLUS the brand marks github: SiGithub and wechat: SiWechat from the simple-icons brand package. Hosts do NOT need to supply github or wechat icons for them to render — pass icons only to override a specific glyph (this page's Playground custom SVG is an optional override demo, not a requirement).",
  "demo.docsD.dossier.propPostmark":
    "Optional closing date string (e.g. current viewing date `'2026.12.28'` — SealedDossier passes the live viewing date as `YYYY.MM.DD` computed on unlock). When truthy renders `<footer>` with `<Postmark animate className='zjs-print-hide' date={postmark} decorative={false} label={postmarkLabel} />` (one-shot stamp press animation, reduced-motion safe) — informational on screen (`aria-hidden` omitted), kept off paper by `zjs-print-hide`. Omit/empty postmark removes entire footer element.",
  "demo.docsD.dossier.propPostmarkLabel":
    "Label text for closing Postmark (`label={postmarkLabel}`). Default 'RESUME' in destructuring — pass localized term like 'CV' or host brand seal text.",
  "demo.docsD.dossier.propRenderProse":
    "Optional `(html: string, needsKatex?: boolean) => ReactNode` renderer for prose blocks. Component adapts it to per-run `(html) => renderProse(html, needsKatex)` passing the top-level needsKatex prop. Omit to use default plain HTML block rendering.",
  "demo.docsD.dossier.propSheet":
    "Required `DossierSheet` object (`{ letterhead: DossierLetterhead; bands: DossierBand[] }`). letterhead requires `name: string`, `facts: DossierFact[]`, `contacts: DossierContact[]`, `stats: DossierStat[]` (empty arrays fine) plus optional `photo` ({src, alt, width?, height?}), `headline`, `statement`. Field strings marked inline HTML in types (`contact.html`, `stat.value`, `stat.label`, `entry.title`, `block.html`) are rendered via innerHTML or your renderProse.",
  "demo.docsD.dossier.propUnits":
    "Optional unit word overrides `{ age?: string; experience?: string; year?: string }` merged over English defaults `{ age: 'yrs', experience: 'yrs', year: 'years' }` via `{ age: 'yrs', experience: 'yrs', year: 'years', ...unitLabels }` (explicit undefined in unitLabels would overwrite with undefined — pass only defined string fields!). Used in dated chip labels so ages/experience never go stale from fixed strings.",
  "demo.docsD.dossier.relMarkdown":
    "Markdown component for host renderProse pipelines (use htmlMode='allow' with host-sanitized or trusted dossier HTML).",
  "demo.docsD.dossier.relPostmark":
    "Postmark seal rendered at sheet tail when postmark prop is set (imported from ./paper in library; ./paper route reference here).",
  "demo.docsD.dossier.relPrint":
    "PrintButton action paired with DossierSheetView (remember DossierSheetView root has data-dossier-sheet, so wrap with data-print-source or pass getSource).",
  "demo.docsD.dossier.relSealed":
    "Encrypted bilingual controller that renders DossierSheetView after envelope unlock (and wraps it in data-print-source).",
  "demo.docsD.dossier.varBands":
    "Band union: a section with an explicit `<!-- layout: kind[/variant] -->` directive becomes a standalone `{ kind: 'custom'; index; section }` band (rendered as its own MD segment and never merged with neighbours — two sections of the same kind can pick different layouts); auto sections with entries become `narrative` bands, and consecutive entry-less auto sections pair into `compact` bands of at most two. Layout kinds: cards(grid/list/compact), timeline(rail/inline), ledger(rows/grid), chips(pills/soft/columns), prose(flow/columns — section bodyHtml rendered through one renderProse Markdown pass), quote(banner/bar). Every section receives a sequential `index` ('01', '02'…).",
  "demo.docsD.dossier.varBlocks":
    "DossierBlock union (3 kinds): `{ kind: 'prose'; html: string }` (rendered through host renderProse), `{ kind: 'defs'; items: { term: string; desc: string[] }[] }` (term/description definition rows), `{ kind: 'chips'; groups: { label?: string; items: string[] }[] }` (tag/chip groups). Section `blocks` render before `entries`; each entry's `blocks` render inside its entry row.",
  "demo.docsD.dossier.varProse":
    "`renderProse` host hook is optional: when supplied wraps `(html) => renderProse(html, needsKatex)` and forwards `needsKatex` prop; when omitted falls back to default plain HTML rendering path for prose blocks. Use sanitized Markdown HTML mode (`<Markdown htmlMode='allow'>`) or host prose pipeline for rich typography, links and math.",
  "demo.docsD.dossier.when":
    "DossierSheetView is the structured resume/dossier document view component rendering a `DossierSheet` data model (`{ letterhead, bands }`) on cotton paper (`PAPER_CARD`) — letterhead heading/stats/contacts/statement, narrative and compact bands, optional actions, postmark footer and host prose pipeline. Note naming: `DossierSheet` (route title & type) is the DATA TYPE, NOT a component — the component export is `DossierSheetView`. Host parses its own resume HTML (or uses package dossier parser where available) into `DossierSheet` or unlocks via SealedDossier; DossierSheetView never parses HTML strings itself.",
  "demo.docsD.embed.behReferrer":
    "iframe carries `referrerPolicy='strict-origin-when-cross-origin'` (sends origin-only on cross-origin requests, protecting full page paths/query strings). Outer shell uses `bg-black` so unloaded/letterboxed iframe areas read as picture ground rather than flashing white page gaps.",
  "demo.docsD.embed.behThirdParty":
    "External provider embed URLs must explicitly allow iframe embedding (X-Frame-Options / frame-ancestors CSP of provider). YouTube URLs should use youtube.com/embed/<id> (not watch?v= pages which block framing). Sandbox allows scripts + same-origin which is standard for video players but means the embedded origin itself is treated as trusted code — embed only reputable provider URLs.",
  "demo.docsD.embed.exEagerTitle": "Eager loading with flush inner iframe corners",
  "demo.docsD.embed.exEagerWhy":
    "lazy={false} sets native loading='eager' (useful for above-the-fold hero embeds or local interactive demos) and iframeClassName='rounded-none' squares inner corners while sandbox/referrerPolicy stay fixed. Uses local same-origin HTML so no external provider network is touched.",
  "demo.docsD.embed.inhStandalone":
    "MediaEmbedProps is standalone: className merges on outer wrapper div via cn() (`my-3 aspect-video w-full overflow-hidden rounded-card border border-line bg-black`). Extra props like sandbox/allow/referrerPolicy cannot be overridden — security policy is intentionally fixed by package.",
  "demo.docsD.embed.matNote":
    "Outer shell is `aspect-video w-full rounded-card border border-line bg-black my-3 overflow-hidden` — fixed black picture ground (like MONITOR_WELL / VideoPlayer well) with inner iframe radius `calc(var(--radius-card) - 1px)` accounting for 1px border thickness so inner corners hug outer border cleanly.",
  "demo.docsD.embed.propIframeClass":
    "Optional extra classes on `<iframe>` merged via cn() after `h-full w-full rounded-[calc(var(--radius-card)-1px)]` — e.g. 'rounded-none' removes inner radius flush to frame.",
  "demo.docsD.embed.propLazy":
    "Boolean default true: maps to native `loading={lazy ? 'lazy' : 'eager'}` on `<iframe>` — browser-native scheduling, zero JS observers needed.",
  "demo.docsD.embed.propSrc":
    "Required embeddable player URL string always bound to `<iframe src={src}>` — changing src navigates the iframe.",
  "demo.docsD.embed.propTitle":
    "Required accessible iframe title string (`<iframe title={title}>`) — required for screen readers to identify an embedded frame's content.",
  "demo.docsD.embed.relAudio": "Theme-following bar for direct audio file URLs (mp3/opus/wav).",
  "demo.docsD.embed.relHtmlPreview":
    "HtmlPreview for sandboxed preview of raw HTML snippets/code output rather than provider player URLs.",
  "demo.docsD.embed.relMonitor":
    "MonitorFrame housing if an iframe/video feed needs surrounding status tabs and controls.",
  "demo.docsD.embed.relVideo":
    "For direct .mp4/.webm video file URLs with family transport controls instead of provider iframe pages.",
  "demo.docsD.embed.varFrame":
    "iframeClassName targets the inner iframe only (default `h-full w-full rounded-[calc(var(--radius-card)-1px)]`), e.g. pass 'rounded-none' when MediaEmbed sits flush inside another media tile overlay.",
  "demo.docsD.embed.varLazy":
    "lazy defaults to true -> `loading='lazy'` on iframe (browser loads frame when near viewport natively). lazy={false} -> `loading='eager'` for above-the-fold hero embeds. `src` is bound in both modes from first render.",
  "demo.docsD.embed.varSandbox":
    "iframe sandbox is fixed to `allow-scripts allow-same-origin allow-presentation allow-popups` (scripts and player presentation/popups allowed; top-navigation and forms NOT granted). `allow` feature policy grants accelerometer, autoplay, clipboard-write, encrypted-media, gyroscope, picture-in-picture, web-share and allowFullScreen.",
  "demo.docsD.embed.when":
    "MediaEmbed frames an external embeddable player page (YouTube embed URL, bilibili player URL or any iframe src) inside a 16:9 hairline shell with sandbox and native lazy loading. It is for iframe EMBED pages, not direct .mp4/.mp3 file URLs (use VideoPlayer or AudioPlayer for direct media files). `src` is always set — lazy loading uses the browser's native iframe loading attribute, never custom IntersectionObserver src swapping.",
  "demo.docsD.emptyMeta.behCachePrecedence":
    "CapChip expansion state comes from `useCapExpand` hook: initial collapsed shows `engines[0]` truncated in min-w-0 Badge and `+hidden` count; expanding renders `engines.slice(1)` in DOM as additional shrink-0 badges and toggles CapChip expanded label. CacheUrlProvider `cacheUrl={undefined}` (or omitted provider) hides cached link cleanly while keeping engine chips intact.",
  "demo.docsD.emptyMeta.behCacheUrl":
    "EnginesLine reads `cacheUrl` from `useCacheUrl()` (context from CacheUrlProvider): when truthy it appends an anchor with href = cacheUrl + result.url and new-tab link props. In `compact` mode it renders an icon-only Archive link (aria-label and title = t('cached')), otherwise a labeled cached chip. Early return `if (engines.length === 0 && !leading && !trailing) return null` runs BEFORE JSX so an empty engines array without leading/trailing renders nothing — even when result.score is set.",
  "demo.docsD.emptyMeta.behGroupHeader":
    "GroupHeader is controlled (`collapsed` boolean + `onToggle` callback, internal state none) and renders `<h2>` containing a full-width bare Button with `aria-expanded={!collapsed}`, CategoryIcon in text-accent (`size-3.5`), label text (`text-base font-semibold text-ink`), muted result `count` span (`font-normal text-ink-3`) and ChevronDown that gets `rotate-180` class when `collapsed` is true. Note GroupHeader toggles the HEADER button — hiding/showing the group's result rows below is the HOST's job (`!collapsed && rows.map(...)` as this page's Playground does).",
  "demo.docsD.emptyMeta.behSuggestions":
    "SuggestionsBox and Corrections both return `null` when their arrays are empty (`data.suggestions.length === 0` / `data.corrections.length === 0`) — they never render empty boxes or leftover headings. Clicking a chip in either calls `onSearch(item.q)` with the query string `q` (NOT display `title`) — host `onSearch` triggers a new search navigation/fetch. Corrections renders `t('try_searching_for')` lead text + Button variant='bare' chips with `CHIP_ACCENT_SOFT` and `dir='auto'` for RTL queries.",
  "demo.docsD.emptyMeta.behSuggestionsBox":
    "SuggestionsBox paging: horizontal strip (`overflow-x-auto` + SCROLLBAR_NONE) flanked by two persistent IconButtons (left `disabled={!canLeft}`, right `disabled={!canRight}` — always mounted with fixed `size-9 sm:size-7` so disabled toggling never shifts chips). measure() sets canLeft = scrollLeft > 2 and canRight = scrollLeft < scrollWidth - clientWidth - 2 on scroll, window resize and suggestion data change. Clicking an arrow calls animateScroll(strip, { left: scrollLeft ± clientWidth * 0.8 }) (80% visible width step, motion-safe).",
  "demo.docsD.emptyMeta.exEnginesTitle": "EnginesLine score, cap-and-expand +3 and cache links",
  "demo.docsD.emptyMeta.exEnginesWhy":
    "Inside CacheUrlProvider cacheUrl prefix, five-engine result collapses to first engine plus +3 CapChip and shows a cache link (icon-only in compact row). Clicking CapChip reveals the remaining engine badges; anchor hrefs never auto-fetch.",
  "demo.docsD.emptyMeta.exNoResultsTitle": "Deep empty page recovery flow (page 3 -> page 2 -> page 1 states)",
  "demo.docsD.emptyMeta.exNoResultsWhy":
    "Starting at pageno=3 with both handlers renders Previous page AND Back to first page; stepping down to page 2 leaves only Previous page; reaching page 1 switches to refresh-page branch. Demonstrates branch logic without ever triggering reload in code strings.",
  "demo.docsD.emptyMeta.matChips":
    "Corrections chips use CHIP_ACCENT_SOFT (accent-soft background with PRESS press motion) on bare Buttons while EnginesLine metadata uses compact CHIP_META / CHIP_META_IDLE neutral pills — keeping spelling suggestions warm and engine attribution quiet.",
  "demo.docsD.emptyMeta.matFrag":
    "Representative fragments above come from @hezhijie0327/zjdesign/results bundle files (NoResults imports CARD_FLAT, Corrections imports CHIP_ACCENT_SOFT, SuggestionsBox imports SCROLLBAR_NONE, cardParts.tsx imports CHIP_META and CHIP_META_IDLE — all exported from @hezhijie0327/zjdesign/styles).",
  "demo.docsD.emptyMeta.matInfoBar":
    "CARD_FLAT (`rounded-card border border-line bg-surface`) is a flat border-only info strip (no paper-optics diffuse light or shadow) for the calm 'no web results, infobox answers' notice — quieter than EmptyState.",
  "demo.docsD.emptyMeta.matSummary":
    "Bundle material hierarchy mirrors results page semantics: NoResults later/first-empty uses EmptyState on desk (open negative space with icon) while infobox-only case uses CARD_FLAT quiet info strip; Corrections uses warm `CHIP_ACCENT_SOFT` (accent-soft fill with PRESS motion) for 'try this spelling' suggestions; EnginesLine uses tiny meta `CHIP_META` / `CHIP_META_IDLE` badges and neutral mono text (`text-xs text-ink-3`). Never wrap all of these in heavy glass or dark backgrounds.",
  "demo.docsD.emptyMeta.propHasInfobox":
    "Required boolean (`hasInfobox: boolean`) telling NoResults whether a sidebar infobox is present. Only affects `pageno === 1`: `hasInfobox && firstPage` shows the calm infobox-present info note; on pages > 1 hasInfobox has no effect on branch selection.",
  "demo.docsD.emptyMeta.propOnFirstPage":
    "Optional `() => void` jump-to-page-1 action. Rendered as outline button ONLY when `pageno > 2 && onFirstPage` (on page 2 user is one click from page 1 so outline jump adds clutter; comment cites optimistic hasNext landing on deep empty pages).",
  "demo.docsD.emptyMeta.propOnPrev":
    "Optional `() => void` 'previous page' action wired by host ResultsPage. Used on pages > 1 (primary button calling onPrev). On page 1 never called (page 1 button reloads browser).",
  "demo.docsD.emptyMeta.propPageno":
    "Required current result page number (`number`). Strict `pageno === 1` decides first-page vs later-page branch (pass integer page number starting at 1).",
  "demo.docsD.emptyMeta.relCards":
    "Result card templates dispatched by ResultCard with `result` and `globals` (CardProps).",
  "demo.docsD.emptyMeta.relFlow":
    "Search results feed where NoResults (empty page), GroupHeader (grouped blocks) and EnginesLine (card footers) plug in.",
  "demo.docsD.emptyMeta.relRow":
    "Result row/card components whose footers render EnginesLine attribution and cache links.",
  "demo.docsD.emptyMeta.relSidebar":
    "Sidebar and debug surfaces on results pages alongside infobox (hasInfobox flag reflects sidebar infobox presence).",
  "demo.docsD.emptyMeta.typesBundle":
    "Other components on this page use inline parameter types rather than exported `*Props` interfaces (except EnginesLineProps and CardProps which ARE exported from ./results): their exact real signatures are in Types rows below. Import all of them plus CacheUrlProvider from '@hezhijie0327/zjdesign/results'.",
  "demo.docsD.emptyMeta.varEngines":
    "EnginesLine cap-and-expand: leads with score Badge (when `typeof result.score === 'number'`, Award icon + formatScore) and FIRST engine Badge only, then `CapChip` `+N` when hidden > 0 (`useCapExpand(count, 1)`) toggling remaining engine badges on click. Optional `leading`/`trailing` nodes surround engine chips. `compact` gives single-line non-wrapping flex row for tile views (`mt-2 flex-nowrap overflow-hidden`), `swipe` uses META_ROW_SWIPE horizontal swipe row (`mt-1.5`), default wraps (`mt-2 flex-wrap gap-y-1`).",
  "demo.docsD.emptyMeta.varNoResultsFirst":
    "NoResults first page (`pageno === 1`) WITHOUT infobox: `<EmptyState>` with SearchX icon, `sorry` title, `no_results_found` line, `try_other_query` hint and a primary `refresh_page` button that calls `window.location.reload()` (full browser reload — host onPrev/onFirstPage are NOT used on page 1).",
  "demo.docsD.emptyMeta.varNoResultsInfobox":
    "Special branch `hasInfobox && firstPage` (`hasInfobox && pageno === 1`): renders ONLY a compact `CARD_FLAT animate-fade-in p-4 text-sm text-ink-2` info row (Info icon in accent + `no_web_results` text) with NO EmptyState and NO refresh button — because sidebar infobox answers the query even though web results are empty.",
  "demo.docsD.emptyMeta.varNoResultsLater":
    "NoResults later empty page (`pageno > 1`, including optimistic `hasNext` landing reader on a deep empty page): renders EmptyState (`no_more_results` title / `go_previous_page` line) with primary `previous_page` button (when `onPrev` given) AND outline `back_to_first_page` button ONLY when `pageno > 2 && onFirstPage` — page 2 offers only 'previous page', page 3+ offers both prev and jump-to-first.",
  "demo.docsD.emptyMeta.when":
    "This route is a results-page support bundle (not a single widget): GroupHeader (collapsible result group header with count), SuggestionsBox (horizontal related-search chip strip with paging buttons), Corrections ('did you mean' spelling links), NoResults (empty results state with page-aware recovery actions) and EnginesLine (engine attribution + score + cached link with CacheUrlProvider), alongside ResultCard in groups. Primary documented props below are NoResults; exact parameter/type signatures for every sibling on this page are listed under Types.",
  "demo.docsD.engine.behFenceCustom":
    "Default open fence without custom code/pre maps to <CodeCard code={view.code} highlight={false} lang={view.lang} />: exact .code-card shell (h-9 header, p-3 mono text-sm leading-relaxed body, bg-code-bg) with plain <pre><code> text and no Shiki highlight HTML per tick, while CodeCard's effect still preloads createCodeHighlighter() in the background when lang is supported so closing the fence swaps token colors without box jump.",
  "demo.docsD.engine.behMathFreeze":
    "Anti-stutter freeze has two separate layers (no module-level parse-tree cache and no cached element tree): (1) Per-instance segmentation cache — useIncrementalBlocks(content, settled) in src/markdown/blockCache.ts creates ONE StreamBlockCache per mounted streaming surface in a useRef (createStreamBlockCache is not a module-level singleton). It is an append-only line state machine scanning only newly completed lines since scanPos (O(delta) chars rather than full-document remarkParse per tick) and stores frozen blocks as raw markdown slices plus character startOffset ({ raw, startOffset }), whose values never change once frozen at confirmed top-level boundaries; on settled it reconciles once against exact remark splitBlocks. (2) Render skip — MemoMarkdownBlock in StreamingMarkdown.tsx is a React memo wrapper around a plain function returning <Markdown>{raw}</Markdown> with NO useMemo inside it and no cached element tree. React's default shallow props comparison skips re-rendering a frozen block when raw (and className/components/normalize) props are unchanged, and key={block.startOffset} keeps its mounted identity so React reuses the rendered Markdown (itself also memo()) without re-parsing.",
  "demo.docsD.engine.behReduced":
    "Motion bypass matrix in useStreamReveal: enabled = !settled && preset !== 'realtime' && motionAllowed (motionAllowed from useMotionAllowed combines MotionProvider context and prefers-reduced-motion). When motion is disallowed globally via MotionProvider enabled={false}, reveal returns full verbatim text immediately — streams never animate character-by-character for motion-sensitive users.",
  "demo.docsD.engine.behTailClasses":
    "StreamingBlocks tail wrapper gets class 'zjs-stream-tail' while !settled and 'zj-streaming-tail' when caretRender is active (plus 'zj-streaming-tail-idle' while closing/caretOff). Prose tails paint the caret via ::after on the last text child of .zj-streaming-tail, whereas open code/math branches return early and paint <span class='zjs-inline-caret'> inside an aria-hidden flex row below CodeCard/source box — so query .zjs-inline-caret to find code/math carets and .zj-streaming-tail for prose tails. @media print hides both pseudo and span carets.",
  "demo.docsD.engine.exOpenFenceTitle": "StreamingBlocks renders an open code fence immediately",
  "demo.docsD.engine.exOpenFenceWhy":
    "content is already the revealed prefix (no reveal hook inside StreamingBlocks). The unclosed ts fence takes openTailView's code branch and mounts CodeCard highlight={false} in the exact shell with plain code visible plus one tail caret.",
  "demo.docsD.engine.exRealtimeTitle": "StreamingMarkdown realtime preset renders verbatim prefix",
  "demo.docsD.engine.exRealtimeWhy":
    "smoothing='realtime' bypasses jitter buffering (0ms reveal lag) even though settled is omitted/false; because settled is false the active tail caret stays visible until the host marks the stream settled.",
  "demo.docsD.engine.inhStandalone":
    "Both props interfaces are standalone and neither forwards ref or rest DOM props. className merges on the outer wrapper <div className={className}> rendered by StreamingBlocks (StreamingMarkdown delegates className to it); individual frozen Markdown blocks sit directly inside that div with keys by startOffset.",
  "demo.docsD.engine.propComponents":
    "Tag component overrides forwarded into each frozen MemoMarkdownBlock and open-tail view. Overrides merge over Markdown's family table on a per-block basis; providing code or pre switches open-fence rendering to customCode reconciliation path.",
  "demo.docsD.engine.propContent":
    "Wire text for StreamingMarkdown (full received prefix, not just the newest delta); already-revealed prefix for StreamingBlocks. Growing via string concatenation of incoming deltas keeps prefix relationship so reveal smoothing engages.",
  "demo.docsD.engine.propNormalize":
    "Emphasis normalization outside code (default true from destructuring) forwarded to each rendered Markdown block. Set false only when source markdown must render byte-for-byte without model emphasis cleanup.",
  "demo.docsD.engine.propSettled":
    "Host stream completion flag (default false). On StreamingMarkdown it also disables useStreamReveal buffering immediately (settled -> enabled=false -> verbatim text on next state flush), while inner StreamingBlocks waits for fullyCaughtUp = settled && smooth === content before treating blocks as settled.",
  "demo.docsD.engine.propSmoothing":
    "SmoothPreset 'balanced' (default) / 'silky' / 'realtime' forwarded to useStreamReveal. Non-streaming or reduced-motion hosts should pass 'realtime' or rely on automatic motion bypass.",
  "demo.docsD.engine.relIslands":
    "CodeCard and diagram/geo islands rendered inside frozen blocks and open-fence fallbacks.",
  "demo.docsD.engine.relMarkdown": "Settled markdown renderer for non-streaming content.",
  "demo.docsD.engine.relStreamdown":
    "Thin preset over StreamingMarkdown with normalize locked on — the usual choice for AI answer bubbles.",
  "demo.docsD.engine.typeProps":
    "Both StreamingMarkdownProps and StreamingBlocksProps (and SmoothPreset from smoothText.ts) are exported from @hezhijie0327/zjdesign/markdown. StreamingBlocksProps omits smoothing and adds showCaret?: boolean while defaulting normalize to true.",
  "demo.docsD.engine.varBalanced":
    "Default smoothing='balanced' on StreamingMarkdown: continuous character release targeting 80ms spread with hard 120ms maxLagMs deadline boost (tickMs 16ms).",
  "demo.docsD.engine.varBlocks":
    "StreamingBlocks content is already the revealed prefix: it never runs useStreamReveal — use it for custom reveal sources or when comparing raw revealed block geometry directly.",
  "demo.docsD.engine.varCaret":
    "StreamingBlocks showCaret defaults to !settled and caretOn = (showCaret ?? !settled) && !settled: passing settled={true} always hides the caret even if showCaret={true} is passed. StreamingMarkdown always passes showCaret={!settled}.",
  "demo.docsD.engine.varCustomCode":
    "Hosts supplying their own components.code or components.pre mapping get customCode=true on open fences: open fence is synthesized as a closed fence string through MemoMarkdownBlock so it reconciles in place (same component & key, zero remount, zero Shiki download mid-stream).",
  "demo.docsD.engine.when":
    "StreamingMarkdown and StreamingBlocks are the two-layer engine behind Streamdown: StreamingMarkdown runs the jitter-buffer reveal hook (useStreamReveal) over incoming wire text, then passes the revealed prefix into StreamingBlocks (pure block splitter/freezer + open-tail view renderer) with no reveal hook of its own. Compose them separately when a host already smooths wire text itself (pass an already-revealed prefix to StreamingBlocks), or use StreamingMarkdown / Streamdown for the batteries-included LLM stream pipeline. Live LLM answers in chat should ride StreamingMarkdown — never Markdown with streamChars on every tick.",
  "demo.docsD.entity.behAlignLeft":
    "Left-aligned rhythm: on align='start' chips, attributes, stats and actions rows drop `justify-center` (so they align to inline-start / left in LTR) and stats/actions keep their standard mt-4 spacing.",
  "demo.docsD.entity.behAvatarMd":
    "Avatar uses `size='md'` with no outer accent ring override (unlike center mode's size-16 ring-2 ring-accent-soft), falling back to name initials or icon/UserRound via the same Avatar atom.",
  "demo.docsD.entity.behTruncate":
    "Entity name h3 gains `truncate` (overflow hidden + ellipsis + whitespace-nowrap from Tailwind truncate) inside `min-w-0 flex-1` flex item so long organization/repo names never push header layout wide.",
  "demo.docsD.entity.exCompareTitle": "Default align='center' beside entity align='start'",
  "demo.docsD.entity.exCompareWhy":
    "Left card omits align (real default 'center') and right card passes align='start' with identical name/headline/bio so the geometry difference is explicit.",
  "demo.docsD.entity.exStartTitle": "Entity header with ProfileCard align='start'",
  "demo.docsD.entity.exStartWhy":
    "Imports ProfileCard (never the retired EntityCard name) and sets align='start' with compact chips and bio — horizontal size='md' Avatar header plus left-aligned attribute tags.",
  "demo.docsD.entity.inhBoundary":
    "Never write `import { EntityCard } from '@hezhijie0327/zjdesign'`: EntityCard is listed among hard-deleted 0.12 compatibility names in tests/convergence-contract.test.ts and will fail to compile. Migration is mechanical: `<EntityCard x />` -> `<ProfileCard align='start' x />`.",
  "demo.docsD.entity.inhProps":
    "Component is ProfileCard from '@hezhijie0327/zjdesign' and props type is ProfileCardProps. All remaining props (name required, avatar, headline, subtitle, bio, icon, stats, chips, attributes, actions, className) follow the exact ProfileCardProps reference — zero extra props exist.",
  "demo.docsD.entity.propAlign":
    "ProfileCard's alignment switch (source default 'center'): 'start' enables the entity/header layout used by this route; omitting it returns to centered personal card layout.",
  "demo.docsD.entity.relAuthor": "AuthorCard for byline-oriented people attribution with role/follow framing.",
  "demo.docsD.entity.relProfile":
    "Canonical ProfileCard route with full props/defaults reference, centered vs start comparison and Workbench-level examples.",
  "demo.docsD.entity.relTag": "Compact Tag primitive rendered for each entry in chips.",
  "demo.docsD.entity.varChips":
    "Entity attributes map naturally to `chips` (auto-wrapped in `<Tag size='xs'>`) or a custom `attributes` ReactNode slot; both can coexist and sit below bio.",
  "demo.docsD.entity.varFullApi":
    "All other props are the canonical ProfileCardProps — see the ProfileCard route for the full 13-prop reference and shared examples rather than duplicating a parallel EntityCard API.",
  "demo.docsD.entity.varStart":
    "align='start' on ProfileCard selects the entity anatomy (horizontal header flex gap-3.5, Avatar size='md', h3 truncate, article p-5 text-start).",
  "demo.docsD.entity.when":
    "EntityCard is a RETIRED route alias — there is NO EntityCard component export in @hezhijie0327/zjdesign (the 0.12 EntityCard name was removed and must never be imported). Its anatomy is ProfileCard with align='start': a horizontal header with a compact Avatar on the left and truncated name/role block on the right, followed by bio, chips/attributes and optional stats. Use <ProfileCard align='start' ... /> for organization/repository/topic entity headers and <ProfileCard> (default align='center') for classic personal profile cards.",
  "demo.docsD.eventCard.behA11y":
    "Interactive mode uses article[role='button'] with tabIndex 0; nested interactive children inside description/meta would create nested interactive controls (role button containing buttons) — keep description/meta plain text or non-interactive chips on clickable EventCards.",
  "demo.docsD.eventCard.behDisc":
    "Date disc is decorative-free structural text: size-14 `.paper-postmark` container with inner relative z-10 flex column so the dashed outer/solid inner ring sits behind day and month text.",
  "demo.docsD.eventCard.behKeys":
    "Keyboard activation is built into onKeyDown on the article: Enter or Space (' ') calls event.preventDefault() and then onClick() — Space will not scroll the page when focused.",
  "demo.docsD.eventCard.exInteractiveTitle": "Clickable EventCard with Enter/Space activation",
  "demo.docsD.eventCard.exInteractiveWhy":
    "Passing onClick adds role='button' and tabIndex 0 so mouse click and Enter/Space both invoke the handler. The host counter proves events reach the callback.",
  "demo.docsD.eventCard.exPassiveTitle": "Passive EventCard pair (no onClick, minimal slots)",
  "demo.docsD.eventCard.exPassiveWhy":
    "Without onClick cards render plain article elements on CARD (no role='button'), and omitting description/meta removes those rows without empty margins.",
  "demo.docsD.eventCard.inhStandalone":
    "EventCardProps is standalone: className merges on the root <article> via cn(); no DOM rest spread and no href prop. When navigating to another page, pass onClick calling your router navigate rather than expecting an <a> tag.",
  "demo.docsD.eventCard.matFrag":
    "Fragments above are exported from @hezhijie0327/zjdesign/styles; .paper-postmark on the date disc is the token CSS language class rather than a fragment constant.",
  "demo.docsD.eventCard.matInteractive":
    "CARD_HOVER_LIFT composes CARD + card-lift so hover pickup is reserved for clickable cards and reduced-motion/motion-off gates suppress motion while keeping static paper optics.",
  "demo.docsD.eventCard.matPassive":
    "CARD gives rounded-card border-line bg-surface paper-optics shadow-card; CARD_TITLE is the shared card title typography fragment.",
  "demo.docsD.eventCard.matSummary":
    "EventCard follows the passive-vs-interactive matter law: passive cards stay grounded on static CARD paper-optics, while only action-target cards receive CARD_HOVER_LIFT (card-lift lift).",
  "demo.docsD.eventCard.propDay":
    "Main date face rendered inside the size-14 paper-postmark disc in font-serif text-lg font-bold leading-none (e.g. '24' or 'DEC'). Required ReactNode.",
  "demo.docsD.eventCard.propDescription":
    "Optional one muted line that clamps at two lines: `<p className='mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2'>` — safe for longer summaries without breaking grid card alignment.",
  "demo.docsD.eventCard.propMeta":
    "Optional meta row (`<div className={cn(META, 'mt-2 flex flex-wrap gap-x-3 gap-y-1')}>`) for time, location or chips.",
  "demo.docsD.eventCard.propMonth":
    "Small uppercase mono label under day inside the disc (font-mono text-micro uppercase text-ink-3, mt-0.5). Optional; pass 'DEC' or localized short month text.",
  "demo.docsD.eventCard.propOnClick":
    "Optional () => void click handler. Presence toggles interactivity anatomy: role='button', tabIndex=0, keyboard Enter/Space activation and hover lift classes. Host controls the action (e.g. open detail modal/route).",
  "demo.docsD.eventCard.propTitle":
    "Card heading rendered as <h3 className={cn(CARD_TITLE, 'truncate')}> — single-line truncated with ellipsis when long. Pass short meaningful titles.",
  "demo.docsD.eventCard.relAgenda":
    "Day agenda schedule card pairing time-gutter slots with past/active state coloring.",
  "demo.docsD.eventCard.relModal":
    "Modal dialog for showing event details after clicking an interactive EventCard's onClick.",
  "demo.docsD.eventCard.relWeather": "Companion passive scene card in the matter family sharing static CARD grounding.",
  "demo.docsD.eventCard.varInteractive":
    "With onClick the root switches to CARD_HOVER_LIFT plus role='button' tabIndex={0} cursor-pointer and group-free hover lift.",
  "demo.docsD.eventCard.varMinimal":
    "Only day and title are required: month, description and meta are optional and omitted cleanly when absent (second demo card shows day/month/title only).",
  "demo.docsD.eventCard.varPassive":
    "Without onClick the root stays passive CARD (ivory surface, paper-optics, shadow-card) with no role/tabIndex and no cursor-pointer.",
  "demo.docsD.eventCard.when":
    "EventCard presents a calendar event or scheduled release with a paper-postmark date disc on the left, serif title, two-line description and mono meta chips. Use it for event lists, meetup schedules or product launch timelines. Pass onClick only when the whole card is an action target; omit onClick for passive schedule displays so the card never lifts or pretends to be interactive.",
  "demo.docsD.export.behCopyHook":
    "Clipboard write goes through CopyButton -> package copy hook/copyText (`CopyValue` resolved by awaiting function if value is function before navigator.clipboard.writeText — exact copyText helper awaits async getters). `markdown` takes precedence over `markdownUrl` even when markdown is `''` (because `??` checks null/undefined, not empty string).",
  "demo.docsD.export.behNoMountFetch":
    "Neither fetching markdownUrl nor printing runs on mount: fetch closure is a lazy function passed to CopyButton value, and PrintButton only acts in onClick. Rendering ExportActions in lists or cards causes zero network or print work until user clicks.",
  "demo.docsD.export.behPrint":
    "Inner PrintButton uses default sourceSelector (no sourceSelector prop on ExportActionsProps) — so ExportActions printing looks for `[data-print-source]` on `paper='a4'` or `[data-print-deck]` on `paper='deck'` via document.querySelector. Ensure your page marks its printable content with `data-print-source` (or `[data-print-deck]` for deck).",
  "demo.docsD.export.exInlineTitle": "Inline markdown string — instant copy without network fetch",
  "demo.docsD.export.exInlineWhy":
    "markdown prop supplies content directly in session memory (also works offline and in unlocked content flows), while title drives print heading and filename.",
  "demo.docsD.export.exUrlTitle": "markdownUrl lazy fetch on copy + custom label overrides",
  "demo.docsD.export.exUrlWhy":
    "When markdown is omitted the CopyButton value closure fetches markdownUrl on click and checks resp.ok; copyLabel, printLabel, printCloseLabel and printHint customize accessible labels. Nothing fetches during mount.",
  "demo.docsD.export.inhStandalone":
    "ExportActionsProps is standalone: className merges on outer action row div (`cn('flex shrink-0 items-center gap-1 pt-1 print-hide', className)`) — `shrink-0` keeps cluster compact in flex headers next to titles. Because it is a flex row with no wrapping class by default, on ultra-narrow 320px headers give parent flex-wrap or wrap cluster yourself via className.",
  "demo.docsD.export.matNote":
    "ExportActions chrome is pure layout (`flex items-center gap-1 pt-1 print-hide`): visual materials come from child CopyButton and PrintButton (token IconButton/Button faces on host paper, hidden from print). Uses no glass and no imported style fragments directly.",
  "demo.docsD.export.propLabels":
    "Optional localized label overrides: `copyLabel` (CopyButton label; defaults t('post.copyMarkdown') from useZjT()), `printLabel`, `printCloseLabel` and `printHint` (forwarded to PrintButton label/closeLabel/hint which themselves default to package catalog). Note `copyLabel` overrides CopyButton's label prop (not icon-only value unless CopyButton renders text).",
  "demo.docsD.export.propMarkdown":
    "Optional CopyValue (`string | (() => string | Promise<string>)`): string copies directly; function resolves synchronously or via Promise at copy time (perfect for unlocked-envelope markdown held in memory). Takes precedence over markdownUrl when non-nullish (`??`).",
  "demo.docsD.export.propMarkdownUrl":
    "Optional URL fetched on copy click (contract: `<slug>/index.md` sibling markdown endpoint). Returns Promise<string> from fetch `.text()` after checking `resp.ok`. Network errors or non-OK status reject the CopyButton operation (CopyButton surfaces copy failure feedback rather than showing copied check).",
  "demo.docsD.export.propPaperWordmark":
    "`paper` ('a4' default or 'deck') and `wordmark` (true default) are destructured with those defaults and forwarded to inner PrintButton's paper and wordmark.",
  "demo.docsD.export.propTitleBrand":
    "`title: string` required — printed heading / PDF filename base passed to inner PrintButton. `brand` optional string forwarded to PrintButton brand (wordmark & lowercase filename prefix).",
  "demo.docsD.export.relCopy":
    "CopyButton primitive used by ExportActions for markdown copy feedback and CopyValue resolution.",
  "demo.docsD.export.relDossier":
    "DossierSheetView whose `actions` slot commonly hosts ExportActions or PrintButton (DossierSheetView wraps actions in zjs-print-hide).",
  "demo.docsD.export.relPrint":
    "Inner print-only action (same PrintButton with all selector/drop/source props exposed).",
  "demo.docsD.export.varChrome":
    "Whole cluster root div carries `print-hide` and CopyButton also gets className='print-hide' — export controls never appear on printed paper. `printLabel`, `printCloseLabel` and `printHint` forward to inner PrintButton (not `PrintButton`'s `title` which always receives ExportActions' `title`).",
  "demo.docsD.export.varMarkdownProp":
    "`markdown` prop (CopyValue = string | (() => string | Promise<string>)) takes precedence over markdownUrl (`value={markdown ?? (() => fetch(markdownUrl ?? '')...)}`): when `markdown` is provided even as empty string '' it is used and markdownUrl is never fetched. Pass a getter function to defer expensive serialization until user clicks copy.",
  "demo.docsD.export.varUrlProp":
    "When `markdown` is omitted, clicking Copy fetches `markdownUrl` on demand and parses text only if `resp.ok` — non-2xx responses THROW `new Error(String(resp.status))` (rejected promise) rather than copying an HTML 404 page into clipboard! One of markdown / markdownUrl should always be supplied (type marks both optional for flexibility but omitting both fetches '' and fails with URL error).",
  "demo.docsD.export.when":
    "ExportActions is a compact paired action cluster: a Markdown CopyButton plus a PrintButton side by side (`flex shrink-0 items-center gap-1 pt-1 print-hide`). Use it in article/dossier headers where readers can export markdown text OR print the page. The Copy value supports inline string, lazy async getter (unlocked content never written to disk), or fetched `markdownUrl` (`<slug>/index.md` sibling contract).",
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
  "demo.docsD.guide.behKeys":
    "Key derivation in source: for each step (index i), label = typeof step === 'string' ? step : 'step-' + i, occurrence count n = (seen.get(label) ?? 0) + 1 stored in a fresh Map per render, key = label + '#' + String(n) (i.e. `<label>#<occurrenceCount>`) and num = i + 1. Numbers always reflect ordinal position (1-based) even with duplicate labels.",
  "demo.docsD.guide.behOrdered":
    "Uses semantic `<ol>` (ordered list) rather than ul/div soup because step order is meaningful; the decorative mono number span is aria-hidden while screen readers announce list item order from the native ol semantics (or read numbers as text without breaking flow).",
  "demo.docsD.guide.exDupTitle": "Numbered steps with duplicate labels handled safely",
  "demo.docsD.guide.exDupWhy":
    "Two identical 'Review changes' steps produce keys label#2 and label#3 via the internal seen Map and render all 4 steps numbered 01..04 with no React duplicate-key warning.",
  "demo.docsD.guide.exMinimalTitle": "Leadless compact cotton-paper guide",
  "demo.docsD.guide.exMinimalWhy":
    "Omitting lead skips the intro paragraph and className='p-4' overrides default p-6 through cn() while preserving PAPER_CARD cotton optics.",
  "demo.docsD.guide.inhStandalone":
    "GuideCardProps is standalone: className merges on the outer `<article className={cn(PAPER_CARD, 'p-6', className)}>` via cn() (override padding with p-4/p-5 cleanly if needed). No rest spread or ref forwarding.",
  "demo.docsD.guide.matFrag":
    "PAPER_CARD and CARD_TITLE come from @hezhijie0327/zjdesign/styles; paper-optics diffuse light layer rides inside PAPER_CARD automatically.",
  "demo.docsD.guide.matSteps":
    "CARD_TITLE h3 + text-control text-ink-2 lead + `<ol>` rows at text-sm text-ink with accent mono numbers form a quiet paper-instruction hierarchy — no callout colors, no left accent bars and no glass.",
  "demo.docsD.guide.matSummary":
    "GuideCard intentionally sits on PAPER_CARD (`rounded-card bg-paper paper-optics shadow-card` — warm cotton paper) rather than ivory CARD used by AgendaCard/ProfileCard/WeatherCard: cotton stock differentiates an instructional sheet on the desk from a surface widget, with unruled spacing instead of dividers.",
  "demo.docsD.guide.propLead":
    "Optional intro line `<p className='mt-1 text-control leading-relaxed text-ink-2'>` rendered between title and step list when truthy.",
  "demo.docsD.guide.propSteps":
    "Required `readonly ReactNode[]` steps rendered as `<ol>` `<li className='flex items-baseline gap-3 text-sm leading-relaxed text-ink'>` rows (baseline-aligned number span + min-w-0 step content span). Pass strings for deduplicated key labels or rich nodes (number span still aligned on baseline). Passing [] renders an empty <ol>.",
  "demo.docsD.guide.propTitle": "Required guide headline `<h3 className={CARD_TITLE}>`.",
  "demo.docsD.guide.relAgenda":
    "Time-ordered schedule card when steps happen at specific clock times and have active/past states.",
  "demo.docsD.guide.relPaperSheet":
    "PaperSheet physical paper surface family when you need larger stationery sheets with Tape and ruled options.",
  "demo.docsD.guide.relSteps":
    "Steps wizard/progress indicator for interactive multi-stage flows rather than a static numbered checklist card.",
  "demo.docsD.guide.relTag":
    "Small Tag chips when a step needs an inline badge alongside text (wrap inside the step ReactNode).",
  "demo.docsD.guide.varDefault":
    "Required title and steps with optional lead: renders PAPER_CARD p-6, CARD_TITLE h3, optional lead paragraph and a spaced <ol> (space-y-2.5, hairline-free).",
  "demo.docsD.guide.varDuplicates":
    "Duplicate string steps are safe: a local Map counts repeated labels to produce unique React keys (`label#1`, `label#2`) without index-only key collisions, so repeating a step never triggers a React duplicate-key error and all steps still render.",
  "demo.docsD.guide.varNumbers":
    "Step numbers are auto-generated zero-padded strings `String(num).padStart(2, '0')` ('01', '02', ...) in aria-hidden mono accent text (`font-mono text-xs text-accent`) — never hardcode numbers into step strings or they appear twice.",
  "demo.docsD.guide.when":
    "GuideCard is a numbered how-to / onboarding guide card on straight cotton paper (PAPER_CARD) with clean rhythm and no internal divider rules. Use it for quick-start instructions, troubleshooting steps or recipe/setup checklists where steps are a short ordered sequence. Unlike AgendaCard, GuideCard steps are text/nodes without time gutters or active states — pass any extra controls below or outside the card.",
  "demo.docsD.imgFail.behAria":
    "Failed tile accessibility flips by alt: non-empty alt gives `role='img' aria-label={alt}` on the `<span>` so screen readers still announce the image's purpose as an image; empty alt gives `aria-hidden={true}` so decorative broken images stay silent. Default ImageOff child is aria-hidden so label never double-announces.",
  "demo.docsD.imgFail.behChained":
    "Live `<img>` handlers chain callbacks: onLoad calls markLoaded(true) (clears grace timer via effect + sets loaded for fade-in) THEN calls caller onLoad(event); onError calls markFailed() THEN caller onError(event) — caller handlers never prevent failure slot from appearing and never get swallowed.",
  "demo.docsD.imgFail.behDelegate":
    "Non-React HTML failure door: for vanilla/delegated HTML content (deck islands, Prose islands) package also exports `delegateImgFallback` from `./media` plus `FailedImage` React primitive for non-load-aware tiles. In React trees prefer `<Image>` or `delegateImgFallback` on existing DOM rather than hand-writing onerror inline JS.",
  "demo.docsD.imgFail.behFadeSlot":
    "With fade=true (default) live `<img>` starts at `opacity-0` until load event (`loaded`) flips it to `opacity-100`. Because opacity-0 hides pixels without collapsing layout, you MUST give className explicit slot dimensions (h-32 w-56, aspect-video w-full or size-16) — an <img> with no intrinsic size and no width/height attrs before load can collapse unless sized by classes or attrs.",
  "demo.docsD.imgFail.exCaptionHideTitle": "Caption label on failure beside hideOnError opt-out",
  "demo.docsD.imgFail.exCaptionHideWhy":
    "Left tile has caption=true so alt appears under glyph and span carries role='img'; right tile has hideOnError so nothing renders for it — only one [data-media-failed] node exists in the group.",
  "demo.docsD.imgFail.exCustomFailTitle":
    "Custom fallback node with role='img' and aria-label from alt (empty src, zero network)",
  "demo.docsD.imgFail.exCustomFailWhy":
    "src='' enters failure state immediately without fetching any broken URL, proving custom fallback glyph and fallbackClassName sizing without relying on slow network timeouts.",
  "demo.docsD.imgFail.inhNative":
    "ImageProps extends Omit<ComponentPropsWithRef<'img'>, 'src' | 'onLoad' | 'onError'>: `...rest` native attributes (width, height, sizes, srcSet, decoding override, fetchPriority, style, id, data-*, aria-*) spread FIRST onto live `<img>`, then className/loading/onError/onLoad/ref are set by Image. Failed branch spreads NOTHING from rest (only alt/role/aria or aria-hidden + classes) — so data-* attributes on <Image> are NOT present on the failed span unless handled via className/selector.",
  "demo.docsD.imgFail.inhRef":
    "ref is composed (not replaced): mergedRef runs internal useImgFallback ref (rearmSettledImage + load-start tracking + cleanup) and also forwards to caller ref (callback or RefObject supported, cleaning both on detach). Use `fallbackClassName` for failed-tile styling since `className` applies only to live `<img>`.",
  "demo.docsD.imgFail.matFragNote":
    "MEDIA_FAILED is exported from @hezhijie0327/zjdesign/styles and used by both Image and FailedImage.",
  "demo.docsD.imgFail.matNote":
    "Failure tile uses `MEDIA_FAILED` style fragment from styles (token-driven neutral failed media surface) plus host `fallbackClassName` — opaque paper/surface, never a raw browser broken-image icon. Live `<img>` uses token `object-cover`/`object-contain` and opacity transition with dur-base.",
  "demo.docsD.imgFail.propCaption":
    "When true and alt is non-empty shows `<span className='px-4 text-center text-xs'>{alt}</span>` inside failed tile below glyph — good for article figures where knowing what failed helps the reader; for icon-only avatar placeholders leave false.",
  "demo.docsD.imgFail.propEager":
    "Native loading strategy: `<img loading={loading ?? (eager ? 'eager' : 'lazy')} decoding={decoding}>` — explicit `loading` prop wins over `eager` boolean; defaults yield loading='lazy' and decoding='async' (eager=false, fade=true, fit='cover' all from destructuring). Pass loading='eager' (or eager) + fetchPriority='high' for LCP hero images.",
  "demo.docsD.imgFail.propFade":
    "Opacity fade-in on the live `<img>` (default true from destructuring): adds 'opacity-100' when loaded and 'opacity-0' before load with transition-opacity dur-base. Does not affect the failed span. Pass fade={false} to show partially decoded pixels immediately.",
  "demo.docsD.imgFail.propFallback":
    "Custom failure glyph/node ReactNode rendered inside failed tile (`fallback ?? <ImageOff aria-hidden='true' className='size-4' />`). Default glyph is 16px ImageOff.",
  "demo.docsD.imgFail.propFallbackClass":
    "Classes merged onto the failed tile `<span>` (`cn(MEDIA_FAILED, fallbackClassName)`). CRITICAL: give fallbackClassName the SAME width/height/aspect classes as live img's className (e.g. `h-32 w-56 rounded-xl`) so swapping <img> -> failure span keeps exact box geometry and avoids layout shift.",
  "demo.docsD.imgFail.propFit":
    "'cover' (default) applies object-cover on `<img>`; 'contain' applies object-contain. Live `<img>` base classes include `transition-opacity dur-base` and fade classes.",
  "demo.docsD.imgFail.propGrace":
    "Optional hung-request grace window in ms passed to useImgFallback (`graceMs`). Timer arms ONLY when a request has started (`started` set by native 'loadstart' listener on the img, non-empty currentSrc already in flight, or load; cached images with complete && naturalWidth > 0 && src short-circuit straight to loaded so they never time out!). Lazy offscreen images that have not started never run the clock; timer clears on load/failure/unmount and fires setFailed(true) at expiry. Default undefined = grace clock DISABLED.",
  "demo.docsD.imgFail.propHideOnError":
    "When true returns `null` instead of failure tile on failed state. Default false renders failure span.",
  "demo.docsD.imgFail.propLoading":
    "Explicit native loading attribute ('eager' | 'lazy') that takes precedence over the `eager` boolean in `loading ?? (eager ? 'eager' : 'lazy')`. Default undefined so `eager` or browser default ('lazy') decides.",
  "demo.docsD.imgFail.propSrc":
    "Optional `src?: string` (unlike native img where src is required): undefined or '' initializes failure state immediately. `onError` native load failure sets failed via markFailed. When `src` changes later, derived-state reset (`prevSrc !== src` inside useImgFallback) synchronously resets failed to `!src` DURING render before commit so a recovered/new URL never stays stuck on the old failure slot.",
  "demo.docsD.imgFail.relFailedImage":
    "Standalone FailedImage tile from ./media when failure is already known or rendered outside load-aware Image.",
  "demo.docsD.imgFail.relImgMedia":
    "MediaTile square picker tile with built-in Image failure handling (`data-media-failed` square slot).",
  "demo.docsD.imgFail.relLightbox":
    "Lightbox viewer components when failed figures need contextual gallery controls or media viewing.",
  "demo.docsD.imgFail.relProgressive":
    "Two-stage thumbnail-to-full loader built on Image atom that reuses its failure tile pipeline.",
  "demo.docsD.imgFail.varCustomFail":
    "`fallback` ReactNode replaces the default glyph (e.g. custom illustration, avatar UserRound or brand mark). `caption={true}` also prints alt text in `<span className='px-4 text-center text-xs'>` under the glyph (only when alt is non-empty).",
  "demo.docsD.imgFail.varDefaultFail":
    "Default failure tile (`MEDIA_FAILED` fragment + fallbackClassName) renders `<ImageOff>` glyph (`size-4`) when error fires OR when `src` is initially empty/undefined (`useState(!src)` — starts failed immediately without network fetch!).",
  "demo.docsD.imgFail.varFade":
    "`fit` ('cover' default -> object-cover, 'contain' -> object-contain), `fade` (true default -> opacity-0 until loaded then opacity-100 with dur-base transition) and `eager`/`loading` control live <img> rendering while healthy.",
  "demo.docsD.imgFail.varHide":
    "`hideOnError={true}` returns null on failure — explicit opt-out policy that removes the tile from DOM completely. Note it leaves no placeholder box (caller must preserve layout slot itself if avoiding reflow); default false keeps slot.",
  "demo.docsD.imgFail.when":
    "This page documents Image's failure slot (`fallback`, `fallbackClassName`, `caption`, `hideOnError`) — the retired `FallbackImage` name is NOT a package export (it was hard-deleted in 0.12; never import FallbackImage). Use the `Image` atom from `@hezhijie0327/zjdesign` for load-aware images that swap to an opaque, layout-preserving failure tile on error or empty src; use `FailedImage` from `@hezhijie0327/zjdesign/media` when you already know the tile failed and want the standalone failure tile primitive.",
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
  "demo.docsD.islands.behGeometry":
    "Immutable code shell geometry (DESIGN.md §6/§10): plain and highlighted states share `.code-card` rounded-card border-line bg-code-bg shell, h-9 header bar and font-mono text-sm leading-relaxed p-3 body — code never disappears behind a blank loading box and box height never jumps when Shiki tokens land. Highlighted HTML is computed once per (highlighter, shikiLang, code) and cached module-wide by createCodeHighlighter, themed via --shiki-dark CSS vars in prose.css so theme switches cross-fade without re-highlighting.",
  "demo.docsD.islands.behHighlighter":
    "CodeCard subscribes to the shared highlighter store via useSyncExternalStore (server snapshot supported) and fires createCodeHighlighter() in an effect whenever `supported` is true — even while highlight is false (open fence) — so Shiki warms up in the background without painting highlighted tokens until highlight becomes true. When !html (highlight false, unsupported lang, or highlighter still loading) it renders plain `<pre className={bodyCls}><code>{code}</code></pre>` synchronously with zero dangerouslySetInnerHTML.",
  "demo.docsD.islands.behMermaidGeo":
    "MermaidBlock lazy-loads optional peer mermaid inside a paper-optics CARD shell (rounded-card φ 17px, hairline, shadow-card): default chrome is a clean paper canvas with hover/focus-revealed floating TOOLBAR frosted glass action capsule (usePointerSheen spring glass-sheen: copy source, source toggle, zoom viewer) and a bottom-end frosted glass mermaid language tag (always visible on coarse touch pointers with stage clearance); fullFeatured swaps in a slim paper header (fileName title + ghost actions + Collapse fold via defaultExpand). While rendering a new edit it keeps the last SVG on screen (throttle, no skeleton flash), and on render failure shows a danger-soft error banner plus `<CodeCard highlight={false} lang='mermaid' noCopy />`. Root carries data-zjs-mermaid={chart}; rendered figures carry data-zjs-figure and join an ancestor LightboxRoot / Prose gallery or open a local lazy LightboxViewer (zoomable). Diagrams are themed via literal token colors + finishMermaidSvg finish (open chevrons on stone shafts, chip edge labels, role tints, φ radii, 600 titles). GeoBlock computes SVG locally into inline <svg class='geo-map'> with packaged land geometry (geojson/topojson support real-earth basemap when coordinates are geographic; *-nobasemap forces vector-only with zero basemap land and zero tile network fetches).",
  "demo.docsD.islands.behPeer":
    "Peer dependency hygiene: mermaid (MermaidBlock) and three (StlBlock / ModelViewer / Lightbox model items) are optional peers kept out of base bundles via lazy dynamic imports — consumers without them pay zero bytes until such a block actually mounts. GeoBlock projects locally without shipping a heavy tile map runtime on this route.",
  "demo.docsD.islands.behPlantStl":
    "PlantUmlBlock uses useInView({ rootMargin: '300px', once: true }) (IntersectionObserver): before near-viewport it renders a role='status' Skeleton placeholder; once near it renders <img loading='lazy' decoding='async' src={plantumlUrl(code)}> against the external PlantUML server — network-rendering service means host CSP/connect-src must allow it, and load failure degrades honestly to plain `<CodeCard highlight={false} lang='plantuml' code={code}>`. StlBlock parses ASCII STL BEFORE allocating WebGL; invalid STL or renderer failure returns `<CodeCard highlight={false} lang='stl' code={code} />`, stops rAF while offscreen and renders static rest (no continuous rAF) when motionAllowed is false.",
  "demo.docsD.islands.exReadOnlyTitle": "CodeCard filename label, plain highlight={false} and noCopy",
  "demo.docsD.islands.exReadOnlyWhy":
    "filename replaces the language label in the 36px header, highlight={false} pins plain <pre><code> rendering, and noCopy removes the CopyButton for read-only source excerpts.",
  "demo.docsD.islands.exWrapTitle": "Soft-wrap long lines with wrap on lang='text'",
  "demo.docsD.islands.exWrapWhy":
    "lang='text' is deliberately excluded from Shiki supported languages so plain text never tokenizes, while wrap switches scroller overflow to overflow-x-hidden and adds whitespace-pre-wrap wrap-anywhere on the pre.",
  "demo.docsD.islands.inhStandalone":
    "CodeCardProps is standalone: className merges via cn() onto the outer `.code-card my-3 overflow-hidden rounded-card border border-line bg-code-bg` div (note default vertical margin my-3 on the card itself — override to my-0 in tight lists like fallback blocks do). No DOM rest spread or ref forwarding.",
  "demo.docsD.islands.propCode":
    "Source code string rendered verbatim in plain state or highlighted via Shiki (shikiLang from normalizeCodeLang(lang)). Changing code recomputes highlightHtml memo.",
  "demo.docsD.islands.propFilename":
    "Optional header label string; renders filename ?? (norm || 'text') in the left truncate span with title={filename}. Defaults to undefined.",
  "demo.docsD.islands.propHighlight":
    "Boolean (default true): html memo returns null unless highlight && supported && highlighter are all ready — so plain shell shows immediately and highlighted HTML replaces inner pre content once shared highlighter store publishes readiness.",
  "demo.docsD.islands.propLang":
    "Fence info-string language tag (default ''): normalized lowercase into norm; supported only when CODE_LANGS includes norm and norm is neither '' nor 'text' (unknown languages like cobol stay plain with header label cobol).",
  "demo.docsD.islands.propNoCopy":
    "When true omits CopyButton from the 36px (h-9) header (for read-only quotes); default false renders size='sm' CopyButton with copy.code / copy.copied labels and value={code}.",
  "demo.docsD.islands.propWrap":
    "Soft-wrap toggle (default false). Off keeps long lines on one line with horizontal scroll inside the card body div (never page overflow).",
  "demo.docsD.islands.relEngine":
    "Streaming engine that relies on CodeCard highlight={false} for open-fence anti-stutter geometry.",
  "demo.docsD.islands.relHighlighter": "CodeCard / highlighter family page with language support and theme details.",
  "demo.docsD.islands.relMarkdown":
    "Markdown renderer that dispatches fences to these islands (and app-fence / custom components hooks).",
  "demo.docsD.islands.relModel": "Lazy three.js orbit stage with poster gate for interactive glTF/STL/OBJ viewing.",
  "demo.docsD.islands.typeGeo":
    "GeoBlock lang must be one of 'geojson' | 'topojson' | 'geojson-nobasemap' | 'topojson-nobasemap' (JSDoc union; prop typed string). code is raw JSON fence body.",
  "demo.docsD.islands.typeMermaid":
    "MermaidBlock takes chart (required fence body) plus optional fileName (fullFeatured header title, defaults to Mermaid), label, lightbox (default false; auto-marked inside LightboxRoot), copyable (true), fullFeatured (false: floating glass chrome when false, paper header + Collapse when true), defaultExpand (true), zoomable (true), bare (slide-deck content-only mode, default false), className and isDark (defaults html.dark || html.black).",
  "demo.docsD.islands.typePlant":
    "PlantUmlBlock takes raw PlantUML source and optional alt label ReactNode (string label used for <img alt>, fallback to package i18n 'ai_figure' when non-string/empty).",
  "demo.docsD.islands.typeStl":
    "StlBlock takes raw ASCII STL fence source only ({ code: string }) — no className/label props are declared on StlBlockProps.",
  "demo.docsD.islands.varFilename":
    "filename overrides the header label (defaults to normalized lowercase lang or 'text' when lang is ''), and noCopy hides the header CopyButton.",
  "demo.docsD.islands.varHighlight":
    "highlight (default true) asks CodeCard for Shiki token HTML when lang is in CODE_LANGS and highlighter has loaded; false renders plain <pre><code> in the identical shell (used for open streaming fences).",
  "demo.docsD.islands.varIslands":
    "The page's other islands are prop-driven by raw fence bodies: MermaidBlock chart (+ optional lightbox/zoomable/fullFeatured etc.), GeoBlock code + lang, StlBlock code and PlantUmlBlock code + label. Their exact Props interfaces are listed under Types below.",
  "demo.docsD.islands.varWrap":
    "wrap (default false) switches scroller overflow-x-auto to overflow-x-hidden and plain <pre> to whitespace-pre-wrap wrap-anywhere (highlighted HTML gets PRE_WRAP_CLASSES).",
  "demo.docsD.islands.when":
    "This page showcases the five fence/block island components rendered by Markdown's fence mapping (CodeCard, MermaidBlock, GeoBlock, StlBlock, PlantUmlBlock) with live controls for highlight, wrap and mermaid lightbox. CodeCard is the foundational code shell island (and the universal fallback shell when a diagram/3D island cannot render). Use CodeCard directly for standalone code snippets outside markdown, and render fence strings through Markdown when content mixes prose and islands.",
  "demo.docsD.markdown.behMath":
    "Math pipeline is lazy: useMathPlugins(needsMath) only triggers dynamic imports of remark-math, rehype-katex and katex.min.css when MATH_FENCE.test(text) matches math syntax (math fence or $ delimiters), then spreads math[0] and math[1] separately into remark/rehype chains. Non-math documents never download KaTeX plugins.",
  "demo.docsD.markdown.behSlug":
    "rehypeHeadingIds runs last in rehypePlugins (after allow-math and raw HTML plugins, before optional streamChars) and assigns heading IDs with the same github-slugger rules as extractToc/createHeadingSlugger, so TableOfContents anchors from extractToc(Doc) match rendered Markdown heading IDs.",
  "demo.docsD.markdown.behTableMemo":
    "Markdown memoizes the table component map on primitive labels?.copyTable and labels?.copied strings rather than the labels object identity, and memoizes familyMap on (codeWrap, lightbox). Passing inline labels={{ ... }} or components literals does not rebuild MarkdownTable's component type when label strings are unchanged (components identity itself still rebuilds mergedComponents — hoist custom components maps when stable).",
  "demo.docsD.markdown.behTableTd":
    "Table cells map th/td to MD.th / MD.td with {...rest} forwarded (className dropped and replaced by MD classes), so GFM alignment and raw HTML colSpan pass through; raw <table> rendered under htmlMode='allow' also goes through the table mapping (MarkdownTable shell with horizontal scroll and copy capsule).",
  "demo.docsD.markdown.exHtmlTitle": "Raw HTML escape default vs trusted allow mode",
  "demo.docsD.markdown.exHtmlWhy":
    "Both columns render the same markdown string. Omitting htmlMode uses escape: inline <u> and <mark> tags show as literal visible text (never executed). Passing htmlMode='allow' renders them through rehypeRawAllow's sanitized subset — use only for trusted editorial sources.",
  "demo.docsD.markdown.exTableTitle": "Table copy labels, escaped pipe and codeWrap",
  "demo.docsD.markdown.exTableWhy":
    "labels customizes MarkdownTable's copy capsule while alignment colons map to GFM dividers. Escaped \\| stays inside the first cell text instead of splitting a new column.",
  "demo.docsD.markdown.inhStandalone":
    "MarkdownProps is a standalone interface rendered inside <div className={className}> (wrapped by LightboxRoot when lightbox is true). It does NOT spread extra DOM attributes (id, data-*, style, onClick) and Markdown is memo(...) without forwardRef — pass a wrapper div from host when you need data hooks or refs.",
  "demo.docsD.markdown.propChildren":
    "The raw markdown source string (static content or a settled stream chunk). Must be a string, not ReactNode; children changes are memo-compared by text value.",
  "demo.docsD.markdown.propCodeWrap":
    "Soft-wrap code fence lines instead of horizontal scrolling (builds family map with codeWrap=true). Default false in destructuring.",
  "demo.docsD.markdown.propComponents":
    "Extra or override component map (Record<string, (props: Record<string, unknown>) => ReactNode>). Shallow-merged as { ...tableMap, ...components }: keys you pass REPLACE family mappings for those tags (e.g. overriding table replaces MarkdownTable's scroll/copy chrome unless you render MarkdownTable yourself).",
  "demo.docsD.markdown.propHtmlMode":
    "Raw-HTML policy: 'escape' (default) routes HTML through remarkHtmlFallback (paragraph inline html -> text node; block html -> code node) with NO rehype-raw execution; 'allow' uses rehypeRawAllow under a sanitize schema.",
  "demo.docsD.markdown.propLabels":
    "Optional MarkdownTableLabels ({ copyTable?: string; copied?: string }) for the table copy capsule; omitted fields fall back to package i18n catalog copy.markdown and copy.copied.",
  "demo.docsD.markdown.propLightbox":
    "When truthy returns <LightboxRoot labels={lightboxLabels}>{body}</LightboxRoot> around the markdown body and selects the lightbox-aware family map so figures carry lightbox delegation markers. Default undefined (off).",
  "demo.docsD.markdown.propLightboxLabels":
    "Accessible labels forwarded to the internal LightboxRoot (only consumed when lightbox is true). Type is Parameters<typeof LightboxRoot>[0]['labels']; package catalog supplies defaults for omitted labels.",
  "demo.docsD.markdown.propNormalize":
    "Runs normalizeEmphasisOutsideCode over children before parsing (trims stray whitespace inside **...** pairs outside code so model/CJK spacing does not break bold). Code blocks and inline code stay verbatim. Default true in destructuring.",
  "demo.docsD.markdown.propStreamChars":
    "Appends rehypeStreamChars after rehypeHeadingIds so prose characters get individual reveal spans (legacy per-char streamdown fade; code and math stay whole). Never set on settled blocks. Default false. Production AI streams should prefer Streamdown (zero per-char spans).",
  "demo.docsD.markdown.relProse":
    "Editorial HTML wrapper (.prose styling + island mounting) when content is already HTML rather than a markdown string.",
  "demo.docsD.markdown.relStreamdown":
    "Family streaming renderer preset for LLM token streams (incremental block freeze, zero per-char spans).",
  "demo.docsD.markdown.relTables":
    "Deep dive into GFM alignment, escaped pipes, raw HTML colspan tables, emoji and definition lists rendered through Markdown.",
  "demo.docsD.markdown.relToc": "Build an outline from extractToc and render a synchronized TableOfContents rail.",
  "demo.docsD.markdown.varAllow":
    "htmlMode='allow' is for trusted editorial content only: drops remarkHtmlFallback and applies rehype-raw under the package sanitize schema (rehypeRawAllow) so the article HTML subset renders as real elements.",
  "demo.docsD.markdown.varEscape":
    "Default htmlMode='escape' keeps untrusted content safe: inline raw HTML inside paragraphs becomes visible literal text, and flow-level HTML blocks become plain code blocks showing their source (never executed).",
  "demo.docsD.markdown.varLabelsWrap":
    "labels customizes MarkdownTable copy labels (copyTable, copied), codeWrap soft-wraps code fence lines, and components overrides individual tag mappings on top of the family map.",
  "demo.docsD.markdown.varLightbox":
    "lightbox={true} wraps the rendered body in a built-in LightboxRoot (no external provider needed) and binds body images plus [data-zjs-figure] figures into one document-order gallery.",
  "demo.docsD.markdown.when":
    "Use Markdown to render a markdown string with the family editorial typography, table chrome, callouts, code cards and media mappings in one memoized component. It is a settled-document renderer built on react-markdown over the shared remark chain (GFM with singleTilde:false, CJK emphasis safety, ==mark==, emoji, callouts and definition lists). For untrusted model or user text keep the default htmlMode='escape'; for live LLM token streams use Streamdown or StreamingMarkdown rather than re-parsing a growing string on every token.",
  "demo.docsD.model.behAutoRotateMotion":
    "Motion and turntable wiring: OrbitControls is configured once at creation with enableDamping=true, dampingFactor=0.08, autoRotateSpeed=1.2 and initial controls.autoRotate = motionAllowedRef.current && autoRotateRef.current. In tick, while motionAllowedRef.current is true it sets controls.autoRotate = autoRotateRef.current (the prop, default true), calls controls.update() and renderOnce() and schedules the next frame; kick() (invoked when [inView, motionAllowed, autoRotate] change, on reset and initially) sets controls.autoRotate = motionAllowedRef.current && autoRotateRef.current and schedules/renders once. Drag pausing is NOT implemented by toggling the autoRotate property off during drag and back on release — ModelViewer adds no OrbitControls start/end drag listeners for autoRotate. Instead OrbitControls.update() gates auto-rotation in its own internal state: 'if (this.autoRotate && this.state === _STATE.NONE)' before _rotateLeft(...), so during a drag (this.state is ROTATE or other non-NONE state) rotation is skipped internally while controls.autoRotate stays true, resuming when state returns to NONE. Under reduced motion / MotionProvider off, tick's !motionAllowedRef.current branch sets controls.autoRotate = false, runs controls.update() + renderOnce() once and returns WITHOUT scheduling another rAF frame (loop parks); a 'change' listener on controls calls renderOnce() only when !motionAllowedRef.current so manual user orbiting still repaints on demand.",
  "demo.docsD.model.behInView":
    "Viewport gate and in-view ref: useInView({ rootMargin: '200px', once: false }) provides inView, mirrored every render into inViewStateRef (inViewStateRef.current = inView). An effect sets mounted=true when (inView || explicitLoad) && activated — sticky once true, so WebGL is not unmounted on scroll-out; pausing happens on the rAF loop instead. With a poster and no autoLoad, activated starts false until Load is clicked (which sets BOTH explicitLoad=true and activated=true); without a poster, autoLoad defaults true but mounted still waits for inView (within 200px rootMargin). Offscreen loop gating reads inViewStateRef.current (NOT visibleRef — visibleRef does not exist in ModelViewer): tick early-returns on if (disposed || !inViewStateRef.current) return before rendering or scheduling, and schedule() and kick() likewise require inViewStateRef.current before requestAnimationFrame, so offscreen stages stop scheduling frames and resume via kick() when scrolled back into view.",
  "demo.docsD.model.behLoaderRetry":
    "Model loading dynamic-imports three and matching loader format only inside activation effect; while !ready renders a full-stage `Skeleton` overlay (`pointer-events-none absolute inset-0`). On failure sets `failed=true` and shows centered failed icon + `t('model_viewer_failed')` text + outline retry Button (`t('chat.retry')`) that clears failed and increments `attempt` counter (re-running effect from clean state without remounting page). Effect cleanup sets `disposed=true` and tears down renderer/controls/listeners so GPU contexts are disposed on unmount.",
  "demo.docsD.model.exFormatGateTitle": "Extensionless URL with explicit format='stl' and autoLoad={false}",
  "demo.docsD.model.exFormatGateWhy":
    "Explicit format='stl' tells loader how to parse an extensionless URL once activated; poster gate keeps initial mount on a lightweight Image poster while format inference stays deterministic.",
  "demo.docsD.model.exPosterGlbTitle": "GLB poster gate — no WebGL context until Load is clicked",
  "demo.docsD.model.exPosterGlbWhy":
    "poster is set and autoLoad omitted, so autoLoad defaults to false: stage renders poster Image and primary Load button only. Neither three.js nor paper-torus.glb loads during initial page view.",
  "demo.docsD.model.inhStandalone":
    "ModelViewerProps is standalone: className merges on root `<div data-model-viewer='' className={cn('relative aspect-video w-full overflow-hidden rounded-card border border-line bg-surface-2/40', className)}>` — default stage ratio is aspect-video (override with aspect-square in className via cn merge). data-model-viewer attribute is always on root for querying. No onError prop exists (failure UI built in).",
  "demo.docsD.model.matFrag":
    "GLASS is the single style fragment imported directly by ModelViewer.tsx (from @hezhijie0327/zjdesign/styles).",
  "demo.docsD.model.matSummary":
    "ModelViewer follows theme tokens on stage chrome: root stage is `bg-surface-2/40 border-line rounded-card` with aspect-video default (NOT fixed dark!), poster uses `Image` on that ground, and ready toolbar is `GLASS` (standard glass `glass-optics border-glass-line bg-glass backdrop-blur-glass`) rounded-full bottom-end pill with glass-variant IconButtons (reset + Maximize2 expand). Use in dark/black tiers changes chrome tokens automatically — never hand-style white or black pill backgrounds.",
  "demo.docsD.model.matToolbar":
    "GLASS is lighter standard glass chrome (not GLASS_STRONG menu glass) with rounded-full p-1 pill shape sitting at bottom-2 end-2 z-10 above the WebGL canvas; icons use size-3.5 and variant='glass'.",
  "demo.docsD.model.propAlt":
    "Optional accessible model label used for poster Image alt and LightboxViewer item alt: `label = alt ?? t('model_viewer_label')` — exact code fallback is package i18n label, NOT URL filename extraction (despite terse prop comment).",
  "demo.docsD.model.propAutoLoad":
    "Activation override resolved as `autoLoad ?? !poster`. GOTCHA verified in source: NEVER pass autoLoad={false} WITHOUT poster — the poster gate branch renders the Load button only when `poster && !activated`, while activation effect requires `activated` to load. With no poster and autoLoad=false neither branch loads, leaving an untriggerable loading Skeleton. Omit autoLoad (default) or pair autoLoad=false with a poster.",
  "demo.docsD.model.propAutoRotate":
    "Idle turntable boolean (default true from destructuring). Combined with motionAllowed at OrbitControls level (`controls.autoRotate = motionAllowedRef.current && autoRotateRef.current`) so prefers-reduced-motion or MotionProvider off never spins the camera.",
  "demo.docsD.model.propFormat":
    "Optional explicit ModelFormat ('glb' | 'gltf' | 'stl' | 'obj') for loader selection when URL extension is missing/unreliable (fallback inferred from URL, then 'glb').",
  "demo.docsD.model.propLightbox":
    "Boolean default true: shows expand IconButton (Maximize2 icon) in the GLASS floating toolbar once ready and enables mounting LazyLightboxViewer on click with `items={[{ alt: label, format: modelFormat, kind: 'model', src }]}` and `initialIndex={0}`.",
  "demo.docsD.model.propPoster":
    "Poster thumbnail URL shown with centered Load button before WebGL is allocated (`poster` present makes autoLoad default false via `autoLoad ?? !poster`). Poster uses `<Image fit='contain'>` absolute inset-0 so model art is never cropped.",
  "demo.docsD.model.propSrc":
    "Required model asset URL (glb / gltf / stl / obj). Changing src resets poster activation gate and explicitLoad synchronously via derived-state reset (`prevSrc !== src`) so a new model returns to poster state when poster is set (or auto-loads when posterless).",
  "demo.docsD.model.relHtmlPreview":
    "HtmlPreview sandboxed iframe for custom WebGL/three snippets hosted outside the package model loader.",
  "demo.docsD.model.relIslands":
    "StlBlock and other Markdown block islands (CodeCard fallback philosophy shared for raw STL source).",
  "demo.docsD.model.relLightbox":
    "Lightbox & LightboxViewer supporting kind='model' items for fullscreen model orbit expansion.",
  "demo.docsD.model.relMonitor":
    "MonitorFrame for framing interactive 3D/canvas viewports with floating overlays if needed.",
  "demo.docsD.model.varFormat":
    "format ('glb' | 'gltf' | 'stl' | 'obj') explicitly selects loader for extensionless URLs (signed CDN URLs); when format omitted it infers from src extension falling back to 'glb'.",
  "demo.docsD.model.varLightbox":
    "lightbox defaults to true: once stage is ready a GLASS floating toolbar at bottom-end shows reset IconButton plus expand IconButton (when lightbox) that opens LazyLightboxViewer with a kind='model' item. Set lightbox={false} to hide expand control.",
  "demo.docsD.model.varPosterGate":
    "Poster gate (`poster` + autoLoad resolution `autoLoad ?? !poster`): poster present without autoLoad -> `activated` starts false, renders poster Image + primary Load Button and allocates ZERO WebGL contexts or model fetches until clicked. Default `autoLoad` is true WITHOUT poster and false WITH poster.",
  "demo.docsD.model.varRotate":
    "autoRotate defaults to true — turntable rotation runs only while motionAllowed (useMotionAllowed combining prefers-reduced-motion and MotionProvider) is true AND stage is in view. Also pauses during user drag and sets OrbitControls autoRotateSpeed=1.2.",
  "demo.docsD.model.when":
    "ModelViewer is a lazy three.js orbit stage for glTF/GLB, STL or OBJ model URLs with poster gate, idle turntable rotation, reset control and expand-to-Lightbox model viewer. `three` is an OPTIONAL peer lazy-loaded only when the viewer actually activates — consumers without models or without three installed pay zero bytes in base bundles. Use it for 3D product/cad previews; use StlBlock for inline markdown STL fences and ModelViewer's poster gate for below-fold models to save GPU contexts.",
  "demo.docsD.monitor.behFitAttrs":
    "Non-fit root carries `data-fullscreen={fullscreen || undefined}` and className MONITOR_FRAME. Fit root carries `data-aspect-box=''` (`flex min-h-0 flex-1 items-center justify-center`) and inner card carries `data-frame-aspect={aspectRatio}` — hosts/tests can select `[data-aspect-box]` and `[data-frame-aspect]` without brittle class selectors. Well `<div className={cn(MONITOR_WELL, fit && 'flex-none', mediaClassName)}>` gets explicit `style.height = fitted.wellH` only once fitted is measured.",
  "demo.docsD.monitor.behFitResize":
    "Fit uses useLayoutEffect + ResizeObserver observing BOTH parent box and each mounted chrome strip (status, tabs, controls, dock) — so wrapped page tabs or longer badge labels that change chrome height re-fit the well height instead of overflowing the card. Falls back to window resize listener when ResizeObserver is unavailable, and avoids redundant setFitted when cardW/wellH are unchanged.",
  "demo.docsD.monitor.behSeams":
    "Status/dock borders come from strip wrapper seams (`border-b border-line` or dock `border-t border-line`) on transparent grounds so the single MONITOR_FRAME `paper-optics` background paints continuously underneath all chrome bars — never separate paper-optics gradients per bar (which would create visible stripes).",
  "demo.docsD.monitor.exCompactTitle": "Compact rail-density MonitorFrame with status and controls",
  "demo.docsD.monitor.exCompactWhy":
    "density='compact' selects the narrower 28px/40px bar classes while transparent seam strips let one continuous MONITOR_FRAME paper-optics gradient show across chrome and black well.",
  "demo.docsD.monitor.exFitTitle": "Integer aspect-ratio well fit (aspectRatio={4/3})",
  "demo.docsD.monitor.exFitWhy":
    "Given a bounded flex parent (h-64 flex-col), aspectRatio={4/3} fits a black well whose width/height ratio is exactly 4:3 after subtracting the compact chrome strip heights. Wrapper carries data-aspect-box and card data-frame-aspect.",
  "demo.docsD.monitor.inhMobileSheet":
    "MobileSheet companion behavior on this route: `title` renders a sticky PanelHeader with a `data-dialog-close` close button and replaces the `showClose` row; default `variant='menu'` rides SHEET strong-glass (`glass-optics ... bg-glass-strong`), while `variant='content'` rides cotton paper (`bg-paper rounded-t-sheet`); uses `useExitPresence` for closing animation and `useDialogFocus` over shared overlay stack for Escape (topmost layer closes first).",
  "demo.docsD.monitor.inhStandalone":
    "MonitorFrameProps is standalone: className merges on the frame card itself (`MONITOR_FRAME`, and in fit mode on inner fitted card, NOT on outer data-aspect-box wrapper which keeps fixed classes `flex min-h-0 flex-1 items-center justify-center`). mediaClassName merges onto MONITOR_WELL div. Children is required ReactNode inside well.",
  "demo.docsD.monitor.inhTypesMobile":
    "MobileSheetProps (companion on this page) is exported from package main barrel — its real fields are summarized in Types. Full detail belongs on layout/navigation sheet surfaces; here MobileSheet is triggered from MonitorFrame controlActions.",
  "demo.docsD.monitor.matFrag":
    "MONITOR_FRAME, MONITOR_BAR and MONITOR_WELL are the three exported style fragments composed by MonitorFrame.tsx; MobileSheet uses SCRIM + SHEET on menu variant.",
  "demo.docsD.monitor.matSummary":
    "MonitorFrame material law (DESIGN.md): matte `paper-optics` housing on `bg-surface` (`MONITOR_FRAME`), transparent seam strips (`MONITOR_BAR`), and pure black optical-free media well (`MONITOR_WELL`: relative min-h-0 flex-1 bg-black — `background-image: none`, zero optical overlays). Glass never belongs on media; floating dialogs/sheets sit above the frame via portals.",
  "demo.docsD.monitor.matWell":
    "MONITOR_WELL stays pure black in light, dark and black tiers — black letterbox is picture ground, not a dark theme card. Overlay nodes sit above it at z-20.",
  "demo.docsD.monitor.propAspectRatio":
    "Target width/height ratio of the MEDIA WELL (not including chrome bars). With fit active, layout effect measures parent box clientWidth/clientHeight, subtracts card borders (borderX/borderY) and sum of chrome strip heights (chromeY), computes `wellH = floor(min(maxWellH, maxWellW / ratio))` and `wellW = floor(wellH * ratio)` and sets inline card width (wellW + borderX). Requires host parent to have definite height/flex sizing (e.g. h-64 flex-col or flex-1 min-h-0) so availH > 0.",
  "demo.docsD.monitor.propDensity":
    "'default' (default) or 'compact'. Applied to status strip (`compact ? 'min-h-8 py-0.5' : 'min-h-9 py-1'`) and controls strip (`compact ? 'min-h-10 py-1' : 'min-h-12'`).",
  "demo.docsD.monitor.propFlags":
    "fullscreen (default false) and immersive (default false) independent booleans from destructuring: fullscreen strips frame chrome decorations and disables ratio fit; immersive hides all bars.",
  "demo.docsD.monitor.propOverlay":
    "Overlay ReactNode above media inside MONITOR_WELL (z-20 pass-through wrapper). Keep interactive controls on child nodes with pointer-events-auto.",
  "demo.docsD.monitor.propSlots":
    "Chrome slots: status (left status strip) + statusActions (right of status strip); tabs (between status and controls); controls (left flex-1 of control bar) + controlActions (right of control bar); dock (bottom bar seam, e.g. ActionDock). Each strip renders ONLY when its relevant slots are truthy and !immersive — passing none omits that bar completely (zero empty strip gap in chromeY).",
  "demo.docsD.monitor.relDrawer":
    "Drawer / bottom overlay sheet patterns related to MobileSheet takeover (MobileSheet is in main barrel).",
  "demo.docsD.monitor.relStatusChip":
    "StatusChip primitive used in MonitorFrame `status` slot (e.g. compact HID status pill).",
  "demo.docsD.monitor.relTouchpad":
    "Touchpad / virtual-input companion controls docked below or above a remote monitor surface.",
  "demo.docsD.monitor.relVideo":
    "Standalone paper-framed player that owns its own fullscreen and transport chrome (contrast with slot-driven MonitorFrame).",
  "demo.docsD.monitor.varDensity":
    "density='default' (status min-h-9, controls min-h-12) is full console chrome; density='compact' shrinks bars for rail cards (status min-h-8 py-0.5, controls min-h-10 py-1).",
  "demo.docsD.monitor.varFit":
    "aspectRatio (number width/height, e.g. 16/9 or videoWidth/videoHeight) fits an integer-pixel media well inside the parent box (`fit = Boolean(aspectRatio && aspectRatio > 0) && !fullscreen`); omit for stretch layout, and ignored when fullscreen.",
  "demo.docsD.monitor.varFullscreen":
    "fullscreen={true} is a VISUAL flag: applies data-fullscreen on MONITOR_FRAME removing radius/border/shadow and disables aspectRatio fit — it never calls requestFullscreen itself. Pair with VideoPlayer-style host fullscreen or native element requestFullscreen owned by caller.",
  "demo.docsD.monitor.varImmersive":
    "immersive={true} hides status, tabs, controls and dock bars even when those slots are supplied (`showStatus = !immersive && ...`), leaving ONLY media well + overlay — for picture-first takeover with host-supplied auto-hiding floating chrome in `overlay`.",
  "demo.docsD.monitor.varOverlay":
    "overlay renders inside the media well at z-20 inside a `pointer-events-none absolute inset-0` pass-through shell: empty overlay areas never intercept clicks on the remote screen below, and interactive overlay cards opt back in via `pointer-events-auto` on the child element (like the Playground's No-signal overlay).",
  "demo.docsD.monitor.when":
    "MonitorFrame is the matte paper housing for remote screens, browser mirrors and KVM canvas/video feeds: it wraps the media well and owns one continuous housing optical gradient across transparent status/control/tab/dock seams. Use it when framing an interactive video/canvas surface with status chips, control triggers, dock and overlays. Children inside the well are opaque media (video/canvas/black framebuffer) — never put reading prose directly in MONITOR_WELL. MonitorFrame also appears with MobileSheet on this page (MobileSheet prop types listed below).",
  "demo.docsD.polaroid.behConcentric":
    "Concentric paper mat geometry: mat face has p-3 (12px) padding and inner media box rounds to `rounded-[calc(var(--radius-card)-0.75rem)]` so the inner photo corner radius + mat padding visually equals outer --radius-card (exact concentric corners, no off-center arc). Media box is aspect-square (square slot for prints).",
  "demo.docsD.polaroid.behReceiptPair":
    "Companion on section 02 (ReceiptCard): ReceiptCard also accepts `tape` (width w-28 vs Polaroid's w-20) rendered as a sibling before `.paper-contour` inside an outer relative group so sawtooth mask never clips tape; its `leading` line items switch row alignment to items-center. Do not confuse PolaroidCard's mat width with ReceiptCard's `w-fit` contour width.",
  "demo.docsD.polaroid.behTiltExact":
    "Exact tilt math: 'ccw' -> '-rotate-[0.35deg]', 'cw' -> 'rotate-[0.35deg]', else 'auto' && items.length === 1 && items[0]?.corner !== 'center' -> cardTilt(firstTapeSeed ?? seed ?? src). cardTilt(seed) returns seedHash(seed) % 2 === 0 ? '-rotate-[0.35deg]' : 'rotate-[0.45deg]' — deterministic per tape seed across reloads, zero layout shift on mount because it is computed synchronously during render.",
  "demo.docsD.polaroid.exOverlaysTitle": "Multi-tape pair, contain fit and all three photo overlay slots",
  "demo.docsD.polaroid.exOverlaysWhy":
    "Two tapes make items.length === 2 so tilt='auto' never rotates a pair; fit='contain' keeps the icon uncropped on bg-surface-2 and badge/badgeEnd/photoOverlay occupy their dedicated corners.",
  "demo.docsD.polaroid.exTorqueTitle": "Torque-aware tilt='auto': start-corner tape tilts, center tape stays straight",
  "demo.docsD.polaroid.exTorqueWhy":
    "Left print has one start-corner tape so tilt='auto' applies deterministic cardTilt rotation from its seed; right print has a center-corner tape so the same tilt='auto' leaves rotation at 0°.",
  "demo.docsD.polaroid.inhSlots":
    "children renders inside `<div className={cn('flex flex-1 flex-col pt-3', bodyClassName)}>` only when children is truthy. className merges on the inner PAPER_CARD mat face; bodyClassName merges on the caption body wrapper; mediaClassName merges on the square media box (`aspect-square w-full ... bg-surface-2`); id goes on the outer relative wrapper div.",
  "demo.docsD.polaroid.matFrag":
    "PAPER_CARD is exported from @hezhijie0327/zjdesign/styles; Tape comes from the package atoms and group-lift/group-lift-face are @utility classes in tokens/paper.css.",
  "demo.docsD.polaroid.matSummary":
    "PolaroidCard is a cotton-paper mat (PAPER_CARD: bg-paper paper-optics shadow-card) plus group-lift/group-lift-face motion utilities: hover translates the whole print up 2px via CSS `translate` (independent of `rotate` transform, so tilt and lift compose without overriding each other) and lifts face shadow to --shadow-pop only on fine pointers with motion enabled.",
  "demo.docsD.polaroid.matTape":
    "Washi Tape strips sit outside the PAPER_CARD mat div as siblings inside the relative outer wrapper (overhanging the top edge like real tape, never clipped by overflow-hidden because mat face does not clip them).",
  "demo.docsD.polaroid.propAlt":
    "Accessible alt string passed to the Image atom (also carried to the failed tile so broken images keep an accessible name). Always supply a meaningful description.",
  "demo.docsD.polaroid.propBadge":
    "Top-start overlay node inside `<div className='absolute start-2.5 top-2.5'>` over the photo (e.g. Badge or stamp chip). Host styles the badge surface itself so it stays legible over the photo.",
  "demo.docsD.polaroid.propBadgeEnd":
    "Top-end overlay node inside `<div className='absolute end-2.5 top-2.5'>` (e.g. a '×3' count pill or status dot).",
  "demo.docsD.polaroid.propChildren":
    "Caption/body content below the photo inside the paper mat (`<div className='flex flex-1 flex-col pt-3'>...`). Optional — omitted entirely when children is not passed.",
  "demo.docsD.polaroid.propFit": "'cover' (default) or 'contain' passed to Image's fit prop on the square mat slot.",
  "demo.docsD.polaroid.propLoading":
    "Native lazy loading attribute for Image: 'lazy' (default) or 'eager' — pass 'eager' for above-the-fold LCP prints.",
  "demo.docsD.polaroid.propPhotoOverlay":
    "Bottom-center overlay node inside `pointer-events-none absolute inset-x-2 bottom-2.5 flex justify-center` — pointer-events-none guarantees overlay banners never steal clicks from the print below.",
  "demo.docsD.polaroid.propSeed":
    "Optional fallback seed prop: source computes cardTilt(firstTapeSeed ?? seed ?? src), and only inside the `tilt === 'auto' && items.length === 1 && items[0]?.corner !== 'center'` branch — so with NO tape (`items.length === 0`) passing seed alone NEVER tilts the card (source-truth detail beyond the terse prop comment).",
  "demo.docsD.polaroid.propSrc":
    "Image URL string (pass a complete literal path so host bundler/asset rewriting sees it, e.g. '/media/paper-photo.webp'); forwarded to Image atom src.",
  "demo.docsD.polaroid.propTape":
    "Single PaperTapeProps sugar ({ corner?: TapeCorner; seed: string; className?: string }); Tape renders with base w-20 bg-accent-soft/80 merged with t.className.",
  "demo.docsD.polaroid.propTapes":
    "Multi-corner tape array `PaperTapeProps[]` (takes precedence over tape when non-nullish). React keys are `t.seed` — always give each tape in `tapes` a distinct seed string (never reuse identical seeds or omit them) to avoid duplicate React keys.",
  "demo.docsD.polaroid.propTilt":
    "'none' (default) / 'ccw' (-rotate-[0.35deg]) / 'cw' (rotate-[0.35deg]) / 'auto' (cardTilt hash returns '-rotate-[0.35deg]' or 'rotate-[0.45deg]' depending on seedHash parity). Applied as transform rotation on outer group-lift wrapper.",
  "demo.docsD.polaroid.relImageAtom": "Image atom powering photo loading, fit cover/contain and failed print tile.",
  "demo.docsD.polaroid.relPaperSheet":
    "PaperSheet shares the same tilt/tape/torque model on larger ruled stationery sheets.",
  "demo.docsD.polaroid.relReceipt":
    "Direct ReceiptCard route for the full receipt props/defaults reference paired on this page.",
  "demo.docsD.polaroid.relTape":
    "Standalone Tape atom physics (tapePhysics seed/corner math and rotation/positioning).",
  "demo.docsD.polaroid.varFit":
    "fit='cover' (default) fills the square media slot cropping overflow via Image atom; fit='contain' keeps non-square stickers/logos whole on the bg-surface-2 slot ground (customize slot backing via mediaClassName).",
  "demo.docsD.polaroid.varOverlays":
    "Three photo overlay slots sit above the image inside the media box: badge (top-start), badgeEnd (top-end) and photoOverlay (bottom-center, wrapped in pointer-events-none so it never blocks card interaction).",
  "demo.docsD.polaroid.varTape":
    "tape is single-tape sugar: internally `items = tapes ?? (tape ? [tape] : [])` — when both tape and tapes are supplied `tapes` wins (even tapes={[]} suppresses tape!).",
  "demo.docsD.polaroid.varTilt":
    "tilt='none' (default 0°), 'ccw' (-0.35deg), 'cw' (+0.35deg), or 'auto' (torque-aware deterministic tilt ONLY for a single non-center tape — center tape, tape pairs and bare cards stay 0°).",
  "demo.docsD.polaroid.when":
    "PolaroidCard is a physical photo print mat with square media, warm cotton paper frame (PAPER_CARD), optional washi Tape strips and torque-aware rotation, plus overlay badges and a caption body slot. Use it for photo memories, sticker/art cards or collectible prints. This showcase route also pairs PolaroidCard with ReceiptCard in section 02 (taped serrated receipts) — the canonical component token here is PolaroidCard.",
  "demo.docsD.poster.behCapabilities":
    "Client-only capability probes run in useEffect after mount so SSR and hydration first paint agree (initial canShare=false, canShareFile=false): canShare checks typeof navigator.share === 'function'; canShareFile builds a tiny probe File in a try/catch and calls navigator.canShare({ files: [probe] }). Native link share and native file share errors (e.g. AbortError on user cancel) are swallowed via .catch(() => {}). Before shareImage it also re-verifies navigator.canShare({ files: [file] }) on the actual Blob file.",
  "demo.docsD.poster.behComposeLifecycle":
    "useComposedShareCard serializes the QR `<svg>` inside qrBoxRef via serializeQrSvgForCanvas(svg) before passing to compose. If the SVG is not in DOM yet (lazy render), a MutationObserver on document.body (childList+subtree) waits until it appears and then disconnects on start. Once resolved it calls URL.createObjectURL(blob), revokes the previous URL before replacing, stores cardBlob + cardUrl, and sets cardMaking=false. Unmount or [open, compose] change cancels in-flight work (cancelled flag prevents stale setState) and revokes the URL so blob URLs never leak.",
  "demo.docsD.poster.behMobileOrder":
    "Mobile-first DOM order puts the actions/QR/summary column BEFORE the poster preview visually using order-1 / order-2 classes: action column is `<div className='order-1 space-y-4 sm:order-2'>` and preview is `<div className='... order-2 ... sm:order-1'>` — so on narrow phones users reach Save/Copy buttons without scrolling past a tall poster, while on sm+ preview sits on the left and controls on the right.",
  "demo.docsD.poster.behSaveStates":
    "Save action toggles by cardUrl: while composing (cardUrl null) a disabled primary Button shows labels.cardMaking; once composed a primary DownloadButton (`variant='primary' className='w-full justify-center' download={fileName} href={cardUrl}`) downloads the PNG directly. Preview box similarly shows labels.cardMaking pulsing text until Image src={cardUrl} renders.",
  "demo.docsD.poster.exOpenTitle": "Closed-by-default PosterShareSheet with memoized composer",
  "demo.docsD.poster.exOpenWhy":
    "compose uses useCallback with composePolaroidPoster and POLAROID_POSTER_ASPECT locks the preview frame ratio; open starts false so Modal mounts nothing and zero canvas composition runs until the visitor clicks Open. qrProps customizes rounded dots while value/size stay sheet-controlled.",
  "demo.docsD.poster.inhStandalone":
    "PosterShareSheetProps is standalone (no className prop on PosterShareSheetProps!): modal width comes from fixed `className='max-w-3xl'` on inner Modal and content padding `p-5 sm:p-7`. Customize inner summary/qr areas via summary and qrProps rather than hunting for a root className prop.",
  "demo.docsD.poster.inhTypesLabels":
    "PosterShareSheetLabels full shape: { title: string; eyebrow?: string; hint: string; saveCard: string; copyLink: string; copied: string; systemShare: string; cardMaking: string; cardAlt: string; qrHint?: string; sendImage?: string } — exported type from main package barrel.",
  "demo.docsD.poster.propAspectRatio":
    "Required CSS aspect-ratio string for the preview frame (`style={{ aspectRatio }}`), e.g. POLAROID_POSTER_ASPECT ('1080 / 1580') from @hezhijie0327/zjdesign. Match it to your composer's canvas pixel ratio.",
  "demo.docsD.poster.propCompose":
    "Required async composer (qrSvg: string) => Promise<Blob>. MUST be memoized with React.useCallback: useComposedShareCard's effect depends on [open, compose], so an inline un-memoized arrow creates a new reference each render and re-composes the poster repeatedly. Errors thrown/rejected by compose are caught (setCardMaking(false)) leaving the making placeholder state cleanly.",
  "demo.docsD.poster.propFileName":
    "Download filename for the composed PNG Blob (used on DownloadButton download attribute and `new File([cardBlob], fileName, { type: 'image/png' })` for native image share). Default 'share-card.png' in destructuring.",
  "demo.docsD.poster.propHref":
    "Required absolute URL shared by all three channels: encoded into QRCode value (both live and print QR), copied by Copy link, and passed as url to navigator.share.",
  "demo.docsD.poster.propLabels":
    "Required PosterShareSheetLabels: title, hint, saveCard, copyLink, copied, systemShare, cardMaking, cardAlt are required strings; eyebrow, qrHint, sendImage optional strings. Note sendImage ALSO gates whether the native image-file share button renders.",
  "demo.docsD.poster.propOnClose": "Required close callback invoked by Modal's close button, scrim click or Escape.",
  "demo.docsD.poster.propOpen":
    "Required controlled open boolean passed to Modal. Opening triggers the compose lifecycle; closing revokes blob object URLs and resets state.",
  "demo.docsD.poster.propQrProps":
    "Optional `Partial<QRCodeProps>` spread onto BOTH QRCodes before fixed overrides. On live QR `<QRCode {...qrProps} size={136} value={href} />` forces size=136 and value=href after spread. On hidden poster QR, after `{...qrProps}` the sheet forces size=136, value=href, bg=QR_BG, color=QR_INK, eyeColor=QR_INK and alignmentColor=QR_INK — so qrProps cannot override those fields. Style fields like dotStyle, eyeStyle, icon, cornerIcon DO apply to both. If iconBadgeBg is omitted it falls back per QRCode (`iconBadgeBg ?? bg`) so badge backing matches each face's own ground.",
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
    "Controlled open/onClose over a paper Modal (`Modal className='max-w-3xl' showClose`). When open is false, useComposedShareCard does ZERO canvas work and revokes any cached object URL.",
  "demo.docsD.poster.varQrOverride":
    "qrProps customizes dot/eye/icon styles on both the live QR and hidden poster QR — but value and size stay sheet-controlled and print colors are pinned on the hidden poster source.",
  "demo.docsD.poster.when":
    "PosterShareSheet is a controlled share modal for rich canvas-composed posters (photo collages, receipts, summary posters with a scannable QR): it pairs a fixed-aspect poster preview and live themed QR with Save PNG, Copy link, native link share and native PNG-file share actions. Use it when sharing a designed image artifact (like composePolaroidPoster output); use ShareSheet for its simpler built-in cover-mosaic card template.",
  "demo.docsD.postmark.behRoles":
    "Unlike Badge/StatusChip, Postmark is purely visual `<span>` with no interactive role, no button behavior and default aria-hidden. When decorative={false} it remains a plain text span (reads naturally in document flow via inner date/label text, matching DossierSheetView's closing stamp usage).",
  "demo.docsD.postmark.behScale":
    "Typography inside ring uses fixed text-micro rather than scaling font size with container — enlarging className (size-36) makes more white space inside double ring rather than bigger text (by design: 'mono caps, ≥10px text-micro floor' so ring labels never blur). If label is long and wraps unexpectedly, shorten label rather than increasing font size.",
  "demo.docsD.postmark.exInfoTitle": "Informative decorative={false} stamp beside animate stamp",
  "demo.docsD.postmark.exInfoWhy":
    "Left stamp sets decorative={false} so aria-hidden is omitted and screen readers read date and VERIFIED label; right adds animate (animate-stamp one-shot press on mount, motion-gated by CSS).",
  "demo.docsD.postmark.exToneTitle": "Accent and warning tones with date and angle override",
  "demo.docsD.postmark.exToneWhy":
    "Left stamp uses default tone='accent' and default size-28 / -rotate-12 classes; right passes tone='warning' and className='size-24 rotate-3' where cn() tailwind-merge overrides size-28 with size-24 and -rotate-12 with rotate-3.",
  "demo.docsD.postmark.inhSpan":
    "PostmarkProps is standalone: className merges on the outer `<span>` root (`cn('paper-postmark size-28 ...', TONE[tone], className)`). Inner text wrapper is fixed `relative z-10 flex w-[78%] flex-col items-center justify-center gap-0.5 text-center font-mono text-micro font-semibold uppercase leading-tight tracking-wider` (width 78% of ring diameter keeps text inside inner circle; text lines longer than 78% wrap or overflow — keep words short). id/data-* not forwarded.",
  "demo.docsD.postmark.matNote":
    "Postmark is drawn by CSS `.paper-postmark` language class in tokens (double circular ring via border + pseudo-element ring, ink color from TONE border/text classes) on paper/surface — flat ink imprint with no box-shadow or glass blur. Contrast with `ink-stamp` (solid satin crest primary Button material): Postmark is stamped ink ring on light paper, `ink-stamp` is solid amber stamp fill for buttons.",
  "demo.docsD.postmark.propAnimate":
    "Default false: when true appends `animate-stamp` class on root span. CSS reduced-motion gate disables stamp animation automatically for motion-sensitive users.",
  "demo.docsD.postmark.propDate":
    "Optional metadata date line above label (`<span className='block tabular-nums'>`) inside the flex-col inner stack — keeps date aligned tabular-nums and separate from label line.",
  "demo.docsD.postmark.propDecorative":
    "Default true: decorative ONLY toggles ARIA hiding via aria-hidden={decorative || undefined} — when false the expression is undefined so the aria-hidden attribute is omitted entirely (never the string 'false'), while default true renders aria-hidden='true'. It does NOT change pointer events: the .paper-postmark root span stays hit-testable (only the inner ring ::before pseudo-element in paper.css has pointer-events: none; the component root classes contain no pointer-events-none). If click-through is desired, pass className=\"pointer-events-none\" yourself (merged via cn onto the root). Set decorative={false} for informational stamps carrying real status or date (e.g. 'PAID' or 'VERIFIED').",
  "demo.docsD.postmark.propLabel":
    "Required seal text (`label: string`) rendered uppercase (`uppercase` utility on inner span; CSS text-transform, not string mutation) in `font-mono text-micro font-semibold tracking-wider` — text-micro token keeps glyph size at the ≥10px floor. Keep label short (2–10 chars best inside ring).",
  "demo.docsD.postmark.propTone":
    "'accent' (default) or 'warning' mapped through TONE record to `border-accent text-accent` or `border-warning text-warning` — drives both ring border color and text ink color from tokens.",
  "demo.docsD.postmark.relDossier":
    "DossierSheetView renders Postmark at its closing footer with decorative={false} when postmark date is supplied.",
  "demo.docsD.postmark.relPaperNote": "Paper stationery family where seals, tape and ruled sheets compose together.",
  "demo.docsD.postmark.relReceipt":
    "ReceiptCard stamp slot is a common host for Postmark (pass Postmark inside stamp or a custom span).",
  "demo.docsD.postmark.relTape":
    "Washi Tape strips paired with seals on receipts and polaroid mats (seed-driven tape physics).",
  "demo.docsD.postmark.varAnimate":
    "animate (default false) adds `animate-stamp` one-shot stamp-press animation on mount — composes with `-rotate-12` transform via CSS animation transform rules and respects reduced-motion CSS gate.",
  "demo.docsD.postmark.varDecorative":
    "decorative defaults to true and toggles ONLY aria-hidden: the root span renders aria-hidden='true' by default, and decorative={false} omits the attribute (aria-hidden={decorative || undefined}). CSS never disables pointer events on the stamp root — .paper-postmark has no pointer-events declaration so the root span still receives hit-testing, and only .paper-postmark::before (the decorative inner solid ring) sets pointer-events: none. For click-through stamps layered over links or buttons, pass className=\"pointer-events-none\" explicitly. With decorative={false} screen readers read the inner date and label text in document flow.",
  "demo.docsD.postmark.varSizeTilt":
    "Root default classes: `paper-postmark size-28 shrink-0 -rotate-12 font-mono` — default 112px size (size-28) and -12deg angle. Override via className (`size-24`, `rotate-3` or `rotate-0`) because cn() tailwind-merge resolves size-* and rotate-* conflicts in favor of later className.",
  "demo.docsD.postmark.varTone":
    "tone 'accent' (default from destructuring: border-accent text-accent) or 'warning' (border-warning text-warning). Only two tones exist in PostmarkTone.",
  "demo.docsD.postmark.when":
    "Postmark is the unified circular ink stamp seal (`.paper-postmark` double ring: dashed outer ring + solid inner ring via CSS) with mono uppercase text-micro label, optional date line above, default -12deg ink angle and accent ring color. Use it for document seals, receipt stamps and closing marks. IMPORTANT: Postmark is exported ONLY from '@hezhijie0327/zjdesign/paper' — it is intentionally NOT exported from main '.' entry (never re-exported through matter/index.ts so main-entry surface stays unchanged).",
  "demo.docsD.printButton.behClonePrep":
    "Clone preparation BEFORE strip steps (so content hidden by UI controls appears on paper): opens all closed `<details>` (`setAttribute('open', '')`), expands `grid-template-rows: 0fr` Collapse tracks to `'1fr'` (removing `aria-hidden` and `inert`), clears `maxHeight` on `[aria-controls]` panels referenced by `button[aria-controls]` and removes `[data-zjs-clamp-scrim]` inside them (ClampReveal expansion!). Also re-renders dark or unrendered Mermaid diagrams (`[data-zjs-mermaid]`) offscreen in light SVG and swaps them into the clone so dark-theme mermaid never prints unreadable dark-on-dark or an empty placeholder box. Finally sets `clone.style.paddingTop = '0'` and `paddingBottom = '0'` on a4 (avoid doubling injected divider spacing) and escapes wordmark/heading/source text (`escapeHtml`).",
  "demo.docsD.printButton.behPaperIsView":
    "'THE PAPER IS THE VIEW' model in printDocument: instead of printing invisible DOM, it appends a VISIBLE white `#zjs-print-view-root.zjs-print-sheet` element to `<body>` and adds `body.zjs-print-view` (print.css hides all other `body > *:not(#zjs-print-view-root)` children from display AND paper). `root.classList.add('zjs-print-preview')` shows white paper face with close chip (`[data-zjs-print-close]`, class `zjs-print-close zjs-print-hide`) and hint line on screen — preview furniture hides on paper via @media print. `window.print()` fires via double-rAF OR a 400ms fallback timer (single `printed` flag guards both so it fires only once!). `afterprint` NEVER tears down the sheet — user closes via close chip or Escape, or starting a new print (previous teardown called) or unmounting PrintButton (effect cleanup calls teardownRef.current).",
  "demo.docsD.printButton.behTitleCleanup":
    "Teardown function returned by printDocument clears all tracked timers/RAFs, removes afterprint and keydown listeners, removes root node from DOM, removes `zjs-print-view` from body and restores previous `document.title` verbatim. PrintButton stores teardown in ref and runs prior teardown on re-print and current teardown on unmount.",
  "demo.docsD.printButton.exDeckTitle": "Deck paper PrintButton with custom sourceSelector",
  "demo.docsD.printButton.exDeckWhy":
    "paper='deck' switches printDocument to 1280×720 landscape @page rules without wordmark chrome; sourceSelector overrides default selector so it finds [data-doc-slide-sheet] instead of [data-print-deck].",
  "demo.docsD.printButton.exRefTitle": "Scoped getSource ref with reference rows (icon-only PrintButton)",
  "demo.docsD.printButton.exRefWhy":
    "Passing getSource={() => ref.current} prints ONLY this sheet even when other data-print-source blocks exist on the page. Sources append [n] reference rows and Filter button inside the source is stripped from cloned paper.",
  "demo.docsD.printButton.inhClass":
    "className merges on the IconButton root (`print-hide` is always included so the PrintButton itself never prints!). Because it renders IconButton you cannot pass `variant` or `children` (IconButton props variant is not exposed on PrintButtonProps — skin fixed).",
  "demo.docsD.printButton.matNote":
    "Print sheet is always white paper with theme ink (`#zjs-print-view-root` paper rules: white background, shadows disabled on dossier descendants, `print-color-adjust: exact`, palette tokens reset to light/paper values under print) — screen dark/OLED themes never bleed dark backgrounds onto paper. Interactive PrintButton itself uses `print-hide` and standard IconButton skin on host page.",
  "demo.docsD.printButton.propBrand":
    "Optional brand wordmark text and filename prefix (e.g. 'ZJBlog' -> PDF filename prefix 'zjblog_'). Used in wordmark line only when brand && wordmark both truthy, rendered serif with accent-strong dot span.",
  "demo.docsD.printButton.propDrop":
    "Selectors removed from CLONED preview (defaults to `DEFAULT_DROP_SELECTORS = ['.print-hide', '.zjs-print-hide', 'aside']` in destructuring). Separate from dropSelectors, printDocument ALWAYS removes `.zjs-print-hide` and `<button>` elements from clone (except buttons inside `.zjs-answer-body` which are citation chips that ARE content on paper!).",
  "demo.docsD.printButton.propHeadingTag":
    "`heading?: string | null` optional serif 24px heading line on a4 (passed through to printDocument heading, default null in printDocument; note heading={null} and heading='' both omit heading div); `fileTag` appends '.' + fileTag extension suffix extension suffix to document.title filename base when non-empty (default empty).",
  "demo.docsD.printButton.propLabelCloseHint":
    "Optional string overrides for package i18n defaults: `label` (IconButton accessible label & tooltip, defaults t('print.button')), `closeLabel` (preview close chip aria-label/title, defaults t('print.close')), `hint` (preview hint text, defaults t('print.hint') — non-empty default hint renders hint line on preview unless overridden).",
  "demo.docsD.printButton.propSize":
    "`size` passthrough to the rendered IconButton (`'xs' | 'sm' | 'md'`, default `'md'`) — hosts' action clusters mount it beside their own `size=\"sm\"` icon buttons (the overview card's regenerate/copy row).",
  "demo.docsD.printButton.propSelector":
    "`sourceSelector` CSS selector string (default '[data-print-deck]' for deck paper, '[data-print-source]' for a4); `getSource` `() => HTMLElement | null` custom element resolver that OVERRIDES selector when function is truthy (`getSource ? getSource() : document.querySelector(selector)`).",
  "demo.docsD.printButton.propSources":
    "Optional `sources: PrintSource[]` (`{ n: number; title: string; netloc: string }`) trailing reference rows and `sourcesLabel` heading above them. Each row renders an anchor target `id='ref-' + n` with `[n] title — netloc` text (exact count as passed, NO cap so paper numbering never desyncs from body citations). Tail block renders only when sources.length > 0 or sourcesLabel !== ''.",
  "demo.docsD.printButton.propTitle":
    "Required print heading / PDF filename base string. In printDocument filename becomes `<brandPrefix>_<safeTitle>` (string concatenation) where brandPrefix is `brand.toLowerCase()` (or 'zjs' when brand omitted) and safeTitle replaces characters `/ \\ : * ? \" < > |` with '_' and truncates to 64 chars (empty falls back to brandPrefix).",
  "demo.docsD.printButton.propWordmark":
    "Boolean default true: injects brand wordmark line above content (only when brand non-empty too) for a4; note deckPaper branch NEVER injects wordmark or heading even if wordmark=true (deck is pure slides + optional sources tail).",
  "demo.docsD.printButton.relDossier":
    "DossierSheetView paper sheet printing with zjs-print-hide actions and PAPER_CARD layout.",
  "demo.docsD.printButton.relExport": "ExportActions pairs PrintButton with Markdown CopyButton in one header cluster.",
  "demo.docsD.printButton.relMarkdown":
    "Markdown article rendering inside a data-print-source region to print editorial pages cleanly.",
  "demo.docsD.printButton.varIconButton":
    "Renders `<IconButton className={cn('print-hide', className)} label={text}>` with `<Printer className='size-4'>` — there is NO visible text label! `label` sets accessible label and tooltip (`title` attribute on IconButton), whereas `title` prop is the print sheet heading/PDF filename base (different meanings — do not confuse!).",
  "demo.docsD.printButton.varMissing":
    "When neither getSource nor selector finds an element (`!source`), onClick returns early silently — clicking button does nothing and no toast/error is shown. Always ensure a matching source element is mounted (or hide/disable PrintButton in host when source absent).",
  "demo.docsD.printButton.varPaper":
    "paper='a4' (default) targets `sourceSelector` default '[data-print-source]' and prepends optional wordmark + heading + hairline divider; paper='deck' targets '[data-print-deck]', omits wordmark/heading chrome (cover slide IS title page), adds `.zjs-print-deck` class and forces landscape `@page { size: 1280px 720px; margin: 0; }` style after print.css.",
  "demo.docsD.printButton.varSource":
    "`getSource` callback overrides `sourceSelector` (defaults when omitted to `[data-print-source]` for a4 or `[data-print-deck]` for deck). Default `document.querySelector(selector)` grabs the FIRST matching element in the whole document — when multiple print sources exist on a page, use `getSource={() => ref.current}` for precise scoping.",
  "demo.docsD.printButton.when":
    "PrintButton is the compact icon-only print action (an `IconButton` with Printer icon and `print-hide` class) wired to the package print pipeline `printDocument`: it clones a source DOM subtree into a dedicated white paper print view, strips interactive chrome, opens `window.print()` and leaves a dismissible paper sheet on screen. Use it for articles, dossier sheets and slides (paper='deck'); for paired Markdown copy + print action use ExportActions.",
  "demo.docsD.profile.behAvatarInitials":
    "Avatar fallback resolution inside ProfileCard: fallback = icon ?? (nameStr.trim() !== '' ? undefined : <UserRound className='size-5'>). For a non-empty string name and no icon, fallback prop is undefined so Avatar's own name-initials logic applies; for non-string/empty names with no icon, UserRound icon shows instead of blank disc.",
  "demo.docsD.profile.behPassive":
    "Root is always <article> (never <button> or role='button') with static CARD — no hover lift and no card-wide onClick. This keeps nested actions, links and Tag chips accessibility-clean.",
  "demo.docsD.profile.exPersonTitle": "Centered personal profile with stats and actions",
  "demo.docsD.profile.exPersonWhy":
    "align omitted uses 'center' default with ring-accent-soft size-16 Avatar initials; stats render a bordered <dl> and actions hold host buttons inside a passive card.",
  "demo.docsD.profile.exRoleTitle": "headline precedence over subtitle vs subtitle fallback",
  "demo.docsD.profile.exRoleWhy":
    "Both cards share name/bio, but card A passes both headline and subtitle (only headline appears in DOM) while card B passes subtitle only (subtitle renders).",
  "demo.docsD.profile.inhStandalone":
    "ProfileCardProps is standalone: className merges on the root <article className={cn(CARD, ...)}> (p-5 text-start or p-6 text-center precedes className so cn() resolves p-*/text-* overrides). No DOM rest spread or ref forwarding.",
  "demo.docsD.profile.matFrag":
    "Both fragments come from @hezhijie0327/zjdesign/styles; pass className with bg-surface-2 or border overrides via cn() only when a specific surface hierarchy needs it.",
  "demo.docsD.profile.matShell":
    "CARD supplies rounded-card border-line bg-surface paper-optics shadow-card; CARD_TITLE supplies shared title typography (with truncate appended only on align='start').",
  "demo.docsD.profile.matSummary":
    "ProfileCard is a grounded identity card on CARD (ivory bg-surface paper-optics, never cotton PAPER_CARD and never lifts): identity chrome comes from the Avatar's accent-soft ring on center alignment and compact Tag chips.",
  "demo.docsD.profile.propActions":
    "Action row ReactNode (`mt-4 flex flex-wrap gap-2`, centered on align='center' and start-aligned on align='start') for Buttons/links (e.g. Follow, Contact). Because ProfileCard root is a non-interactive <article>, buttons here never conflict with a card-wide button role.",
  "demo.docsD.profile.propAttributes":
    "Custom attribute/chip slot ReactNode rendered below the chips row (if any) in a flex-wrap gap-1.5 mt-3 container — use for non-Tag custom chips, links or badges that should not be wrapped in Tag.",
  "demo.docsD.profile.propAvatar":
    "Optional avatar image URL string forwarded to Avatar src. Without it, Avatar renders initials from name (or fallback icon/UserRound).",
  "demo.docsD.profile.propBio":
    "Optional one-paragraph bio (`mt-3 text-sm leading-relaxed text-ink-2`); omitted when falsy.",
  "demo.docsD.profile.propChips":
    "Optional attribute items `readonly ReactNode[]` rendered ONLY when chips.length > 0 as compact `<Tag size='xs'>` pills in a flex-wrap gap-1.5 row below bio. Both chips and attributes render if both are supplied (chips row first, attributes row second).",
  "demo.docsD.profile.propHeadline":
    "Primary role/kind line rendered in text-control text-accent under the name (takes precedence over subtitle via headline ?? subtitle).",
  "demo.docsD.profile.propIcon":
    "Custom avatar fallback node passed to Avatar's fallback prop (`icon ?? (nameStr.trim() !== '' ? undefined : <UserRound />)`). Useful for brand marks on organizations without avatars.",
  "demo.docsD.profile.propName":
    "Required name node rendered inside <h3 className={cn(CARD_TITLE, align === 'start' && 'truncate')}>. Pass a string name so Avatar's name prop also receives a string for initials derivation (non-string names pass '' to Avatar).",
  "demo.docsD.profile.propStats":
    "Optional stat pairs `readonly { label: ReactNode; value: ReactNode }[]` rendered only when length > 0 as a bordered-top <dl> row (`mt-4 flex flex-wrap gap-6 border-t border-line/60 pt-4`) with uppercase dt and serif text-xl tabular-nums dd.",
  "demo.docsD.profile.propSubtitle":
    "Fallback role line used ONLY when headline is null/undefined (`headline ?? subtitle`); ignored visually when headline is present.",
  "demo.docsD.profile.relAuthor":
    "Author attribution card when the surface is a byline with follow/role context rather than a full profile summary.",
  "demo.docsD.profile.relAvatar": "Underlying Avatar atom handling src image, initials from name and fallback node.",
  "demo.docsD.profile.relEntity":
    "Preset page demonstrating align='start' entity-header anatomy (ProfileCard rather than a separate EntityCard export).",
  "demo.docsD.profile.relTag": "The compact Tag primitive used for each chips entry (size='xs').",
  "demo.docsD.profile.varAvatar":
    "avatar takes an image URL string; omit avatar to let Avatar derive initials from a non-empty string name (or icon / UserRound glyph when name is blank). name should be a string for clean initials/alt handling.",
  "demo.docsD.profile.varCenter":
    "align='center' (default): article p-6 text-center, Avatar size-16 mx-auto with ring-2 ring-accent-soft ring-offset-2, centered chips/stats/actions rows.",
  "demo.docsD.profile.varRoleLine":
    "headline wins over subtitle: roleLine = headline ?? subtitle renders ONE accent line (text-control text-accent), never both stacked. Omit headline to fall back to subtitle.",
  "demo.docsD.profile.varStart":
    "align='start': article p-5 text-start, <header className='flex items-center gap-3.5'> with Avatar size='md' beside a min-w-0 flex-1 heading block (h3 gets truncate), left-aligned meta rows.",
  "demo.docsD.profile.when":
    "Use ProfileCard for identity summaries — person profiles, brand/org profiles or entity headers — combining an Avatar disc, serif name, accent role line, bio, tags, stats and actions. Default align='center' is the classic centered personal card; align='start' is the horizontal entity/header anatomy (the layout formerly known as EntityCard). ProfileCard is always a passive CARD container: put actions on the `actions` slot buttons/links rather than expecting card hover lift.",
  "demo.docsD.prog.behCleanup":
    "Effect cleanup clears timer (`clearTimeout`) and detaches `image.onload = null; image.onerror = null;` on thumbnail/full/delayMs change or unmount — so rapid thumbnail scrolling never swaps in stale full images after component unmounted or row recycled for a different URL.",
  "demo.docsD.prog.behSelect":
    "Live image gets `select-none` class (user-select: none) so image search grids and lightbox thumbnails do not highlight blue text/image selections during drag/multi-select gestures.",
  "demo.docsD.prog.behSyncSrc":
    "Initial src comes from useState(thumbnail): thumbnail is rendered on the very first paint with no flash of empty box. If thumbnail itself fails to load, Image's native onError marks failure and shows failed tile.",
  "demo.docsD.prog.exEmptyTitle": "Empty thumbnail renders failure tile without fetching full",
  "demo.docsD.prog.exEmptyWhy":
    "thumbnail='' is falsy so full is never requested and Image receives undefined src -> renders its failed span immediately. Deterministic offline and zero broken-image requests.",
  "demo.docsD.prog.exStagedTitle": "Two-stage thumbnail-to-full preload swap (short delay)",
  "demo.docsD.prog.exStagedWhy":
    "thumbnail paints immediately as initial img src; after delayMs=200ms the full URL preloads off-DOM and swaps on load without fade flash (fade=false on inner Image). Both URLs here are real local assets.",
  "demo.docsD.prog.inhStandalone":
    "ProgressiveImageProps is standalone: className and fallbackClassName go to inner Image's `<img>` and failure span respectively. Inner Image is hard-wired with `eager` (loading='eager'), `fade={false}` (no opacity fade) and `fit='contain'` merged with your className (`cn('select-none object-contain', className)` — note className can override fit class if object-cover needed via cn tailwind-merge conflict resolution). No native onLoad/onError props accepted.",
  "demo.docsD.prog.propAlt":
    "Alt text string passed to inner Image atom (also used as aria-label if failure tile renders — failure branch uses Image's alt-based aria-label). Default '' in destructuring.",
  "demo.docsD.prog.propDelay":
    "Delay in milliseconds before starting off-DOM full-image fetch, giving thumbnail a beat to paint first (default 600 in destructuring). Note timer starts AFTER delayMs — actual swap happens after fetch+decode on top of delayMs (full network decode duration adds to perceived time).",
  "demo.docsD.prog.propFallbackClass":
    "Fallback tile classes forwarded to Image `fallbackClassName`. Keep geometry matched to your live className slot so failure does not jump layout.",
  "demo.docsD.prog.propFull":
    "Full-resolution image URL swapped in only after off-DOM Image.onload confirms it decoded. Failure (`image.onerror`) falls back to keeping thumbnail.",
  "demo.docsD.prog.propGlyph":
    "Custom failure tile glyph ReactNode passed as Image's `fallback` (`children ?? <ImageOff aria-hidden='true' className='size-10' />` — default ImageOff is size-10 = 40px, larger than plain Image's size-4 default).",
  "demo.docsD.prog.propThumbnail":
    "Instant placeholder thumbnail URL. Also resets displayed src whenever thumbnail identity changes (`useEffect` calls setSrc(thumbnail) on [thumbnail, full, delayMs] changes).",
  "demo.docsD.prog.relFallbackImage": "Single-source Image atom with full fallback/caption/hideOnError/fade controls.",
  "demo.docsD.prog.relImageGrid":
    "Image grid layout for results pages pairing progressive thumbnails with responsive columns.",
  "demo.docsD.prog.relLightbox": "Lightbox surfaces for zoomable full-resolution viewing after selecting a thumbnail.",
  "demo.docsD.prog.relMediaTile":
    "Picker square tile using Image atom directly for thumbnail grids with selection state.",
  "demo.docsD.prog.varSameOrEmpty":
    "When thumbnail equals full (or full is empty) the preload timer is skipped (`!thumbnail || !full || full === thumbnail`), so single-source URLs never double-fetch. When thumbnail is empty/missing, ProgressiveImage passes undefined src to Image which renders the failed tile right away — passing full alone without a thumbnail NEVER loads full.",
  "demo.docsD.prog.varStaged":
    "thumbnail and full DIFFER: thumbnail paints on first render (`useState(thumbnail)`), timer starts after delayMs (default 600ms), off-DOM `new window.Image()` loads full — swaps on load, keeps thumbnail on error.",
  "demo.docsD.prog.when":
    "ProgressiveImage is the two-stage thumbnail-then-full image (the image-results lightbox pattern): it paints the `thumbnail` immediately through the Image atom (`fade={false}`, `eager`) and after `delayMs` preloads `full` off-DOM, swapping `src` only once full has decoded (`onload`) with zero blank flash. Use it for search image grids or lightbox transitions where a low-res thumbnail is already in memory; use Image directly for single-source images.",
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
    "className target changes with tape! Without tape, className merges on the outer `.paper-contour max-w-full w-fit` wrapper; WITH tape, className merges on the outer `<div className={cn('relative w-full', className)}>` while inner `.paper-contour` gets fixed 'w-full'. Root <article> itself keeps fixed paper-receipt classes.",
  "demo.docsD.receipt.matFrag":
    "CARD_TITLE_SM and RECEIPT_LEADER are exported from @hezhijie0327/zjdesign/styles; .paper-contour and .paper-receipt are token CSS paper-physics classes from tokens/paper.css.",
  "demo.docsD.receipt.matLines":
    "Dashed header/total rules (border-line dashed) contrast with the dotted flex-1 leader line (RECEIPT_LEADER: mx-1 min-w-4 flex-1 border-b border-dotted border-line/80) between each label and value.",
  "demo.docsD.receipt.matSummary":
    "ReceiptCard's material is punched thermal paper, NOT a standard rounded card: `.paper-contour` (unclipped wrapper carrying drop-shadow contour filter) holds `.paper-receipt` (serrated top/bottom sawtooth mask) so shadow follows the torn-paper silhouette rather than a rectangle. Receipts drop CARD and paper-optics intentionally.",
  "demo.docsD.receipt.propLines":
    "Required readonly ReceiptLine[] items in the `<dl>` body. Label `<dt>` truncates at max-w-[60%] with text-control size; value `<dd>` is shrink-0 tabular-nums (formatted money strings like '¥1.16' or '-¥0.12' supplied by host, with currency/unit decided by host); aria-hidden dotted leader span (RECEIPT_LEADER) fills the middle.",
  "demo.docsD.receipt.propMeta":
    "Optional mono line under title (`mt-1 text-xs tracking-[0.15em] text-ink-3`) for date, order number or terminal info.",
  "demo.docsD.receipt.propStamp":
    "Trailing stamp/seal slot ReactNode at the foot of the receipt (e.g. a circular PAID stamp, Badge or Postmark component).",
  "demo.docsD.receipt.propStampNote":
    "Optional mono serial/note line to the left of the stamp (`font-mono text-xs tracking-wider text-ink-3`, e.g. 'NO. 20261225-0042').",
  "demo.docsD.receipt.propTape":
    "Optional PaperTapeProps ({ corner?: TapeCorner; seed: string; className?: string }). Renders `<Tape className={cn('w-28 bg-accent-soft/80', tape.className)} corner={tape.corner} seed={tape.seed} />` above the receipt sheet; seed is required and drives deterministic tape placement.",
  "demo.docsD.receipt.propTitle":
    "Receipt head title (`merchant` or order label) in `<h3 className={cn(CARD_TITLE_SM, 'tracking-wide')}>` centered inside a bottom-dashed header.",
  "demo.docsD.receipt.propTotal":
    "Required final amount ReactNode rendered in `<span className='font-serif text-lg font-bold tabular-nums text-accent'>` on the total row above the dashed top border. Rendered verbatim (pass unit/currency in the string if desired).",
  "demo.docsD.receipt.propTotalLabel":
    "Optional label beside total (`<span className='text-control font-medium text-ink'>`, defaults to undefined — pass a string like 'Total' so the left cell is not empty).",
  "demo.docsD.receipt.relDescriptions":
    "Structured label/value metadata list when you need plain aligned fields without the serrated paper metaphor.",
  "demo.docsD.receipt.relPolaroid":
    "Combined showcase page pairing PolaroidCard print mats with ReceiptCard (and taped receipt examples).",
  "demo.docsD.receipt.relPostmark":
    "Circular postmark component (from ./paper) for a stamp slot that is actually decorative vs informational.",
  "demo.docsD.receipt.relTable": "Multi-column row data table when receipts exceed a two-column label/value slip.",
  "demo.docsD.receipt.varBare":
    "Omit tape, stamp and meta for a clean compact till slip (root is `.paper-contour w-fit max-w-full`, sized to content width unless you pass className='w-full').",
  "demo.docsD.receipt.varLines":
    "Line items support label, value plus optional muted (discount/gift row in text-ink-3) and leading (thumbnail/icon span — switches row from items-baseline to items-center).",
  "demo.docsD.receipt.varStamp":
    "Stamp row renders only when stamp or stampNote is truthy: stampNote sits left and stamp sits right (justify-between) when both present, otherwise stamp aligns end (justify-end).",
  "demo.docsD.receipt.varTape":
    "tape={{ seed, corner? }} renders a washi Tape as a SIBLING above `.paper-contour` inside an outer relative w-full wrapper so the sawtooth mask never cuts the tape.",
  "demo.docsD.receipt.when":
    "Use ReceiptCard for itemized totals, token-usage cost breakdowns, order summaries or invoice-like receipts where mono figures, dotted leaders and serrated paper communicate a till-printed slip. Its root IS punched paper (`.paper-receipt` sawtooth mask inside unclipped `.paper-contour`), not a rounded card — do not wrap it in CARD fragments. Use Descriptions or Table for general key-value data without a receipt metaphor.",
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
    "RecipeCardProps is standalone: className merges on the root <article> (`overflow-hidden group`) via cn() — no href or DOM rest spread. Use onClick for navigation or wrap in a link card only if you restructure interactive roles cleanly (prefer onClick).",
  "demo.docsD.recipe.matCover":
    "The media slot is aspect-phi (golden-ratio height/width frame) and tag chip is an opaque neutral Badge on bg-surface text-ink so label legibility never depends on the underlying photo's brightness.",
  "demo.docsD.recipe.matFrag":
    "All three fragments are from @hezhijie0327/zjdesign/styles; `.project-cover` ruled-paper CSS language lives in tokens CSS rather than fragments.ts.",
  "demo.docsD.recipe.matLift":
    "CARD_HOVER_LIFT vs CARD is selected purely by onClick presence — hosts never toggle hover-lift via className hacks on passive cards.",
  "demo.docsD.recipe.matSummary":
    "RecipeCard is an overflow-hidden CARD surface (`group`) with an aspect-phi media header that overflows cleanly: passive cards use CARD (paper-optics surface) while clickable cards use CARD_HOVER_LIFT for pickup on hover, with title color transition only on clickable cards.",
  "demo.docsD.recipe.propCover":
    "Cover image URL string (resolved via Image atom so host asset URLs work normally). Omit to render the ruled-paper `.project-cover` div instead of an image.",
  "demo.docsD.recipe.propIngredients":
    "Optional ingredient strings/nodes (`readonly ReactNode[]`) rendered as `<ul className='mt-2.5 flex flex-wrap gap-1.5'>` of `<Tag size='xs'>` items when ingredients.length > 0.",
  "demo.docsD.recipe.propMinutes":
    "Optional numeric prep minutes rendered as `{minutes}m` beside a size-3 Clock icon (formatted verbatim, so pass 25 not '25 min'). Check uses !== undefined so minutes={0} still renders.",
  "demo.docsD.recipe.propOnClick":
    "Optional () => void handler making the whole card clickable and keyboard-activatable (Enter and Space with preventDefault). Keep inner tags/badge non-interactive so there are no nested buttons.",
  "demo.docsD.recipe.propServings":
    "Optional numeric serving count rendered as `×{servings}` beside a size-3 Users icon (uses !== undefined check so servings={0} also renders).",
  "demo.docsD.recipe.propTag":
    "Optional cuisine/category chip rendered as `<Badge tone='neutral' variant='soft' className='absolute start-2.5 top-2.5 bg-surface text-ink'>` over the top-start corner of the cover — opaque bg-surface keeps contrast AA over any photo (never translucent glass over food photos).",
  "demo.docsD.recipe.propTitle":
    "Required card heading `<h3 className={cn(CARD_TITLE, onClick && 'transition-colors group-hover:text-accent')}>` and source of Image alt when title is a string (ReactNode title yields alt='' on cover image).",
  "demo.docsD.recipe.relEvent":
    "Companion schedule/event card in the matter scene family with passive vs clickable lift parity.",
  "demo.docsD.recipe.relImageAtom":
    "The underlying Image atom powering RecipeCard covers with fallbackClassName and fit.",
  "demo.docsD.recipe.relProject":
    "Project portfolio card with similar cover + meta card rhythm for non-food project showcases.",
  "demo.docsD.recipe.relTag": "The Tag primitive used for ingredient chips (size='xs').",
  "demo.docsD.recipe.varCover":
    "cover URL renders load-aware Image atom (`fit='cover'`, size-full, fallbackClassName='size-full') with alt taken from string title (or '' when title is a ReactNode); failed image falls back to family failed tile.",
  "demo.docsD.recipe.varInteractive":
    "onClick presence switches article to role='button' tabIndex=0 with Enter/Space key handling and CARD_HOVER_LIFT (plus group-hover:text-accent on title); passive cards stay on CARD.",
  "demo.docsD.recipe.varMeta":
    "minutes and servings render conditionally per item: `{minutes}m` with Clock icon and `×{servings}` with Users icon — pass either one alone or both; omitting both removes the whole meta row.",
  "demo.docsD.recipe.varRuled":
    "cover omitted renders decorative ruled-paper cover `<div aria-hidden='true' className='project-cover size-full' />` in the same aspect-phi media slot so card heights stay aligned.",
  "demo.docsD.recipe.when":
    "RecipeCard is the kitchen/recipe card scene: a golden-ratio (aspect-phi) cover photo or ruled-paper fallback, an AA-safe opaque label chip over the photo, serif title, prep-time/serving mono meta and ingredient Tag chips. Use it for cooking recipes, menu cards or food-blog grids. Pass onClick for detail navigation (adds card lift and keyboard activation); leave cover empty only when the decorative ruled-paper cover is desired.",
  "demo.docsD.scroll.behObserver":
    "ResizeObserver (when available) observes BOTH the scroller element and the inner content box and disconnects on unmount; initial measurement runs on mount and when maxHeight changes. Each scroll event updates edge state (`setEdges`) so inline maskImage reflects current start/end overflow (4px threshold). Keep scrolled list children lightweight because scrolling re-renders the wrapper component on each scroll event.",
  "demo.docsD.scroll.behRtl":
    "RTL support: horizontal edge direction string flips between 'to left' (rtl) and 'to right' (ltr) using `getComputedStyle(el).direction === 'rtl'`, and horizontal offset reads `Math.abs(el.scrollLeft)`.",
  "demo.docsD.scroll.behTouch":
    "Edge fades use CSS mask-image (alpha channel only) — zero extra positioned overlay elements sit over rows so text selection, links and button clicks inside scrolled content are never intercepted by mask layers.",
  "demo.docsD.scroll.exHorizTitle": "Horizontal ScrollShadow with fade and hidden scrollbar",
  "demo.docsD.scroll.exHorizWhy":
    "orientation='horizontal' puts content in a w-max track with overflow-x-auto overflow-y-hidden on the scroller itself — tags scroll sideways inside the card without ever widening the 320px page. scrollbarNone hides the scrollbar track.",
  "demo.docsD.scroll.exReachTitle": "Vertical ScrollShadow with onReachBottom callback",
  "demo.docsD.scroll.exReachWhy":
    "maxHeight='10rem' caps scroll height while onReachBottom fires when scrollTop + clientHeight comes within 24px of scrollHeight — host guards repeated calls with a state flag.",
  "demo.docsD.scroll.inhStandalone":
    "ScrollShadowProps is standalone: className merges on the scroll container div itself (cn overflow classes, scrollbar class, className) — so `rounded-card border border-line` and max-w constraints go straight onto the scrolling box. Inline `style` with maskImage/maxHeight is set by component — do not pass custom `style` (not in props) to avoid conflict.",
  "demo.docsD.scroll.matFrag":
    "SCROLLBAR_NONE is imported directly by ScrollShadow.tsx from src/styles/fragments.ts (scrollbar-hiding utility fragment).",
  "demo.docsD.scroll.matMask":
    "Inline linear-gradient maskImage fades the CONTENT pixels themselves into transparency at masked edges (alpha mask, not a colored gradient box painted over rows) — works correctly over any card background or dark tier without halo mismatch, and is RTL-direction aware.",
  "demo.docsD.scroll.matSummary":
    "ScrollShadow is a pure scroll behavior shell with NO background, border or surface color of its own: resting classes are only overflow + scrollbar classes (`overflow-y-auto` + `THIN_SCROLLBAR`, or `overflow-x-auto overflow-y-hidden` + `SCROLLBAR_NONE`). It relies on host card surface underneath (e.g. wrap in CARD or rounded-card border-line bg-surface).",
  "demo.docsD.scroll.propChildren":
    "Scrollable content rendered inside the scroller (wrapped in an inner `<div className='w-max'>` track when horizontal). Keep rows width-constrained by parent (`min-w-0`) so the scroller itself never expands wider than its host card.",
  "demo.docsD.scroll.propMaxHeight":
    "CSS length string (e.g. '12rem' or '320px') applied as inline `style.maxHeight` on vertical scroller — provides the height cap that makes content overflow vertically. Optional (`undefined` = no max-height cap unless constrained by host flex parent); effect re-measures when maxHeight changes.",
  "demo.docsD.scroll.propOnReach":
    "Optional callback fired on scroll events when user is within 24px of end along active axis: vertical `scrollTop + clientHeight >= scrollHeight - 24`, horizontal `maxOffset - Math.abs(scrollLeft) <= 24`. NO built-in debounce and fires on EVERY qualifying scroll event — host should guard with its own loading/hasMore flag (e.g. only fetch next page if !loading && hasMore).",
  "demo.docsD.scroll.propOrientation":
    "'vertical' (default) or 'horizontal' — decides scroller overflow classes, inner wrapper `w-max`, edge measurement along axis (`Math.abs(scrollLeft)` so negative RTL scrollLeft also measures correctly) and mask direction (`to right` or `to left` when RTL, `to bottom` vertical).",
  "demo.docsD.scroll.propScrollbarNone":
    "Boolean (default undefined = false): applies SCROLLBAR_NONE instead of THIN_SCROLLBAR class while keeping native overflow scroll behavior.",
  "demo.docsD.scroll.relFlow":
    "Infinite/mixed result stream where ScrollShadow or main scroll onReachBottom can drive next-page fetch (host guards loading state).",
  "demo.docsD.scroll.relList": "List rows inside a bounded scroll panel paired with ScrollShadow fade cues.",
  "demo.docsD.scroll.relTable":
    "Data table inside ScrollShadow when a data table sits inside a fixed-height scrolling panel (or MarkdownTable's built-in horizontal scroller).",
  "demo.docsD.scroll.varEdgeOnly":
    "Mask applies ONLY on edges that actually have hidden overflow (threshold 4px: start = offset > 4, end = maxOffset - offset > 4): at initial top position top fade is OFF (content starts crisp) and only bottom fade shows; scrolled to bottom bottom fade turns off. When neither end overflows `maskImage` is undefined (no mask at all!).",
  "demo.docsD.scroll.varFade":
    "fade is fade edge size in px along active axis (default 14 from destructuring). Mask gradient `linear-gradient(direction, transparent 0, black <fade>px, black calc(100% - <fade>px), transparent 100%)` paints via inline `maskImage` and `WebkitMaskImage`.",
  "demo.docsD.scroll.varOrientation":
    "orientation='vertical' (default) scrolls Y (`overflow-y-auto`) and masks along `to bottom` (or rtl=false); orientation='horizontal' sets `overflow-x-auto overflow-y-hidden` and puts children inside an inner `<div className='w-max'>` track so flex/inline items lay on one wide line.",
  "demo.docsD.scroll.varScrollbar":
    "scrollbarNone switches scrollbar class from component default thin scrollbar to `SCROLLBAR_NONE` (hides scrollbar track while content still scrolls via wheel/touch/trackpad — never disables scrolling itself).",
  "demo.docsD.scroll.when":
    "ScrollShadow wraps an overflowing list, table strip or horizontal chip row with alpha mask-image edge fades (not overlay divs) and optional reach-bottom pagination callback. It owns the scroll container (`overflow-y-auto` or `overflow-x-auto overflow-y-hidden`) and measures overflow via scroll events and ResizeObserver. Use for scrollable panels where partial fade signals more content without hard clipping; use Table/ProTable when you need column headers and pagination controls.",
  "demo.docsD.sealed.behActions":
    "Unlocked sheet action bar (top-right of DossierSheetView, host-supplied actions slot) renders `unlocked?.markdown !== undefined && <CopyButton value={unlocked.markdown} label={labels.copyMarkdown ?? t('copy.markdown')} />` plus `<PrintButton brand={brand} closeLabel={labels.printClose} hint={labels.printHint} label={labels.print} title={post.title} wordmark={false} />` — Markdown copy button appears only when decrypted envelope carries a markdown sibling payload; PrintButton uses the sheet's own `[data-print-source]` container as print source.",
  "demo.docsD.sealed.behCryptoSafety":
    "Decryption runs browser-side WebCrypto (PBKDF2/AES-GCM envelope via ./crypto primitives — node seal side is never imported into browser). Session unlock cache stores unlocked bundles in memory for the page session (getCachedUnlock / unlockCachedEnvelope with empty passphrase after first unlock — key material cached so sibling variants sharing key material open silently without re-deriving from passphrase on every switch).",
  "demo.docsD.sealed.behRevealScroll":
    "When unlock succeeds via LockScreen onSubmit (`createUnlockSubmit(unlockKeyFor(lang), post.locked, bundle => { revealSheet.current = true; setBundles(...) }, { assetSlug: base.slug })`), it marks revealSheet ref and stores bundle; an effect on `sheet` then checks if sheet top sits above sticky app bar + 40px clearance (`.app-bar` rect height + 40) and smoothly scrolls window via animateScroll only if hidden under header — under reduced motion animateScroll jumps instantly. Language switches from initial cached mounts do NOT set revealSheet so revisiting unlocked variants never yanks scroll.",
  "demo.docsD.sealed.behUnlockParse":
    "Unlocked bundles map variant -> UnlockedBundle: `sheet` is memoized `unlocked ? parseDossierSheet(unlocked.html) : null` — decrypted HTML is parsed into the structured DossierSheet model (letterhead + bands) and handed to DossierSheetView with fallbackName={post.title}, unitLabels (labels.units with catalog fallbacks), postmark (current viewing date YYYY.MM.DD), renderProse and needsKatex={post.needsKatex}.",
  "demo.docsD.sealed.exOpenTitle": "Unsealed public brief branch (contentHtml without locked envelope)",
  "demo.docsD.sealed.exOpenWhy":
    "base carries contentHtml and no locked envelope so SealedDossier renders SectionHeading plus renderProse(contentHtml) immediately with no LockScreen, PBKDF2 work or network call. The encrypted sibling-unlock workflow stays in the interactive Playground above.",
  "demo.docsD.sealed.inhStandalone":
    "SealedDossierProps is standalone: root is `<div className={className}>` (optional className merges on that outer div). Inside it always renders `<SectionHeading className='print-hide' en={labels.sectionEn} title={labels.sectionTitle} variant='plain' />` first, followed by either the unlocked `[data-print-source]` sheet div (containing DossierSheetView) or the `<div className='mx-auto max-w-3xl'>` LockScreen/unsealed wrapper.",
  "demo.docsD.sealed.inhVariantTypes":
    "DossierVariant, LockedEnvelope (from crypto/types or ./crypto types via package exports) and SealedDossierLabels types are exported; LockScreen labels type LockScreenLabels comes from package main barrel. Use `Partial<LockScreenLabels>` inside labels.lock — partial means omitted keys let LockScreen use its own built-in defaults.",
  "demo.docsD.sealed.propActive":
    "Controlled active variant selector ('base' default or 'alt' when alt exists) — host connects Segmented/tab state to switch language; switching updates displayed post/labels date and triggers silent sibling unlock if eligible.",
  "demo.docsD.sealed.propAlt":
    "Optional sibling-language DossierVariant sealed with compatible key material so cached session unlock can open it without re-prompting passphrase.",
  "demo.docsD.sealed.propBase":
    "Required DossierVariant for primary document (`{ slug: string; title: string; date?: string; locked?: LockedEnvelope; contentHtml?: string; needsKatex?: boolean }`). `slug` identifies variant for cache keys and LockScreen seed; `title` is used for sheet fallbackName and print title; `date` formats closing postmark.",
  "demo.docsD.sealed.propBrand":
    "Brand wordmark text & filename prefix forwarded to print actions (DossierSheetView PrintButton gets brand={brand} and wordmark={false} so bare-sheet paper print omits an extra brand header line while keeping filename prefix).",
  "demo.docsD.sealed.propLabels":
    "Required SealedDossierLabels — ONLY `sectionTitle: string` is strictly required; optional: sectionEn, copyMarkdown (falls back t('copy.markdown')), print, printClose, printHint, lock (Partial<LockScreenLabels> passed to LockScreen labels), units ({ age?, experience?, year? } defaulting to package i18n dossier unit labels). Always supply complete `lock` labels for a polished localized unlock form.",
  "demo.docsD.sealed.propNamespace":
    "Session unlock cache key namespace prefix (default 'dossier' in destructuring). Use a host/slug-specific namespace to avoid cache-key collisions when multiple different sealed dossiers appear on the same page.",
  "demo.docsD.sealed.propPostmarkLabel":
    "Label stamped on the sheet's tail postmark (default 'RESUME' in destructuring); stamp date text is the current viewing date (local date when the sheet is unlocked, YYYY.MM.DD format, computed dynamically rather than the variant publish date).",
  "demo.docsD.sealed.propRenderProse":
    "Required renderer `(html: string, needsKatex?: boolean) => ReactNode` for HTML prose runs inside unlocked DossierSheetView (passed to DossierSheetView's renderProse) and unsealed fallback branch (called with post.contentHtml and post.needsKatex). Use host's Markdown/HTML pipeline (e.g. Markdown htmlMode='allow') with KaTeX binding when needsKatex is true.",
  "demo.docsD.sealed.relDossierSheet":
    "Unencrypted DossierSheetView component for hosts that already hold a parsed DossierSheet object (and custom print/copy header slots).",
  "demo.docsD.sealed.relLockScreen":
    "Standalone LockScreen passphrase prompt component embedded by SealedDossier before unlock.",
  "demo.docsD.sealed.relMarkdown":
    "Markdown renderer used in this demo's renderProse pipeline for HTML/markdown content inside the sheet.",
  "demo.docsD.sealed.relPrint": "PrintButton used inside unlocked dossier action bar for bare-sheet PDF printing.",
  "demo.docsD.sealed.varActive":
    "active ('base' | 'alt', default 'base') selects `lang = active === 'alt' && alt ? 'alt' : 'base'` — passing active='alt' without alt prop safely falls back to base variant rather than rendering undefined.",
  "demo.docsD.sealed.varLocked":
    "Locked variant (`base.locked` LockedEnvelope): before unlock renders `<LockScreen onSubmit={createUnlockSubmit(...)} />`; unlocked bundle caches in session memory via getCachedUnlock/setCachedUnlock namespace keys (`namespace:slug` and `namespace:slug-alt`).",
  "demo.docsD.sealed.varOpen":
    "Unsealed public variant (`base` has `contentHtml` and no `locked`): `post.locked` is falsy so fallback branch calls `renderProse(post.contentHtml ?? '', post.needsKatex)` directly — zero WebCrypto PBKDF2/AES work and zero passphrase UI. Note: unsealed branch renders `renderProse` HTML directly under the SectionHeading (it does NOT run `parseDossierSheet` or wrap in DossierSheetView, because DossierSheetView only mounts for decrypted envelopes!).",
  "demo.docsD.sealed.varSibling":
    "Sibling language switching (`alt` + `active='alt'`): once either variant is unlocked in this session (`Object.keys(bundles).length > 0`), switching to a sibling variant that still lacks a bundle runs `unlockCachedEnvelope(cacheKey, target.locked, '', { assetSlug: base.slug })` to open it silently from cached key material (rejection caught safely and stays locked).",
  "demo.docsD.sealed.when":
    "SealedDossier is the bilingual encrypted-resume controller over LockScreen, WebCrypto envelope unlock and DossierSheetView: it renders a passphrase LockScreen until the active variant is unlocked, silently unlocks a sibling-language variant sealed under the same key material, and once decrypted renders DossierSheetView with Markdown copy + bare-sheet print actions. It also supports a public unsealed branch (`contentHtml` with no `locked` envelope) that renders host `renderProse` immediately without any password prompt — useful for public briefs and prefaces.",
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
    "Hidden QR inside `<div aria-hidden='true' className='sr-only' ref={qrBoxRef}>` uses fixed canvas ink/ground pair QR_INK ('#1e1b16') and QR_BG ('#fffefb') plus alignmentColor=QR_INK (crosshairs pure ink, not green --ok) and `size={120}` — fixed high-contrast light ground makes QR reliably scannable in every app theme including dark/black (canvas cannot read CSS variables). serializeQrSvgForCanvas passes serialized SVG to composeShareCard.",
  "demo.docsD.share.behPlaceholders":
    "Preview area shows `<img alt={labels.cardAlt} className='max-h-80 rounded-card border border-line shadow-card'>` once cardUrl Blob URL resolves; before that a fixed `h-80 w-56` placeholder box on `bg-surface-2` shows labels.cardMaking (with animate-pulse while cardMaking true, empty text if compose finished/failed without url). `composeShareCard` is async — failure rejects promise which useComposedShareCard catches and resets making=false without crashing modal.",
  "demo.docsD.share.behSaveFallback":
    "Share button calls `navigator.share({ text: shareText ?? cardSubtitle, title: shareTitle ?? cardTitle, url: href }).catch(() => {})` — AbortError from user dismissing native sheet is silently ignored by design, no error toast. Copy uses useCopy(2000) giving a 2000ms 'copied' feedback window on CopyLinkButton.",
  "demo.docsD.share.exOpenTitle": "Closed-by-default ShareSheet with same-origin covers",
  "demo.docsD.share.exOpenWhy":
    "Covers use local same-origin images (safe for canvas toBlob without CORS taint) and memoized array reference. Open starts false so Modal renders nothing and no canvas compose runs until clicking Share.",
  "demo.docsD.share.inhStandalone":
    "ShareSheetProps is standalone (no className prop): modal width fixed `max-w-sm`, body padding `p-6`, preview image max-h-80. Because modal portals to body via Modal, page CSS scoping that assumes ancestor selectors won't reach inside; style via props.",
  "demo.docsD.share.propBrandLines":
    "Brand/template strings required by ShareSheetProps: `kicker` (mono brand name beside gold dot at card top), `footer` (mono domain/host line at card bottom), `scanLabel` (caption under QR tile on card), `stamp` (seal text stamped in accent on card). All four are plain strings with NO defaults — ShareSheet never renders a card missing its chrome labels unless you pass empty strings explicitly.",
  "demo.docsD.share.propCardSubtitle":
    "Required subtitle line on card AND default native-share text (`shareText ?? cardSubtitle`).",
  "demo.docsD.share.propCardTitle":
    "Required serif display title on the composed card AND default native-share title (`shareTitle ?? cardTitle` — nullish fallback preserves explicit empty string).",
  "demo.docsD.share.propCovers":
    "Cover mosaic image URLs (same-origin/CORS-safe URLs, 1–9 items per contract). Drawn by composeShareCard into offscreen canvas at package fixed W×H — host only supplies URLs, never ImageBitmaps.",
  "demo.docsD.share.propFileName":
    "Download filename for Save card (`download={fileName}` on DownloadButton). Default 'share-card.png' from destructuring.",
  "demo.docsD.share.propHref":
    "Required absolute share URL string: encoded in hidden QR (`size={120} value={href}`), composed onto card, copied by CopyLinkButton and passed as `url` to navigator.share.",
  "demo.docsD.share.propLabels":
    "Required ShareSheetLabels: title (also Modal accessible label), hint, saveCard, copyLink, copied, systemShare, cardMaking, cardAlt are 8 required strings; optional `eyebrow` adds mono flourish above heading via ShareSheetHeading variant='compact'. All labels host-localized (no built-in label defaults inside ShareSheet).",
  "demo.docsD.share.propOnClose":
    "Required `() => void` callback passed to Modal (triggered by Escape, scrim click or Modal close control).",
  "demo.docsD.share.propOpen":
    "Required boolean controlling Modal visibility; false -> Modal not open and useComposedShareCard clears cardUrl/cardMaking and revokes blob URL.",
  "demo.docsD.share.propShareMeta":
    "Optional shareTitle/shareText override native share title/text only; copy-link and QR always use `href`. Pass undefined to inherit cardTitle/cardSubtitle.",
  "demo.docsD.share.relCopy":
    "CopyButton primitive powering copy affordances — ShareSheet uses dedicated CopyLinkButton wrapper with copied feedback labels.",
  "demo.docsD.share.relPoster":
    "PosterShareSheet for fully custom poster layouts via host compose(qrSvg) callback (wider max-w-3xl layout with live QR face beside poster).",
  "demo.docsD.share.relPostmark":
    "Postmark visual cousin: ShareSheet stamps text directly into canvas card via `stamp`, whereas Postmark is a DOM/CSS stamp component.",
  "demo.docsD.share.relQr": "QRCode component inside ShareSheet's hidden fixed-print QR source (value=href, size=120).",
  "demo.docsD.share.varActions":
    "Action strip behavior flips by readiness: before cardUrl exists CopyLinkButton renders as PRIMARY (`primary={!cardUrl}`) and Save DownloadButton is hidden; once cardUrl ready Save DownloadButton appears primary and CopyLink demotes to secondary. System share button appears only when navigator.share is function.",
  "demo.docsD.share.varCovers":
    "covers is readonly string[] of cover image URLs (JSDoc contract: full URLs, same-origin, 1–9 images for the mosaic). Pass same-origin local paths or CORS-enabled URLs — cross-origin images without CORS taint canvas and make toBlob composition fail. Keep array reference stable (useMemo/constant) so open card does not re-compose on unrelated parent re-renders.",
  "demo.docsD.share.varOpen":
    "Controlled open/onClose over paper Modal. While closed useComposedShareCard does no canvas work and revokes prior object URL. `covers`/text/stamp changes while open re-trigger compose via memoized composeCard deps.",
  "demo.docsD.share.when":
    "ShareSheet is a compact controlled share dialog (Modal max-w-sm) that composes a Moments-style cover-mosaic share card with QR, seal stamp and brand lines on canvas, plus Save card PNG, Copy link and native link share. Use it for sharing articles/pages from a standard template (cardTitle, cardSubtitle, covers, stamp). Use PosterShareSheet when you already have a custom poster canvas composer of your own.",
  "demo.docsD.streamdown.behCaret":
    "Caret carrier depends on tail kind (never two at once): StreamingMarkdown passes showCaret={!settled} and StreamingBlocks computes caretOn = (showCaret ?? !settled) && !settled. Text/markdown tails render MemoMarkdownBlock with class zj-streaming-tail whose CSS ::after pseudo-element on the last p/h/blockquote/li draws a 2px × 1.02em bar (margin-inline-start 0.14em, background var(--accent-strong), 1.6s sinusoidal zjs-stream-caret breathe) — no DOM span node. Code and math open tails instead render an explicit <div aria-hidden='true'> below the box containing <span class='zjs-inline-caret'> (2px × 0.95em). When caretOn turns false, useExitPresence keeps it mounted briefly in idle state (.zj-streaming-tail-idle or .zjs-caret-idle sets opacity:0 and animation:none) for a soft fade-out. All caret forms are display:none in @media print.",
  "demo.docsD.streamdown.behFreeze":
    "StreamingBlocks runs useIncrementalBlocks (createStreamBlockCache incremental freeze): completed blocks render via MemoMarkdownBlock keyed by block.startOffset and never re-parse or remount on later ticks — zero full-document remarkParse per tick and zero per-character spans.",
  "demo.docsD.streamdown.behInlineClose":
    "Open text tails pass softCloseInlineTail(view.markdown) before MemoMarkdownBlock: it tracks ** bold, ~~ strike and backtick code delimiter runs (skipping escapes) to soft-close unbalanced inline delimiters in the VIEW ONLY, leaving content source untouched. Settled blocks render raw exactly.",
  "demo.docsD.streamdown.behOpenTail":
    "openTailView (replaces legacy holdBackTail line-cutting on production streams — nothing already received is hidden): an unclosed ``` or ~~~ fence renders beforeMarkdown prose plus a plain CodeCard (highlight={false}, lang from parseLang or 'text') with code body streamed from the first character and one trailing newline dropped for stable line box height; an unclosed $$ block shows quiet mono raw source until close (then KaTeX runs once); an unclosed [label](partial-url on the last line keeps label text and prior lines visible, hiding only the partial URL.",
  "demo.docsD.streamdown.behReveal":
    "useStreamReveal initial state is useState(() => text.length): first mount paints the received prefix immediately, then only subsequent prefix growth (delta > 0) enqueues { n, t: performance.now() } chunks. Background/hidden tabs flush straight to target so timer throttling never causes a slow-motion catch-up replay.",
  "demo.docsD.streamdown.exOpenTitle": "Open streaming tail with soft-closed bold and single caret",
  "demo.docsD.streamdown.exOpenWhy":
    "The tail has an intentionally unclosed ** bold span. softCloseInlineTail closes it only in the view while source stays untouched, and the active prose tail carries zj-streaming-tail so CSS draws one breathing accent caret via ::after.",
  "demo.docsD.streamdown.exSettledTitle": "Settled Streamdown answer flushes verbatim without caret",
  "demo.docsD.streamdown.exSettledWhy":
    "With settled=true, useStreamReveal bypasses jitter buffering, fullyCaughtUp is true immediately and StreamingBlocks hides the caret. Streamdown always enables emphasis normalize internally.",
  "demo.docsD.streamdown.inhStandalone":
    "StreamdownProps omits normalize and does NOT accept Markdown's htmlMode, lightbox, codeWrap, labels or streamChars props (TypeScript excess-property errors). className merges on the outer StreamingBlocks <div className={className}> container (not per-block prose wrappers); no DOM rest spread.",
  "demo.docsD.streamdown.propComponents":
    "Custom tag component overrides passed down to each memoized Markdown block and open-tail views (Record<string, (props: Record<string, unknown>) => ReactNode>). Also decides open-fence custom code handling (components?.code or components?.pre).",
  "demo.docsD.streamdown.propContent":
    "Already-received wire markdown prefix (NOT a React child). StreamingMarkdown slices/reveals this string; only prefix-appending deltas smooth — non-prefix replacement or shorter text resets immediately to full verbatim text.",
  "demo.docsD.streamdown.propSettled":
    "Host completion signal (default false in StreamingMarkdown destructuring). Only produces exact final reconciliation once revealed prefix catches up (fullyCaughtUp = settled && smooth === content).",
  "demo.docsD.streamdown.propSmoothing":
    "Reveal pacing preset SmoothPreset ('balanced' default / 'silky' / 'realtime'). Ignored (verbatim full text) whenever settled is true, preset is 'realtime', MotionProvider disables motion or prefers-reduced-motion matches.",
  "demo.docsD.streamdown.relCitation":
    "Inline source/citation chips when host components maps citation links or host citation renderers.",
  "demo.docsD.streamdown.relEngine":
    "The underlying engine lab where StreamingMarkdown and StreamingBlocks can be driven directly with smoothing presets and raw block views.",
  "demo.docsD.streamdown.relIslands":
    "CodeCard, MermaidBlock and other block islands used inside completed frozen blocks and fallback shells.",
  "demo.docsD.streamdown.relMarkdown":
    "Settled document Markdown renderer with full editorial HTML policy, lightbox and labels options.",
  "demo.docsD.streamdown.typeSmooth":
    "SmoothPreset is exported from @hezhijie0327/zjdesign/markdown ('realtime' | 'balanced' | 'silky'); StreamdownProps itself is exported as Omit<StreamingMarkdownProps, 'normalize'>.",
  "demo.docsD.streamdown.varBalanced":
    "Default smoothing='balanced': continuous fractional-character rate with carry over an 80ms target window and a 120ms hard lag ceiling that accelerates older chunks before they cross the cap.",
  "demo.docsD.streamdown.varRealtime":
    "smoothing='realtime' disables jitter buffering (enabled=false in useStreamReveal): the wire prefix renders verbatim every tick with 0ms reveal lag.",
  "demo.docsD.streamdown.varSettled":
    "settled={true} tells the pipeline the host stream finished: useStreamReveal bypasses jitter buffering and returns verbatim content immediately, fullyCaughtUp becomes true once smooth === content, caret hides and exact remark block splitting reconciles.",
  "demo.docsD.streamdown.varSilky":
    "smoothing='silky' slows baseline release over a 96ms target window for softer visual bursts while keeping the same 120ms maxLagMs deadline guarantee.",
  "demo.docsD.streamdown.when":
    "Streamdown is the family's named AI streaming markdown preset: StreamdownProps = Omit<StreamingMarkdownProps, 'normalize'> and Streamdown simply renders <StreamingMarkdown {...props} normalize /> — emphasis normalization is always on. Use it for live LLM answers, reasoning prose or tool summaries where tokens arrive in bursts and must not stutter, re-parse closed blocks or hide code until a fence closes. Use Markdown for settled static documents and MarkdownTables/HTML allow-list editorial pages.",
  "demo.docsD.table.behCapsule":
    "The copy capsule sits on the NON-scrolling outer wrapper (absolute end-2 top-2 z-10) so horizontal scrolling never moves it away. COPY_BUTTON_IDLE hides it by opacity-0 pointer-events-none until group-hover/table, group-focus-within/table or focus-visible — and forces it visible/reachable under [@media(pointer:coarse)] so touch devices never lose copy access.",
  "demo.docsD.table.behCopyLazy":
    "CopyButton value is a getter function evaluated on click: tries hastTableToMarkdown(nodeRef.current) first (pure HAST serialization: header from first thead tr, extra thead rows + body/tfoot rows, or first tr containing th in tbody fallback) and falls back to domTableToMarkdown(tableRef.current) when node is absent/not HAST table. Nothing is serialized until the user copies.",
  "demo.docsD.table.behEdgeCue":
    "Wide tables scroll inside MD.tableWrap (overflow-x auto with thin scrollbar token colors) instead of widening the page — never wrap reading tables in page-wide overflow. An alpha-only mask-image linear-gradient (18px fade from transparent to black, direction-aware for RTL) applies ONLY on sides where hidden overflow exceeds 4px (start = scrollLeft offset > 4, end = maxOffset - offset > 4), updates data-edge-cue='start' | 'end' | 'both', and measures via ResizeObserver on wrapper + table and onScroll. Zero overlay element or glass is painted over reading cells.",
  "demo.docsD.table.behEscape":
    "Cell serializer preserves inline markdown (**bold**, *em*, ~~del~~, [text](href), ![alt](src), <br>) and encodes inline code with a backtick run one longer than the longest backtick run inside (padding with spaces when content starts/ends with `), then escapes every '|' as '\\|' and converts newlines to '<br>'. Columns pad missing cells so ragged rows stay rectangular.",
  "demo.docsD.table.exMdLabelsTitle": "Automatic MarkdownTable via Markdown labels",
  "demo.docsD.table.exMdLabelsWhy":
    "Normal hosts never render MarkdownTable manually: pass labels on Markdown and GFM tables automatically receive the MarkdownTable shell, edge cues and copy capsule.",
  "demo.docsD.table.exStandaloneTitle": "Standalone MarkdownTable shell with row children",
  "demo.docsD.table.exStandaloneWhy":
    "MarkdownTable wraps thead/tbody children inside its own <table> and copy label overrides. With node omitted, the lazy copy getter falls back to serializing the rendered DOM table.",
  "demo.docsD.table.inhStandalone":
    "MarkdownTableProps is standalone. className merges onto the inner <table> via cn(MD.table, className) (not the outer group/table wrapper), style goes onto <table style={style}>, and extra props are not spread. The outer wrapper is <div className='group/table relative'> followed by CopyButton and the MD.tableWrap scroll div.",
  "demo.docsD.table.propChildren":
    "Rendered table row sections (<thead>, <tbody>, <tr> elements from react-markdown or hand-written in standalone use) placed inside MarkdownTable's own <table>. Do NOT pass an outer <table> element as children — that would nest a table inside a table.",
  "demo.docsD.table.propLabels":
    "MarkdownTableLabels ({ copyTable?: string; copied?: string }) forwarded to CopyButton as label and copiedLabel; undefined uses t('copy.markdown') and t('copy.copied') from useZjT().",
  "demo.docsD.table.propNode":
    "HAST table element handed down by react-markdown (Markdown's buildFamilyMap maps table with passNode enabled by react-markdown). Stored in nodeRef.current (always fresh on latest render) and read lazily on copy click by hastTableToMarkdown.",
  "demo.docsD.table.relComparison":
    "Purpose-built side-by-side comparison table surface for product/plan feature matrices.",
  "demo.docsD.table.relDataTable":
    "Interactive data table element/component for app data grids, sorting and structured rows rather than prose-embedded GFM tables.",
  "demo.docsD.table.relMarkdown":
    "Renderer that maps GFM and allowed raw HTML tables to MarkdownTable with primitive-label memoization.",
  "demo.docsD.table.relProse":
    "Editorial HTML styling wrapper when tables are already plain HTML rather than markdown or HAST tables.",
  "demo.docsD.table.varExtensions":
    "Also on this page via EDITORIAL_REMARK_TAIL: remarkEmoji (:smile: shortcodes), remarkDeflist (term / : description lists), remarkMark (==highlight==) and remarkCallouts, plus remarkGfm with singleTilde: false (~~strike~~ needs double tilde so single ~ stays literal).",
  "demo.docsD.table.varGfm":
    "GFM alignment colons (:--- left, :---: center, ---: right) become th/td text-align/align styles read back by the serializer into matching divider colons; escape literal pipes inside cells as \\| so row splitting stays intact.",
  "demo.docsD.table.varLabels":
    "labels={{ copyTable, copied }} overrides idle and post-copy feedback strings on the MarkdownTable copy capsule; both are optional and default to package i18n.",
  "demo.docsD.table.varRawHtml":
    "Under htmlMode='allow' raw HTML <table> with colspan/rowspan renders through rehypeRawAllow AND still hits the table mapping (MarkdownTable shell); colSpan forwards on td through {...rest} because th/td mapping drops only node/children/className. Under default htmlMode='escape' a flow-level <table> block becomes a plain visible code block instead.",
  "demo.docsD.table.when":
    "This component-role page shows Markdown's table and block extension pipeline (GFM aligned tables, escaped pipes, raw HTML colspan tables, hr, emoji shortcodes and definition lists) through <Markdown>, which maps every GFM/raw <table> to the MarkdownTable component. Use MarkdownTable directly only when building a custom react-markdown mapping or standalone table shell; normally render <Markdown labels={...}> and customize table behavior via Markdown props. MarkdownTable handles the horizontal scroll frame, edge masks and copy-as-markdown capsule.",
  "demo.docsD.tag.behCollapse":
    "Internal collapsed state (starts false — TagGraphCard does NOT accept a collapsed prop) toggled by the header IconButton (`aria-controls={graphRegionId}`, `expanded={!collapsed}`). Content sits inside `<Collapse id={graphRegionId} open={!collapsed} unmountAfterHide={false}>`: unmountAfterHide=false keeps the `<canvas>` mounted so node positions and user pan/zoom survive folding, and simulation loop parks when collapsed without teardown.",
  "demo.docsD.tag.behFocusMissing":
    "focusNode(tag) looks up the tag in simRef nodes: if found it wakes simulation and centers viewRef pan on that node (`zoom = Math.max(currentZoom, 0.9)`, panX = cw/2 - node.x*zoom); even when tag is NOT in the current snapshot (outside coTagGraph's top-40 nodes so node undefined), it still updates selection and calls onSelectTag(tag) so host filter applies anyway.",
  "demo.docsD.tag.behNeighbors":
    "When selected tag is non-null, panel shows tag label (`dir='auto'` for bidi script safety) + clear IconButton (`onSelectTag(null)`) and, if incident edges exist, neighbor buttons filtered to edges touching selected and sliced to the FIRST 8 (`slice(0, 8)`) with CHIP_OUTLINE + CHIP_OUTLINE_IDLE skin; clicking a neighbor calls onSelectTag(neighbor).",
  "demo.docsD.tag.behReduced":
    "Motion contract: under prefers-reduced-motion or MotionProvider enabled={false} (`!motionAllowed`) the simulation computes a pre-settled layout drawn ONCE as a static canvas frame — no live force ticks and no continuous requestAnimationFrame loop; external activeTag/query updates trigger a single redraw without starting an animation loop.",
  "demo.docsD.tag.behSeed":
    "Simulation uses a deterministic mulberry32 seeded PRNG (`mulberry32` function at bottom of TagGraphCard.tsx) so initial node positions seed identically per layout pass instead of Math.random jitter. Canvas hit-testing, drag pinning (`node.pinned`), wheel zoom and pan run through native pointer/wheel listeners on the canvas (`touch-none` prevents browser touch scrolling interference on the canvas).",
  "demo.docsD.tag.exFilterTitle": "Controlled filter with external focusTag handover",
  "demo.docsD.tag.exFilterWhy":
    "activeTag starts on 'tokens' showing neighbor chips immediately; Focus paper node sets focusTag and onFocusConsumed clears it back to null after camera focus, while useMemo keeps graph reference stable across state renders.",
  "demo.docsD.tag.exStatesTitle": "graph null (loading), empty nodes and error precedence",
  "demo.docsD.tag.exStatesWhy":
    "Three labeled sections compare skeleton rows for graph={null}, EmptyState for nodes=[], and error winning over graph={null} when error is true — none of these states mounts a canvas.",
  "demo.docsD.tag.inhStandalone":
    "TagGraphCardProps is standalone: NO className prop exists on TagGraphCardProps — root is `<section aria-label={title ?? t('taggraph.title')}>` with internal layout classes only. Wrap in an outer layout div if you need margins, width or max-w constraints.",
  "demo.docsD.tag.matChips":
    "Neighbor chips reuse CHIP_OUTLINE + CHIP_OUTLINE_IDLE on Button variant='bare' so they match the outline chip language used across tag filter bars.",
  "demo.docsD.tag.matFrag":
    "CARD, CHIP_OUTLINE, CHIP_OUTLINE_IDLE and EYEBROW are the four style fragments imported directly by TagGraphCard.tsx from @hezhijie0327/zjdesign/styles.",
  "demo.docsD.tag.matSummary":
    "TagGraphCard layers paper card + canvas ground cleanly: section eyebrow header (EYEBROW mono muted) above a CARD (`bg-surface paper-optics`) shell wrapping a `bg-surface` rounded-field canvas ground — flat matte paper surfaces, never glass behind nodes. Co-occurrence links and node fills read theme tokens at canvas-tuned alphas so light/dark/black tiers all stay legible.",
  "demo.docsD.tag.propActiveTag":
    "Controlled active tag string or null (default null in destructuring). Displayed as `selected = activeTag` in the selection panel below canvas when truthy.",
  "demo.docsD.tag.propError":
    "Error flag (default false) overriding null/empty/graph states to render the error EmptyState line t('taggraph.error').",
  "demo.docsD.tag.propFocusTag":
    "External handover tag (default null). Non-null focusTag runs two effects: one immediately calls setCollapsed(false) so the graph surfaces even if folded by the reader; a second effect (when focusTag && graph) sets a 0ms timeout (cleared on cleanup) to run focusNode(focusTag) after the simulation layout effect has initialized nodes, then calls onFocusConsumed?.(). Host MUST clear focusTag in onFocusConsumed.",
  "demo.docsD.tag.propGraph":
    "TagGraph (`{ nodes: TagGraphNode[]; edges: TagGraphEdge[] }`) or null for loading state. Expected node tags referenced by edges (a, b) should exist in nodes — simulation union-find/edge pass checks `parent.has(edge.a)`/`parent.has(edge.b)` and skips unknown edge endpoints. Node/edge arrays are inputs to deterministic simulation.",
  "demo.docsD.tag.propOnSelectTag":
    "Required `(tag: string | null) => void` callback. Fired with toggled tag or null from canvas hit-testing, neighbor chip clicks, clear button (onSelectTag(null)) and focusTag handover (focusNode calls onSelectTag(tag)). Pass a stable useCallback reference to avoid focusNode identity churn.",
  "demo.docsD.tag.propQuery":
    "Search filter string from host (default '' in destructuring): effect stores `query.trim().toLowerCase()` in queryRef and wakes redraw so matching tags stay lit while non-matching dim — it does NOT hide nodes from layout.",
  "demo.docsD.tag.propTitle":
    "Eyebrow heading text in `<p className={cn(EYEBROW, 'min-w-0 truncate')}>` (defaults to package catalog t('taggraph.title')) and root `<section aria-label={title ?? t('taggraph.title')}>` label. When graph is non-null a muted stats span `· tags/links counts` (t('taggraph.stats')) appends beside it.",
  "demo.docsD.tag.relInput":
    "Pair with a search Input in host state wired to TagGraphCard's `query` prop for lit-tag filtering (as this page's Playground does).",
  "demo.docsD.tag.relResultsFlow":
    "Results filter/list integration patterns when combining tag selection with result filtering.",
  "demo.docsD.tag.relTag": "Tag primitive for listing the underlying tags alongside the graph lens.",
  "demo.docsD.tag.varError":
    "error={true} takes precedence over graph states (checked before !graph and empty nodes) and renders `<EmptyState bare className='px-4' line={t('taggraph.error')} />` centered inside the shared h-[240px] sm:h-[300px] stage box — even when graph is null or non-null.",
  "demo.docsD.tag.varFilter":
    "activeTag is the host-controlled active tag filter (default null): clicking canvas nodes or neighbor chips calls onSelectTag, and clicking an already-selected tag toggles back to null (deselect). External activeTag changes sync internal ref and redraw WITHOUT calling onSelectTag again.",
  "demo.docsD.tag.varGraphData":
    "graph prop takes TagGraph | null: `graph={null}` means LOADING (skeleton bars centered inside the stage box), `{ nodes: [], edges: [] }` means EMPTY (EmptyState with Network icon and empty copy centered in the stage box), and non-empty nodes mounts the canvas network. All four states share the identical p-3 + h-[240px] sm:h-[300px] stage + hint-line track so card outer height never jumps when data lands.",
  "demo.docsD.tag.varHandover":
    "focusTag hands a tag over from elsewhere in the host (like an inspector's tag chip): expands the card if collapsed, centers camera on the node once layout initializes and calls onFocusConsumed so host can clear focusTag.",
  "demo.docsD.tag.when":
    "TagGraphCard is the GraphRAG / co-occurrence tag lens: a canvas force-directed network of concept tags sized by use count, paired with an active-tag filter chip/neighbor panel. Use it to explore tag relationships in tagged datasets (memories, threads, research notes) and filter a parent list via onSelectTag. Build graph data client-side from tagged rows with coTagGraph(rows) (top 40 tags by use count, edges weighted by shared rows) or pass server-aggregated TagGraph data.",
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
  "demo.docsD.tile.behButtonA11y":
    "Root is Button atom variant='bare' with `aria-label={label}` and `aria-pressed={selected}` — image alt inside button may or may not be announced alongside aria-label depending on SR, since explicit aria-label on button wins accessible-name computation for the button itself.",
  "demo.docsD.tile.behSquare":
    "Square geometry is enforced at BOTH levels: Button has `aspect-square w-full` and Image failure fallback uses `fallbackClassName='aspect-square w-full'` with `MEDIA_FAILED` — broken thumbnails never stretch into rectangles and ring-1/ring-2 outlines stay consistent.",
  "demo.docsD.tile.exPickerTitle": "Multi-select media picker grid (toggle selection with onClick)",
  "demo.docsD.tile.exPickerWhy":
    "Host owns selected id array; MediaTile reflects membership via selected + aria-pressed. One video tile uses default Film badge while another kind='video' tile passes custom badge (HD pill) replacing the Film icon.",
  "demo.docsD.tile.exSelectedOmitTitle": "selected={false} explicit aria-pressed vs omitted selected",
  "demo.docsD.tile.exSelectedOmitWhy":
    "Left tile passes selected={false} so Button renders aria-pressed='false' (announced as toggle button); right tile omits selected so aria-pressed is not set at all.",
  "demo.docsD.tile.inhStandalone":
    "MediaTileProps is standalone: className merges on Button root after `group relative block aspect-square w-full overflow-hidden rounded-lg bg-surface-2 transition-all` and ring classes (cn tailwind-merge resolves custom ring/rounded overrides). Button variant fixed 'bare'.",
  "demo.docsD.tile.matNote":
    "MediaTile surface is `bg-surface-2` rounded-lg (rounded-lg rather than rounded-card — compact media grid tile geometry) with neutral ring hairline and accent-strong selection ring (`ring-2 ring-accent-strong`). It intentionally does NOT use glass; over-media custom badges should bring their own opaque/paper backing if placed on bright photos.",
  "demo.docsD.tile.propAlt":
    "Required image alt text passed to inner Image atom (Image carries alt onto failed tile aria-label too).",
  "demo.docsD.tile.propKind":
    "'image' (default) or 'video' — controls ONLY the default corner badge (does NOT render `<video>` element itself! MediaTile always renders a still `<Image>` thumbnail — it is a static cover button, never an inline video player!).",
  "demo.docsD.tile.propLabel":
    "Required caller-localized accessible button label (`aria-label` on Button, e.g. 'photo 3 of 12' or file name) — distinct from alt (button label names the ACTION control).",
  "demo.docsD.tile.propOnClick":
    "Optional () => void click handler on the bare Button (state lives entirely in host via selected). Keyboard Enter/Space works natively because root IS a real Button.",
  "demo.docsD.tile.propSrc":
    "Required thumbnail URL string (`src` doc: caller picks size — pass pre-sized thumbnail URLs from your media service rather than multi-megapixel originals for 4-column grids). Loaded inside Image atom with `object-cover` and built-in failure fallback (`fallback={<ImageOff className='size-6'>}` `fallbackClassName='aspect-square w-full'`) so dead tiles keep square shape.",
  "demo.docsD.tile.relFailedImg": "Image failure behavior shared by MediaTile's internal Image atom.",
  "demo.docsD.tile.relImageGrid": "Image results grid surface pairing MediaTile-style thumbnails with lightbox.",
  "demo.docsD.tile.relLightbox":
    "Lightbox viewer opened when clicking a gallery tile (compose in host onClick when opening preview rather than selecting).",
  "demo.docsD.tile.relProgImage": "Progressive thumbnail-to-full image for higher-fidelity single tiles or lightboxes.",
  "demo.docsD.tile.varBadge":
    "`badge` REPLACES default badge completely (`badge ?? (kind === 'video' ? <Film .../> : null)`) and is rendered AS-IS without positioning wrapper — caller positions the custom node itself (use absolute classes like absolute right-2 bottom-2 inside the relative tile).",
  "demo.docsD.tile.varImage":
    "kind='image' (default) renders no default corner badge — clean photo tile unless `badge` is supplied.",
  "demo.docsD.tile.varSelected":
    "`selected` drives ring (`ring-2 ring-accent-strong` vs `ring-1 ring-line group-hover:ring-ink-3/50`) and passes `aria-pressed={selected}` to Button. Omitting `selected` (undefined) omits aria-pressed attribute; pass boolean false explicitly for a toggle button that starts unpressed.",
  "demo.docsD.tile.varVideo":
    "kind='video' renders default `<Film aria-hidden='true' className='absolute right-2 bottom-2 size-4 text-ink-2' />` badge at bottom-right when `badge` is NOT supplied.",
  "demo.docsD.tile.when":
    "MediaTile is a square picker tile for selectable media grids (image/video picker grids, gallery multi-select): a bare `Button` aspect-square surface containing an Image cover, optional selection ring (`ring-2 ring-accent-strong` when selected, `ring-1 ring-line` resting), and one corner badge slot (default Film icon for kind='video'). It carries `aria-label={label}` and `aria-pressed={selected}` for picker toggle semantics.",
  "demo.docsD.toc.behExtract":
    "extractToc(markdown, maxDepth: 2 | 3 = 3) lives in @hezhijie0327/zjdesign/markdown (NOT in layout): it scans lines skipping fenced blocks (``` or ~~~ toggled by fence marker lines), matches ATX # lines, strips backticks from heading text, slugs via createHeadingSlugger() (same github-slugger origin as rehypeHeadingIds so body anchors and TOC ids never drift), and keeps only level 2 or 3 (and level <= maxDepth).",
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
    "The TOC rail is quiet reading chrome on paper — a 1px left rule (border-l border-line) with ink-3 muted links that pick up an accent left border and text-accent on the active item, never a boxed card or glass panel. The collapse FAB is the only glass piece (floating chrome over content).",
  "demo.docsD.toc.propItems":
    "Outline items array ({ id, text, depth }[] where depth is strictly 2 | 3). If items.length === 0 the component returns null immediately — zero empty nav chrome rendered.",
  "demo.docsD.toc.propLabel":
    "Accessible nav label, rail eyebrow and FAB label. Omit to use package catalog default ('On this page' in English). Always pass host-localized copy when app UI language differs from package catalog default.",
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
    "variant='collapse' renders a fixed bottom-end floating trigger (fixed end-6 z-40 with FAB_STACK.aboveBottom positioned above BackToTop) — a Tooltip-wrapped glass IconButton (variant='glass', size-10 rounded-full) that toggles a Popover (role='dialog', side='top', align='end') holding the same list, closing the Popover on link click. Outer nav carries print-hide.",
  "demo.docsD.toc.varExtract":
    "The demo pairs extractToc(DEMO_BODY, 2) (maxDepth=2 keeps only ## headings) with extractToc default (maxDepth=3 keeps ## and ###). Call extractToc(markdown, 3) for two-level outlines.",
  "demo.docsD.toc.varLabel":
    "label is optional string; omitted falls back to package i18n catalog t('toc.label') (used as nav aria-label, rail eyebrow text and Tooltip/FAB accessible label).",
  "demo.docsD.toc.varRail":
    "Default variant='rail' renders <nav className='py-2 ...'> with an EYEBROW heading and a border-l border-line list: depth 2 links use pl-4, depth 3 links indent to pl-7, active link gets border-accent font-medium text-accent and aria-current='location'. No internal sticky or overflow-y scroll container.",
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
  "demo.docsD.tooltip.behA11y":
    "Escape closes open tooltip only when `open` is true and `!event.defaultPrevented` (cooperates with inner overlays whose Escape already handled the event — though bubble itself is pointer-events-none so inner overlays usually live on trigger). Bubble carries `role='tooltip'` with `id` and `pointer-events-none`, never traps focus and never receives hover itself. While closed, trigger's aria-describedby reverts to its original value (no dangling id pointing to an unmounted tooltip!).",
  "demo.docsD.tooltip.behClamp":
    "Position measured via getBoundingClientRect on wrapper and offsetWidth/offsetHeight on tip; initial style `{ visibility: 'hidden' }` prevents a wrong-position flash before measurement, then sets integer left/top with `visibility: 'visible'` after clamping horizontally via clampViewportX(left, tipW, FLOAT_MARGIN) and vertically within [FLOAT_MARGIN, innerHeight - FLOAT_MARGIN - tipH].",
  "demo.docsD.tooltip.behIntent":
    "Timing, ARIA unlink and exit: enter() clears the pending timer in its single timer ref and starts a 180ms timeout before setOpen(true), so quick pass-overs never flash the bubble. leave() clears that timer and calls setOpen(false) immediately. Because show = Boolean(always || open) and describedBy is computed from show (not from useExitPresence's render flag), the trigger's aria-describedby unlinks IMMEDIATELY when open becomes false (restoring childDescribedBy or omitting it), before the bubble leaves the DOM. useExitPresence(show) with default window DUR.fast (150ms) only delays bubble unmount: while closing, the bubble still renders with inert and animate-glass-out but is no longer referenced by aria-describedby. When motion is not allowed (prefers-reduced-motion or MotionProvider enabled={false}, read via useMotionAllowed inside useExitPresence) the exit timer is skipped and the bubble unmounts immediately.",
  "demo.docsD.tooltip.exPreserveTitle": "Rich content node and existing aria-describedby preservation",
  "demo.docsD.tooltip.exPreserveWhy":
    "Trigger has aria-describedby='doc-tip-existing' pointing to a real sr-only note. When Tooltip opens it APPENDS tooltip id instead of clobbering the existing description reference, and content renders a ReactNode with inline formatting.",
  "demo.docsD.tooltip.exSidesTitle": "Four placement sides with hover/focus intent (closed until interaction)",
  "demo.docsD.tooltip.exSidesWhy":
    "Examples intentionally omit `always` so no fixed-position bubble covers the page on mount. Hover or Tab-focus a button for 180ms to open; Escape closes immediately with exit fade.",
  "demo.docsD.tooltip.inhStandalone":
    "TooltipProps is standalone: className merges on the OUTER trigger wrapper `<span className={cn('relative inline-flex', className)}>` — NOT on the portaled tooltip bubble itself (bubble classes are fixed GLASS_STRONG + size/type utilities, no bubbleClassName prop exists!). No rest spread onto wrapper span (handlers onPointerEnter/Leave, onFocus/BlurCapture and onKeyDown are internal — do not try to override them via props).",
  "demo.docsD.tooltip.matFrag":
    "GLASS_STRONG is imported directly by Tooltip.tsx from src/styles/fragments.ts and exported from @hezhijie0327/zjdesign/styles. Bubble base skin is fixed (`pointer-events-none fixed z-90 w-max max-w-64 rounded-field px-2.5 py-1.5 text-xs`).",
  "demo.docsD.tooltip.matMotion":
    "Entry/exit animations are `animate-glass-in` / `animate-glass-out` with per-side origin (`ORIGIN[side]`) and `--glass-in-x`/`--glass-in-y` custom vars (±0.25rem directional glide, not scale bounce). Under data-motion='off' or reduced motion CSS gates suppress animation while glass material layers stay painted.",
  "demo.docsD.tooltip.matSummary":
    "Tooltip uses GLASS_STRONG (strong glass: glass-optics + bg-glass-strong + backdrop-blur-glass backdrop-saturate-125 shadow-glass) — a textbook floating chrome material above content. It is NOT paper because a tooltip floats over unrelated content without reading prose, and never uses ink-stamp or card lift.",
  "demo.docsD.tooltip.propAlways":
    "Optional boolean (`Boolean(always || open)` determines `show`) forcing visible state regardless of hover/focus. Defaults undefined/false. Do not leave always={true} on interactive production controls without host toggle.",
  "demo.docsD.tooltip.propChildren":
    "Trigger ReactNode. If `isValidElement(children)` it cloneElements child merging `aria-describedby` (preserving child's own aria-describedby before Tooltip's id while open, restoring child's original aria-describedby when closed); otherwise wraps children in `<span className='inline-flex' aria-describedby={...}>`. Always pass a single focusable element so keyboard focus triggers tip.",
  "demo.docsD.tooltip.propContainer":
    "Portal container `HTMLElement | null` (default `document.body` via `container ?? document.body`). Pass a native modal `<dialog>` element to render tooltip inside top layer.",
  "demo.docsD.tooltip.propContent":
    "Tip body ReactNode (plain string or formatted nodes) rendered inside `<span role='tooltip' className='... text-xs leading-relaxed text-ink'>`. Keep text short: max width is max-w-64 (256px) and reading long prose inside pointer-events-none glass is discouraged.",
  "demo.docsD.tooltip.propSide":
    "'top' (default from destructuring side = 'top') / 'bottom' / 'left' / 'right' (TooltipSide union). Note placement is computed in useLayoutEffect once per open/side change without continuous flip/re-position on window resize or scroll (position is viewport fixed coordinates captured when opening).",
  "demo.docsD.tooltip.relButton":
    "Buttons wrapping inside Tooltip trigger — prefer single Button element as direct child so cloneElement can attach aria-describedby cleanly.",
  "demo.docsD.tooltip.relIconButton":
    "The classic Tooltip pairing: icon-only action buttons always need label for accessible name and Tooltip for sighted hover hint.",
  "demo.docsD.tooltip.relPopover":
    "Use Popover for floating panels containing buttons, links or form fields that users need to click or tab into.",
  "demo.docsD.tooltip.varAlways":
    "`always` forces bubble visible without hover/focus (`show = Boolean(always || open)`), mainly for static illustration/testing. Note Escape handler checks state `open` not `show`, so Escape does not override host-controlled `always` — toggle `always` from host to hide.",
  "demo.docsD.tooltip.varContainer":
    "`container` overrides portal host (default document.body): pass an open native <dialog> element in the browser TOP LAYER so tooltip renders above a native modal dialog (body-portaled fixed z-90 can never paint above top layer).",
  "demo.docsD.tooltip.varSides":
    "side='top' (default) / 'bottom' / 'left' / 'right' places bubble at 8px offset from trigger with matching transform origin (origin-bottom for top, origin-top for bottom, etc.) and directional --glass-in-x/y entry nudge.",
  "demo.docsD.tooltip.when":
    "Use Tooltip for short supplementary hints on hover and keyboard focus (icon-only button explanations, truncated label expansion, unfamiliar controls). It portals a strong-glass role='tooltip' bubble to document.body (or `container`) with 180ms intent delay, viewport clamping and `aria-describedby` linking. Do NOT use Tooltip for interactive content, forms or rich cards — use Popover (or Dropdown) when the floating surface itself must receive clicks/focus.",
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
  "demo.docsD.video.behControls":
    "Native `controls` attribute is intentionally NOT set on `<video>`: play/pause is driven by the center Button and bottom transport strip (Slider seek min 0 max duration-or-1 step 0.1, formatClock readout), with `<track kind='captions' />` empty track element satisfying media track hygiene. Playback state syncs from video play/pause/ended events (ended triggers onPause setting playing=false).",
  "demo.docsD.video.behFsModes":
    "useMediaFullscreen tracks nativeFs (`fullscreenchange` event checks document.fullscreenElement === root element) and pseudoFs separately (`fullscreen = nativeFs || pseudoFs`): requestFullscreen success sets nativeFs and clears pseudoFs, rejection sets pseudoFs(true), and when native fullscreen activates pseudoFs resets to false. Exit calls document.exitFullscreen().catch(noop) and clears pseudoFs.",
  "demo.docsD.video.behPseudoEscape":
    "Pseudo-fullscreen (no browser fullscreen session to swallow Escape) consumes Escape on window keydown CAPTURE phase with event.preventDefault() and event.stopPropagation() — so Escape exits pseudo-fullscreen cleanly without also closing an enclosing Modal/Drawer or navigating back.",
  "demo.docsD.video.exPosterTitle": "VideoPlayer with poster frame and descriptive play label",
  "demo.docsD.video.exPosterWhy":
    "poster sets the initial frame inside the black well and label names the full-stage play/pause button (query by role='button' and name). Auto-play is never attempted; transport bar and paper frame follow theme tokens.",
  "demo.docsD.video.inhStandalone":
    "VideoPlayerProps is standalone: className merges on the outer root frame div (`my-3 overflow-hidden rounded-card border border-line bg-surface p-1.5 shadow-card`, overridden by fullscreen fixed classes when in fullscreen). No native `<video>` props (muted, loop, playsInline) are accepted — VideoPlayer is deliberately opinionated basic transport; build custom players on <video> directly when you need loop/mute/PiP.",
  "demo.docsD.video.matConcentric":
    "Outer frame p-1.5 (6px = 0.375rem) pairs inner stage and `<video>` radius `rounded-[calc(var(--radius-card)-0.375rem)]` — exact concentric corner math like PolaroidCard.",
  "demo.docsD.video.matFrag":
    "TILE_CENTER_ACTION is imported from @hezhijie0327/zjdesign/styles for the over-media center action disc (one of the registered fixed-dark over-media exemptions).",
  "demo.docsD.video.matSummary":
    "VideoPlayer follows DESIGN.md media law precisely: outer frame is theme `bg-surface border-line text-ink` paper with p-1.5 hairline mat, bottom transport strip is solid recessed `bg-surface-2 rounded-field` paper, ONLY the inner picture well (`bg-black aspect-video`) stays fixed black in every palette (also in fullscreen), and center disc uses over-media TILE_CENTER_ACTION.",
  "demo.docsD.video.propLabel":
    "Required accessible label applied to the full-stage play/pause overlay Button's aria-label (NOT a caption on `<video>` itself — `<video>` has no native controls attribute). Pass a descriptive video name such as 'Flower bloom video' so screen readers announce a meaningful play button.",
  "demo.docsD.video.propOnError":
    "Optional `() => void` failure callback attached directly to `<video onError={onError}>` (React passes native SyntheticEvent to a 0-arg handler harmlessly); host decides fallback or error message because VideoPlayer has no built-in failed overlay branch.",
  "demo.docsD.video.propPoster":
    "Optional poster frame URL passed to `<video poster={poster}>` — shown before first frame loads, inside the concentric rounded bg-black well.",
  "demo.docsD.video.propSrc":
    "Required video source URL string bound to `<video src={src} preload='metadata'>` (always metadata preload, no autoPlay prop exists — playback is user-initiated via toggle).",
  "demo.docsD.video.relAudio": "Theme-following bar for audio-only tracks without a black picture well.",
  "demo.docsD.video.relEmbed":
    "Use MediaEmbed instead when `src` is an external provider embed page URL (YouTube/bilibili) rather than a direct video file.",
  "demo.docsD.video.relFullscreenIcon": "Maximize2/Minimize2 icon convention shared by VideoPlayer fullscreen toggle.",
  "demo.docsD.video.relMonitor":
    "MonitorFrame provides status/control/dock chrome around a video or canvas feed with aspect-ratio well fitting.",
  "demo.docsD.video.varCenterDisc":
    "Center overlay is an invisible full-stage `<Button variant='bare'>` carrying aria-label={label} and aria-pressed={playing}, painting a fixed-dark TILE_CENTER_ACTION disc in its center. When playing the disc hides (opacity-0) until group-hover/stage or group-focus-within/stage lights it back — picture stays unobscured while playing.",
  "demo.docsD.video.varFullscreen":
    "Fullscreen toggle button (Maximize2 / Minimize2 per registered icon map — never Maximize/Minimize) uses useMediaFullscreen: tries native Fullscreen API on the outer frame and falls back to a fixed CSS pseudo-fullscreen overlay if unavailable or rejected.",
  "demo.docsD.video.varPoster":
    "poster is optional first-frame image URL passed to `<video poster>`; omit to start on black well until first frame decodes. Pass `className` override like my-0 if stacking flush (default root carries my-3).",
  "demo.docsD.video.when":
    "Use VideoPlayer for local/self-hosted video files (mp4/webm URLs) where you want the family paper player chrome, big center play/pause disc, custom seek Slider and fullscreen control — instead of browser-default native controls. It follows theme tokens on its outer paper frame and transport strip while keeping ONLY the picture letterbox well fixed black (`bg-black`). For YouTube/bilibili embed URLs use MediaEmbed; for audio-only use AudioPlayer.",
  "demo.docsD.weather.behAria":
    "Header icon disc is aria-hidden and the default detail Droplets icon also carries aria-hidden — only semantic text (place, temperature, condition, dt label, dd value) is exposed to assistive tech. Each detail pair sits in its own `<div className='flex items-center gap-1.5'>` wrapping `<dt>` and `<dd>` inside the outer `<dl>` — valid HTML description-list grouping (div children of dl may wrap dt/dd pairs per HTML spec).",
  "demo.docsD.weather.behUnits":
    "temperature and detail.value are opaque ReactNodes: hosts own unit symbols, sign characters and rounding (pass formatted strings like '18°', '62%', '12 km/h' from your weather API mapper rather than raw numbers expecting formatting).",
  "demo.docsD.weather.exDefaultTitle": "Default Sun icon with no details row",
  "demo.docsD.weather.exDefaultWhy":
    "Omitting icon falls back to `<Sun />` and omitting details skips the `<dl>` block entirely, leaving the clean header-only weather card.",
  "demo.docsD.weather.exDetailsTitle": "Custom weather glyph with mixed detail icons",
  "demo.docsD.weather.exDetailsWhy":
    "Main icon sits in the accent-soft icon tile; first detail uses its explicit Wind icon while the second detail omits icon and gets the default Droplets glyph.",
  "demo.docsD.weather.inhStandalone":
    "WeatherCardProps is standalone: className merges on root `<article className={cn(CARD, 'relative overflow-hidden p-5', className)}>`; no rest spread or ref forwarding. Icons passed in `icon`/`details[].icon` sit inside aria-hidden containers so decorative SVGs need no extra labels.",
  "demo.docsD.weather.matFrag":
    "Fragments CARD, EYEBROW and ICON_TILE_SOFT come from @hezhijie0327/zjdesign/styles and are the exact imports of WeatherCard.tsx.",
  "demo.docsD.weather.matSummary":
    "WeatherCard is a matte passive snapshot on CARD (bg-surface paper-optics) with soft accent-tinted icon disc (ICON_TILE_SOFT: grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent) — quiet, readable at a glance and never glass or heavy gradient weather art.",
  "demo.docsD.weather.matType":
    "Typography hierarchy rides EYEBROW (place) -> font-serif text-5xl font-bold tabular-nums text-ink (temperature) -> font-serif text-base text-ink-2 (condition), with details separated by hairline border-t border-line/60.",
  "demo.docsD.weather.propCondition":
    "Condition text `<p className='mt-2.5 font-serif text-base text-ink-2'>` in upright serif (font-synthesis weight policy means CJK never faux-italicizes).",
  "demo.docsD.weather.propDetails":
    "Optional metric pairs `readonly { icon?: ReactNode; label: ReactNode; value: ReactNode }[]` rendered in `<dl>` where each entry has a leading icon (default `<Droplets className='size-3.5' aria-hidden>`), `<dt>` label (text-xs text-ink-3) and `<dd>` mono tabular value (`font-mono tabular-nums text-ink-2`).",
  "demo.docsD.weather.propIcon":
    "Main weather glyph node inside aria-hidden `<span className={cn(ICON_TILE_SOFT, 'size-12 [&>svg]:size-6')}>`: wrapper is aria-hidden so decorative glyph is ignored by screen readers while condition text states the weather in words. Default icon is `<Sun />` when omitted.",
  "demo.docsD.weather.propPlace":
    "Location line rendered in `<p className={cn(EYEBROW, 'truncate')}>` above temperature — small tracked muted eyebrow that ellipsizes on overflow.",
  "demo.docsD.weather.propTemperature":
    "Hero temperature figure `<p className='mt-2 font-serif text-5xl font-bold leading-none tracking-tight tabular-nums text-ink'>` rendered verbatim (pass '18°' or '18°C' — component never converts Kelvin/Celsius/Fahrenheit).",
  "demo.docsD.weather.relDetailsComp":
    "Descriptions component for structured weather forecast tables with more fields.",
  "demo.docsD.weather.relEvent": "Companion passive CARD scene card for scheduled context beside ambient weather.",
  "demo.docsD.weather.relIcon":
    "Lucide icon primitives and Text.Typography.Icon sizing when supplying custom weather glyphs.",
  "demo.docsD.weather.relStat":
    "Statistic / StatTile readouts when weather metrics should sit inside a dense metric grid rather than a dedicated scene card.",
  "demo.docsD.weather.varDefaultIcon":
    "icon omitted renders `<Sun />` inside the size-12 ICON_TILE_SOFT circle (`[&>svg]:size-6` scales the glyph automatically).",
  "demo.docsD.weather.varDetails":
    "details render only when details.length > 0 as a bordered-top `<dl>` flex-wrap row; each item defaults its icon to `<Droplets className='size-3.5'>` when detail.icon is omitted (even for non-humidity metrics — pass explicit icons for wind/UV!).",
  "demo.docsD.weather.varStatic":
    "Always static passive CARD (no hover lift, no interactive role): values are ReactNodes so localized strings like '62%' or '12 km/h' render verbatim.",
  "demo.docsD.weather.when":
    "WeatherCard is a compact ambient snapshot card (place eyebrow, large serif temperature, upright serif condition, optional detail metrics like humidity/wind) on a passive CARD surface. Use it in dashboards, travel/planning widgets or home automation panels where weather is read-only context. It is purely passive (no onClick, no temperature unit conversion): include '°' or '°C' in the temperature string yourself.",
} as const;
