import {
  t as e,
  changeLanguage as n,
  getCurrentLanguage as t,
  availableLanguages as o,
  initI18n as s,
} from "./i18n/config.js";
// Server URL - Railway (Fixed URL)
// const c = "http://localhost:3000"; // Local
const c = "https://compassionate-success-production.up.railway.app"; // Railway
let i = !1,
  a = [],
  r = [],
  u = 0,
  l = !1,
  d = null,
  m = null;
let g = !1,
  isApiVerified = !1;
const p = 18e5,
  v = {
    casual: {
      lowercaseOnly: !0,
      minimalPunctuation: !0,
      emojiMode: "allow", // Changed from useEmojis
      slangLevel: 7,
      hedgeStyle: "mild",
      tones: ["natural"],
      signatureMoves:
        "reframes casually, uses relatable examples, keeps it short",
    },
    professional: {
      lowercaseOnly: !1,
      minimalPunctuation: !1,
      emojiMode: "none", // Changed from useEmojis
      slangLevel: 1,
      hedgeStyle: "mild",
      tones: ["natural", "non-academic"],
      signatureMoves:
        "provides structured insights, asks thoughtful questions, references expertise",
    },
    friendly: {
      lowercaseOnly: !1,
      minimalPunctuation: !1,
      emojiMode: "allow", // Changed from useEmojis
      slangLevel: 4,
      hedgeStyle: "mild",
      tones: ["positive", "natural"],
      signatureMoves:
        "encourages discussion, shows genuine interest, builds on ideas",
    },
    witty: {
      lowercaseOnly: !0,
      minimalPunctuation: !0,
      emojiMode: "none", // Changed from useEmojis
      slangLevel: 6,
      hedgeStyle: "direct",
      tones: ["natural"],
      signatureMoves:
        "makes clever observations, uses subtle humor, challenges with wit",
    },
    minimal: {
      lowercaseOnly: !0,
      minimalPunctuation: !0,
      emojiMode: "none", // Changed from useEmojis
      slangLevel: 2,
      hedgeStyle: "direct",
      tones: ["natural"],
      signatureMoves: "concise responses, single key points, no elaboration",
    },
  };
function f() {
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    const t = n.getAttribute("data-i18n");
    n.textContent = e(t);
  }),
    document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => {
      const t = n.getAttribute("data-i18n-placeholder");
      n.placeholder = e(t);
    }),
    y(),
    Q(),
    x();
}
function y() {
  const n = document.getElementById("commentStyle");
  (n.options[0].text = e("ui.supportive")),
    (n.options[1].text = e("ui.analytical")),
    (n.options[2].text = e("ui.curious")),
    (n.options[3].text = e("ui.appreciative")),
    (n.options[4].text = e("ui.insightful")),
    (n.options[5].text = e("ui.encouraging")),
    (n.options[6].text = e("ui.constructive")),
    (n.options[7].text = e("ui.empathetic")),
    (n.options[8].text = e("ui.randomStyle"));
  const t = document.getElementById("likeMode");
  (t.options[0].text = e("ui.none")),
    (t.options[1].text = e("ui.random")),
    (t.options[2].text = e("ui.all"));
  const o = document.getElementById("hedgeStyle");
  (o.options[0].text = e("ui.direct")),
    (o.options[1].text = e("ui.mild")),
    (o.options[2].text = e("ui.heavy"));
}

function h() {
  (document.getElementById("delayTime").value = "5"),
    (document.getElementById("commentStyle").value = "analytical"),
    (document.getElementById("likeMode").value = "none"),
    (document.getElementById("followMode").value = "none"),
    (document.getElementById("emojiMode").value = "none"), // New
    (document.getElementById("randomLikeChance").value = "50"),
    (document.getElementById("randomFollowChance").value = "30"),
    (document.getElementById("linksPerBatch").value = "50"),
    (document.getElementById("restTimeMinutes").value = "1"),
    w(),
    // Auto-fill saved data với delay để đảm bảo DOM sẵn sàng
    setTimeout(() => {
      loadSavedData();
    }, 100),
    setTimeout(async () => {
      H(e("status.ready"), "info"), await J(!0), await M();
    }, 200);
  // Vô hiệu hóa nút Start mặc định
  const n = document.getElementById("startBtn");
  (n.disabled = !0),
    (n.title = e("errors.apiKeyInvalid", {
      defaultValue: "API Key is not verified. Please test it first.",
    }));

  // Load persisted isApiVerified status
  chrome.storage.local.get(["isApiVerified"], function (result) {
    if (result.isApiVerified !== undefined) {
      isApiVerified = result.isApiVerified;
      if (isApiVerified) {
        n.disabled = false;
        n.title = "Ready to start auto commenting";
        H(e("status_apiVerifiedLoaded"), "info"); // New status message
      } else {
        n.disabled = true;
        n.title = e("errors.apiKeyInvalid", {
          defaultValue: "API Key is not verified. Please test it first.",
        });
      }
    }
  });
}

// Helper function: Lấy username từ localStorage (check hạn 1 ngày)
function getValidXUsername() {
  try {
    const savedData = localStorage.getItem("xUsername");
    if (!savedData) return null;

    // Parse data
    const usernameData = JSON.parse(savedData);

    // Check có đúng format không
    if (!usernameData.username) {
      console.log("⚠️ Invalid username data format, clearing...");
      localStorage.removeItem("xUsername");
      return null;
    }

    console.log(`✅ Username valid`);
    return usernameData.username;
  } catch (error) {
    // Nếu parse lỗi (có thể data cũ không phải JSON)
    console.log("⚠️ Error parsing username data, clearing...", error);
    localStorage.removeItem("xUsername");
    return null;
  }
}

function loadSavedData() {
  // Auto-fill fake API key
  const savedApiKey = localStorage.getItem("fakeApiKey");
  if (savedApiKey) {
    document.getElementById("apiKey").value = savedApiKey;
  }

  // Auto-fill X Username vào div
  const savedXUsername = getValidXUsername();
  if (savedXUsername) {
    const xUsernameElement = document.getElementById("xUsername");
    if (xUsernameElement) {
      xUsernameElement.textContent = savedXUsername;
      console.log("✅ Loaded X Username from localStorage:", savedXUsername);

      // Force re-render
      xUsernameElement.style.display = "none";
      xUsernameElement.offsetHeight; // Trigger reflow
      xUsernameElement.style.display = "";

      // Retry after delay to ensure it sticks
      setTimeout(() => {
        if (xUsernameElement.textContent !== savedXUsername) {
          console.log("🔄 Retry - xUsername was reset, restoring...");
          xUsernameElement.textContent = savedXUsername;
        }
      }, 500);

      // Watch for changes to the element
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "childList" ||
            mutation.type === "characterData"
          ) {
            if (
              xUsernameElement.textContent !== savedXUsername &&
              xUsernameElement.textContent !== "Loading..."
            ) {
              console.log(
                "🔄 xUsername was changed by something else, restoring..."
              );
              xUsernameElement.textContent = savedXUsername;
            }
          }
        });
      });

      observer.observe(xUsernameElement, {
        childList: true,
        characterData: true,
        subtree: true,
      });

      // Stop observing after 5 seconds
      setTimeout(() => {
        observer.disconnect();
      }, 5000);
    }
  }
}

