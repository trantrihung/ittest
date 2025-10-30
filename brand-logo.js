// Set brand logo with runtime URL
const brandLogo = document.getElementById("brandLogo");
if (brandLogo && typeof chrome !== "undefined" && chrome.runtime) {
  brandLogo.src = chrome.runtime.getURL("assets/ITArt.jpg");
} else {
  brandLogo.src = "assets/ITArt.jpg"; // Fallback
}

