"use client";
import { useEffect, useState } from "react";
import {
  clearSavedData,
  historyEnabled,
  privacyEvent,
  privacyKey,
} from "../../../packages/privacy/storage";
export function PrivacySettings() {
  const [history, setHistory] = useState(false),
    [message, setMessage] = useState("");
  useEffect(() => {
    try {
      setHistory(historyEnabled(localStorage));
    } catch {}
  }, []);
  function save(enabled: boolean) {
    try {
      localStorage.setItem(
        privacyKey,
        JSON.stringify({ version: 1, history: enabled }),
      );
      if (!enabled) clearSavedData(localStorage, "history");
      setHistory(enabled);
      window.dispatchEvent(new Event(privacyEvent));
      setMessage(
        enabled
          ? "Local activity history enabled."
          : "Optional history disabled and previously saved activity removed.",
      );
    } catch {
      setMessage(
        "Browser storage is unavailable. Your choice could not be saved; new history stays off by default.",
      );
    }
  }
  return (
    <section className="account-card" aria-labelledby="privacy-settings-title">
      <h2 id="privacy-settings-title">Cookie & privacy settings</h2>
      <p>
        Optional activity history is off by default. Parperly does not enable
        advertising or analytics through these settings. Essential sign-in
        storage and choices you explicitly save are separate.
      </p>
      <label className="field">
        <span>
          <input
            type="checkbox"
            checked={history}
            onChange={(e) => setHistory(e.target.checked)}
          />{" "}
          Save activity history on this browser
        </span>
      </label>
      <p>
        History contains tool names, dates and output counts, not PDF contents
        or filenames. Disabling it removes saved activity for all accounts on
        this browser.
      </p>
      <div className="flex wrap">
        <button className="btn" onClick={() => save(false)}>
          Disable optional history
        </button>
        <button className="btn primary" onClick={() => save(history)}>
          Save privacy choice
        </button>
      </div>
      <h3>Remove saved local data</h3>
      <p>
        Remove saved workflows, reusable signature, language preference and
        activity history for this browser. This does not delete downloaded
        files, your Firebase account or your sign-in session.
      </p>
      <button
        className="btn"
        onClick={() => {
          if (
            !window.confirm(
              "Remove saved workflows, reusable signature, language preference and history from this browser? This cannot be undone.",
            )
          )
            return;
          try {
            clearSavedData(localStorage, "all");
            localStorage.setItem(
              privacyKey,
              JSON.stringify({ version: 1, history: false }),
            );
            setHistory(false);
            window.dispatchEvent(new Event(privacyEvent));
            setMessage(
              "Saved local data removed. Optional history is off. Reload other open tabs before continuing.",
            );
          } catch {
            setMessage(
              "Some browser data could not be removed. Use your browser's site-data settings.",
            );
          }
        }}
      >
        Remove saved local data
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
