"use strict";
// Fragment avoids sending the bearer token with the HTTP request. No telemetry or storage.
const token = location.hash.slice(1);
const valid = /^[A-Za-z0-9_-]{43}$/.test(token);
const message = document.getElementById("message");
const copy = document.getElementById("copy");
const status = document.getElementById("status");
if (valid) {
  message.textContent = "Invitation code received. Its validity must be checked by Splitora.";
  history.replaceState(null, "", location.pathname);
  copy.disabled = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("splitora-online:" + token);
      status.textContent = "In Splitora, open Groups, choose Join and paste the code. Keep it private.";
    } catch {
      status.textContent = "Copy is unavailable. Paste the original private link into Groups → Join instead.";
    }
  });
} else {
  message.textContent = "This link has no valid invitation code. Ask the sender for a new invitation.";
}
