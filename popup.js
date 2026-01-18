chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
  const url = tabs[0].url;

  chrome.runtime.sendMessage(
    { action: "check_url", url },
    response => {
      const status = document.getElementById("status");

      if (response.result === "phishing") {
        status.textContent = "⚠️ Phishing / Unsafe Website";
        status.className = "danger";
      } else {
        status.textContent = "✅ Safe Website";
        status.className = "safe";
      }
    }
  );
});
