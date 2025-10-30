// Turkish translations
export default {
  // Extension name and basic info
  extensionName: "FlaX AI",
  extensionDescription:
    "Yapay zeka kullanarak otomatik yorum yapan güçlü bir araç",

  // UI Labels and Buttons
  ui: {
    progress: "Durum & İlerleme",
    settings: "Ayarlar",
    language: "Dil",
    apiKey: "API Anahtarı",
    postLinks: "Gönderi Bağlantıları",
    delayTime: "Bekleme Süresi (saniye)",
    commentStyle: "Yorum Stili",
    perspective: "Bakış Açısı",
    likeMode: "Beğeni Modu",
    followMode: "Takip Modu",
    randomLikeChance: "Rastgele Beğeni Oranı (%)",
    randomFollowChance: "Rastgele Takip Oranı (%)",

    syncInstantly: "⚡ Anında Senkronize Et",
    manualLinks: "Manuel Bağlantı Ekle",
    addLinks: "➕ Bağlantı Ekle",
    linksList: "Bağlantılar Listesi",
    noLinksAdded:
      "Henüz bağlantı eklenmedi. Manuel bağlantılar ekleyin veya sunucu senkronizasyonunu etkinleştirin.",
    linksSummary: "Toplam: ",
    removeLink: "Bağlantıyı Kaldır",
    linksAdded: "{{count}} bağlantı başarıyla eklendi",
    linkRemoved: "Bağlantı kaldırıldı",

    // Buttons
    start: "🚀 Otomatik Yorumu Başlat",
    stop: "⏹️ Durdur",
    saveSettings: "💾 Ayarları Kaydet",
    loadSettings: "📂 Ayarları Yükle",
    testApi: "🔍 API Test Et",
    refreshCredit: "🔄 Yenile",
    clearAllLink: "🗑️ Tümünü Temizle",
    clearCompleted: "🗑 Temizle ✅",
    clearResults: "🗑️ Temizle",
    clearCommentResults: "🗑️ Yorumları Temizle",
    exportCommentResults: "📁 Dışa Aktar",
    resetVoice: "🔄 Ses Ayarlarını Sıfırla",

    // Voice Customization
    voiceCustomization: "🎭 Ses Özelleştirme",
    voiceCustomDescription:
      "AI yorumlarınızın nasıl duyulduğunu ve hissedildiğini ince ayar yapın. Bu ayarlar, kişiliği ve yazım stilini kontrol eder.",
    voicePresets: "Ses Ön Ayarları",
    voiceRules: "Ses Kuralları",
    toneSettings: "Ton Ayarları",
    signatureMoves: "İmza Hareketleri",
    replyPattern: "Yanıt Desenleri (virgülle ayrılmış):",
    replyPatternHelp:
      "AI’nın yanıtlarında kullanması gereken belirli desenleri tanımlayın (ör. „noktayı yeniden çerçeveler”, „izleyen sorular sorar”)",
    customPrompt: "Özel İstem",
    customPromptHelp:
      "Tüm istem şablonunu geçersiz kılın. Yer tutucular olarak {postContent}, {style}, {perspective} kullanın.",
    advanced: "Gelişmiş (+1 kredi)",

    // Voice Presets
    casual: "Rahat",
    professional: "Profesyonel",
    friendly: "Arkadaşça",
    witty: "Nüktedan",
    minimal: "Minimal",

    // Voice Rules
    lowercaseOnly: "Sadece Küçük Harf",
    minimalPunctuation: "Minimal Noktalama",
    useEmojis: "Emoji Kullan",
    slangLevel: "Argo Seviyesi",
    slangHelp: "0 = Resmi, 10 = Çok samimi/argo",
    hedgeStyle: "Kaçamak Stili",

    // Hedge Styles
    direct: "Doğrudan",
    mild: "Yumuşak",
    heavy: "Ağır",

    // Tone Options
    natural: "Doğal",
    positive: "Pozitif",
    nonAcademic: "Akademik Olmayan",

    // Like Modes
    none: "🚫 Beğenme - Gönderileri beğenmeyin",
    random: "🎲 Rastgele Beğeni - Gönderileri rastgele beğenme",
    all: "❤️ Hepsini Beğen - Her gönderiyi beğen",
    followNone: "🚫 Takip Etme - Hiçbir yazarı takip etmeyin",
    followRandom: "🎲 Rastgele Takip - Yazarları rastgele takip etme",
    followAll: "👥 Hepsini Takip Et - Her gönderi yazarını takip et",

    // Comment Styles
    supportive: "🤝 Destekleyici - Uyumlu ve cesaretlendirici",
    analytical: "🧠 Analitik - Düşünceye dayalı içgörüler",
    curious: "❓ Meraklı - İlgili sorular sor",
    appreciative: "🙏 Minnettar - Şükran göster",
    insightful: "💡 Aydınlatıcı - Bilgelik paylaş",
    encouraging: "💪 Cesaretlendirici - Motive edici",
    constructive: "🔧 Yapıcı - Yararlı çözümler",
    empathetic: "❤️ Empatik - Şefkat göster",
    randomStyle: "🎲 Rastgele",

    // Perspectives
    crypto: "Kripto",
    general: "Genel",
    tech: "Teknoloji",
    business: "İş",
  },

  brand: {
    disclaimer: "Sadece APAC Grup Üyeleri için",
    joinGroup: "Gruba Katıl",
  },

  apacSettings: {
    header: "APAC Ayarları",
    autoSync: "Otomatik Senkronizasyon",
    autoSubmitCmt: "Otomatik Yorum Gönderme",
  },

  autoSubmitCmt: {
    enabled: "✅ Otomatik yorum gönderme etkin",
    disabled: "❌ Otomatik yorum gönderme devre dışı",
    success: "✅ Yorum başarıyla gönderildi",
  },

  sync: {
    title: "APAC Senkronizasyonu",
    enableSync: "Otomatik senk.",
    lastSync: "Son senk.:",
    syncedLinks: "senkronize edildi",
    processedLinks: "işlendi",
    enabled:
      "✅ Sunucu senkronizasyonu etkin - yeni bağlantılar her 30 dakikada kontrol edilecek",
    disabled: "❌ Sunucu senkronizasyonu devre dışı",
    syncing: "🔄 Sunucudan senkronize ediliyor...",
    syncHasItem:
      "✅ APAC'ten {{addedCount}} yeni/güncellenmiş bağlantı senkronize edildi",
    syncNoItem:
      "✅ Sunucu senkronizasyonu tamamlandı - yeni bağlantı yok. Bir sonraki senkron için 30 dakika bekleniyor",
    success: "✅ Sunucu senkronizasyonu tamamlandı",
    error: "❌ Sunucu senkronizasyonu başarısız",
  },

  table: {
    source: "Kaynak",
    postLink: "İleti Bağlantısı",
    status: "Durum",
    credit: "Kredi",
    action: "Eylem",
    server: "Eşitle",
    manual: "Manuel",
  },

  // Status Messages
  status: {
    ready: "⏳ Otomatik yorum yapmaya hazır",
    starting:
      "🚀 {{count}} gönderiyi AI yorum stili ile işlemeye başlıyor: {{style}}",
    processing:
      "🔍 Gönderi işleniyor {{current}}/{{total}} (deneme {{attempt}}/{{maxRetries}})\n📄 İçerik analiz ediliyor ve AI yanıtı oluşturuluyor...",
    waiting:
      "⏳ Bir sonraki gönderiyi işlemeden önce {{seconds}} saniye bekleniyor...",
    success:
      '✅ Gönderi {{current}}/{{total}} başarılı! ({{attempts}} deneme){{likeStatus}}\n📝 Yorum: "{{comment}}"\n📄 Gönderiden: "{{content}}..."',
    attempt:
      "🔄 Deneme {{attempt}}/{{maxRetries}} gönderi için {{current}}/{{total}}...",
    retry:
      "⚠️ Gönderi {{current}} başarısız oldu (deneme {{attempt}}/{{maxRetries}}): {{error}}\\n🔄 Yeni bir sekme ile 5 saniye sonra yeniden deniyor...",
    failed:
      "💥 Gönderi {{current}}/{{total}} {{attempts}} denemeden sonra kalıcı olarak başarısız: {{error}}",
    completed:
      "🎉 Tamamlandı! {{successful}}/{{total}} gönderi başarılı\n📊 Başarı oranı: {{rate}}%\n⚠️ Başarısız: {{failed}} gönderi\n🔄 Toplam yeniden deneme: {{retries}}",
    stopped: "⏹️ İşlem durduruldu",
    noCredits: "⛔️ Kredi yok. Otomatik yorumu durduruyor",
    testingApi: "🔍 API bağlantısı testi yapılıyor...",
    apiSuccess: "✅ API bağlantısı başarılı!",
    creditsRefreshing: "🔄 Krediler yenileniyor...",
    creditsRefreshed: "✅ Krediler başarıyla yenilendi",
    settingsSaved: "💾 Ayarlar kaydedildi",
    settingsLoaded: "📂 Ayarlar dosyadan yüklendi",
    voicePresetApplied: '🎭 "{{preset}}" ses ön ayarı uygulandı',
    voiceReset: "🔄 Ses ayarları varsayılana sıfırlandı",
    resultsCleared: "🗑️ Tüm sonuçlar silindi",
    commentResultsCleared: "🗑️ Tüm yorum sonuçları silindi",
    resultsExported: "📁 Yorumlar CSV dosyasına aktarıldı",
    changeLanguage: "✅ Dil değiştirildi: {{flag}} {{name}}",
  },

  // Error Messages
  errors: {
    noPostLinks: "❌ Lütfen gönderi bağlantıları listesini girin",
    noApiKey: "❌ Lütfen API anahtarını girin",
    noAPACAccount:
      "❌ X-Checker bot üzerinden hesap oluşturmanız gerekmektedir",
    noValidLinks: "❌ Geçerli bağlantı bulunamadı",
    invalidLink: "❌ Geçersiz bağlantı: {{link}}",
    processRunning: "⚠️ İşlem çalışıyor; lütfen bekleyin veya önce durdurun",
    noProcess: "⚠️ Çalışan işlem yok",
    noCredits: "❌ Kredi yok",
    apiError: "❌ API hatası ({{status}}): {{error}}",
    connectionError: "❌ Bağlantı hatası: {{error}}",
    refreshError: "❌ Kredi yenileme hatası: {{error}}",
    settingsError: "❌ Ayar dosyası okuma hatası: {{error}}",
    exportError: "⚠️ Dışa aktarılacak yorum sonucu yok",
  },

  // Account Information
  account: {
    availableCredits: "Kullanılabilir Krediler",
    walletBalance: "Cüzdan Bakiyesi",
    walletAddress: "Cüzdan Adresi",
    credits: "kredi",
    usdt: "USDT",
  },

  // Progress and Results
  progress: {
    current: "Mevcut",
    total: "Toplam",
    successful: "Başarılı",
    failed: "Başarısız",
    progress: "İlerleme",
    posts: "gönderi",
    percentage: "{{percent}}%",
  },

  // Comment Results
  commentResults: {
    title: "📝 Yorum Sonuçları",
    noResults: "Henüz yapılmış yorum yok",
    postNumber: "Gönderi #{{number}}",
    liked: "Beğenildi",
    notLiked: "Beğenilmedi",
    postLink: "Gönderi Bağlantısı:",
    commentLink: "Yorum Bağlantısı:",
    comment: "Yorum:",
    openPost: "Bağlantıyı Aç",
    openComment: "Yorumu Aç",
    error: "Hata:",
    status: {
      success: "Başarılı",
      failed: "Başarısız",
    },
    export: {
      headers: [
        "Gönderi No",
        "Durum",
        "Gönderi URL",
        "Yorum URL",
        "Yorum",
        "Beğeni Eylemi",
        "Zaman",
        "Hata",
      ],
    },
  },

  confirmations: {
    clearCommentResults:
      "Tüm yorum sonuçlarını temizlemek istediğinizden emin misiniz?",
    clearAllLink:
      "Tüm bağlantı listesini temizlemek istediğinizden emin misiniz?",
  },

  results: {
    post: "Gönderi",
    attempts: "girişimler",
  },

  // Placeholders and Hints
  placeholders: {
    apiKey: "API anahtarınızı buraya girin...",
    postLinks: "X gönderi bağlantılarını girin (her satıra bir bağlantı)...",
    signatureMoves:
      "konuyu yeniden çerçevele, takip soruları sor, kişisel görüşleri paylaş",
    customPrompt:
      "Özel isteminizi buraya girin... Gönderi içeriğini eklemek için {postContent} kullanın.",
  },

  // Tooltips and Help
  help: {
    delayTime: "Gönderileri işlemek arasında beklenecek süre (1-60 saniye)",
    commentStyle: "AI tarafından oluşturulan yorumlar için ton ve stil seçin",
    perspective: "AI'nın kullanması gereken bakış açısı veya alan bilgisi",
    likeMode:
      "Yorum yaparken otomatik olarak gönderileri beğenip beğenmeyeceği",
    slangLevel:
      "Ne kadar argo ve günlük dil kullanılacağı (0 = resmi, 10 = çok günlük)",
    hedgeStyle: "AI yanıtlarında ne kadar doğrudan veya çekingen olacağı",
    toneSettings:
      "Karıştırılacak 2'ye kadar ton seçin (doğal, pozitif, akademik olmayan)",
    signatureMoves:
      "AI'nın sergilemesi gereken belirli davranışlar veya desenler",
    customPrompt:
      "Varsayılan istemi kendinizinkiyle değiştirin. Gönderiyi referans almak için {postContent} kullanın.",
  },

  // Voice Preset Descriptions
  presets: {
    casual: "Rahat, küçük harf, emoji ve günlük dil kullanır",
    professional: "Yapılandırılmış görüş ve uzmanlıkla resmi ton",
    friendly: "Sıcak, cesaretlendirici, fikirleri olumlu şekilde geliştirir",
    witty: "İnce mizah ve doğrudan stil ile akıllı gözlemler",
    minimal: "Ayrıntıya girmeden özlü, doğrudan yanıtlar",
  },
};