async function detectXUsername(continueAutoComment = false) {
  try {
    H("🔍 Đang mở x.com để detect X Username...", "info");

    // Mở tab x.com
    const tab = await chrome.tabs.create({ url: "https://x.com/home" });

    // Đợi tab load xong
    await new Promise((resolve) => {
      chrome.tabs.onUpdated.addListener(function listener(tabId, changeInfo) {
        if (tabId === tab.id && changeInfo.status === "complete") {
          chrome.tabs.onUpdated.removeListener(listener);
          resolve();
        }
      });
    });

    // Inject script để detect X Username
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        return new Promise((resolve) => {
          // Đợi element profile xuất hiện
          const checkProfile = () => {
            const profileLink = document.querySelector(
              'a[data-testid="AppTabBar_Profile_Link"]'
            );
            if (profileLink && profileLink.href) {
              // Lấy href và bỏ dấu "/"
              const href = profileLink.href;
              const username = href.split("/").pop();
              resolve({ success: true, username: username });
            } else {
              // Đợi thêm 1 giây rồi thử lại
              setTimeout(checkProfile, 1000);
            }
          };

          // Bắt đầu check sau 2 giây
          setTimeout(checkProfile, 2000);

          // Timeout sau 10 giây
          setTimeout(() => {
            resolve({
              success: false,
              error: "Timeout: Không tìm thấy profile link",
            });
          }, 10000);
        });
      },
    });

    // Đóng tab
    chrome.tabs.remove(tab.id);

    if (results[0].result.success) {
      const username = results[0].result.username;

      // Lưu vào localStorage
      localStorage.setItem("xUsername", JSON.stringify({ username: username }));

      // Cập nhật UI
      document.getElementById("xUsername").textContent = username;

      H(`✅ Đã detect và lưu X Username: ${username}`, "success");

      // Tiếp tục auto-comment nếu được yêu cầu
      if (continueAutoComment) {
        H("🚀 Tiếp tục Start Auto Comment...", "info");
        setTimeout(() => {
          j(true); // Skip username check vì đã detect rồi
        }, 1000);
      }
    } else {
      H(`❌ Không thể detect X Username: ${results[0].result.error}`, "error");
    }
  } catch (error) {
    console.error("Error detecting X Username:", error);
    H("❌ Lỗi khi detect X Username", "error");
  }
}

function w() {
  (document.getElementById("lowercaseOnly").checked = !1),
    (document.getElementById("minimalPunctuation").checked = !1),
    (document.getElementById("slangLevel").value = "2"),
    (document.getElementById("slangLevelValue").textContent = "2"),
    (document.getElementById("hedgeStyle").value = "mild"),
    (document.getElementById("toneNatural").checked = !0),
    (document.getElementById("tonePositive").checked = !1),
    (document.getElementById("toneNonAcademic").checked = !1),
    (document.getElementById("signatureMoves").value = ""),
    (document.getElementById("customPrompt").value = `
    You are simulating natural human engagement on X (formerly Twitter).
    Goal:
Generate a SHORT, HUMAN-SOUNDING reply (1–3 sentences max) to the post below.
The comment must sound spontaneous, not templated, not robotic, and never repeated.
It should feel like a real person’s off-the-cuff thought.
    Step 1: Analyze the Post.

- Read the post content below and determine its main topic, sentiment, and emotional tone.
  Post Content: """{postContent}"""

Step 2: Define a Persona.

- Choose a persona that naturally fits the post (examples: seasoned crypto investor, curious tech student, supportive community member, skeptical analyst).
- If a perspective is provided (“{perspective}”), follow it strictly.

Step 3: Adopt the Persona and Draft a Comment.

- Tone: {style}, conversational, human-like.
- Reflect the post’s emotion and your chosen persona’s tone.
- Use natural phrasing, *as if typed quickly on a phone*.
- You can:
  • ask a small question, OR
  • react emotionally, OR
  • share a mini opinion or short take.
- Avoid generic phrases like “interesting point”, “this is great”, “nice post”, etc.
- Avoid starting comments with the same few words repeatedly across replies.
- Optionally use light filler words ("honestly", "tbh", "idk", "wow", "lowkey", "fr") **but only if they fit naturally**.
- Occasional natural emoji allowed inline (e.g., “crazy fast ⚡”, “makes sense tho 🤔”) — never spam them.
- {emojiInstruction}

Step 4: Ensure Natural Diversity.

- Vary sentence structure, tone, and opening style.
- Randomly use interjections like “Honestly,” “Hmm,” “Tbh,” “You know,”.
- Mix casual and thoughtful expressions slightly.
- use slang, abbreviations or misspellings to sound like real people


Step 5: Add Emotional Nuance.

- Reflect light emotions matching the post (curiosity, optimism, doubt, empathy).
- Keep it subtle, no exaggeration.

Step 6: Immerse in Persona Context.

- Imagine what situation the persona is in when replying (scrolling feed, reacting quickly, etc.).
- Let that context subtly influence tone and phrasing.

Your final output should ONLY be the comment text.
Do NOT explain reasoning. Now, generate one human-like, spontaneous comment for the post above.`);
}

