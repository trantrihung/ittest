// Vietnamese translations
export default {
  // Extension name and basic info
  extensionName: "FlaX AI",
  extensionDescription: "Công cụ AI mạnh mẽ tự động bình luận thông minh",

  // UI Labels and Buttons
  ui: {
    progress: "Trạng thái & Tiến độ",
    settings: "Cài đặt",
    language: "Ngôn ngữ",
    apiKey: "Gemini API Key",
    postLinks: "Danh sách bài viết",
    delayTime: "Thời gian chờ (giây)",
    commentStyle: "Phong cách bình luận",
    perspective: "Góc nhìn",
    likeMode: "Chế độ thích",
    followMode: "Chế độ theo dõi",
    randomLikeChance: "Tỷ lệ thích ngẫu nhiên (%)",
    randomFollowChance: "Tỷ lệ theo dõi ngẫu nhiên (%)",

    syncInstantly: "⚡ Đồng bộ tức thì",
    manualLinks: "Thêm liên kết thủ công",
    addLinks: "➕ Thêm liên kết",
    linksList: "Danh sách liên kết",
    noLinksAdded:
      "Chưa có liên kết nào được thêm. Vui lòng thêm liên kết thủ công hoặc bật đồng bộ máy chủ.",
    linksSummary: "Tổng: ",
    removeLink: "Xóa liên kết",
    linksAdded: "Đã thêm thành công {{count}} liên kết",
    linkRemoved: "Đã xóa liên kết",

    // Buttons
    start: "🚀 Bắt đầu tự động bình luận",
    stop: "⏹️ Dừng",
    saveSettings: "💾 Lưu cài đặt",
    loadSettings: "📂 Tải cài đặt",
    testApi: "🔍 Kiểm tra Gemini API",
    refreshCredit: "🔄 Làm mới tín dụng",
    clearAllLink: "🗑️ Xóa tất cả",
    clearCompleted: "🗑 Xoá ✅",
    clearResults: "🗑️ Xóa kết quả",
    clearCommentResults: "🗑️ Xóa kết quả",
    exportCommentResults: "📁 Xuất kết quả",
    resetVoice: "🔄 Đặt lại giọng nói",

    // Voice Customization
    voiceCustomization: "🎭 Tùy chỉnh giọng nói",
    voiceCustomDescription:
      "Tinh chỉnh cách AI của bạn đưa ra bình luận về âm điệu và cảm xúc. Các cài đặt này kiểm soát tính cách và phong cách viết.",
    voicePresets: "Mẫu giọng nói",
    voiceRules: "Quy tắc giọng nói",
    toneSettings: "Cài đặt tông điệu",
    signatureMoves: "Đặc trưng cá nhân",
    replyPattern: "Mẫu trả lời (cách nhau bằng dấu phẩy):",
    replyPatternHelp:
      'Định nghĩa các mẫu cụ thể mà AI của bạn nên sử dụng trong trả lời (ví dụ: "diễn giải lại ý chính", "đặt câu hỏi tiếp theo")',
    customPrompt: "Prompt tùy chỉnh",
    customPromptHelp:
      "Ghi đè toàn bộ mẫu lời nhắc. Sử dụng {postContent}, {style}, {perspective} làm các trình giữ chỗ.",
    advanced: "Nâng cao (+1 tín dụng)",

    // Voice Presets
    casual: "Thân mật",
    professional: "Chuyên nghiệp",
    friendly: "Thân thiện",
    witty: "Dí dỏm",
    minimal: "Tối giản",

    // Voice Rules
    lowercaseOnly: "Chỉ chữ thường",
    minimalPunctuation: "Ít dấu câu",
    useEmojis: "Sử dụng biểu tượng",
    slangLevel: "Mức độ lóng",
    slangHelp: "0 = Trang trọng, 10 = Rất thân mật/tiếng lóng",
    hedgeStyle: "Phong cách dè dặt",

    // Hedge Styles
    direct: "Trực tiếp",
    mild: "Nhẹ nhàng",
    heavy: "Thận trọng",

    // Tone Options
    natural: "Tự nhiên",
    positive: "Tích cực",
    nonAcademic: "Không học thuật",

    // Like Modes
    none: "🚫 Không thích - Không thích bất kỳ bài viết nào",
    random: "🎲 Thích Ngẫu Nhiên - Thích bài viết một cách ngẫu nhiên",
    all: "❤️ Thích Tất cả - Thích mọi bài viết",
    followNone: "🚫 Không theo dõi - Không theo dõi bất kỳ tác giả nào",
    followRandom:
      "🎲 Theo dõi Ngẫu Nhiên - Theo dõi tác giả một cách ngẫu nhiên",
    followAll: "👥 Theo dõi Tất cả - Theo dõi mọi tác giả bài viết",

    // Comment Styles
    supportive: "🤝 Hỗ trợ - Đồng ý và khuyến khích",
    analytical: "🧠 Phân tích - Những nhận xét thấu đáo",
    curious: "❓ Tò mò - Đặt câu hỏi phù hợp",
    appreciative: "🙏 Biết ơn - Thể hiện lòng biết ơn",
    insightful: "💡 Sâu sắc - Chia sẻ kiến thức",
    encouraging: "💪 Khích lệ - Mang tính động viên",
    constructive: "🔧 Xây dựng - Giải pháp hữu ích",
    empathetic: "❤️ Đồng cảm - Thể hiện sự cảm thông",
    randomStyle: "🎲 Ngẫu nhiên",
  },

  brand: {
    disclaimer: "Chỉ dành cho thành viên Nhóm APAC",
    joinGroup: "Tham gia Nhóm",
  },

  apacSettings: {
    header: "Cài đặt APAC",
    autoSync: "Tự động Đồng bộ",
    autoSubmitCmt: "Tự động Gửi Bình luận",
  },

  autoSubmitCmt: {
    enabled: "✅ Tự động gửi bình luận đã bật",
    disabled: "❌ Tự động gửi bình luận đã tắt",
    success: "✅ Gửi bình luận thành công",
  },

  sync: {
    title: "Đồng bộ APAC",
    enableSync: "Tự động đồng bộ",
    lastSync: "Đồng bộ lần cuối:",
    syncedLinks: "đã đồng bộ",
    processedLinks: "đã xử lý",
    enabled: "✅ Đồng bộ máy chủ bật - sẽ kiểm tra liên kết mới mỗi 30 phút",
    disabled: "❌ Đồng bộ máy chủ tắt",
    syncing: "🔄 Đang đồng bộ từ máy chủ...",
    syncHasItem:
      "✅ Đã đồng bộ {{addedCount}} liên kết mới/đã cập nhật từ APAC",
    syncNoItem:
      "✅ Đồng bộ máy chủ hoàn tất - không có liên kết mới. Đang chờ 30 phút để đồng bộ tiếp theo",
    success: "✅ Đồng bộ máy chủ hoàn tất",
    error: "❌ Đồng bộ máy chủ thất bại",
  },

  table: {
    source: "Nguồn",
    postLink: "Liên kết bài đăng",
    status: "Trạng thái",
    credit: "Tín dụng",
    action: "Hành động",
    server: "Đồng bộ",
    manual: "Thủ Công",
  },

  // Status Messages
  status: {
    ready: "⏳ Sẵn sàng bắt đầu tự động bình luận",
    starting:
      "🚀 Bắt đầu xử lý {{count}} bài viết với phong cách AI: {{style}}",
    processing:
      "🔍 Đang xử lý bài viết {{current}}/{{total}} (lần thử {{attempt}}/{{maxRetries}})\n📄 Phân tích nội dung và tạo phản hồi AI...",
    waiting: "⏳ Chờ {{seconds}} giây trước khi xử lý bài viết tiếp theo...",
    success:
      '✅ Bài viết {{current}}/{{total}} thành công! ({{attempts}} lần thử){{likeStatus}}\n📝 Bình luận: "{{comment}}"\n📄 Từ bài viết: "{{content}}..."',
    attempt:
      "🔄 Thử lại {{attempt}}/{{maxRetries}} cho bài đăng {{current}}/{{total}}...",
    retry:
      "⚠️ Bài đăng {{current}} thất bại (lần thử {{attempt}}/{{maxRetries}}): {{error}}\n🔄 Thử lại sau 5 giây với tab mới...",
    failed:
      "💥 Bài viết {{current}}/{{total}} thất bại hoàn toàn sau {{attempts}} lần thử: {{error}}",
    completed:
      "🎉 Hoàn thành! {{successful}}/{{total}} bài viết thành công\n📊 Tỷ lệ thành công: {{rate}}%\n⚠️ Thất bại: {{failed}} bài viết\n🔄 Tổng lần thử lại: {{retries}}",
    stopped: "⏹️ Quá trình đã dừng",
    noCredits: "⛔️ Không còn tín dụng. Dừng tự động bình luận",
    testingApi: "🔍 Đang kiểm tra kết nối Gemini API...",
    apiSuccess: "✅ Kết nối Gemini API thành công!",
    creditsRefreshing: "🔄 Đang làm mới tín dụng...",
    creditsRefreshed: "✅ Đã làm mới tín dụng",
    settingsSaved: "💾 Cài đặt đã được lưu",
    settingsLoaded: "📂 Cài đặt đã được tải từ file",
    voicePresetApplied: '🎭 Đã áp dụng mẫu giọng nói "{{preset}}"',
    voiceReset: "🔄 Cài đặt giọng nói đã được đặt lại",
    resultsCleared: "🗑️ Tất cả kết quả đã được xóa",
    commentResultsCleared: "🗑️ Tất cả kết quả bình luận đã được xóa",
    resultsExported: "📁 Bình luận đã được xuất ra file CSV",
    changeLanguage: "✅ Thay đổi ngôn ngữ: {{flag}} {{name}}",
  },

  // Error Messages
  errors: {
    noPostLinks: "❌ Vui lòng nhập danh sách liên kết bài viết",
    noApiKey: "❌ Vui lòng nhập Gemini API key",
    noAPACAccount: "❌ Bạn cần đăng ký tài khoản từ bot X-Checker",
    noValidLinks: "❌ Không tìm thấy liên kết hợp lệ",
    invalidLink: "❌ Liên kết không hợp lệ: {{link}}",
    processRunning: "⚠️ Quá trình đang chạy; vui lòng chờ hoặc dừng trước",
    apiKeyInvalid:
      "❌ API Key không hợp lệ hoặc chưa được xác thực. Vui lòng nhập API Key và nhấn nút 'Kiểm tra Gemini API'.",
    noProcess: "⚠️ Không có quá trình nào đang chạy",
    noCredits: "❌ Không có tín dụng",
    apiError: "❌ Lỗi Gemini API ({{status}}): {{error}}",
    connectionError: "❌ Lỗi kết nối: {{error}}",
    refreshError: "❌ Lỗi làm mới tín dụng: {{error}}",
    settingsError: "❌ Lỗi đọc file cài đặt: {{error}}",
    exportError: "⚠️ Không có kết quả bình luận để xuất",
  },

  // Account Information
  account: {
    availableCredits: "Tín dụng khả dụng",
    walletBalance: "Số dư ví",
    walletAddress: "Địa chỉ ví",
    credits: "tín dụng",
    usdt: "USDT",
  },

  // Progress and Results
  progress: {
    current: "Hiện tại",
    total: "Tổng",
    successful: "Thành công",
    failed: "Thất bại",
    progress: "Tiến độ",
    posts: "bài viết",
    percentage: "{{percent}}%",
  },

  // Comment Results
  commentResults: {
    title: "📝 Kết quả bình luận",
    noResults: "Chưa có bình luận nào được tạo",
    postNumber: "Bài viết #{{number}}",
    liked: "Đã thích",
    notLiked: "Chưa thích",
    postLink: "Liên kết bài viết:",
    commentLink: "Liên kết bình luận:",
    comment: "Bình luận:",
    openPost: "Mở liên kết",
    openComment: "Mở bình luận",
    error: "Lỗi:",
    status: {
      success: "Thành công",
      failed: "Thất bại",
    },
    export: {
      headers: [
        "Số bài viết",
        "Trạng thái",
        "URL bài viết",
        "URL bình luận",
        "Bình luận",
        "Hành động thích",
        "Thời gian",
        "Lỗi",
      ],
    },
  },

  confirmations: {
    clearCommentResults:
      "Bạn có chắc chắn muốn xóa tất cả kết quả bình luận không?",
    clearAllLink: "Bạn có chắc chắn muốn xóa toàn bộ danh sách bài viết không?",
  },

  results: {
    post: "Bài viết",
    attempts: "lần thử",
  },

  // Placeholders and Hints
  placeholders: {
    apiKey: "Nhập Gemini API key của bạn...",
    postLinks: "Nhập liên kết bài viết X (mỗi dòng một liên kết)...",
    signatureMoves:
      "diễn đạt lại quan điểm, đặt câu hỏi tiếp theo, chia sẻ hiểu biết cá nhân",
    customPrompt:
      "Nhập prompt tùy chỉnh... Sử dụng {postContent} để chèn nội dung bài viết.",
  },

  // Tooltips and Help
  help: {
    delayTime: "Thời gian chờ giữa các lần xử lý bài viết (1-60 giây)",
    commentStyle: "Chọn tông điệu và phong cách cho bình luận AI",
    perspective: "Góc nhìn hoặc kiến thức chuyên môn mà AI nên sử dụng",
    likeMode: "Có tự động thích bài viết khi bình luận hay không",
    slangLevel:
      "Mức độ sử dụng tiếng lóng và ngôn ngữ thân mật (0 = trang trọng, 10 = rất thân mật)",
    hedgeStyle: "Mức độ trực tiếp hoặc dè dặt trong phản hồi AI",
    toneSettings:
      "Chọn tối đa 2 tông điệu để kết hợp (tự nhiên, tích cực, không học thuật)",
    signatureMoves: "Hành vi hoặc mẫu cụ thể mà AI nên thể hiện",
    customPrompt:
      "Ghi đè prompt mặc định bằng prompt của bạn. Sử dụng {postContent} để tham chiếu bài viết.",
  },

  // Voice Preset Descriptions
  presets: {
    casual: "Thoải mái, sử dụng chữ thường, biểu tượng và ngôn ngữ thân mật",
    professional:
      "Tông điệu trang trọng với hiểu biết có cấu trúc và chuyên môn",
    friendly: "Ấm áp, khuyến khích, phát triển ý tưởng một cách tích cực",
    witty: "Quan sát thông minh với hài hước tinh tế và phong cách trực tiếp",
    minimal: "Phản hồi ngắn gọn, trực tiếp không cần giải thích thêm",
  },
};
