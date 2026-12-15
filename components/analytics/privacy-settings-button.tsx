"use client";

export function PrivacySettingsButton() {
  return <button className="privacy-settings-button" type="button" onClick={() => window.dispatchEvent(new Event("duotek:privacy-settings"))}>Privacy choices</button>;
}
