// Server URL - Railway (Fixed URL)
// const t = "http://localhost:3000"; // Local
const t = "https://itart-production.up.railway.app"; // Railway
let e = !1,
  o = [],
  s = {},
  n = {},
  r = 3,
  c = 0,
  a = 0,
  i = 0,
  m = [],
  l = [],
  u = [],
  workingTabId = null, // Tab ID duy nhất để xử lý tất cả links
  isProcessing = false; // Lock để tránh chạy 2 links cùng lúc

async function p() {
  // LOCK: Nếu đang process → bỏ qua
  if (isProcessing) {
    console.log("⚠️ Already processing a link, skipping duplicate call");
    return;
  }

  if (!e) return;
  if (0 === o.length)
    return (
      console.log("No more links to process, requesting more..."),
      chrome.runtime.sendMessage({ action: "requestMoreLinks" }),
      void 0
    );
  // SET LOCK: Đang process
  isProcessing = true;

  const t = o[0],
    r = t.url,
    a = t.source,
    i = (n[r] || 0) + 1;
  (n[r] = i),
    chrome.runtime.sendMessage({ action: "linkStartProcessing", linkUrl: r }),
    d("status.processing", "info", {
      current: c + 1,
      total: c + o.length,
      attempt: i,
      maxRetries: 3,
    }),
    console.log(`Processing post (attempt ${i}): ${r} [${a}]`);
  try {
    if (!f(r)) throw new Error("Invalid URL");

    let tabId;

    // Kiểm tra xem đã có working tab chưa
    if (workingTabId) {
      // Kiểm tra tab còn tồn tại không
      const tabExists = await chrome.tabs.get(workingTabId).catch(() => null);

      if (tabExists) {
        // Tab còn tồn tại → Navigate đến URL mới
        console.log(
          `Reusing existing tab ${workingTabId} for post (attempt ${i})`
        );
        await chrome.tabs.update(workingTabId, { url: r, active: true });
        tabId = workingTabId;
      } else {
        // Tab bị đóng → Tạo tab mới
        console.log(
          `Working tab was closed, creating new tab for post (attempt ${i})`
        );
        const newTab = await chrome.tabs.create({ url: r, active: true });
        workingTabId = newTab.id;
        tabId = newTab.id;
        u.push(tabId);
      }
    } else {
      // Lần đầu tiên → Tạo tab mới
      console.log(`Creating initial working tab for post (attempt ${i})`);
      const newTab = await chrome.tabs.create({ url: r, active: true });
      workingTabId = newTab.id;
      tabId = newTab.id;
      u.push(tabId);
    }

    const e = void 0;
    setTimeout(
      async () => {
        try {
          const e = void 0;
          if (!(await chrome.tabs.get(tabId).catch(() => null)))
            throw new Error("The tab has been closed");
          await chrome.scripting.executeScript({
            target: { tabId: tabId },
            func: w,
            args: [
              {
                ...s,
                postNumber: c + 1,
                totalPosts: c + o.length,
                currentAttempt: i,
                maxRetries: 3,
                tabId: tabId,
                postUrl: r,
                linkSource: a,
              },
            ],
          });
        } catch (e) {
          console.error("Script injection failed:", e),
            chrome.runtime.sendMessage({
              action: "postError",
              error: `Script injection failed: ${e.message}`,
              postUrl: r,
              currentAttempt: i,
              shouldRetry: i < 3,
              linkSource: a,
            });
        }
      },
      1 === i ? 4e3 : 6e3
    );
  } catch (t) {
    console.warn("Error processing post:", t),
      chrome.runtime.sendMessage({
        action: "postError",
        error: t.message,
        postUrl: r,
        currentAttempt: i,
        shouldRetry: i < 3,
        linkSource: a,
      });
  }
}
function d(t, e, s) {
  chrome.runtime.sendMessage({
    action: "updateStatus",
    status: t,
    type: e,
    options: s,
    progress: { current: c, total: c + o.length, successful: a, failed: i },
    commentResults: l,
  });
}
function h() {
  u.forEach((t) => {
    chrome.tabs.remove(t).catch(() => {});
  }),
    (u = []);
}
function f(t) {
  try {
    const e = new URL(t);
    return (
      (e.hostname.includes("x.com") || e.hostname.includes("twitter.com")) &&
      t.includes("/status/")
    );
  } catch {
    return !1;
  }
}
function w(t) {
  console.log(
    `Initializing content-aware processing for post ${t.postNumber}/${t.totalPosts} (attempt ${t.currentAttempt})`
  ),
    (window.autoCommentSettings = t),
    window.dispatchEvent(
      new CustomEvent("startAutoComment", { detail: t, tabId: t.tabId })
    );
}
function k(t) {
  console.log("Track submit comment"),
    window.dispatchEvent(new CustomEvent("trackSubmitComment", { detail: t }));
}
async function g() {
  return new Promise((t) => {
    chrome.storage.local.get(["autoCommentSettings"], function (e) {
      if (e.autoCommentSettings) {
        const o = e.autoCommentSettings;
        t({ apiKey: o.apiKey, autoSubmitEnabled: o.autoSubmitEnabled });
      } else t(void 0);
    });
  });
}
async function b(e) {
  if (!e) return;
  const o = await fetch(`${t}/user/getAccountInfoByKey`, {
    method: "GET",
    headers: { "x-api-key": e, "ngrok-skip-browser-warning": !0 },
  });
  if (o.ok) {
    const t = await o.json();
    return t?.data;
  }
}
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setOptions({ path: "sidepanel.html", enabled: !0 });
}),
  chrome.action.onClicked.addListener((t) => {
    chrome.sidePanel.open({ windowId: t.windowId });
  }),
  chrome.runtime.onMessage.addListener(async (t, r, u) => {
    if ("startAutoComment" === t.action) {
      (e = !0),
        (s = t.data),
        (n = {}),
        (c = 0),
        (a = 0),
        (i = 0),
        (m = []),
        (l = []);

      console.log("🔍 DEBUG: Background received data:", t.data);
      console.log("🔍 DEBUG: Follow Mode from background:", t.data.followMode);
      console.log(
        "🔍 DEBUG: Random Follow Chance from background:",
        t.data.randomFollowChance
      );
      console.log("Starting continuous auto comment process");
      o.length > 0
        ? p()
        : chrome.runtime.sendMessage({ action: "requestMoreLinks" });
    } else if ("stopAutoComment" === t.action) {
      (e = !1), console.log("Auto comment process stopped"), h();
      // Reset working tab ID và unlock khi stop
      workingTabId = null;
      isProcessing = false;
    } else if ("updateLinksList" === t.action) {
      const s = o;
      (o = t.links || []),
        console.log(`Updated links queue: ${o.length} links`),
        e && 0 === s.length && o.length > 0 && p();
    } else if ("postProcessed" === t.action) {
      console.log(`Post processed - Success: ${t.success}`);
      const o = t.tabId,
        n = t.remainCredits;

      // UNLOCK: Hoàn tất xử lý link này
      isProcessing = false;

      // KHÔNG đóng tab nữa - giữ lại để reuse cho link tiếp theo
      // chrome.tabs.remove(o), ← Bỏ dòng này
      if (t.success && (c++, e))
        if (null == n || n >= 1) {
          const t = 1e3 * (s.delayTime || 5) + 3e4 * Math.random();
          d("status.waiting", "info", { seconds: Math.round(t / 1e3) }),
            setTimeout(() => {
              e && p();
            }, t);
        } else {
          console.log("⛔️ No credits available. Stop auto-commenting"),
            d("status.noCredits", "error", {}),
            (e = !1),
            h();
          // Reset working tab ID khi hết credits
          workingTabId = null;
        }
    } else if ("postSuccess" === t.action) {
      const e = t.comment || "",
        s = t.originalContent || "",
        r = t.currentAttempt || 1,
        i = t.postUrl,
        u = t.commentLink || "",
        p = t.remainCredits,
        h = t.likeAction || "no_action",
        f = t.linkSource || "manual";
      (o = o.filter((t) => t.url !== i)),
        delete n[i],
        chrome.runtime.sendMessage({
          action: "linkProcessed",
          linkUrl: i,
          success: !0,
        }),
        m.push({
          postNumber: c + 1,
          status: "success",
          comment: e,
          originalContent: s,
          attempts: r,
          timestamp: new Date().toISOString(),
          likeAction: h,
        }),
        l.push({
          postNumber: c + 1,
          postUrl: i,
          commentLink: u,
          comment: e,
          timestamp: new Date().toISOString(),
          status: "success",
          likeAction: h,
        }),
        a++;
      const w = "like" === h ? " | ❤️ Liked" : "";
      d("status.success", "success", {
        current: c + 1,
        total: c + o.length + 1,
        attempts: r,
        likeStatus: w,
        comment: e,
        content: s.substring(0, 50),
      }),
        chrome.runtime.sendMessage({
          action: "updateCredits",
          remainCredits: p,
          postUrl: i,
        });
    } else if ("postError" === t.action) {
      const s = t.error || "Unknown error",
        r = t.errorCode,
        a = t.postUrl,
        u = t.currentAttempt || 1,
        h = !1 !== t.shouldRetry && u < 3,
        f = t.tabId;

      console.warn(`Error processing post ${a} (attempt ${u}):`, s);

      // Nếu error 403 (hết credits) → ĐÓNG tab và stop
      if (403 === r) {
        console.log("⛔️ No credits available. Stop auto-commenting");
        chrome.tabs.remove(f).catch(() => {});
        workingTabId = null;
        isProcessing = false; // UNLOCK
        d("status.noCredits", "error", {});
        return;
      }

      // Các error khác: KHÔNG đóng tab (để retry hoặc dùng cho link tiếp)
      // UNLOCK: Hoàn tất xử lý (sẽ retry hoặc skip)
      isProcessing = false;

      h
        ? (console.log(`🔄 Will retry post ${a} (attempt ${u + 1}/3)`),
          (n[a] = u + 1),
          d("status.retry", "warning", {
            current: c + 1,
            attempt: u,
            maxRetries: 3,
            error: s,
          }),
          setTimeout(() => {
            e && (console.log(`🔄 Retrying post ${a}...`), p());
          }, 5e3))
        : (console.log(`💥 Post ${a} failed permanently after ${u} attempts`),
          (o = o.filter((t) => t.url !== a)),
          delete n[a],
          chrome.runtime.sendMessage({
            action: "linkProcessed",
            linkUrl: a,
            success: !1,
          }),
          m.push({
            postNumber: c + 1,
            status: "failed",
            error: s,
            attempts: u,
            timestamp: new Date().toISOString(),
          }),
          l.push({
            postNumber: c + 1,
            postUrl: a,
            commentLink: "",
            comment: "",
            timestamp: new Date().toISOString(),
            status: "failed",
            error: s,
          }),
          i++,
          c++,
          d("status.failed", "error", {
            current: c,
            total: c + o.length,
            attempts: u,
            error: s,
          }),
          setTimeout(() => {
            e && p();
          }, 3e3));
    } else
      "getCommentResults" === t.action
        ? u({ commentResults: l, isRunning: e })
        : "heartbeat" === t.action &&
          (console.log("Background kept alive!"), u({ status: "alive" }));
  }),
  chrome.runtime.onSuspend.addListener(() => {
    (e = !1), h(), console.log("Extension suspended, stopping all processes");
  }),
  chrome.tabs.onCreated.addListener((t) => {
    console.log(`Tab ${t.id} created`);
  }),
  chrome.tabs.onUpdated.addListener(async (t, e, o) => {
    if (
      "complete" === e.status &&
      o.url &&
      o.url.startsWith("https://x.com") &&
      o.url.includes("/status/")
    ) {
      const { apiKey: e, autoSubmitEnabled: s } = await g();
      if (!e || !s) return;
      const { xUsername: n } = await b(e);
      n &&
        (console.log(
          "Auto-submit comment enabled. Attach script for tracking comment"
        ),
        await chrome.scripting.executeScript({
          target: { tabId: t },
          func: k,
          args: [{ apiKey: e, xUsername: n, postUrl: o.url }],
        }));
    }
  }),
  chrome.tabs.onRemoved.addListener((t, e) => {
    console.log(`Tab ${t} closed`);
  }),
  chrome.runtime.onStartup.addListener(() => {
    console.log("🔌 FlaX AI Extension started");
  });
