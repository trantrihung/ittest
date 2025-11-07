// =================================================================================
// FlaX AI - background.js (v3 - Refactored with Persistent State & Correct Scope)
// =================================================================================

const STORAGE_KEY = "autoCommenterState";
let workingTabId = null;
let isProcessingLock = false; // In-memory lock to prevent concurrent tab operations

// ==================================
// 1. STATE MANAGEMENT HELPERS
// ==================================

/**
 * Saves the provided state to chrome.storage.local.
 * @param {object} state The state to save.
 */
async function saveState(state) {
  try {
    await chrome.storage.local.set({ [STORAGE_KEY]: state });
  } catch (error) {
    console.error("Error saving state:", error);
  }
}

/**
 * Loads the current state from chrome.storage.local.
 * @returns {Promise<object>} The current state.
 */
async function loadState() {
  try {
    const result = await chrome.storage.local.get(STORAGE_KEY);
    const defaultState = {
      isRunning: false,
      queue: [],
      settings: {},
      retryAttempts: {},
      totalProcessed: 0,
      successful: 0,
      failed: 0,
      commentResults: [],
      linksProcessedInBatch: 0,
      consecutiveContentFailures: 0,
    };
    return { ...defaultState, ...(result[STORAGE_KEY] || {}) };
  } catch (error) {
    console.error("Error loading state:", error);
    return {
      isRunning: false,
      queue: [],
      settings: {},
      retryAttempts: {},
      totalProcessed: 0,
      successful: 0,
      failed: 0,
      commentResults: [],
      linksProcessedInBatch: 0,
      consecutiveContentFailures: 0,
    };
  }
}

// ==================================
// 2. CORE PROCESSING LOGIC
// ==================================

/**
 * Main function to process the next link in the queue.
 */
async function processNextLink() {
  if (isProcessingLock) {
    console.log("⚠️ Already processing a link, skipping duplicate call.");
    return;
  }

  const state = await loadState();

  if (!state.isRunning || state.queue.length === 0) {
    console.log("✅ No more links to process or process stopped. Halting.");
    if (state.isRunning) {
      const rate =
        state.totalProcessed > 0
          ? Math.round((state.successful / state.totalProcessed) * 100)
          : 0;
      updateStatus("status.completed", "success", {
        successful: state.successful,
        total: state.totalProcessed,
        failed: state.failed,
        retries: "N/A",
        rate: rate,
      });
      state.isRunning = false;
      await saveState(state);
    }
    return;
  }

  isProcessingLock = true;
  const linkData = state.queue[0];
  const postUrl = linkData.url;
  const attemptNum = (state.retryAttempts[postUrl] || 0) + 1;

  state.retryAttempts[postUrl] = attemptNum;
  await saveState(state);

  // Notify sidepanel that this link has started processing
  chrome.runtime.sendMessage({
    action: "linkStartProcessing",
    linkUrl: postUrl,
  });

  updateStatus("status.processing", "info", {
    current: state.totalProcessed + 1,
    total: state.totalProcessed + state.queue.length,
    attempt: attemptNum,
    maxRetries: 3,
  });
  console.log(
    `Processing post (attempt ${attemptNum}): ${postUrl} [${linkData.source}]`
  );

  try {
    if (!isValidUrl(postUrl)) throw new Error("Invalid URL");

    let tabId;
    if (workingTabId) {
      const tabExists = await chrome.tabs.get(workingTabId).catch(() => null);
      if (tabExists) {
        await chrome.tabs.update(workingTabId, { url: postUrl, active: true });
        tabId = workingTabId;
      } else {
        const newTab = await chrome.tabs.create({ url: postUrl, active: true });
        workingTabId = newTab.id;
        tabId = newTab.id;
      }
    } else {
      const newTab = await chrome.tabs.create({ url: postUrl, active: true });
      workingTabId = newTab.id;
      tabId = newTab.id;
    }

    setTimeout(
      async () => {
        try {
          if (!(await chrome.tabs.get(tabId).catch(() => null))) {
            throw new Error("The tab has been closed");
          }
          const loadedState = await loadState();

          // New per-post emoji logic
          const settingsForThisPost = { ...loadedState.settings };
          const emojiMode = settingsForThisPost.emojiMode || 'none';
          let useEmojisForThisPost;
          let emojiInstructionText; // Declare new variable

          if (emojiMode === 'none') {
            useEmojisForThisPost = false;
            emojiInstructionText = "Do NOT use any emojis.";
          } else if (emojiMode === 'allow') {
            useEmojisForThisPost = true;
            emojiInstructionText = "Integrate 1-2 emojis naturally within the comment's text to add emphasis or emotion, not just at the end.";
          } else if (emojiMode === 'random') {
            useEmojisForThisPost = Math.random() < 0.5; // 50% chance
            if (useEmojisForThisPost) {
                emojiInstructionText = "Integrate 1-2 emojis naturally within the comment's text to add emphasis or emotion, not just at the end.";
            } else {
                emojiInstructionText = "Do NOT use any emojis.";
            }
          }
          
          // Ensure voice_rules exists before assigning to it
          if (!settingsForThisPost.voiceSettings.voice_rules) {
              settingsForThisPost.voiceSettings.voice_rules = {};
          }
          settingsForThisPost.voiceSettings.voice_rules.use_emojis = useEmojisForThisPost;
          settingsForThisPost.voiceSettings.emojiInstruction = emojiInstructionText; // Add to voiceSettings

          await chrome.scripting.executeScript({
            target: { tabId: tabId },
            func: injectContentScript,
            args: [
              {
                ...settingsForThisPost, // Use the modified settings
                postNumber: loadedState.totalProcessed + 1,
                totalPosts:
                  loadedState.totalProcessed + loadedState.queue.length,
                currentAttempt: attemptNum,
                maxRetries: 3,
                tabId: tabId,
                postUrl: postUrl,
                linkSource: linkData.source,
              },
            ],
          });
        } catch (e) {
          console.error("Script injection failed:", e);
          chrome.runtime.sendMessage({
            action: "postError",
            error: `Script injection failed: ${e.message}`,
            postUrl: postUrl,
            currentAttempt: attemptNum,
            shouldRetry: attemptNum < 3,
            linkSource: linkData.source,
          });
        }
      },
      attemptNum === 1 ? 4000 : 6000
    );
  } catch (t) {
    console.warn("Error processing post:", t);
    chrome.runtime.sendMessage({
      action: "postError",
      error: t.message,
      postUrl: postUrl,
      currentAttempt: attemptNum,
      shouldRetry: attemptNum < 3,
      linkSource: linkData.source,
    });
  }
}

