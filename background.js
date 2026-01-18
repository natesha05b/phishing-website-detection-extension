const API_KEY = "YOUR_API_KEY_HERE";

async function checkURL(url) {
  const apiUrl =
    `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${API_KEY}`;

  const body = {
    client: {
      clientId: "phishing-extension",
      clientVersion: "1.0"
    },
    threatInfo: {
      threatTypes: ["MALWARE", "SOCIAL_ENGINEERING"],
      platformTypes: ["ANY_PLATFORM"],
      threatEntryTypes: ["URL"],
      threatEntries: [{ url }]
    }
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    // ✅ STRICT CHECK
    if (data && data.matches && data.matches.length > 0) {
      return "phishing";
    } else {
      return "safe";
    }

  } catch (error) {
    console.error("Safe Browsing API error:", error);

    // ❗ Fail-safe: if API fails, warn user
    return "phishing";
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "check_url") {
    checkURL(request.url).then(result => {
      sendResponse({ result });
    });
    return true;
  }
});
