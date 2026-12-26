export type WifiQrPersonalEncryption = "WPA" | "WPA2/WPA3" | "WPA3" | "WEP" | "nopass";
export type WifiQrEnterpriseEncryption = "WPA2-EAP" | "WPA3-EAP" | "WPA3-EAP-192";
export type WifiQrEncryption = WifiQrPersonalEncryption | WifiQrEnterpriseEncryption;

export interface WifiQrOptions {
  ssid: string;
  password?: string;
  /** Encryption type (default: "WPA" when a password is given, else "nopass").
   *  "WPA3" / "WPA2/WPA3" still emit the spec-compliant `T:WPA` field (WPA3-Personal uses SAE,
   *  which scanners infer from the network); "*‑EAP" values emit 802.1X enterprise fields. */
  encryption?: WifiQrEncryption;
  /** Hidden SSID flag (`H:true`) */
  hidden?: boolean;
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

/** Build a ZXing-compatible Wi-Fi QR payload (`WIFI:T:WPA;S:...;P:...;;`) for QRCode's `value`.
 *  Supports open/WEP/WPA2/WPA3 personal networks and 802.1X enterprise (RADIUS) fields
 *  (`E:`/`A:`/`I:`/`P:`/`PH2:`/`D:`). Note: native iOS/Android camera scanners generally do not
 *  auto-join enterprise networks from a QR code — third-party scanner apps / profiles can parse
 *  these fields, and certificate/192-bit suite requirements cannot be expressed in the payload. */
export function wifiQrValue({
  ssid,
  password = "",
  encryption,
  hidden = false,
  identity,
  anonymousIdentity,
  eapMethod,
  phase2Method,
  domain,
}: WifiQrOptions): string {
  const mode = encryption ?? (password !== "" ? "WPA" : "nopass");
  const tField = isEnterprise(mode) ? (mode === "WPA2-EAP" ? "WPA2-EAP" : "WPA3-EAP") : personalTField(mode);
  const fields = [`T:${tField}`, `S:${escapeWifiField(ssid)}`];
  if (isEnterprise(mode)) {
    if (eapMethod) fields.push(`E:${escapeWifiField(eapMethod)}`);
    if (anonymousIdentity) fields.push(`A:${escapeWifiField(anonymousIdentity)}`);
    if (identity) fields.push(`I:${escapeWifiField(identity)}`);
    if (password !== "") fields.push(`P:${escapeWifiField(password)}`);
    if (phase2Method) fields.push(`PH2:${escapeWifiField(phase2Method)}`);
    if (domain) fields.push(`D:${escapeWifiField(domain)}`);
    if (hidden) fields.push("H:true");
  } else {
    if (mode !== "nopass" && password !== "") {
      fields.push(`P:${escapeWifiField(password)}`);
    }
    if (hidden) fields.push("H:true");
  }
  return `WIFI:${fields.join(";")};;`;
}