// ==================================
// 3. MESSAGE HANDLER IMPLEMENTATIONS
// ==================================

async function handleStart(message) {
  console.log("Starting auto-comment process...");

  const settings = message.data;

  const links = message.links;

  // Initialize a fresh state for the new run

  const initialState = {
    ...(await loadState()), // Keep some old state like settings if needed, but overwrite runtime props

    isRunning: true,

    settings: settings,

    queue: links || [],

    retryAttempts: {},

    totalProcessed: 0,

    successful: 0,

    failed: 0,

    commentResults: [],

    linksProcessedInBatch: 0,

    consecutiveContentFailures: 0,
  };

  await saveState(initialState);

  if (initialState.queue.length > 0) {
    processNextLink();
  } else {
    console.log("Start command received but no links were provided.");

    updateStatus("status.ready", "info");
  }
}

async function handleStop() {
  console.log("Stopping auto-comment process...");

  const state = await loadState();

  state.isRunning = false;

  await saveState(state);

  closeWorkingTab();

  isProcessingLock = false;

  // Clear any pending alarms when stopping
  chrome.alarms.clear("nextLinkAlarm");

  updateStatus("status.stopped", "info");
}

async function handleUpdateLinks(links) {
  const state = await loadState();

  const oldQueueCount = state.queue.length;

  state.queue = links || [];

  await saveState(state);

  console.log(`Updated links queue: ${state.queue.length} links`);

  // This logic is for auto-starting if links are added (e.g. by sync) while the process is already running but idle.

  if (state.isRunning && oldQueueCount === 0 && state.queue.length > 0) {
    processNextLink();
  }
}