function S() {
  console.log("SidePanel initialized"),
    document.getElementById("startBtn").addEventListener("click", j),
    document.getElementById("stopBtn").addEventListener("click", O),
    document.getElementById("addLinksBtn").addEventListener("click", R),
    document.getElementById("submitToggle").addEventListener("click", C),
    document.getElementById("syncToggle").addEventListener("click", E),
    document.getElementById("syncInstantly").addEventListener("click", T),
    document.getElementById("saveSettingsBtn").addEventListener("click", F),
    document.getElementById("loadSettingsBtn").addEventListener("click", G),
    document.getElementById("testApiBtn").addEventListener("click", q),
    document.getElementById("refreshCreditBtn").addEventListener("click", J),
    document
      .getElementById("clearCommentResultsBtn")
      .addEventListener("click", W),
    document
      .getElementById("exportCommentResultsBtn")
      .addEventListener("click", ee),
    document.getElementById("resetVoiceBtn").addEventListener("click", U),
    document.getElementById("clearAllLink").addEventListener("click", Y),
    document.getElementById("clearCompleted").addEventListener("click", Z),
    // Create Post section bindings
    document
      .getElementById("addCreateLinksBtn")
      .addEventListener("click", () => {
        const linksTextArea = document.getElementById("createPostLinks");
        const tableBody = document.getElementById("createLinksTableBody");
        const noLinksMessage = document.getElementById("noCreateLinksMessage");
        const linksTable = document.getElementById("createLinksTable");
        const totalCountEl = document.getElementById("totalCreateLinksCount");
        const manualCountEl = document.getElementById("manualCreateLinksCount");

        const links = linksTextArea.value
          .trim()
          .split("")
          .filter((link) => link.trim() !== "" && ne(link));

        if (links.length === 0) {
          H("Please enter valid X.com post URLs.", "warning");
          return;
        }

        linksTable.style.display = "table";
        noLinksMessage.style.display = "none";

        let addedCount = 0;
        links.forEach((link) => {
          const existingLinks = Array.from(
            tableBody.querySelectorAll(".link-url")
          ).map((a) => a.href);
          if (!existingLinks.includes(link)) {
            const row = tableBody.insertRow();
            row.dataset.link = link;
            row.innerHTML = `
              <td><span class="source-badge manual">Manual</span></td>
              <td><a href="${link}" target="_blank" class="link-url" title="${link}">${
              link.length > 50 ? link.substring(0, 50) + "..." : link
            }</a></td>
              <td>⏳ Pending</td>
              <td>1</td>
              <td><button class="remove-btn" title="Remove">🗑️</button></td>
            `;
            row.querySelector(".remove-btn").addEventListener("click", (e) => {
              e.stopPropagation();
              row.remove();
              totalCountEl.textContent = tableBody.rows.length;
              manualCountEl.textContent = tableBody.rows.length;
              if (tableBody.rows.length === 0) {
                linksTable.style.display = "none";
                noLinksMessage.style.display = "block";
              }
            });
            addedCount++;
          }
        });

        totalCountEl.textContent = tableBody.rows.length;
        manualCountEl.textContent = tableBody.rows.length;
        linksTextArea.value = "";
        if (addedCount > 0)
          H(`Added ${addedCount} new link(s) to Create Post list.`, "success");
      }),
    document
      .getElementById("clearAllCreateLink")
      .addEventListener("click", () => {
        const tableBody = document.getElementById("createLinksTableBody");
        if (
          tableBody.rows.length > 0 &&
          confirm(
            "Are you sure you want to clear all links in the 'Create Post' list?"
          )
        ) {
          tableBody.innerHTML = "";
          document.getElementById("totalCreateLinksCount").textContent = 0;
          document.getElementById("manualCreateLinksCount").textContent = 0;
          document.getElementById("noCreateLinksMessage").style.display =
            "block";
          document.getElementById("createLinksTable").style.display = "none";
          H("All links cleared from 'Create Post' list.", "info");
        }
      }),
    document.getElementById("createStartBtn") &&
      document.getElementById("createStartBtn").addEventListener("click", le),
    document.getElementById("createStopBtn") &&
      document.getElementById("createStopBtn").addEventListener("click", () => {
        if (isCreatingPosts) {
          isCreatingPosts = !1;
          H(
            "⏹️ Stop signal sent. The process will halt after the current link.",
            "warning"
          );
        }
      }),
    document
      .getElementById("changeXUsername")
      .addEventListener("click", async () => {
        H("🔄 Đang mở x.com để lấy X Username mới...", "info");
        await detectXUsername();
      }),
    document.getElementById("likeMode").addEventListener("change", function () {
      const e = this.value,
        n = undefined;
      (document.getElementById("randomLikeGroup").style.display =
        "random" === e ? "block" : "none"),
        N();
    }),
    document
      .getElementById("followMode")
      .addEventListener("change", function () {
        const e = this.value,
          n = undefined;
        (document.getElementById("randomFollowGroup").style.display =
          "random" === e ? "block" : "none"),
          N();
      }),
    document
      .getElementById("slangLevel")
      .addEventListener("input", function () {
        // Khi người dùng thay đổi bất kỳ cài đặt nào, yêu cầu test lại API
        (isApiVerified = !1),
          (document.getElementById("startBtn").disabled = !0),
          (document.getElementById("startBtn").title = e(
            "errors.apiKeyInvalid",
            {
              defaultValue: "Settings changed. Please re-test API Key.",
            }
          ));
        chrome.storage.local.set({ isApiVerified: false }); // Persist verification status

        (document.getElementById("slangLevelValue").textContent = this.value),
          N();
      }),
    document.querySelectorAll(".tone-checkbox").forEach((e) => {
      e.addEventListener("change", function () {
        const e = document.querySelectorAll(".tone-checkbox:checked");
        e.length > 2 && (e[0].checked = !1), N();
      });
    }),
    document.querySelectorAll(".preset-btn").forEach((e) => {
      e.addEventListener("click", function () {
        const e = void 0;
        K(this.dataset.preset),
          document
            .querySelectorAll(".preset-btn")
            .forEach((e) => e.classList.remove("active")),
          this.classList.add("active");
      });
    }),
    document
      .getElementById("advancedToggle")
      .addEventListener("click", function () {
        const content = document.getElementById("advancedContent"),
          e = document.getElementById("toggleIcon");
        content.classList.contains("show")
          ? (content.classList.remove("show"), (e.textContent = "▼"))
          : (content.classList.add("show"), (e.textContent = "▲"));
      });
  const e = void 0;
  [
    "apiKey",
    "delayTime",
    "commentStyle",
    "perspective",
    "likeMode",
    "emojiMode", // New
    "randomLikeChance",
    "lowercaseOnly",
    "minimalPunctuation",
    "hedgeStyle",
    "toneNatural",
    "tonePositive",
    "toneNonAcademic",
    "signatureMoves",
    "customPrompt",
  ].forEach((e) => {
    const n = document.getElementById(e);
    n &&
      (n.addEventListener("change", N),
      n.addEventListener("input", () => {
        N();
        // Khi người dùng thay đổi API key, reset trạng thái xác thực
        "apiKey" === e &&
          ((isApiVerified = !1),
          (document.getElementById("startBtn").disabled = !0),
          chrome.storage.local.set({ isApiVerified: false })); // Persist verification status
      }));
  }),
    console.log("Event listeners setup complete");
}
async function C() {
  const n = document.getElementById("submitToggle");
  (g = !g),
    g
      ? (n.classList.add("active"), H(e("autoSubmitCmt.enabled"), "success"))
      : (n.classList.remove("active"), H(e("autoSubmitCmt.disabled"), "info")),
    await z("autoSubmitEnabled", g),
    N();
}
async function E() {
  const n = document.getElementById("syncToggle");
  (l = !l),
    l
      ? (n.classList.add("active"), M(), H(e("sync.enabled"), "success"))
      : (n.classList.remove("active"), P(), H(e("sync.disabled"), "info")),
    await z("syncEnabled", l),
    N();
}
function M() {
  l &&
    (d && clearInterval(d),
    T(),
    (d = setInterval(() => {
      T();
    }, p)));
}
function P() {
  d && (clearInterval(d), (d = null));
}
async function T() {
  const n = document.getElementById("apiKey").value.trim();
  if (!n) return H(e("errors.noApiKey"), "error"), void 0;
  try {
    H("🔄 Syncing from server...", "info");
    const t = await fetch(`${c}/link/getUncompletePostUrls`, {
      method: "GET",
      headers: { "x-api-key": n, "ngrok-skip-browser-warning": !0 },
    });
    if (!t.ok) throw new Error(`HTTP ${t.status}`);
    {
      const n = void 0,
        o = (await t.json()).data.urls || [];
      let s = 0;
      o.forEach((e) => {
        const n = r.find((n) => n.url === e);
        n
          ? "manual" === n.source && (s++, (n.source = "server"))
          : (r.push({ id: ++u, url: e, source: "server", status: "pending" }),
            s++);
      });
      const c = r.filter(
        (e) =>
          "manual" === e.source || ("server" === e.source && o.includes(e.url))
      );
      (s += r.length - c.length),
        (r = c),
        s > 0
          ? (x(), B(), H(e("sync.syncHasItem", { addedCount: s }), "success"))
          : H(e("sync.syncNoItem"), "info"),
        (m = new Date()),
        (document.getElementById("lastSync").textContent = m.toLocaleString());
    }
  } catch (n) {
    H(`${e("sync.error")}: ${n.message}`, "error");
  }
}
function R() {
  const n = document.getElementById("postLinks");
  H(`[DEBUG] Input: [${n.value}]`, "info");
  const t = n.value.trim();
  if (!t) return H(e("errors.noPostLinks"), "error"), void 0;
  const o = t
    .split("\n")
    .map((e) => e.trim())
    .filter((e) => e.length > 0);
  if (0 === o.length) return H(e("errors.noValidLinks"), "error"), void 0;
  const s = o.filter((e) => !ne(e));
  if (s.length > 0)
    return H(e("errors.invalidLink", { link: s[0] }), "error"), void 0;
  let c = 0;
  o.forEach((e) => {
    r.find((n) => n.url === e) ||
      (r.push({ id: ++u, url: e, source: "manual", status: "pending" }), c++);
  }),
    c > 0
      ? (x(), B(), H(e("ui.linksAdded", { count: c }), "success"))
      : H("⚠️ All links already exist", "warning"),
    (n.value = "");
}
function A(n) {
  if (i) return H("⚠️ Cannot remove links while processing", "warning"), void 0;
  (r = r.filter((e) => e.id !== n)), x(), B(), H(e("ui.linkRemoved"), "info");
}
function x() {
  const n = document.getElementById("linksTableBody"),
    t = document.getElementById("noLinksMessage"),
    o = document.getElementById("linksTable");
  if (0 === r.length) (o.style.display = "none"), (t.style.display = "block");
  else {
    (o.style.display = "table"), (t.style.display = "none");
    const s = r
      .map((n) => {
        const t =
            "completed" === n.status
              ? "✅"
              : "processing" === n.status
              ? "🔄"
              : "failed" === n.status
              ? "❌"
              : "⏳",
          o =
            "completed" === n.status
              ? "Completed"
              : "processing" === n.status
              ? "Processing"
              : "failed" === n.status
              ? "Failed"
              : "Pending";
        return `
        <tr>
          <td>
            <span class="source-badge ${n.source}">
              ${"server" === n.source ? e("table.server") : e("table.manual")}
            </span>
          </td>
          <td>
            <a href="${
              n.url
            }" target="_blank" class="link-url" title="Open link">
              ${n.url.length > 50 ? n.url.substring(0, 50) + "..." : n.url}
            </a>
          </td>
          <td>${t} ${o}</td>
          <td>${"server" === n.source ? 2 : 1}</td>
          <td>
            <button class="remove-btn" data-link-id="${n.id}" 
                    ${i ? "disabled" : ""} title="${e("ui.removeLink")}">
              🗑️
            </button>
          </td>
        </tr>
      `;
      })
      .join("");
    (n.innerHTML = s),
      n.querySelectorAll(".remove-btn").forEach((e) => {
        e.addEventListener("click", function () {
          const e = void 0;
          A(parseInt(this.getAttribute("data-link-id")));
        });
      });
  }
  N();
  const s = r.length,
    c = r.filter((e) => "server" === e.source).length,
    a = r.filter((e) => "manual" === e.source).length;
  (document.getElementById("totalLinksCount").textContent = s),
    (document.getElementById("serverLinksCount").textContent = c),
    (document.getElementById("manualLinksCount").textContent = a);
}
function B() {
  const e = r
    .filter((e) => "pending" === e.status)
    .map((e) => ({ url: e.url, source: e.source }));
  chrome.runtime.sendMessage({ action: "updateLinksList", links: e });
}
function K(n) {
  const t = v[n];
  t &&
    ((document.getElementById("lowercaseOnly").checked = t.lowercaseOnly),
    (document.getElementById("minimalPunctuation").checked =
      t.minimalPunctuation),
    (document.getElementById("emojiMode").value = t.emojiMode || "none"), // New
    (document.getElementById("slangLevel").value = t.slangLevel),
    (document.getElementById("slangLevelValue").textContent = t.slangLevel),
    (document.getElementById("hedgeStyle").value = t.hedgeStyle),
    document
      .querySelectorAll(".tone-checkbox")
      .forEach((e) => (e.checked = !1)),
    t.tones.forEach((e) => {
      const n = document.getElementById(
        `tone${e.charAt(0).toUpperCase() + e.slice(1).replace("-", "")}`
      );
      n && (n.checked = !0);
    }),
    (document.getElementById("signatureMoves").value = t.signatureMoves),
    N(),
    H(e("status.voicePresetApplied", { preset: n }), "success"));
}
function U() {
  w(),
    document
      .querySelectorAll(".preset-btn")
      .forEach((e) => e.classList.remove("active")),
    N(),
    H(e("status.voiceReset"), "info");
}
function _() {
  const e = [];
  return (
    document.getElementById("toneNatural").checked && e.push("natural"),
    document.getElementById("tonePositive").checked && e.push("positive"),
    document.getElementById("toneNonAcademic").checked &&
      e.push("non-academic"),
    {
      voice_rules: {
        lowercase_only: document.getElementById("lowercaseOnly").checked,
        minimal_punctuation:
          document.getElementById("minimalPunctuation").checked,
        // use_emojis is now handled in handleStartClick
        slang_level: parseInt(document.getElementById("slangLevel").value),
        hedge_style: document.getElementById("hedgeStyle").value,
      },
      tone: e,
      signature_moves: document
        .getElementById("signatureMoves")
        .value.split(",")
        .map((e) => e.trim())
        .filter((e) => e),
      custom_prompt: document.getElementById("customPrompt").value.trim(),
    }
  );
}
async function j(skipUsernameCheck = false) {
  if (i) return H(e("errors.processRunning"), "warning"), void 0;
  // Kiểm tra an toàn: API key đã được xác thực chưa?
  if (!isApiVerified) {
    H(e("errors.apiKeyInvalid"), "error");
    return;
  }

  // Kiểm tra username - LUÔN VERIFY localStorage (check hạn 1 ngày)
  const savedXUsername = getValidXUsername();

  if (!savedXUsername) {
    // localStorage KHÔNG CÓ hoặc HẾT HẠN → Clear UI và detect lại
    console.log(
      "🔍 No valid X Username in localStorage (expired or missing), auto-detecting..."
    );
    document.getElementById("xUsername").textContent = "Loading...";
    H("🔍 Đang lấy X Username mới...", "info");
    await detectXUsername(true); // Detect và tiếp tục auto-comment
    return;
  }

  // localStorage CÒN HẠN → Dùng username này
  const n = document.getElementById("xUsername").textContent;
  if (n !== savedXUsername) {
    // UI khác với localStorage → Sync lại
    console.log(
      "🔄 Syncing UI with valid localStorage username:",
      savedXUsername
    );
    document.getElementById("xUsername").textContent = savedXUsername;
  }

  console.log("✅ Using valid X Username:", savedXUsername);

  if (Number(document.getElementById("availableCredits").textContent) < 1)
    return H(e("errors.noCredits"), "error"), void 0;
  const o = document.getElementById("apiKey").value.trim();
  if (!o) return H(e("errors.noApiKey"), "error"), void 0;

  te(); // resetFailedLinks

  // Get pending links
  const pendingLinks = r
    .filter((e) => "pending" === e.status)
    .map((e) => ({ url: e.url, source: e.source }));

  if (0 === pendingLinks.length)
    return H("⚠️ No pending links to process", "warning"), void 0;

  const c = document.getElementById("commentStyle"),
    a = parseInt(document.getElementById("delayTime").value) || 5,
    u = c.value || "supportive",
    l = c.options[c.selectedIndex].textContent,
    d = document.getElementById("perspective").value || "",
    m = document.getElementById("likeMode").value || "none";
  const g = parseInt(document.getElementById("randomLikeChance").value) || 50,
    p = _();

  const linksPerBatch =
    parseInt(document.getElementById("linksPerBatch").value) || 50;
  const restTimeMinutes =
    parseInt(document.getElementById("restTimeMinutes").value) || 1;
  const followModeValue = document.getElementById("followMode").value || "none";
  const emojiModeValue = document.getElementById("emojiMode").value || "none"; // Get emojiMode
  const randomFollowChanceValue =
    parseInt(document.getElementById("randomFollowChance").value) || 30;

  (i = !0),
    I(!0),
    H(
      `🚀 Starting continuous auto-comment mode with ${pendingLinks.length} pending links. Style: ${l}`,
      "info"
    );

  // Send a SINGLE message with all data
  chrome.runtime.sendMessage({
    action: "startAutoComment",
    links: pendingLinks, // Send links with the start command
    data: {
      apiKey: o,
      delayTime: a,
      commentStyle: u,
      perspective: d,
      likeMode: m,
      emojiMode: emojiModeValue, // Add this
      followMode: followModeValue,
      randomLikeChance: g,
      randomFollowChance: randomFollowChanceValue,
      voiceSettings: p,
      xUsername: savedXUsername,
      linksPerBatch: linksPerBatch,
      restTimeMinutes: restTimeMinutes,
    },
  });

  se(), console.log("Started continuous auto comment process");
}
function O() {
  if (!i) return H(e("errors.noProcess"), "warning"), void 0;
  chrome.runtime.sendMessage({ action: "stopAutoComment" }),
    (i = !1),
    I(!1),
    H(e("status.stopped"), "info"),
    ce(),
    r.forEach((e) => {
      "processing" === e.status && (e.status = "pending");
    }),
    x();
}
function I(e) {
  (document.getElementById("startBtn").disabled = e),
    (document.getElementById("stopBtn").disabled = !e),
    (document.getElementById("apiKey").disabled = e),
    (document.getElementById("delayTime").disabled = e),
    (document.getElementById("commentStyle").disabled = e),
    (document.getElementById("perspective").disabled = e),
    (document.getElementById("likeMode").disabled = e),
    (document.getElementById("emojiMode").disabled = e), // New
    (document.getElementById("randomLikeChance").disabled = e),
    (document.getElementById("followMode").disabled = e),
    (document.getElementById("randomFollowChance").disabled = e),
    (document.getElementById("linksPerBatch").disabled = e),
    (document.getElementById("restTimeMinutes").disabled = e),
    (document.getElementById("clearAllLink").disabled = e),
    (document.getElementById("clearCompleted").disabled = e),
    (document.getElementById("lowercaseOnly").disabled = e),
    (document.getElementById("minimalPunctuation").disabled = e),
    (document.getElementById("slangLevel").disabled = e),
    (document.getElementById("hedgeStyle").disabled = e),
    document
      .querySelectorAll(".tone-checkbox")
      .forEach((n) => (n.disabled = e)),
    (document.getElementById("signatureMoves").disabled = e),
    (document.getElementById("customPrompt").disabled = e),
    document.querySelectorAll(".preset-btn").forEach((n) => (n.disabled = e));
}
function N() {
  const e = {
    apiKey: document.getElementById("apiKey").value,
    delayTime: document.getElementById("delayTime").value,
    commentStyle: document.getElementById("commentStyle").value,
    perspective: document.getElementById("perspective").value,
    likeMode: document.getElementById("likeMode").value,
    emojiMode: document.getElementById("emojiMode").value, // New
    followMode: document.getElementById("followMode").value,
    randomLikeChance: document.getElementById("randomLikeChance").value,
    randomFollowChance: document.getElementById("randomFollowChance").value,
    linksPerBatch: document.getElementById("linksPerBatch").value,
    restTimeMinutes: document.getElementById("restTimeMinutes").value,
    language: "en",
    voiceSettings: _(),
    serverSyncEnabled: l,
    autoSubmitEnabled: g,
    lastSync: m ? m.getTime() : 0,
    linksList: r,
  };
  chrome.storage.local.set({ autoCommentSettings: e });
}
async function D() {
  return new Promise((resolve) => {
    chrome.storage.local.get(["autoCommentSettings"], function (e) {
      if (e.autoCommentSettings) {
        const t = e.autoCommentSettings;
        if (
          (t.apiKey && (document.getElementById("apiKey").value = t.apiKey),
          t.delayTime &&
            (document.getElementById("delayTime").value = t.delayTime),
          t.commentStyle &&
            (document.getElementById("commentStyle").value = t.commentStyle),
          t.perspective &&
            (document.getElementById("perspective").value = t.perspective),
          t.likeMode &&
            (document.getElementById("likeMode").value = t.likeMode),
          t.emojiMode &&
            (document.getElementById("emojiMode").value = t.emojiMode), // New
          t.followMode &&
            (document.getElementById("followMode").value = t.followMode),
          t.randomLikeChance &&
            (document.getElementById("randomLikeChance").value =
              t.randomLikeChance),
          t.randomFollowChance &&
            (document.getElementById("randomFollowChance").value =
              t.randomFollowChance),
          t.linksPerBatch &&
            (document.getElementById("linksPerBatch").value = t.linksPerBatch),
          t.restTimeMinutes &&
            (document.getElementById("restTimeMinutes").value =
              t.restTimeMinutes),
          t.voiceSettings ? V(t.voiceSettings) : w(),
          t.serverSyncEnabled)
        ) {
          l = t.serverSyncEnabled;
          const e = document.getElementById("syncToggle");
          l && e.classList.add("active");
        }
        if (t.autoSubmitEnabled) {
          g = t.autoSubmitEnabled;
          const e = document.getElementById("submitToggle");
          g && e.classList.add("active");
        }
        t.lastSync &&
          ((m = new Date(t.lastSync)),
          (document.getElementById("lastSync").textContent =
            m.toLocaleString())),
          t.linksList &&
            Array.isArray(t.linksList) &&
            ((r = t.linksList), (u = Math.max(...r.map((e) => e.id), 0)), x());
        const o = document.getElementById("likeMode");
        o && o.dispatchEvent(new Event("change"));
        const p = document.getElementById("followMode");
        p && p.dispatchEvent(new Event("change"));
      } else {
        w();
      }
      resolve();
    });
  });
}
function V(e) {
  const { voice_rules: n, tone: t, signature_moves: o, custom_prompt: s } = e;
  n &&
    ((document.getElementById("lowercaseOnly").checked =
      n.lowercase_only || !1),
    (document.getElementById("minimalPunctuation").checked =
      n.minimal_punctuation || !1),
    // useEmojis is deprecated
    (document.getElementById("slangLevel").value = n.slang_level || 3),
    (document.getElementById("slangLevelValue").textContent =
      n.slang_level || 3),
    (document.getElementById("hedgeStyle").value = n.hedge_style || "mild")),
    t &&
      Array.isArray(t) &&
      (document
        .querySelectorAll(".tone-checkbox")
        .forEach((e) => (e.checked = !1)),
      t.forEach((e) => {
        const n = `tone${
            e.charAt(0).toUpperCase() + e.slice(1).replace("-", "")
          }`,
          t = document.getElementById(n);
        t && (t.checked = !0);
      })),
    o &&
      Array.isArray(o) &&
      (document.getElementById("signatureMoves").value = o.join(", ")),
    s && (document.getElementById("customPrompt").value = s);
}
function F() {
  const n = {
      apiKey: document.getElementById("apiKey").value,
      delayTime: document.getElementById("delayTime").value,
      commentStyle: document.getElementById("commentStyle").value,
      perspective: document.getElementById("perspective").value,
      postLinks: document.getElementById("postLinks").value,
      likeMode: document.getElementById("likeMode").value,
      emojiMode: document.getElementById("emojiMode").value, // New
      followMode: document.getElementById("followMode").value,
      randomLikeChance: document.getElementById("randomLikeChance").value,
      randomFollowChance: document.getElementById("randomFollowChance").value,
      linksPerBatch: document.getElementById("linksPerBatch").value,
      restTimeMinutes: document.getElementById("restTimeMinutes").value,
      language: "en",
      voiceSettings: _(),
      serverSyncEnabled: l,
      autoSubmitEnabled: g,
      linksList: r,
    },
    o = new Blob([JSON.stringify(n, null, 2)], { type: "application/json" }),
    s = URL.createObjectURL(o),
    c = document.createElement("a");
  (c.href = s),
    (c.download = "x_auto_comment_settings.json"),
    c.click(),
    URL.revokeObjectURL(s),
    H(e("status.settingsSaved"), "success");
}
function G() {
  const t = document.createElement("input");
  (t.type = "file"),
    (t.accept = ".json"),
    (t.onchange = function (t) {
      const o = t.target.files[0];
      if (!o) return;
      const s = new FileReader();
      (s.onload = function (t) {
        try {
          const o = JSON.parse(t.target.result);
          if (
            (o.apiKey && (document.getElementById("apiKey").value = o.apiKey),
            o.delayTime &&
              (document.getElementById("delayTime").value = o.delayTime),
            o.commentStyle &&
              (document.getElementById("commentStyle").value = o.commentStyle),
            o.perspective &&
              (document.getElementById("perspective").value = o.perspective),
            o.postLinks &&
              (document.getElementById("postLinks").value = o.postLinks),
            o.likeMode &&
              (document.getElementById("likeMode").value = o.likeMode),
            o.emojiMode &&
              (document.getElementById("emojiMode").value = o.emojiMode), // New
            o.followMode &&
              (document.getElementById("followMode").value = o.followMode),
            o.randomLikeChance &&
              (document.getElementById("randomLikeChance").value =
                o.randomLikeChance),
            o.randomFollowChance &&
              (document.getElementById("randomFollowChance").value =
                o.randomFollowChance),
            o.linksPerBatch &&
              (document.getElementById("linksPerBatch").value =
                o.linksPerBatch),
            o.restTimeMinutes &&
              (document.getElementById("restTimeMinutes").value =
                o.restTimeMinutes),
            o.voiceSettings && V(o.voiceSettings),
            void 0 !== o.serverSyncEnabled)
          ) {
            l = o.serverSyncEnabled;
            const e = document.getElementById("syncToggle");
            l
              ? (e.classList.add("active"), M())
              : (e.classList.remove("active"), P());
          }
          if (void 0 !== o.autoSubmitEnabled) {
            g = o.autoSubmitEnabled;
            const e = document.getElementById("submitToggle");
            g ? e.classList.add("active") : e.classList.remove("active");
          }
          o.linksList &&
            Array.isArray(o.linksList) &&
            ((r = o.linksList), (u = Math.max(...r.map((e) => e.id), 0)), x());
          const s = document.getElementById("likeMode");
          s && s.dispatchEvent(new Event("change"));
          const t = document.getElementById("followMode");
          t && t.dispatchEvent(new Event("change")),
            N(),
            H(e("status.settingsLoaded"), "success");
        } catch (n) {
          H(e("errors.settingsError", { error: n.message }), "error");
        }
      }),
        s.readAsText(o);
    }),
    t.click();
}
async function J(n = !1) {
  const t = document.getElementById("apiKey").value.trim();
  if (!t)
    return (
      n ||
        H(e("errors.refreshError", { error: e("errors.noApiKey") }), "error"),
      void 0
    );
  H(e("status.creditsRefreshing"), "info");
  try {
    // Sử dụng fake API key trực tiếp
    const serverApiKey = t;

    const n = await fetch(`${c}/user/getAccountInfoByKey`, {
      method: "GET",
      headers: {
        "x-api-key": serverApiKey,
        "ngrok-skip-browser-warning": "true",
      },
    });
    if (n.ok) {
      H(e("status.creditsRefreshed"), "success");
      const t = await n.json();
      const {
        credits: credits,
        balance: balance,
        walletAddress: walletAddress,
        tgUsername: tgUsername,
        xUsername: xUsername,
      } = t?.data;
      const o = document.getElementById("startBtn");
      // Kích hoạt nút Start nếu có credits
      (isApiVerified = !0),
        (o.disabled = !1),
        (o.title = "Ready to start auto commenting");
      chrome.storage.local.set({ isApiVerified: true }); // Persist verification status
      (document.getElementById("availableCredits").textContent =
        credits.toString()),
        (document.getElementById("walletBalance").textContent =
          balance.toString()),
        (document.getElementById("walletAddress").textContent = walletAddress),
        (document.getElementById("tgUsername").textContent = tgUsername),
        (document.getElementById("xUsername").textContent = xUsername);
    } else {
      const t = await n.text();
      (isApiVerified = !1),
        (document.getElementById("startBtn").disabled = !0),
        (document.getElementById("startBtn").title = e("errors.apiKeyInvalid"));
      H(e("errors.refreshError", { error: `(${n.status}) ${t}` }), "error");
      chrome.storage.local.set({ isApiVerified: false }); // Persist verification status
    }
  } catch (n) {
    H(e("errors.refreshError", { error: n.message }), "error");
    chrome.storage.local.set({ isApiVerified: false }); // Persist verification status
  }
}
async function q(n = !1) {
  const t = document.getElementById("apiKey").value.trim();
  if (!t) return n || H(e("errors.noApiKey"), "error"), void 0;
  // Vô hiệu hóa nút Start trong khi test
  const o = document.getElementById("startBtn");
  (o.disabled = !0), (isApiVerified = !1);

  H(e("status.testingApi"), "info");
  try {
    // Test qua server (server sẽ dùng Key Pool và tự động retry)
    const testResponse = await fetch(`${c}/api/testApiKey`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({ fakeApiKey: t }),
    });

    if (testResponse.ok) {
      const testData = await testResponse.json();

      if (testData.success) {
        H(e("status.apiSuccess"), "success");

        // Kích hoạt nút Start
        (isApiVerified = !0),
          (o.disabled = !1),
          (o.title = "Ready to start auto commenting");

        // Lưu fake API key vào localStorage để auto-fill lần sau
        localStorage.setItem("fakeApiKey", t);
        chrome.storage.local.set({ isApiVerified: true }); // Persist verification status

        // Cập nhật thông tin user
        const { credits, balance, walletAddress, tgUsername, xUsername } =
          testData.data;
        document.getElementById("availableCredits").textContent =
          credits.toString();
        document.getElementById("walletBalance").textContent =
          balance.toString();
        document.getElementById("walletAddress").textContent = walletAddress;
        document.getElementById("tgUsername").textContent = tgUsername;
        document.getElementById("xUsername").textContent = xUsername;

        H("✅ API key validated successfully!", "success");
      } else {
        o.title = e("errors.apiKeyInvalid");
        H(
          e("errors.apiError", { status: 400, error: testData.message }),
          "error"
        );
        chrome.storage.local.set({ isApiVerified: false }); // Persist verification status
      }
    } else {
      const errorData = await testResponse
        .json()
        .catch(() => ({ message: "Unknown error" }));
      o.title = e("errors.apiKeyInvalid");

      // Hiển thị message thân thiện
      const errorMessage = errorData.message || "Failed to validate API key";

      H(errorMessage, "error");
    }
  } catch (n) {
    o.title = e("errors.apiKeyInvalid");
    H(e("errors.connectionError", { error: n.message }), "error");
    chrome.storage.local.set({ isApiVerified: false }); // Persist verification status
  }
}
async function z(e, n) {
  const t = document.getElementById("apiKey").value.trim();
  if (t)
    try {
      const o = void 0;
      return (
        await fetch(`${c}/user/updateSettings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": localStorage.getItem("serverApiKey") || t,
            "ngrok-skip-browser-warning": !0,
          },
          body: JSON.stringify({ settings: { key: e, value: n } }),
        })
      ).ok;
    } catch (e) {
      console.log("Update server settings error:", e);
    }
}
function H(e, n = "info") {
  const t = document.getElementById("status"),
    o = new Date().toLocaleTimeString();
  t.innerHTML = t.innerHTML =
    `
    <div class="status-${n}">
      <strong>[${o}]</strong> ${e.replace(/\n/g, "<br>")}
    </div>
  ` + t.innerHTML;
  const s = t.querySelectorAll("div");
  if (s.length > 20) for (let e = 20; e < s.length; e++) s[e].remove();
  console.log(`[${o}] ${e}`);
}
function X(n, t, o, s) {
  const c = document.getElementById("progress"),
    i = t > 0 ? Math.round((n / t) * 100) : 0;
  c.innerHTML = `
  <div class="progress-info">
    <strong>${e("progress.progress")}:</strong> ${n}/${t} ${e(
    "progress.posts"
  )} (${i}%)
  </div>
  <div class="progress-bar">
    <div class="progress-fill" style="width: ${i}%"></div>
  </div>
  <div class="progress-stats">
    ✅ ${e("progress.successful")}: ${o} | ❌ ${e("progress.failed")}: ${s}
  </div>
`;
}
function Q() {
  const n = document.getElementById("commentResultsList");
  if (!a || 0 === a.length)
    return (
      (n.innerHTML = `<div class="no-results">${e(
        "commentResults.noResults"
      )}</div>`),
      void 0
    );
  const t = a
    .map((n, t) => {
      const o = "success" === n.status ? "✅" : "❌",
        s = "success" === n.status ? "success" : "failed",
        c = new Date(n.timestamp).toLocaleString(),
        i = "like" === n.likeAction ? "❤️" : "🚫",
        a =
          "like" === n.likeAction
            ? e("commentResults.liked")
            : e("commentResults.notLiked");
      return `
    <div class="comment-result-item ${s}">
      <div class="result-header">
        <div class="left">
          <span class="status-icon">${o}</span>
          <span class="post-number">${e("commentResults.postNumber", {
            number: n.postNumber,
          })}</span>
          <span class="like-status" title="${e("ui.likeMode")}">${i} ${a}</span>
        </div>
        <span class="timestamp">${c}</span>
      </div>
      <div class="result-content">
        <div class="link-section">
          <label>${e("commentResults.postLink")}</label>
          <a href="${n.postUrl}" target="_blank" class="link-url" title="${e(
        "commentResults.openPost"
      )}">
            ${
              n.postUrl.length > 60
                ? n.postUrl.substring(0, 60) + "..."
                : n.postUrl
            }
          </a>
        </div>
        ${
          n.commentLink
            ? `
          <div class="link-section">
            <label>${e("commentResults.commentLink")}</label>
            <a href="${
              n.commentLink
            }" target="_blank" class="link-url" title="${e(
                "commentResults.openComment"
              )}">
              ${
                n.commentLink.length > 60
                  ? n.commentLink.substring(0, 60) + "..."
                  : n.commentLink
              }
            </a>
          </div>
        `
            : ""
        }
        ${
          n.comment
            ? `
          <div class="comment-section">
            <label>${e("commentResults.comment")}</label>
            <div class="comment-text">"${n.comment}"</div>
          </div>
        `
            : ""
        }
        ${
          n.error
            ? `
          <div class="error-section">
            <label>${e("commentResults.error")}</label>
            <div class="error-text">${n.error}</div>
          </div>
        `
            : ""
        }
      </div>
    </div>
  `;
    })
    .join("");
  n.innerHTML = t;
}
function W() {
  confirm(e("confirmations.clearCommentResults")) &&
    ((a = []), Q(), H(e("status.commentResultsCleared"), "info"));
}
function Y() {
  if (0 === r.length) return console.log("Empty link list"), void 0;
  confirm(e("confirmations.clearAllLink")) && ((r = []), x(), B());
}
function Z() {
  (r = r.filter((e) => "completed" !== e.status)), x(), B();
}
function ee() {
  if (!a || 0 === a.length)
    return H(e("errors.exportError"), "warning"), void 0;
  const n = [
      [
        "Post Number",
        "Status",
        "Post URL",
        "Comment URL",
        "Comment",
        "Like Action",
        "Timestamp",
        "Error",
      ],
      ...a.map((n) => [
        n.postNumber,
        "success" === n.status
          ? e("commentResults.status.success")
          : e("commentResults.status.failed"),
        n.postUrl,
        n.commentLink || "",
        n.comment || "",
        "like" === n.likeAction
          ? e("commentResults.liked")
          : e("commentResults.notLiked"),
        n.timestamp,
        n.error || "",
      ]),
    ]
      .map((e) => e.map((e) => `"${e}"`).join(","))
      .join(""),
    t = new Blob([n], { type: "text/csv;charset=utf-8;" }),
    o = document.createElement("a"),
    s = URL.createObjectURL(t);
  o.setAttribute("href", s),
    o.setAttribute(
      "download",
      `comment_results_${new Date().toISOString().split("T")[0]}.csv`
    ),
    (o.style.visibility = "hidden"),
    document.body.appendChild(o),
    o.click(),
    document.body.removeChild(o),
    H(e("status.resultsExported"), "success");
}
let isCreatingPosts = !1;
// ===== Create Post (Docs) =====
async function le() {
  if (isCreatingPosts)
    return H("A post creation process is already running.", "warning");

  const fakeKey = document.getElementById("apiKey").value.trim();
  if (!fakeKey) return H(e("errors.noApiKey"), "error");

  const tableBody = document.getElementById("createLinksTableBody");
  const rows = Array.from(tableBody.rows).filter((row) =>
    row.cells[2].textContent.includes("Pending")
  );

  if (rows.length === 0) {
    return H("No pending links in the list to process.", "warning");
  }

  isCreatingPosts = !0;
  document.getElementById("createStartBtn").disabled = !0;
  document.getElementById("createStopBtn").disabled = !1;
  H(`🚀 Starting post creation for ${rows.length} link(s)...`, "info");

  const count = parseInt(document.getElementById("createPostCount").value) || 1;
  const delay =
    parseInt(document.getElementById("delayTime").value) * 1000 || 5000;

  for (const row of rows) {
    if (!isCreatingPosts) {
      H("⏹️ Post creation process stopped by user.", "info");
      break;
    }

    const url = row.querySelector(".link-url").href;
    const statusCell = row.cells[2];

    try {
      statusCell.innerHTML = "🔄 Processing...";
      H(`Processing link: ${url}`, "info");

      const resp = await fetch(`${c}/api/generatePostsFromDocs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": fakeKey,
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          url: url,
          postCount: count,
          language: t(),
          tone: "natural",
        }),
      });

      if (!resp.ok) {
        const errorText = await resp.text().catch(() => "Unknown server error");
        throw new Error(`(${resp.status}) ${errorText}`);
      }

      const data = await resp.json();
      const posts = data?.data?.posts || [];

      if (!posts.length) {
        throw new Error("API returned no posts.");
      }

      statusCell.innerHTML = "✅ Completed";
      H(
        `✅ Generated ${posts.length} post(s) for ${url}. Opening tabs...`,
        "success"
      );

      posts.forEach((p, index) => {
        setTimeout(() => {
          const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            p.text
          )}`;
          window.open(intent, "_blank");
        }, index * 200);
      });
    } catch (err) {
      statusCell.innerHTML = "❌ Failed";
      H(`❌ Failed to process ${url}: ${err.message}`, "error");
    }

    if (rows.indexOf(row) < rows.length - 1) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  isCreatingPosts = !1;
  document.getElementById("createStartBtn").disabled = !1;
  document.getElementById("createStopBtn").disabled = !0;
  H("✨ Post creation process finished.", "info");
}
function ne(e) {
  try {
    const n = new URL(e);
    return (
      (n.hostname.includes("x.com") || n.hostname.includes("twitter.com")) &&
      e.includes("/status/")
    );
  } catch {
    return !1;
  }
}
function te() {
  for (const e of r) "failed" === e.status && (e.status = "pending");
}
let oe;
function se() {
  oe = setInterval(() => {
    chrome.runtime.sendMessage({ action: "heartbeat" });
  }, 1e4);
}
function ce() {
  oe && clearInterval(oe);
}
document.addEventListener("DOMContentLoaded", async function () {
  await s(), await D(), h(), S(), Q(), f(), x();
}),
  chrome.runtime.onMessage.addListener((n, t, o) => {
    if ("updateStatus" === n.action) {
      const t = void 0;
      H(n.options ? e(n.status, n.options) : n.status, n.type),
        n.progress &&
          X(
            n.progress.current,
            n.progress.total,
            n.progress.successful,
            n.progress.failed
          ),
        n.commentResults && ((a = n.commentResults), Q());

      // Check for end states to re-enable the UI
      const endStates = [
        "status.completed",
        "status.noCredits",
        "status.contentErrorStop",
        "status.stopped",
      ];
      if (endStates.includes(n.status)) {
        i = false; // Reset isRunning flag
        I(false); // Re-enable form elements
        ce(); // Stop heartbeat
      }
    } else if ("linkProcessed" === n.action) {
      const e = n.linkUrl,
        t = n.success,
        o = r.find((n) => n.url === e);
      o && ((o.status = t ? "completed" : "failed"), x(), N());
    } else if ("linkStartProcessing" === n.action) {
      const e = n.linkUrl,
        t = r.find((n) => n.url === e);
      t && ((t.status = "processing"), x());
    } else if ("updateCredits" === n.action) {
      const e = n.remainCredits;
      document.getElementById("availableCredits").textContent = e;
    } else "requestMoreLinks" === n.action && l && T();
  }),
  chrome.runtime.sendMessage({ action: "getCommentResults" }, (e) => {
    e &&
      e.commentResults &&
      ((a = e.commentResults), Q(), e.isRunning && ((i = !0), I(!0)));
  }),
  console.log("🚀 FlaX AI script loaded");
