export interface WifiQrOptions {
  ssid: string;
  password?: string;
  /** Encryption type (default: "WPA" when a password is given, else "nopass") */
  encryption?: "WPA" | "WEP" | "nopass";
  /** Hidden SSID flag (`H:true`) */
  hidden?: boolean;
}

/** ZXing Wi-Fi QR string escaping: backslash first, then `; , : "` */
function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

/** Build a ZXing-compatible Wi-Fi QR payload (`WIFI:T:WPA;S:...;P:...;;`) for QRCode's `value`. */
export function wifiQrValue({ ssid, password = "", encryption, hidden = false }: WifiQrOptions): string {
  const mode = encryption ?? (password !== "" ? "WPA" : "nopass");
  const fields = [`T:${mode}`, `S:${escapeWifiField(ssid)}`];
  if (mode !== "nopass" && password !== "") {
    fields.push(`P:${escapeWifiField(password)}`);
  }
  if (hidden) {
    fields.push("H:true");
  }
  return `WIFI:${fields.join(";")};;`;
}