async function handlePostProcessed(message) {
  isProcessingLock = false; // Unlock processing for the next link

  const state = await loadState();

  if (!state.isRunning) return;

  if (message.success) {
    state.linksProcessedInBatch++;

    await saveState(state); // Save batch progress

    // Check for batch rest

    if (
      state.settings.linksPerBatch &&
      state.linksProcessedInBatch >= state.settings.linksPerBatch &&
      state.queue.length > 0
    ) {
      state.linksProcessedInBatch = 0;

      await saveState(state);

      const restTime = (state.settings.restTimeMinutes || 1) * 60 * 1000;

      updateStatus("status.batchWait", "info", {
        minutes: state.settings.restTimeMinutes,
      });

      // Use chrome.alarms instead of setTimeout
      chrome.alarms.create("nextLinkAlarm", {
        delayInMinutes: restTime / 60000,
      });

      return;
    }

            // If skipped due to already commented, don't check for credits, just proceed to next post.

            if (message.isSkipped) { // Kiểm tra flag isSkipped

                console.log("✅ Post skipped due to already commented. Proceeding to next post without credit check.");

                chrome.alarms.create("nextLinkAlarm", { // Schedule next link immediately or after a short delay

                    delayInMinutes: 500 / 60000, // Short delay to allow tab closing/cleanup

                });

                return; // Stop further processing in this function

            }

        

            // Check for credits for actual commenting posts

            if (message.remainCredits === null || message.remainCredits >= 1) {
      // New "Browse Feed" logic

      const delaySeconds = (state.settings.delayTime || 5) + Math.random() * 30;

      const delayMillis = 1000 * delaySeconds;

      updateStatus("status.waiting", "info", {
        seconds: delaySeconds.toFixed(1),
      }); // Changed status key and added .toFixed(1)

      // New flow:
      // 1. Set up a listener to detect when the homepage has loaded.
      // 2. Tell the content script to click the home button, which triggers navigation.
      // 3. The listener will fire, see the homepage URL, and inject the browsing script.

      const listener = (tabId, changeInfo, tab) => {
        if (tabId === workingTabId) {
          // Only log for the tab we care about
          console.log(
            "onUpdated event fired for working tab:",
            JSON.stringify({
              changeInfo,
              tab_url: tab ? tab.url : "no tab object",
            })
          );
        }
        // Wait for the home page to finish loading in the correct tab
        if (
          tabId === workingTabId &&
          changeInfo.status === "complete" &&
          tab.url &&
          (tab.url.includes("x.com/home") ||
            tab.url.includes("twitter.com/home"))
        ) {
          console.log(
            "Homepage navigation complete. Triggering browsing script."
          );

          // Add a small delay to ensure the content script is fully loaded and ready for events.
          setTimeout(() => {
            console.log("Waited 2000ms, now injecting browsing script.");
            // Now that the home page is loaded, inject the script to start browsing
            chrome.scripting
              .executeScript({
                target: { tabId: workingTabId },
                func: (delay) =>
                  window.dispatchEvent(
                    new CustomEvent("startBrowsingFeed", {
                      detail: { delayMillis: delay },
                    })
                  ),
                args: [delayMillis],
              })
              .catch((err) =>
                console.error("Failed to inject browsing trigger script:", err)
              );
          }, 2000); // 2000ms delay

          // Clean up the listener to prevent it from firing again
          chrome.tabs.onUpdated.removeListener(listener);
        }
      };

      // STEP 1: Add the listener BEFORE triggering the navigation
      chrome.tabs.onUpdated.addListener(listener);

      // STEP 2: Tell content script to click the home button
      console.log("Instructing content script to click home button.");
      if (workingTabId) {
        chrome.scripting
          .executeScript({
            target: { tabId: workingTabId },
            func: () => window.dispatchEvent(new CustomEvent("clickHomeButton")),
          })
          .catch((err) => {
            console.error("Failed to inject clickHomeButton trigger:", err);
            // If injection fails, we must remove the listener to avoid leaks
            chrome.tabs.onUpdated.removeListener(listener);
          });
      } else {
        console.error("Cannot click home button: workingTabId is not set.");
        // If workingTabId is missing, the listener would be leaked, so remove it.
        chrome.tabs.onUpdated.removeListener(listener);
      }

      // Use chrome.alarms instead of setTimeout
      chrome.alarms.create("nextLinkAlarm", {
        delayInMinutes: delayMillis / 60000,
      });
    } else {
      console.log("⛔️ No credits available. Stopping auto-commenting.");

      updateStatus("status.noCredits", "error", {});

      await handleStop();
    }
  } else {
    // Not success, but processed (e.g., permanent failure)

    // Use chrome.alarms instead of setTimeout for short delay
    chrome.alarms.create("nextLinkAlarm", { delayInMinutes: 3000 / 60000 });
  }
}

