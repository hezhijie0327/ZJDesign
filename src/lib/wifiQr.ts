export type WifiQrPersonalEncryption = "WPA" | "WPA2/WPA3" | "WPA3" | "WEP" | "nopass";
export type WifiQrEnterpriseEncryption = "WPA2-EAP" | "WPA3-EAP" | "WPA3-EAP-192";
export type WifiQrEncryption = WifiQrPersonalEncryption | WifiQrEnterpriseEncryption;

export interface WifiQrOptions {
  ssid: string;
  password?: string;
  /** Encryption type (default: "WPA" when a password is given, else "nopass").
   *  All password-based personal networks emit `T:WPA`; WPA3-only modes are marked by the
   *  WPA3 `R:` transition-disable bitmap (`WPA3` → `R:1`, `WPA3-EAP`/`WPA3-EAP-192` → `R:4`).
   *  "*‑EAP" values also emit 802.1X enterprise fields. */
  encryption?: WifiQrEncryption;
  /** Hidden SSID flag (`H:true`) */
  hidden?: boolean;
  /** Extra WPA3 transition-disable bits (`R:` hex bitmap, WPA3 spec §8.1 / Table 6): 1 = WPA3-Personal
   *  only (SAE), 2 = SAE-PK only, 4 = WPA3-Enterprise, 8 = Wi-Fi Enhanced Open. OR'ed with the
   *  implicit bits from `encryption`, then emitted as uppercase hexadecimal (`R:8`, `R:F`). */
  transitionDisable?: number;
  /** SAE password identifier (`I:`, personal WPA-family networks only) */
  saePasswordIdentifier?: string;
  /** SAE-PK public key (`K:`, base64 DER SubjectPublicKeyInfo, personal WPA-family networks only) */
  saePkPublicKey?: string;
  /** 802.1X identity / username (enterprise only, `I:`) */
  identity?: string;
  /** Outer / anonymous identity (enterprise only, `A:`) */
  anonymousIdentity?: string;
  /** EAP method, e.g. "PEAP", "TTLS", "TLS" (enterprise only, `E:`) */
  eapMethod?: string;
  /** Phase 2 method, e.g. "MSCHAPV2" (enterprise only, `PH2:`) */
  phase2Method?: string;
  /** Optional RADIUS domain (`D:`) */
  domain?: string;
}

/** ZXing Wi-Fi QR string escaping: backslash first, then `; , : "` */
function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function isEnterprise(encryption: WifiQrEncryption): encryption is WifiQrEnterpriseEncryption {
  return encryption.endsWith("-EAP") || encryption === "WPA3-EAP-192";
}

function personalTField(encryption: WifiQrPersonalEncryption): string {
  // WPA3-Personal (SAE) and WPA2/WPA3 transition mode both use T:WPA in the WPA3
  // specification's URI format; scanners negotiate SAE from the network itself.
  if (encryption === "WEP" || encryption === "nopass") return encryption;
  return "WPA";
}

function encryptionTransitionDisable(encryption: WifiQrEncryption): number {
  if (encryption === "WPA3") return 1;
  if (encryption === "WPA3-EAP" || encryption === "WPA3-EAP-192") return 4;
  return 0;
}

/** Build a Wi-Fi QR payload (`WIFI:T:WPA;S:...;P:...;;`) for QRCode's `value`.
 *  Personal/open payloads follow the WPA3 spec §8 WIFI-qr ABNF (`T → R → S → H → I → P → K`):
 *  open networks omit `T:`, WPA3-only modes carry the `R:` hex transition-disable bitmap, and SAE
 *  fields are `I:` (password identifier) / `K:` (SAE-PK public key). WEP (`T:WEP`) and 802.1X
 *  enterprise fields (`T:WPA2-EAP`/`T:WPA3-EAP`, `E:`/`A:`/`I:`/`P:`/`PH2:`/`D:`) are ZXing
 *  extensions outside §8. Values use ZXing backslash escaping (the spec's §8 ABNF specifies
 *  percent-encoding instead; the two are not compatible for `; , : " \` and non-ASCII values).
 *  Note: native iOS/Android camera scanners generally do not auto-join enterprise networks from a
 *  QR code — certificate/192-bit suite requirements cannot be expressed in the payload. */
export function wifiQrValue({
  ssid,
  password = "",
  encryption,
  hidden = false,
  transitionDisable,
  saePasswordIdentifier,
  saePkPublicKey,
  identity,
  anonymousIdentity,
  eapMethod,
  phase2Method,
  domain,
}: WifiQrOptions): string {
  const mode = encryption ?? (password !== "" ? "WPA" : "nopass");
  const enterprise = isEnterprise(mode);
  const tField = enterprise ? (mode === "WPA2-EAP" ? "WPA2-EAP" : "WPA3-EAP") : personalTField(mode);
  const rBitmap = ((transitionDisable ?? 0) | encryptionTransitionDisable(mode)) & 0b1111;
  const fields: string[] = [];
  if (mode !== "nopass") fields.push(`T:${tField}`);
  if (rBitmap !== 0) fields.push(`R:${rBitmap.toString(16).toUpperCase()}`);
  fields.push(`S:${escapeWifiField(ssid)}`);
  if (hidden) fields.push("H:true");
  if (enterprise) {
    if (eapMethod) fields.push(`E:${escapeWifiField(eapMethod)}`);
    if (anonymousIdentity) fields.push(`A:${escapeWifiField(anonymousIdentity)}`);
    if (identity) fields.push(`I:${escapeWifiField(identity)}`);
    if (password !== "") fields.push(`P:${escapeWifiField(password)}`);
    if (phase2Method) fields.push(`PH2:${escapeWifiField(phase2Method)}`);
    if (domain) fields.push(`D:${escapeWifiField(domain)}`);
  } else {
    const passwordBased = mode !== "WEP" && mode !== "nopass";
    if (passwordBased && saePasswordIdentifier) fields.push(`I:${escapeWifiField(saePasswordIdentifier)}`);
    if (mode !== "nopass" && password !== "") {
      fields.push(`P:${escapeWifiField(password)}`);
    }
    if (passwordBased && saePkPublicKey) fields.push(`K:${escapeWifiField(saePkPublicKey)}`);
  }
  return `WIFI:${fields.join(";")};;`;
}
