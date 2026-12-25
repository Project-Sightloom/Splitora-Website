(() => {
  "use strict";

  const PROJECT_URL = "https://bycqdnhazwqjrxebarxc.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_wbSrzxyO5LW1Y_Zu8er5xw_l6muEyDN";
  const DELETE_URL = "https://project-sightloom.github.io/Splitora-Website/delete-account/";
  const form = document.querySelector("#deletion-link-form");
  const emailInput = document.querySelector("#deletion-email");
  const sendButton = document.querySelector("#send-deletion-link");
  const confirmPanel = document.querySelector("#deletion-confirm-panel");
  const confirmButton = document.querySelector("#confirm-account-deletion");
  const status = document.querySelector("#deletion-status");
  const signedInLabel = document.querySelector("#deletion-account-label");

  if (!form || !emailInput || !sendButton || !confirmPanel || !confirmButton || !status) return;

  // Keep the one-time access token in this page's memory only. It is never
  // written to localStorage, sessionStorage, cookies, analytics or the URL.
  let accessToken = null;
  let busy = false;

  function setStatus(message, kind = "info") {
    status.textContent = message;
    status.dataset.kind = kind;
  }

  function setBusy(value) {
    busy = value;
    sendButton.disabled = value;
    confirmButton.disabled = value;
    sendButton.textContent = value ? "Please wait…" : "Email me a secure sign-in link";
    confirmButton.textContent = value ? "Processing…" : "Permanently delete my account";
  }

  function clearUrlFragment() {
    if (window.location.hash) {
      window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
    }
  }

  async function verifyReturnedMagicLink() {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const token = params.get("access_token");
    const flowType = params.get("type");
    const errorDescription = params.get("error_description") || params.get("error");

    if (errorDescription) {
      clearUrlFragment();
      setStatus("The sign-in link could not be verified. Request a new link and open the newest email.", "error");
      return;
    }
    if (!token) return;
    if (flowType !== "magiclink") {
      clearUrlFragment();
      setStatus("This is not a valid SPLITORA account sign-in link. Request a new deletion sign-in link.", "error");
      return;
    }

    clearUrlFragment();
    accessToken = token;
    setBusy(true);
    try {
      const response = await fetch(PROJECT_URL + "/auth/v1/user", {
        method: "GET",
        headers: {
          "apikey": PUBLISHABLE_KEY,
          "Authorization": "Bearer " + accessToken
        },
        cache: "no-store",
        credentials: "omit"
      });
      if (!response.ok) throw new Error("The sign-in link is invalid or expired.");
      const user = await response.json();
      if (!user || !user.id || !user.email || !user.email_confirmed_at) {
        throw new Error("A verified existing account is required.");
      }
      signedInLabel.textContent = "Signed in as " + user.email;
      confirmPanel.hidden = false;
      form.hidden = true;
      setStatus("Identity verified. Review the warning below before confirming deletion.", "success");
    } catch (error) {
      accessToken = null;
      setStatus(error.message || "Could not verify the sign-in link. Request a new one.", "error");
    } finally {
      setBusy(false);
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;

    const email = emailInput.value.trim();
    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Enter a valid account email address.", "error");
      return;
    }

    setBusy(true);
    setStatus("Sending a one-time sign-in link. Check your inbox and spam folder.");
    try {
      const response = await fetch(
        PROJECT_URL + "/auth/v1/otp?redirect_to=" + encodeURIComponent(DELETE_URL),
        {
          method: "POST",
          headers: {
            "apikey": PUBLISHABLE_KEY,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, create_user: false }),
          cache: "no-store",
          credentials: "omit"
        }
      );
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        const message = payload.msg || payload.message || payload.error_description;
        throw new Error(message || "The sign-in email could not be sent. Try again later or contact support.");
      }
      setStatus("If this email belongs to a SPLITORA account, a one-time sign-in link has been sent. Open it in this browser, then confirm deletion here.");
    } catch (error) {
      setStatus(error.message || "The sign-in email could not be sent. Try again later.", "error");
    } finally {
      setBusy(false);
    }
  });

  confirmButton.addEventListener("click", async () => {
    if (busy || !accessToken) return;
    const accepted = window.confirm(
      "Permanently delete this SPLITORA account and its server-side account data? This cannot be undone. Local-only data on this device will remain until you remove the app data."
    );
    if (!accepted) return;

    setBusy(true);
    setStatus("Submitting your deletion request securely. Do not close this page.");
    try {
      const response = await fetch(PROJECT_URL + "/functions/v1/request-account-deletion", {
        method: "POST",
        headers: {
          "apikey": PUBLISHABLE_KEY,
          "Authorization": "Bearer " + accessToken,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ source: "WEB" }),
        cache: "no-store",
        credentials: "omit"
      });
      const payload = await response.json().catch(() => ({}));
      if (response.status === 409 && payload.error === "OPERATOR_ACCOUNT_REQUIRES_MANUAL_TRANSFER") {
        throw new Error("This account has protected operator permissions and cannot be self-deleted. Contact support to arrange a secure ownership transfer first.");
      }
      if (!response.ok || payload.status !== "COMPLETED") {
        throw new Error("The account could not be deleted automatically. No success is being claimed. Contact support and include reference " + (payload.request_id || "not available") + ".");
      }
      accessToken = null;
      confirmPanel.hidden = true;
      form.hidden = true;
      setStatus("Your SPLITORA account has been deleted. The server confirmed completion. Local-only groups, expenses and receipt files on your device were not removed; clear app data separately if you want to remove those too.", "success");
    } catch (error) {
      setStatus(error.message || "The deletion request failed. Contact support.", "error");
    } finally {
      setBusy(false);
    }
  });

  window.addEventListener("pagehide", () => {
    accessToken = null;
  });

  verifyReturnedMagicLink();
})();
