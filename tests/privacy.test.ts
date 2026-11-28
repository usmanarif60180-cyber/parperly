import test from "node:test";
import assert from "node:assert/strict";
import {
  historyEnabled,
  clearSavedData,
  privacyKey,
} from "../packages/privacy/storage";
function memory(entries: Record<string, string> = {}) {
  const map = new Map(Object.entries(entries));
  return {
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    clear: () => map.clear(),
  } satisfies Storage;
}
test("history requires explicit valid opt-in and fails closed on blocked storage", () => {
  for (const v of [
    undefined,
    "bad",
    "{}",
    '{"version":1,"history":"true"}',
    '{"version":2,"history":true}',
  ]) {
    assert.equal(historyEnabled(memory(v ? { [privacyKey]: v } : {})), false);
  }
  assert.equal(
    historyEnabled(memory({ [privacyKey]: '{"version":1,"history":true}' })),
    true,
  );
  assert.equal(
    historyEnabled({
      getItem() {
        throw Error("blocked");
      },
    }),
    false,
  );
});
test("revoking history clears all local histories while preserving auth and explicit presets", () => {
  const s = memory({
    "paperly-history-guest": "[]",
    "paperly-history-user": "[]",
    "firebase:authUser": "private",
    "paperly-workflows-user": "[]",
    "parperly-signature": "data",
  });
  clearSavedData(s, "history");
  assert.equal(s.getItem("paperly-history-user"), null);
  assert.equal(s.getItem("paperly-history-guest"), null);
  assert.equal(s.getItem("firebase:authUser"), "private");
  assert.equal(s.getItem("parperly-signature"), "data");
  clearSavedData(s, "all");
  assert.equal(s.getItem("paperly-workflows-user"), null);
  assert.equal(s.getItem("parperly-signature"), null);
  assert.equal(s.getItem("firebase:authUser"), "private");
});
