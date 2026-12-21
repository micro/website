const form = document.getElementById("feedback-form");
if (form) {
  if (new URLSearchParams(location.search).has("setup")) {
    document.querySelector("h1").textContent = "Ask about paid setup";
    document.querySelector(".lead").textContent = "Tell us what you want Micro to do, where it should run and your budget. Please leave an email for a reply. Don’t include passwords or access keys.";
    form.querySelector("textarea").placeholder = "I’d like help setting up…";
    form.querySelector("textarea").maxLength = 7985;
    form.querySelector("input").required = true;
    form.querySelector("label").firstChild.textContent = "Email for a reply";
    form.addEventListener("formdata", ({ formData }) => {
      formData.set("message", "Setup enquiry: " + formData.get("message").slice(0, 7985));
    });
    form.querySelector("button").textContent = "Send enquiry";
    document.querySelector("#feedback-received p").textContent = "Your enquiry has been received.";
  }
  const label = form.querySelector("button").textContent;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById("feedback-status");
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        credentials: "omit",
        headers: { "Accept": "application/json" },
        body: new URLSearchParams(new FormData(form))
      });
      const result = await response.json();
      if (!response.ok || result.status !== "received") {
        status.textContent = response.status === 429
          ? "Too many submissions. Please try again later."
          : response.status === 404
          ? "This form is not accepting feedback right now."
          : "Could not send your feedback. Check your details and try again.";
        return;
      }
      form.hidden = true;
      const receipt = document.getElementById("feedback-received");
      receipt.hidden = false;
      receipt.focus();
    } catch {
      status.textContent = "We couldn’t confirm receipt. Your message is still here; please check your connection before trying again.";
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