async function handlePostSuccess(message) {
  const state = await loadState();

  // Reset consecutive failure counter on any success

  state.consecutiveContentFailures = 0;

  state.queue = state.queue.filter((link) => link.url !== message.postUrl);

  delete state.retryAttempts[message.postUrl];

  state.successful++;

  // Only count as "processed" if it wasn't a skip

  if (message.comment !== "[Skipped - Already Commented]") {
    state.totalProcessed++;
  }

  state.commentResults.push({
    postNumber: state.totalProcessed,

    postUrl: message.postUrl,

    commentLink: message.commentLink || "",

    comment: message.comment || "",

    timestamp: new Date().toISOString(),

    status: "success",

    likeAction: message.likeAction || "no_action",
  });

  await saveState(state);

  chrome.runtime.sendMessage({
    action: "linkProcessed",
    linkUrl: message.postUrl,
    success: true,
  });

  const likeStatus = message.likeAction === "like" ? " | ❤️ Liked" : "";

  updateStatus("status.success", "success", {
    current: state.totalProcessed,

    total: state.totalProcessed + state.queue.length,

    attempts: message.currentAttempt || 1,

    likeStatus: likeStatus,

    comment: message.comment,

    content: (message.originalContent || "").substring(0, 50),
  });

  chrome.runtime.sendMessage({
    action: "updateCredits",
    remainCredits: message.remainCredits,
    postUrl: message.postUrl,
  });
}

async function handlePostError(message) {
  isProcessingLock = false;

  let state = await loadState();

  if (!state.isRunning) return;

  const { error: errorMessage, errorCode, postUrl, currentAttempt } = message;

  console.warn(
    `Error processing post ${postUrl} (attempt ${currentAttempt}):`,
    errorMessage
  );

  const willRetry = message.shouldRetry && currentAttempt < 3;

  // NEW: Handle X_USERNAME_INVALID error immediately
  if (errorCode === "X_USERNAME_INVALID") {
    console.error("🚨 CRITICAL ERROR: X Username is invalid or expired. Stopping process.");
    await handleStop();
    updateStatus("status.xUsernameInvalid", "error", { message: errorMessage });
    await chrome.storage.local.remove("xUsername"); // Clear stored username to force re-detection
    return; // Stop further processing for this error
  }

  if (errorCode === 403) {
    // Handle 403 (No Credits) immediately

    console.log("⛔️ No credits available. Stop auto-commenting");

    if (message.tabId) chrome.tabs.remove(message.tabId).catch(() => {});

    await handleStop();

    updateStatus("status.noCredits", "error", {});

    // Reset consecutive failures here too, as it's a different type of stop

    state.consecutiveContentFailures = 0;

    await saveState(state);

    return;
  }

  if (willRetry) {
    // If retrying, we don't modify consecutiveContentFailures yet.

    // It only matters when a post *permanently* fails.

    // The counter will be reset by handlePostSuccess if it eventually succeeds.

    // Or incremented if it permanently fails due to content error.

    // For now, just proceed with retry logic.

    const isThirdAttempt = currentAttempt === 2;
    let retryDelay = 5000; // Default to 5 seconds

    if (isThirdAttempt && errorMessage === "Unable to read the post content") {
      retryDelay = 300000; // 5 minutes for 3rd attempt of content error
    }

    const delayMessage = isThirdAttempt ? "5 minutes" : "5 seconds";

    console.log(
      `🔄 Will retry post ${postUrl} (attempt ${
        currentAttempt + 1
      }/3) in ${delayMessage}`
    );

    updateStatus("status.retry", "warning", {
      current: state.totalProcessed + 1,

      attempt: currentAttempt,

      maxRetries: 3,

      error: errorMessage,

      delay: delayMessage,
    });

    // Use chrome.alarms instead of setTimeout
    chrome.alarms.create("nextLinkAlarm", {
      delayInMinutes: retryDelay / 60000,
    });
  } else {
    // Post failed permanently (no more retries)

    console.log(
      `💥 Post ${postUrl} failed permanently after ${currentAttempt} attempts`
    );

    // Update consecutiveContentFailures ONLY if this post permanently failed due to content error

    if (errorMessage === "Unable to read the post content") {
      state.consecutiveContentFailures =
        (state.consecutiveContentFailures || 0) + 1;

      console.log(
        `🚨 Consecutive content failures count: ${state.consecutiveContentFailures}`
      );
    } else {
      // Reset if permanent failure is for a different reason (e.g., API error, invalid URL)

      state.consecutiveContentFailures = 0;

      console.log(
        "✅ Consecutive content failures reset due to different error type."
      );
    }

    await saveState(state); // Save counter state after permanent failure

    // Check if the circuit breaker should trip *after* a permanent failure

    if (state.consecutiveContentFailures >= 2) {
      console.log(
        "🚨 CIRCUIT BREAKER TRIPPED: Detected 2 consecutive content loading failures. Stopping process."
      );

      await handleStop();

      updateStatus("status_contentErrorStop", "error");

      // Reset the counter for the next time the user starts the process

      const finalState = await loadState();

      finalState.consecutiveContentFailures = 0;

      await saveState(finalState);

      return; // Stop all further processing
    }

    // Proceed with existing permanent failure logic

    state.queue = state.queue.filter((link) => link.url !== postUrl);

    delete state.retryAttempts[postUrl];

    state.failed++;

    state.totalProcessed++;

    state.linksProcessedInBatch++;

    state.commentResults.push({
      postNumber: state.totalProcessed,

      postUrl: postUrl,

      commentLink: "",

      comment: "",

      timestamp: new Date().toISOString(),

      status: "failed",

      error: errorMessage,
    });

    await saveState(state);

    chrome.runtime.sendMessage({
      action: "linkProcessed",
      linkUrl: postUrl,
      success: false,
    });

    updateStatus("status.failed", "error", {
      current: state.totalProcessed,

      total: state.totalProcessed + state.queue.length,

      attempts: currentAttempt,

      error: errorMessage,
    });

    handlePostProcessed({ success: false });
  }
}

