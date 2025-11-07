// Server URL - Railway (Fixed URL)
// const t = "http://localhost:3000"; // Local
const t = "https://compassionate-success-production.up.railway.app"; // Railway
let e = !1,
  n = !1,
  o,
  a;

// Content script loaded
function i() {
  a = setInterval(() => {
    chrome.runtime.sendMessage({ action: "heartbeat" });
  }, 1e4);
}
function s() {
  a && clearInterval(a);
}
function c(t, e) {
  const n = Math.random() * (e - t) + t;
  return new Promise((t) => setTimeout(t, n));
}
async function r(t) {
  const e = await y();
  for (const o of e) {
    const e = await g(o);
    if (!e) continue;
    const a = e.href || e.getAttribute("href");
    if (a && a.includes("/status/")) {
      let e = a;
      if (
        (a.startsWith("/") && (e = `https://x.com${a}`),
        !e.toLowerCase().includes(t.toLowerCase()))
      )
        continue;
      return (n = !1), console.log("Found comment link:", e), e;
    }
  }
}
async function l(t) {
  if (!e)
    try {
      const e = t.xUsername,
        n = t.postUrl,
        o = await r(e);
      if (!o) return setTimeout(l, 5e3, t), void 0;
      const a = void 0;
      if (!(await b(n, o, "paid", t)).success) return;
      chrome.runtime.sendMessage({
        action: "updateStatus",
        status: "autoSubmitCmt.success",
        type: "success",
        options: {},
      }),
        u("Comment submitted successfully!");
    } catch (t) {
      console.warn(`❌ Error tracking submit comment: ${t}`);
    }
}
function u(t, e = "success", n = 3e3) {
  const o = document.getElementById("x-auto-comment-toast");
  o && o.remove();
  const a = document.createElement("div");
  (a.id = "x-auto-comment-toast"),
    (a.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <div style="width: 20px; height: 20px;">
        ${
          "success" === e
            ? '<svg fill="#10B981" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>'
            : '<svg fill="#EF4444" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>'
        }\n      </div>
      <span style="color: white; font-weight: 500;">${t}</span>
    </div>
  `),
    Object.assign(a.style, {
      position: "fixed",
      top: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      backgroundColor: "success" === e ? "#059669" : "#DC2626",
      color: "white",
      padding: "12px 20px",
      borderRadius: "8px",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
      zIndex: "10000",
      fontFamily: "system-ui, -apple-system, sans-serif",
      fontSize: "14px",
      opacity: "0",
      transition: "all 0.3s ease",
      minWidth: "250px",
      textAlign: "center",
    }),
    document.body.appendChild(a),
    setTimeout(() => {
      (a.style.opacity = "1"),
        (a.style.transform = "translateX(-50%) translateY(0)");
    }, 10),
    setTimeout(() => {
      (a.style.opacity = "0"),
        (a.style.transform = "translateX(-50%) translateY(10px)"),
        setTimeout(() => {
          a.parentNode && a.parentNode.removeChild(a);
        }, 300);
    }, n);
}
async function d(t) {
  i();
  const e = t.postNumber || 1,
    n = t.totalPosts || 1,
    a = t.currentAttempt || 1,
    l = 3,
    u = t.postUrl,
    d = t.xUsername;
  try {
    console.log(`🔄 Processing post ${e}/${n} (attempt ${a}/3)`);

    // Check for existing comments
    console.log(`🔍 Checking for existing comments from @${d}...`);
    let alreadyCommented = false;
    try {
      await c(2000, 3000);
      const commentElements = await y();
      if (commentElements && commentElements.length > 0) {
        for (const commentEl of commentElements) {
          const userLinkEl = commentEl.querySelector(
            '[data-testid="User-Name"] a[href^="/"]'
          );
          if (userLinkEl) {
            const authorHandle = userLinkEl.getAttribute("href").substring(1);
            if (authorHandle.toLowerCase() === d.toLowerCase()) {
              alreadyCommented = true;
              break;
            }
          }
        }
      }
    } catch (checkError) {
      console.warn(
        "Could not check for existing comments, proceeding anyway:",
        checkError
      );
    }

    if (alreadyCommented) {
      console.log(
        `✅ User @${d} has already commented on this post. Skipping.`
      );
      chrome.runtime.sendMessage({
        tabId: o,
        action: "postSuccess",
        comment: "[Skipped - Already Commented]",
        remainCredits: t.remainCredits,
        originalContent: "",
        postNumber: e,
        currentAttempt: a,
        postUrl: u,
        commentLink: "",
        likeAction: "no_action",
        linkSource: t.linkSource,
      }).catch(() => {}); // Thêm .catch để xử lý Promise
      setTimeout(() => {
        chrome.runtime.sendMessage({
          tabId: o,
          action: "postProcessed",
          postNumber: e,
          remainCredits: t.remainCredits,
          success: !0,
          isSkipped: true, // Thêm flag này
        }).catch(() => {});
      }, 1000);
      return; // Stop processing
    }
    console.log(`👍 No existing comments found. Proceeding to comment.`);

    console.log("🔍 DEBUG: Content script received data:", t);
    console.log("🔍 DEBUG: Follow Mode in content:", t.followMode);
    console.log(
      "🔍 DEBUG: Random Follow Chance in content:",
      t.randomFollowChance
    );
    a > 1 &&
      chrome.runtime.sendMessage({
        action: "updateStatus",
        status: "status.attempt",
        type: "info",
        options: { attempt: a, maxRetries: 3, current: e, total: n },
      });

    // 1. TÌM CONTENT SỚM (tối đa 15s, tìm thấy sớm thì dừng ngay)
    console.log("📄 Extracting post content (max 15s, stop early if found)...");
    const s = await H();
    if (!s || 0 === s.trim().length)
      throw new Error("Unable to read the post content");
    console.log("✅ Post content extracted:", s.substring(0, 100) + "...");

    // LIKE LOGIC MOVED HERE, as requested.
    let v = "no_action";
    const M = t.likeMode || "none";
    if ("all" === M) v = "like";
    else if ("random" === M) {
      const e = t.randomLikeChance || 50;
      v = 100 * Math.random() < e ? "like" : "no_action";
    }
    if ("like" === v) {
      console.log("❤️ Attempting to like post before commenting...");
      const likeResult = await f();
      console.log("Like result:", likeResult ? "Success" : "Failed");
    }

    // 2. GỬI API NGAY (không đợi response)
    console.log("🚀 Starting API call in background...");
    let apiPromise = h(t, s);
    let apiResult = null;
    let apiError = null;

    // Lắng nghe kết quả API (không block)
    apiPromise
      .then((result) => {
        apiResult = result;
        console.log("✅ API responded with comment");
      })
      .catch((error) => {
        apiError = error;
        console.error("❌ API error:", error);
      });

    // 3. FOLLOW LOGIC (song song với API)
    try {
      console.log("🔍 DEBUG: Starting FOLLOW LOGIC...");
      let followAction = "no_follow";
      const followMode = t.followMode || "none";
      console.log("🎯 Follow Mode Check:", followMode);

      if ("all" === followMode) {
        followAction = "follow";
        console.log("✅ Follow Mode: ALL - Will follow every post author");
      } else if ("random" === followMode) {
        const followChance = t.randomFollowChance || 30;
        const randomValue = Math.random() * 100;
        followAction = randomValue < followChance ? "follow" : "no_follow";
        console.log("🎲 Follow Mode: RANDOM", {
          followChance: followChance + "%",
          randomValue: randomValue.toFixed(2),
          willFollow: followAction === "follow",
        });
      } else {
        console.log("🚫 Follow Mode: NONE - Will not follow any post author");
      }

      if ("follow" === followAction) {
        console.log(
          "🚀 FOLLOW MODE ACTIVATED - Attempting to follow post author..."
        );
        const followResult = await followPostAuthor();
        console.log("📊 Follow result:", followResult ? "SUCCESS" : "FAILED");
      } else {
        console.log("🚫 FOLLOW SKIPPED: Follow mode is", followMode);
      }
    } catch (followError) {
      console.error("❌ ERROR in follow logic:", followError);
    }

    // 4. HUMAN SIMULATION
    console.log("🔍 Starting human behavior simulation...");
    await A(); // Phase 1: Initial exploration
    await I(); // Phase 2: Reading/scrolling (tăng gấp 2-3 lần)
    await D(); // Phase 3: Focusing

    // 5. ĐỢI API RESPONSE (nếu chưa có thì lặp Phase 2)
    console.log("⏳ Checking API response status...");
    let waitCount = 0;
    const maxWait = 10; // Tối đa 10 lần lặp Phase 2

    while (!apiResult && !apiError && waitCount < maxWait) {
      console.log(
        `⏳ API still processing... Running Phase 2 again (${
          waitCount + 1
        }/${maxWait})`
      );
      await I(); // Lặp Phase 2 để đợi API
      waitCount++;
      await c(1000, 2000); // Đợi thêm 1-2s
    }

    // Kiểm tra timeout
    if (!apiResult && !apiError) {
      console.warn("⚠️ API timeout - waiting one more time...");
      try {
        apiResult = await Promise.race([
          apiPromise,
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("API timeout after 30s")), 30000)
          ),
        ]);
      } catch (timeoutError) {
        throw timeoutError;
      }
    }

    // Kiểm tra lỗi API
    if (apiError) {
      throw apiError;
    }

    if (!apiResult) {
      throw new Error("API response is null");
    }

    const { comment: m, remainCredits: w } = apiResult;
    let p = w;
    console.log("✅ Got AI comment:", m);

    // 6. TIẾP TỤC COMMENT PROCESS
    console.log("🔍 DEBUG: Finding comment input...");
    const commentInput = await C();
    if (!commentInput) throw new Error("Comment input field not found");
    console.log("Found comment input!");

    console.log("⌨️ Typing comment...");
    await U(commentInput);
    await P(commentInput, m);
    await c(2e3, 3e3);

    console.log("🔍 Finding submit button...");
    const submitBtn = await F();
    if (!submitBtn) throw new Error("Submit button not found");
    console.log("Found submit button, clicking...");

    await B(submitBtn);
    await c(4e3, 6e3);
    console.log("📎 Extracting comment link...");

    const commentLink = await r(d);
    console.log("Comment link extracted:", commentLink);

    // KIỂM TRA: Phải có comment link mới coi là thành công
    if (!commentLink) {
      throw new Error(
        "Failed to extract comment link - comment may not have been posted"
      );
    }
    // Post-submission scrolling and like logic removed from here as requested.

    console.log(`✅ Post ${e} processed successfully on attempt ${a}`);

    // 8. GỌI SERVER ĐỂ TRỪ CREDIT
    if (commentLink) {
      const creditResult = await b(u, commentLink, "paid", t);
      if (!creditResult.success) {
        throw { code: creditResult.errorCode, message: creditResult.message }; // Throw the specific error
      }
      creditResult.success && (p = creditResult.remainCredits);
    }

    chrome.runtime.sendMessage({
      tabId: o,
      action: "postSuccess",
      comment: m,
      remainCredits: p,
      originalContent: s.substring(0, 200),
      postNumber: e,
      currentAttempt: a,
      postUrl: u,
      commentLink: commentLink,
      likeAction: v,
      linkSource: t.linkSource,
    }).catch(() => {}); // Thêm .catch để xử lý Promise

    setTimeout(() => {
      chrome.runtime.sendMessage({
        tabId: o,
        action: "postProcessed",
        postNumber: e,
        remainCredits: p,
        success: !0,
      }).catch(() => {}); // Thêm .catch để xử lý Promise
    }, 3e3);
  } catch (n) {
    console.warn(`❌ Error processing post ${e} (attempt ${a}):`, n.message),
      chrome.runtime.sendMessage({
        tabId: o,
        action: "postError",
        error: n.message,
        errorCode: n.code,
        postNumber: e,
        currentAttempt: a,
        maxRetries: 3,
        shouldRetry: a < 3,
        postUrl: u,
        linkSource: t.linkSource,
      }).catch(() => {}); // Thêm .catch để xử lý Promise
  }
  s();
}
async function f() {
  try {
    console.log("Searching for like button...");
    const t = await m();
    if (!t) return console.warn("Like button not found"), !1;
    const e = void 0;
    if (await w(t))
      return console.log("Post is already liked, skipping..."), !0;
    console.log("Found like button, attempting to like..."),
      await c(1e3, 2500),
      await U(t),
      await c(500, 1e3),
      await B(t),
      await c(1e3, 2e3);
    const n = void 0;
    return (await p(t))
      ? (console.log("✅ Successfully liked the post"), !0)
      : (console.warn("❌ Like verification failed"), !1);
  } catch (t) {
    return console.error("Error attempting to like post:", t), !1;
  }
}

async function followPostAuthor() {
  try {
    console.log("Searching for follow button...");

    // Tìm follow button với nhiều selector khác nhau
    const followSelectors = [
      '[data-testid*="follow"]', // Dynamic testid như "4364113219-follow"
      '[aria-label*="Follow"]', // English "Follow"
      '[aria-label*="Seguir"]', // Spanish "Seguir"
      '[aria-label*="Suivre"]', // French "Suivre"
      '[aria-label*="フォロー"]', // Japanese "Follow"
      'button[aria-label*="Follow"]',
      'button[aria-label*="Seguir"]',
      '[role="button"][aria-label*="Follow"]',
      '[role="button"][aria-label*="Seguir"]',
      'div[role="button"][aria-label*="Follow"]',
      'div[role="button"][aria-label*="Seguir"]',
    ];

    let followButton = null;
    for (const selector of followSelectors) {
      followButton = document.querySelector(selector);
      if (followButton) {
        console.log(`Found follow button with selector: ${selector}`);
        console.log(`Follow button element:`, followButton);
        console.log(
          `Follow button aria-label:`,
          followButton.getAttribute("aria-label")
        );
        break;
      }
    }

    if (!followButton) {
      console.log("Follow button not found with any selector");
      return false;
    }

    const ariaLabel = followButton.getAttribute("aria-label");
    if (ariaLabel) {
      // Kiểm tra các trạng thái "đã follow" bằng nhiều ngôn ngữ
      const alreadyFollowingPatterns = [
        "Following",
        "Unfollow", // English
        "Siguiendo",
        "Dejar de seguir", // Spanish
        "Suivant",
        "Ne plus suivre", // French
        "フォロー中",
        "フォロー解除", // Japanese
        "Đang theo dõi",
        "Bỏ theo dõi", // Vietnamese
        "Takip ediliyor",
        "Takibi bırak", // Turkish
      ];

      const isAlreadyFollowing = alreadyFollowingPatterns.some((pattern) =>
        ariaLabel.includes(pattern)
      );

      if (isAlreadyFollowing) {
        console.log("Already following this user");
        return true;
      }
    }

    console.log("Found follow button, attempting to follow...");
    console.log("🔍 Follow button before click:", followButton);

    await c(1e3, 2500);
    console.log("⏳ Waiting before click...");

    await U(followButton);
    console.log("🎯 Scrolled to follow button");

    await c(500, 1e3);
    console.log("⏳ Waiting before actual click...");

    await B(followButton);
    console.log("🖱️ Clicked follow button!");

    await c(1e3, 2e3);
    console.log("⏳ Waiting after click to verify...");

    // Kiểm tra lại aria-label sau khi click
    const newAriaLabel = followButton.getAttribute("aria-label");
    console.log("🔍 Follow button aria-label after click:", newAriaLabel);

    // Kiểm tra xem có thành công không
    const successPatterns = [
      "Following",
      "Unfollow", // English
      "Siguiendo",
      "Dejar de seguir", // Spanish
      "Suivant",
      "Ne plus suivre", // French
      "フォロー中",
      "フォロー解除", // Japanese
      "Đang theo dõi",
      "Bỏ theo dõi", // Vietnamese
      "Takip ediliyor",
      "Takibi bırak", // Turkish
    ];

    const isNowFollowing = successPatterns.some(
      (pattern) => newAriaLabel && newAriaLabel.includes(pattern)
    );

    if (isNowFollowing) {
      console.log("✅ SUCCESS: Successfully followed the post author!");
      return true;
    } else {
      console.log("❌ FAILED: Follow button click did not change state");
      console.log("🔍 Original aria-label:", ariaLabel);
      console.log("🔍 New aria-label:", newAriaLabel);
      return false;
    }
  } catch (error) {
    console.error("Error following post author:", error);
    return false;
  }
}
async function m() {
  const t = [
    '[data-testid="like"]',
    '[aria-label*="Like"]',
    'button[aria-label*="Like"]',
    '[role="button"][aria-label*="Like"]',
    'div[role="button"][aria-label*="Like"]',
  ];
  for (let e = 0; e < 15; e++)
    for (const e of t)
      try {
        const t = document.querySelectorAll(e);
        for (const n of t)
          if (null !== n.offsetParent && !n.disabled) {
            const t = n.closest("button") || n.querySelector("button") || n;
            if (t) return console.log("Found like button with selector:", e), t;
          }
      } catch (t) {
        console.log("Like button selector error:", t);
      }
  return null;
}
async function w(t) {
  try {
    const e = t.getAttribute("aria-label")?.toLowerCase() || "";
    if (e.includes("unlike") || e.includes("liked")) return !0;
    const n = t.querySelector("svg path");
    if (n) {
      const t = n.getAttribute("fill"),
        e = n.getAttribute("style");
      if ("#f91880" === t || (e && e.includes("rgb(249, 24, 128)"))) return !0;
    }
    const o = void 0,
      a = (t.closest('[data-testid="like"]') || t).className || "";
    return !(!a.includes("liked") && !a.includes("active"));
  } catch (t) {
    return console.error("Error checking if post is already liked:", t), !1;
  }
}
async function p(t) {
  try {
    return await c(500, 1e3), await w(t);
  } catch (t) {
    return console.error("Error verifying like success:", t), !1;
  }
}
async function h(e, n) {
  try {
    let o = e.commentStyle || "supportive";
    if ("random" === o) {
      const t = [
        "supportive",
        "analytical",
        "curious",
        "appreciative",
        "insightful",
        "encouraging",
        "constructive",
        "empathetic",
      ];
      o = t[Math.floor(Math.random() * t.length)];
    }
    // Sử dụng fake API key trực tiếp, server sẽ convert thành real API key
    const serverApiKey = e.apiKey;
    console.log("🔑 Using fake API key:", serverApiKey);
    const i = e.perspective;
    const s = e.voiceSettings; // Đây là voiceSettings được gửi lên server

    let requestBody;
    if (s && s.custom_prompt && s.custom_prompt.trim().length > 0) {
      console.log("📝 Using custom prompt from voiceSettings.");
      requestBody = {
        postContent: n,
        customPrompt: s.custom_prompt,
        emojiInstruction: s.emojiInstruction, // Vẫn gửi emojiInstruction
        // Các cài đặt khác như commentStyle, perspective, voiceRules sẽ không được gửi riêng biệt
        // Server sẽ chịu trách nhiệm điền các placeholder trong customPrompt
      };
    } else {
      console.log("📝 Using default prompt settings.");
      requestBody = {
        postContent: n,
        commentStyle: o,
        perspective: i,
        voiceSettings: s, // voiceSettings bao gồm custom_prompt (nếu có), emojiInstruction, signature_moves, tone, voice_rules
      };
    }

    console.log(
      "🤖 Sending prompt data to server:",
      JSON.stringify(requestBody, null, 2)
    );

    // Thêm timeout 45s cho API call
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000);

    try {
      const c = await fetch(`${t}/api/generateComment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": serverApiKey,
          "ngrok-skip-browser-warning": !0,
        },
        body: JSON.stringify(requestBody), // Gửi requestBody đã được tạo
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!c.ok)
        throw {
          code: c.status,
          message: `API error: ${c.status} ${c.statusText}`,
        };
      const response = await c.json();
      return {
        comment: response.data.comment,
        remainCredits: null,
      };
    } catch (fetchError) {
      clearTimeout(timeoutId);
      if (fetchError.name === "AbortError") {
        throw {
          code: "TIMEOUT",
          message: "API timeout after 45 seconds",
        };
      }
      throw fetchError;
    }
  } catch (t) {
    throw (console.warn("Error generating AI comment:", t), t);
  }
}
async function b(e, n, o, a) {
  try {
    console.log(`Submitting comment to server for post: ${e}. Comment: ${n}`);
    const serverApiKey = localStorage.getItem("serverApiKey") || a.apiKey;

    // Nếu đang ở direct-gemini-mode, skip server submission
    if (serverApiKey === "direct-gemini-mode") {
      console.log("✅ Direct Gemini mode - Comment generated successfully");
      return {
        success: true,
        message: "Comment generated in direct mode",
        data: {
          remainCredits: "∞",
          creditsUsed: 0,
        },
      };
    }

    const i = await fetch(`${t}/link/submitComment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": serverApiKey,
        "ngrok-skip-browser-warning": !0,
      },
      body: JSON.stringify({
        comment: n,
        type: o,
        postUrl: e,
        xUsername: a.xUsername,
      }),
    });
    if (i.ok) {
      console.log(`✅ Successfully submitted comment to server for: ${e}`);
      const t = void 0;
      return {
        success: !0,
        remainCredits: (await i.json()).data.remainCredits,
      };
    } else {
      const errorResponse = await i.json().catch(() => ({ message: `Server error: ${i.status}` }));
      const errorMessage = errorResponse.message || `Failed to submit comment: ${i.status}`;
      let errorCode = `SERVER_ERROR_${i.status}`;

      if (errorMessage.includes("Invalid X Username") || errorMessage.includes("X Username mismatch")) {
          errorCode = "X_USERNAME_INVALID";
      }

      console.warn(`⚠️ Failed to submit comment to server: ${errorMessage}`);
      return { success: false, errorCode: errorCode, message: errorMessage };
    }
  } catch (t) {
    return (
      console.warn("❌ Error submitting comment to server:", t), { success: !1, errorCode: "NETWORK_ERROR", message: t.message }
    );
  }
}
async function y() {
  try {
    const t = document.querySelectorAll('[data-testid="tweet"]');
    return console.log(`Found ${t.length} comment elements`), t;
  } catch (t) {
    return console.error("Error finding our comment:", t), null;
  }
}
async function g(t) {
  try {
    const e = [
      "time",
      "time a",
      "a time",
      'a[href*="/status/"]',
      '[href*="/status/"]',
      '[role="link"]',
      '[role="button"]',
      "button",
    ];
    for (const n of e) {
      const e = t.querySelectorAll(n);
      for (const t of e) {
        const e = t.href || t.getAttribute("href"),
          o = t.parentElement?.href || t.parentElement?.getAttribute("href");
        if (e && e.includes("/status/")) return t;
        if (o && o.includes("/status/")) return t.parentElement;
        if (n.includes("time")) {
          let e = t.parentElement,
            n = 0;
          for (; e && n < 3; ) {
            const t = e.href || e.getAttribute("href");
            if (t && t.includes("/status/")) return e;
            (e = e.parentElement), n++;
          }
        }
      }
    }
    const n = t.querySelectorAll("*");
    for (const t of n) {
      const e = t.href || t.getAttribute("href");
      if (e && e.includes("/status/")) return t;
    }
    return null;
  } catch (t) {
    return console.error("Error finding clickable link:", t), null;
  }
}
async function v(t) {
  try {
    console.log("Attempting to click element and get URL...");
    const e = window.location.href;
    return (
      console.log("Original URL:", e),
      new Promise(async (n) => {
        let o = !1,
          a;
        const i = (t) => {
          o || ((o = !0), a && clearInterval(a), n(t));
        };
        (a = setInterval(() => {
          const t = window.location.href;
          t !== e &&
            t.includes("/status/") &&
            (console.log("URL changed to:", t),
            setTimeout(() => {
              window.location.href !== e &&
                (console.log("Navigating back to original URL..."),
                window.history.back());
            }, 1e3),
            i(t));
        }, 100)),
          setTimeout(() => {
            i(null);
          }, 1e4);
        try {
          t.scrollIntoView({ behavior: "smooth", block: "center" }),
            await c(500, 1e3),
            t.href
              ? (console.log("Element has direct href:", t.href), i(t.href))
              : (console.log("Clicking element..."), await B(t));
        } catch (t) {
          console.error("Error clicking element:", t), i(null);
        }
      })
    );
  } catch (t) {
    return console.error("Error in clickAndGetUrl:", t), null;
  }
}
// Hàm mới: Tìm content sớm (tối đa 25s, tìm thấy sớm thì dừng ngay)
async function H() {
  console.log("Starting early content extraction (max 25s)...");
  const startTime = Date.now();
  const maxTime = 25000; // 25 seconds (Increased from 15s)
  let content = null;

  try {
    // Thử tìm content mỗi 500ms
    while (!content && Date.now() - startTime < maxTime) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`⏱️ Trying to find content... (${elapsed}s)`);

      // Thử method 1
      content = await M();
      if (content) {
        console.log(`✅ Found content via Method 1 after ${elapsed}s`);
        return content;
      }

      // Thử method 2
      content = await x();
      if (content) {
        console.log(`✅ Found content via Method 2 after ${elapsed}s`);
        return content;
      }

      // Đợi 500ms trước khi thử lại
      await c(500, 500);
    }

    // Hết thời gian mà vẫn không tìm thấy
    if (!content) {
      console.warn("❌ Could not find content within 15s");
      return "";
    }

    return content;
  } catch (t) {
    console.error("Error in early content extraction:", t);
    return "";
  }
}

// Hàm cũ giữ lại để compatibility
async function k() {
  console.log("Starting enhanced post content extraction...");
  try {
    await c(1e3, 2e3);
    const t = await M();
    if (t) return console.log("✅ Found main post content via Method 1"), t;
    const e = await x();
    return e
      ? (console.log("✅ Found first article post content via Method 2"), e)
      : (console.warn("❌ Could not extract post content with any method"), "");
  } catch (t) {
    return console.error("Error in extractPostContent:", t), "";
  }
}
async function M() {
  try {
    const t = document.querySelectorAll('article[data-testid="tweet"]');
    if (0 === t.length)
      return console.log('No articles found with data-testid="tweet"'), null;
    const e = t[0];
    console.log("Found main article element");
    const n = [
      '[data-testid="tweetText"]',
      '[data-testid="tweetText"] span',
      "div[lang] span",
      ".css-1dbjc4n .css-901oao span",
    ];
    for (const t of n) {
      const n = e.querySelectorAll(t);
      for (const e of n) {
        const n = e.textContent?.trim();
        if (n && n.length > 10 && S(n))
          return console.log(`Found main post text with selector: ${t}`), T(n);
      }
    }
    return console.log("Could not find text content in main article"), null;
  } catch (t) {
    return console.error("Error in findMainPostContent:", t), null;
  }
}
async function x() {
  try {
    const t = document.querySelectorAll("article");
    console.log(`Checking ${t.length} article elements`);
    for (let e = 0; e < Math.min(t.length, 3); e++) {
      const n = t[e];
      if ($(n)) {
        console.log(`Article ${e} appears to be a reply/comment, skipping`);
        continue;
      }
      const o = E(n);
      if (o && o.length > 15 && S(o))
        return console.log(`Found valid content in article ${e}`), T(o);
    }
    return null;
  } catch (t) {
    return console.error("Error in findFirstArticlePost:", t), null;
  }
}
function E(t) {
  const e = [
    '[data-testid="tweetText"]',
    '[data-testid="tweetText"] span',
    "div[lang]",
    "div[lang] span",
  ];
  for (const n of e) {
    const e = t.querySelectorAll(n);
    for (const t of e) {
      const e = t.textContent?.trim();
      if (e && e.length > 10) return e;
    }
  }
  return null;
}
function $(t) {
  try {
    const e = [
      '[aria-label*="Reply to"]',
      '[aria-label*="Replying to"]',
      'span:contains("Replying to")',
      '[data-testid="reply"]',
    ];
    for (const n of e) if (t.querySelector(n)) return !0;
    const n = t.textContent || "",
      o = [
        /^@\w+/,
        /Replying to @/,
        /Show replies/i,
        /^Reply$/,
        /This Tweet was deleted/i,
      ];
    for (const t of o) if (t.test(n)) return !0;
    return !1;
  } catch (t) {
    return console.error("Error checking if reply/comment:", t), !1;
  }
}
function S(t) {
  if (!t || t.length < 10) return !1;
  const e = [
    /^(Reply|Repost|Quote|Like|Share)$/i,
    /^Show replies$/i,
    /^Show additional replies$/i,
    /^This Tweet was deleted$/i,
    /^Tweet unavailable$/i,
    /^\d+[hms]$/,
    /^@\w+\s*$/,
    /^(Following|Follow)$/i,
    /^(\d+\s*)?(replies?|retweets?|quotes?|likes?)$/i,
    /^Show this thread$/i,
    /^Translate post$/i,
    /^Read \d+ replies$/i,
  ];
  for (const n of e) if (n.test(t.trim())) return !1;
  const n = void 0;
  return !(t.split(/\s+/).filter((t) => /[a-zA-Z]/.test(t)).length < 2);
}
function T(t) {
  try {
    const e = document.createElement("div");
    e.innerHTML = t;
    let n = e.textContent || e.innerText;
    return (
      (n = n.normalize("NFC")),
      (n = n.replace(/\s+/g, " ").trim()),
      console.log("Original text:", t),
      console.log("Decoded text:", n),
      n
    );
  } catch (e) {
    return console.error("Error decoding text:", e), t;
  }
}
async function C() {
  const t = [
      '[data-testid="tweetTextarea_0"]',
      '[data-testid="tweetTextarea_1"]',
      '[data-testid="tweetTextarea_2"]',
      ".public-DraftEditor-content",
      ".DraftEditor-root .public-DraftStyleDefault-block",
      'div[contenteditable="true"][role="textbox"]',
      'div[contenteditable="true"]',
      '[aria-label*="Tweet your reply"]',
      '[aria-label*="Post your reply"]',
      '[aria-label*="Post text"]',
    ],
    e = 30;
  for (let n = 0; n < e; n++) {
    for (const e of t)
      try {
        const t = document.querySelector(e);
        if (
          t &&
          null !== t.offsetParent &&
          ("true" === t.contentEditable ||
            t.closest(".DraftEditor-root") ||
            t.hasAttribute("data-testid"))
        )
          return t;
      } catch (t) {
        console.log("Input selector error:", t);
      }
    await c(400, 800);
  }
  return null;
}
async function F() {
  const t = [
    '[data-testid="tweetButtonInline"]',
    '[data-testid="tweetButton"]',
    'button[aria-label*="Post"]',
    'button[aria-label*="Reply"]',
    '[role="button"][aria-label*="Post"]',
  ];
  for (let e = 0; e < 15; e++) {
    for (const e of t)
      try {
        const t = document.querySelector(e);
        if (t && null !== t.offsetParent && !t.disabled) {
          // Ưu tiên các button có data-testid chính xác (tweetButtonInline hoặc tweetButton)
          if (e.includes('data-testid="tweetButton')) {
            console.log(`Found submit button with selector: ${e}`);
            return t;
          }

          // Với các selector khác, kiểm tra thêm text/aria-label
          const n = t.textContent?.toLowerCase() || "",
            o = t.getAttribute("aria-label")?.toLowerCase() || "";
          if (
            (n.includes("post") ||
              n.includes("reply") ||
              o.includes("post") ||
              o.includes("reply")) &&
            !t.disabled
          ) {
            console.log(`Found submit button with selector: ${e}`);
            return t;
          }
        }
      } catch (t) {
        console.log("Send button selector error:", t);
      }
    await c(600, 1e3);
  }
  return null;
}
async function P(t, e) {
  try {
    console.log(`Starting DraftJS-compatible typing...\nText: ${e}`),
      t.focus(),
      await c(1e3, 1500),
      await R(t, e),
      console.log("DraftJS typing completed");
  } catch (t) {
    throw (console.warn("Error in typeToDraftJSEditor:", t), t);
  }
}
async function R(t, e) {
  const n = void 0,
    o = window.getSelection().getRangeAt(0);
  o.deleteContents();
  const a = [];
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    try {
      const t = document.createTextNode(i);
      o.insertNode(t), o.setStartAfter(t), o.setEndAfter(t), a.push(t);
      let e = 50 * Math.random() + 30;
      " " === i && (e += 50 * Math.random() + 25),
        i.match(/[.!?]/) && (e += 100 * Math.random() + 50),
        "," === i && (e += 40 * Math.random() + 20),
        Math.random() < 0.08 && (e += 250 * Math.random() + 150),
        Math.random() < 0.15 && (e *= 0.6),
        await c(e, e + 20);
    } catch (e) {
      console.warn(`Error typing character ${i}:`, e);
      const n = t.textContent || "";
      (t.textContent = n + i),
        t.dispatchEvent(new Event("input", { bubbles: !0 })),
        await c(80, 120);
    }
  }
  const i = new InputEvent("input", {
    inputType: "insertText",
    data: e,
    bubbles: !0,
  });
  t.dispatchEvent(i),
    a.forEach((t) => {
      t.remove();
    }),
    o.deleteContents();
}
async function browseFeed(delayMillis) {
  console.log(`[browseFeed] EXECUTION STARTED. Will scroll for ${delayMillis}ms.`);
  // Now accepts delayMillis
  // Since findScrollableFeedElement() now always returns window, we can simplify
  console.log(`[browseFeed] Using window for pixel-based scrolling.`);

  const startTime = Date.now();
  while (Date.now() - startTime < delayMillis) { // Scroll until delayMillis is over
    // In-post like scroll amount: 150 to 1150 pixels
    const scrollAmount = (150 + Math.random() * 1000) * (Math.random() > 0.5 ? 1 : -1);
    // In-post like scroll duration: 350 to 750ms
    const scrollDuration = 350 + 400 * Math.random();
    await X(0, scrollAmount, scrollDuration, window); // Directly pass window
    // Pause between scrolls, similar to in-post logic
    await c(300 + Math.random() * 200, 500 + Math.random() * 500); // Adjusted for in-post like pauses
  }
  console.log("[browseFeed] Homepage browsing finished.");
}

async function L() {
  console.log("Simulating realistic human reading behavior...");
  const t = Date.now();
  await A(),
    await I(),
    await D(),
    console.log(`Human behavior simulation completed in ${Date.now() - t}ms`);
}
async function A() {
  console.log("Phase 1: Initial page exploration...");
  for (let t = 0; t < 3; t++) {
    const e = 1e3 * Math.random() + 100,
      n = 0 === t || Math.random() > 0.5 ? 1 : -1;
    await X(0, e * n, 300 + 200 * Math.random()),
      await c(200, 500),
      Math.random() < 0.6 && (await z());
  }
}
async function I() {
  console.log("Phase 2: Reading and detailed scrolling...");
  // TĂNG GẤP 2-3 LẦN: từ (4-6) lên (10-16)
  const t = Math.floor(7 * Math.random()) + 10;
  console.log(`📖 Phase 2 will perform ${t} scrolling actions`);

  for (let e = 0; e < t; e++) {
    let n, o, a, i;
    if (
      (e < 2
        ? ((n = 1e3 * Math.random() + 200),
          (o = 1),
          (a = 400 + 300 * Math.random()))
        : e < t - 1
        ? ((n = 1e3 * Math.random() + 150),
          (o = Math.random() > 0.35 ? 1 : -1),
          (a = 350 + 400 * Math.random()))
        : ((n = 1e3 * Math.random() + 100),
          (o = Math.random() > 0.7 ? 1 : -1),
          (a = 300 + 200 * Math.random())),
      await X(0, n * o, a),
      (i =
        0 === e || e === t - 1
          ? 400 + 600 * Math.random()
          : 200 + 400 * Math.random()),
      await c(i, i + 100),
      Math.random() < 0.4 && (await Y()),
      Math.random() < 0.3)
    ) {
      const t = 50 * (Math.random() - 0.5);
      await X(0, t, 150), await c(100, 200);
    }
  }
  console.log("Phase 2: Return to top..."), await X(0, -1e6, 150);
}
async function D() {
  console.log("Phase 3: Focusing on main content...");
  const t = document.querySelector('[data-testid="tweetText"], article');
  if (t) {
    await U(t, "center"), await c(800, 1200);
    for (let t = 0; t < 2; t++) {
      const t = 30 * (Math.random() - 0.5);
      await X(0, t, 200), await c(300, 500);
    }
    await N(t);
  }
}
async function X(t, e, n = 500, scrollElement = window) {
  // Added scrollElement parameter
  return new Promise((o) => {
    const a = Date.now();
    // Get current scroll position based on the element
    const i =
      scrollElement === window
        ? scrollElement.pageXOffset || scrollElement.scrollX || 0
        : scrollElement.scrollLeft;
    const s =
      scrollElement === window
        ? scrollElement.pageYOffset || scrollElement.scrollY || 0
        : scrollElement.scrollTop;

    function c() {
      const r = Date.now() - a,
        l = Math.min(r / n, 1),
        u = 1 - Math.pow(1 - l, 3);
      const targetScrollX = i + t * u;
      const targetScrollY = s + e * u;

      if (scrollElement === window) {
        window.scrollTo(targetScrollX, targetScrollY);
      } else {
        scrollElement.scrollLeft = targetScrollX;
        scrollElement.scrollTop = targetScrollY;
      }

      if (l < 1) {
        requestAnimationFrame(c);
      } else {
        o();
      }
    }
    requestAnimationFrame(c);
  });
}
async function U(t, e = "center") {
  const n = t.getBoundingClientRect(),
    o = n.top + window.pageYOffset,
    a = o - window.innerHeight / 2 + n.height / 2,
    i = void 0,
    s = void 0,
    c = ("center" === e ? a : o - 100) - window.pageYOffset;
  await X(0, c, 600 + 400 * Math.random());
}
async function findScrollableFeedElement() {
  console.log("Forcing window scrolling as requested by user.");
  return window; // Always return window for scrolling
}

async function z() {
  const t = Math.floor(3 * Math.random()) + 2;
  for (let e = 0; e < t; e++) {
    const t = Math.random() * window.innerWidth,
      e = Math.random() * window.innerHeight,
      n = new MouseEvent("mousemove", { clientX: t, clientY: e, bubbles: !0 });
    document.dispatchEvent(n), await c(100, 300);
  }
}
async function N(t) {
  const e = t.getBoundingClientRect(),
    n = Math.floor(4 * Math.random()) + 3;
  for (let o = 0; o < n; o++) {
    const n = e.left + Math.random() * e.width,
      o = e.top + Math.random() * e.height,
      a = new MouseEvent("mousemove", { clientX: n, clientY: o, bubbles: !0 });
    t.dispatchEvent(a), await c(150, 300);
  }
}
async function Y() {
  const t = void 0,
    e = [];
  if (
    ([
      "a",
      "button",
      '[role="button"]',
      '[data-testid*="like"]',
      '[data-testid*="retweet"]',
      '[aria-label*="Reply"]',
      '[aria-label*="Repost"]',
    ].forEach((t) => {
      const n = void 0;
      document.querySelectorAll(t).forEach((t) => {
        null !== t.offsetParent && e.push(t);
      });
    }),
    e.length > 0)
  ) {
    const t = e[Math.floor(Math.random() * e.length)],
      n = t.getBoundingClientRect();
    if (n.top >= 0 && n.bottom <= window.innerHeight) {
      const e = new MouseEvent("mouseover", {
        clientX: n.left + n.width / 2,
        clientY: n.top + n.height / 2,
        bubbles: !0,
      });
      t.dispatchEvent(e), await c(200, 500);
      const o = new MouseEvent("mouseout", { bubbles: !0 });
      t.dispatchEvent(o);
    }
  }
}
async function O(t) {
  console.log(`Waiting ${t}ms for page to fully load...`), await c(t, t);
}
async function B(t) {
  try {
    t.scrollIntoView({ behavior: "smooth", block: "center" }),
      await c(500, 1e3),
      t.dispatchEvent(new MouseEvent("mouseover", { bubbles: !0 })),
      await c(200, 400);
    const e = t.getBoundingClientRect(),
      n = e.left + e.width * (0.3 + 0.4 * Math.random()),
      o = e.top + e.height * (0.3 + 0.4 * Math.random());
    t.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: !0, clientX: n, clientY: o })
    ),
      await c(50, 150),
      t.dispatchEvent(
        new MouseEvent("mouseup", { bubbles: !0, clientX: n, clientY: o })
      ),
      t.dispatchEvent(
        new MouseEvent("click", { bubbles: !0, clientX: n, clientY: o })
      ),
      console.log("Element clicked successfully");
  } catch (t) {
    throw (console.warn("Error clicking element:", t), t);
  }
}
window.addEventListener("startAutoComment", async (t) => {
  if (e) return;
  e = !0;
  const n = t.detail;
  (o = n.tabId), await d(n);
}),
  window.addEventListener("trackSubmitComment", (t) => {
    n || ((n = !0), console.log(t.detail), l(t.detail));
  }),
  window.addEventListener("startBrowsingFeed", (event) => {
    console.log(
      "[content.js] 'startBrowsingFeed' event received with detail:",
      event.detail
    );
    browseFeed(event.detail.delayMillis);
  });

async function waitForElement(selector, byXPath = false, timeout = 10000) {
  const startTime = Date.now();
  console.log(`Waiting for element: ${selector}`);
  while (Date.now() - startTime < timeout) {
    let element;
    if (byXPath) {
      element = document.evaluate(
        selector,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue;
    } else {
      element = document.querySelector(selector);
    }
    if (element && null !== element.offsetParent) {
      console.log(`✅ Element found: ${selector}`);
      return element;
    }
    await c(500, 500); // wait 500ms
  }
  console.warn(`Timeout waiting for element: ${selector}`);
  return null;
}

async function clickHomeButtonHandler() {
  console.log("Received request to click home button.");
  try {
    const homeButtonXpath = '//a[@href="/home"]';
    const homeButton = await waitForElement(homeButtonXpath, true, 5000);

    if (!homeButton) {
      console.error(
        "Home button not found. Navigating to x.com/home as a fallback."
      );
      window.location.href = "https://x.com/home";
      return;
    }

    console.log("Clicking home button to navigate home.");
    await B(homeButton); // Use the existing robust click function
  } catch (error) {
    console.error("Error in clickHomeButtonHandler:", error);
  }
}

window.addEventListener("clickHomeButton", clickHomeButtonHandler);

console.log("🚀 X Auto Comment content script loaded and ready");