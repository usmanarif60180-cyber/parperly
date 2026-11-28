export const privacyKey = "parperly-privacy-v1";
export const privacyEvent = "parperly-privacy-change";
export function historyEnabled(storage: Pick<Storage, "getItem">): boolean {
  try {
    const value = JSON.parse(storage.getItem(privacyKey) || "null");
    return value?.version === 1 && value?.history === true;
  } catch {
    return false;
  }
}
export function clearSavedData(storage: Storage, scope: "history" | "all") {
  const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i));
  for (const key of keys) {
    if (!key) continue;
    if (
      key.startsWith("paperly-history-") ||
      (scope === "all" &&
        (key.startsWith("paperly-workflows-") ||
          key === "parperly-signature" ||
          key === "paperly-language"))
    )
      storage.removeItem(key);
  }
}
