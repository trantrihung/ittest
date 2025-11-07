// English translations
export default {
  // Extension name and basic info
  extensionName: "FlaX AI",
  extensionDescription: "A powerful AI tool that automates commenting using AI",

  // UI Labels and Buttons
  ui: {
    progress: "Status & Progress",
    settings: "Settings",
    language: "Language",
    apiKey: "API Key",
    postLinks: "Post Links",
    delayTime: "Delay Time (seconds)",
    commentStyle: "Comment Style",
    perspective: "Perspective",
    likeMode: "Like Mode",
    followMode: "Follow Mode",
    randomLikeChance: "Random Like Chance (%)",
    randomFollowChance: "Random Follow Chance (%)",

    syncInstantly: "⚡ Sync Instantly",
    manualLinks: "Manual Add Links",
    addLinks: "➕ Add Links",
    linksList: "Links List",
    noLinksAdded: "No links added yet. Add manual links or enable server sync.",
    linksSummary: "Total: ",
    removeLink: "Remove link",
    linksAdded: "Added {{count}} links successfully",
    linkRemoved: "Link removed",

    // Buttons
    start: "🚀 Start Auto Comment",
    stop: "⏹️ Stop",
    saveSettings: "💾 Save Settings",
    loadSettings: "📂 Load Settings",
    testApi: "🔍 Test API",
    refreshCredit: "🔄 Refresh",
    clearAllLink: "🗑️ Clear All",
    clearCompleted: "🗑 Clear ✅",
    clearResults: "🗑️ Clear",
    clearCommentResults: "🗑️ Clear",
    exportCommentResults: "📁 Export",
    resetVoice: "🔄 Reset Voice",
    changeUsername: "Change Username",

    // Voice Customization
    voiceCustomization: "🎭 Voice Customization",
    voiceCustomDescription:
      "Fine-tune how your AI comments sound and feel. These settings control the personality and writing style.",
    voicePresets: "Voice Presets",
    voiceRules: "Voice Rules",
    toneSettings: "Tone Settings",
    signatureMoves: "Signature Moves",
    replyPattern: "Reply Patterns (comma-separated):",
    replyPatternHelp:
      'Define specific patterns your AI should use in replies (e.g., "reframes the point", "asks follow-up questions")',
    customPrompt: "Custom Prompt",
    customPromptHelp:
      "Override the entire prompt template. Use {postContent}, {style}, {perspective} as placeholders.",
    advanced: "Advanced (+1 credit)",

    // Voice Presets
    casual: "Casual",
    professional: "Professional",
    friendly: "Friendly",
    witty: "Witty",
    minimal: "Minimal",

    // Voice Rules
    lowercaseOnly: "Lowercase Only",
    minimalPunctuation: "Minimal Punctuation",
    useEmojis: "Use Emojis",
    slangLevel: "Slang Level",
    slangHelp: "0 = Formal, 10 = Very casual/slangy",
    hedgeStyle: "Hedge Style",

    // Hedge Styles
    direct: "Direct",
    mild: "Mild",
    heavy: "Heavy",

    // Tone Options
    natural: "Natural",
    positive: "Positive",
    nonAcademic: "Non-Academic",

    // Like Modes
    none: "🚫 No Like - Don't like any posts",
    random: "🎲 Random Like - Like posts randomly",
    all: "❤️ Like All - Like every post",
    followNone: "🚫 No Follow - Don't follow any posts",
    followRandom: "🎲 Random Follow - Follow posts randomly",
    followAll: "👥 Follow All - Follow every post author",

    // Comment Styles
    supportive: "🤝 Supportive - Agreeable and encouraging",
    analytical: "🧠 Analytical - Thoughtful insights",
    curious: "❓ Curious - Ask relevant questions",
    appreciative: "🙏 Appreciative - Show gratitude",
    insightful: "💡 Insightful - Share wisdom",
    encouraging: "💪 Encouraging - Motivational",
    constructive: "🔧 Constructive - Helpful solutions",
    empathetic: "❤️ Empathetic - Show compassion",
    randomStyle: "🎲 Random",

    // Perspectives
    crypto: "Crypto",
    general: "General",
    tech: "Technology",
    business: "Business",
  },

  brand: {
    disclaimer: "⚠️ For Community Members Only",
    joinGroup: "Join Group",
  },

  apacSettings: {
    header: "APAC Settings",
    autoSync: "Auto-Sync",
    autoSubmitCmt: "Auto-Submit Comment",
  },

  autoSubmitCmt: {
    enabled: "✅ Auto-submit comment enabled",
    disabled: "❌ Auto-submit comment disabled",
    success: "✅ Submit comment successfully",
  },

  sync: {
    title: "APAC Sync",
    enableSync: "Auto-sync",
    lastSync: "Last sync:",
    syncedLinks: "synced",
    processedLinks: "processed",
    enabled:
      "✅ Server sync enabled - will check for new links every 30 minutes",
    disabled: "❌ Server sync disabled",
    syncing: "🔄 Syncing from server...",
    success: "✅ Server sync complete",
    syncHasItem: "✅ Synced {{addedCount}} new/updated links from APAC",
    syncNoItem:
      "✅ Server sync complete - no new links. Waiting 30 minutes for next sync",
    error: "❌ Server sync failed",
  },

  table: {
    source: "Source",
    postLink: "Post Link",
    status: "Status",
    credit: "Credit",
    action: "Action",
    server: "Sync",
    manual: "Manual",
  },

  // Status Messages
  status: {
    ready: "⏳ Ready to start auto-commenting",
    starting:
      "🚀 Starting to process {{count}} posts with AI comment style: {{style}}",
    processing:
      "🔍 Processing post {{current}}/{{total}} (attempt {{attempt}}/{{maxRetries}})\n📄 Analyzing content and generating AI response...",
    waiting: "⏳ Waiting {{seconds}}s before processing the next post...",
    success:
      '✅ Post {{current}}/{{total}} successfully! ({{attempts}} attempts){{likeStatus}}\n📝 Comment: "{{comment}}"\n📄 From post: "{{content}}..."',
    attempt:
      "🔄 Attempt {{attempt}}/{{maxRetries}} for post {{current}}/{{total}}...",
    retry:
      "⚠️ Post {{current}} failed (attempt {{attempt}}/{{maxRetries}}): {{error}}\n🔄 Retrying in {{delay}} with fresh tab...",
    failed:
      "💥 Post {{current}}/{{total}} failed permanently after {{attempts}} attempts: {{error}}",
    completed:
      "🎉 Completed! {{successful}}/{{total}} posts successful\n📊 Success rate: {{rate}}%\n⚠️ Failed: {{failed}} posts\n🔄 Total retry attempts used: {{retries}}",
    stopped: "⏹️ Process has been stopped",
    noCredits: "No credits available. Stopping process.",
    "status.batchWait": "Batch complete. Resting for {{minutes}} minute(s)...",
    "status.browsing": "🤖 Browsing feed for {{seconds}}s...",
    "status.contentErrorStop": "❌ Stopped: Failed to load content for multiple consecutive links. X.com may be having issues.",
    "status.changeLanguage": "Changed language to {{name}}",
    testingApi: "🔍 Testing API connection...",
    apiSuccess: "✅ API connection successful!",
    creditsRefreshing: "🔄 Refreshing credits...",
    creditsRefreshed: "✅ Credits refreshed successfully",
    settingsSaved: "💾 Settings have been saved",
    settingsLoaded: "📂 Settings loaded from file",
    voicePresetApplied: '🎭 Applied "{{preset}}" voice preset',
    voiceReset: "🔄 Voice settings reset to default",
    resultsCleared: "🗑️ All results have been deleted",
    commentResultsCleared: "🗑️ All comment results have been deleted",
    resultsExported: "📁 Comments have been exported to a CSV file",
    changeLanguage: "✅ Language changed: {{flag}} {{name}}",
  },

  // Error Messages
  errors: {
    noPostLinks: "❌ Please enter the list of post links",
    noApiKey: "❌ Please enter the API key",
    noAPACAccount: "❌ You need to register account from X-Checker bot",
    noValidLinks: "❌ No valid link found",
    invalidLink: "❌ Invalid link: {{link}}",
    processRunning: "⚠️ Process is running; please wait or stop it first",
    noProcess: "⚠️ No processes are running",
    noCredits: "❌ No credits available",
    apiError: "❌ API error ({{status}}): {{error}}",
    connectionError: "❌ Connection error: {{error}}",
    refreshError: "❌ Refresh credits error: {{error}}",
    settingsError: "❌ Error reading settings file: {{error}}",
    exportError: "⚠️ No comment results to export",
  },

  // Account Information
  account: {
    availableCredits: "Available Credits",
    walletBalance: "Wallet Balance",
    tgUsername: "Telegram Username",
    xUsername: "X Username",
    walletAddress: "Wallet Address",
    credits: "credits",
    usdt: "USDT",
  },

  // Progress and Results
  progress: {
    current: "Current",
    total: "Total",
    successful: "Success",
    failed: "Failed",
    progress: "Progress",
    posts: "posts",
    percentage: "{{percent}}%",
  },

  // Comment Results
  commentResults: {
    title: "📝 Comment Results",
    noResults: "No comments have been made yet",
    postNumber: "Post #{{number}}",
    liked: "Liked",
    notLiked: "Not Liked",
    postLink: "Post Link:",
    commentLink: "Comment Link:",
    comment: "Comment:",
    openPost: "Open Link",
    openComment: "Open Comment",
    error: "Error:",
    status: {
      success: "Success",
      failed: "Failed",
    },
    export: {
      headers: [
        "Post Number",
        "Status",
        "Post URL",
        "Comment URL",
        "Comment",
        "Like Action",
        "Timestamp",
        "Error",
      ],
    },
  },

  confirmations: {
    clearCommentResults: "Are you sure you want to clear all comment results?",
    clearAllLink: "Are you sure you want to clear all links list?",
  },

  results: {
    post: "Post",
    attempts: "attempts",
  },

  // Placeholders and Hints
  placeholders: {
    apiKey: "Enter your API key here...",
    postLinks: "Enter X post links (one per line)...",
    signatureMoves:
      "reframes the point, asks follow-up questions, shares personal insights",
    customPrompt:
      "Enter your custom prompt here... Use {postContent} to insert the post content.",
  },

  // Tooltips and Help
  help: {
    delayTime: "Time to wait between processing posts (1-60 seconds)",
    commentStyle: "Choose the tone and style for AI-generated comments",
    perspective: "The perspective or domain knowledge the AI should use",
    likeMode: "Whether to automatically like posts while commenting",
    slangLevel:
      "How much slang and casual language to use (0 = formal, 10 = very casual)",
    hedgeStyle: "How direct or tentative the AI should be in responses",
    toneSettings:
      "Select up to 2 tones to blend (natural, positive, non-academic)",
    signatureMoves: "Specific behaviors or patterns the AI should exhibit",
    customPrompt:
      "Override the default prompt with your own. Use {postContent} to reference the post.",
  },

  // Voice Preset Descriptions
  presets: {
    casual: "Relaxed, uses lowercase, emojis, and casual language",
    professional: "Formal tone with structured insights and expertise",
    friendly: "Warm, encouraging, builds on ideas positively",
    witty: "Clever observations with subtle humor and direct style",
    minimal: "Concise, direct responses without elaboration",
  },
};