// ==================================

// 4. GENERAL HELPERS

// ==================================

function updateStatus(status, type, options = {}) {
  loadState().then((state) => {
    chrome.runtime.sendMessage({
      action: "updateStatus",

      status: status,

      type: type,

      options: options,

      progress: {
        current: state.totalProcessed,

        total: state.totalProcessed + state.queue.length,

        successful: state.successful,

        failed: state.failed,
      },

      commentResults: state.commentResults,
    });
  });
}

function closeWorkingTab() {
  if (workingTabId) {
    chrome.tabs.remove(workingTabId).catch(() => {});

    workingTabId = null;
  }
}

function isValidUrl(url) {
  try {
    const parsedUrl = new URL(url);

    return (
      (parsedUrl.hostname.includes("x.com") ||
        parsedUrl.hostname.includes("twitter.com")) &&
      url.includes("/status/")
    );
  } catch {
    return false;
  }
}

function injectContentScript(settings) {
  console.log(
    `Initializing content-aware processing for post ${settings.postNumber}/${settings.totalPosts} (attempt ${settings.currentAttempt})`
  );

  window.autoCommentSettings = settings;

  window.dispatchEvent(
    new CustomEvent("startAutoComment", {
      detail: settings,
      tabId: settings.tabId,
    })
  );
}

// ==================================

// 5. CHROME API LISTENERS

// ==================================

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "nextLinkAlarm") {
    processNextLink();
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  let isAsync = false; // Flag to indicate if sendResponse will be called asynchronously

  (async () => {
    switch (message.action) {
      case "startAutoComment":
        await handleStart(message);
        break;
      case "stopAutoComment":
        await handleStop();
        break;
      case "updateLinksList":
        await handleUpdateLinks(message.links);
        break;
      case "postProcessed":
        await handlePostProcessed(message);
        break;
      case "postSuccess":
        await handlePostSuccess(message);
        break;
      case "postError":
        await handlePostError(message);
        break;
      case "getCommentResults":
        isAsync = true; // This case will call sendResponse
        const state = await loadState();
        sendResponse({
          commentResults: state.commentResults,
          isRunning: state.isRunning,
        });
        break;
    }
  })();
  // Only return true if sendResponse will be called asynchronously.
  return isAsync;
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setOptions({ path: "sidepanel.html", enabled: true });
});

chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});

chrome.runtime.onSuspend.addListener(async () => {
  console.log("Extension suspended, stopping processes...");
  await handleStop();
});

chrome.runtime.onStartup.addListener(() => {
  console.log(
    "🔌 FlaX AI Extension started. State will be loaded on first action."
  );
});
