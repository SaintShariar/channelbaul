/* Nations and interface language. Clip titles stay in the language they were posted. */
var CB_LANG = "en";
var NATION_ROWS = [
  ["AF", "Afghanistan", "fa", "Dari"],
  ["AL", "Albania", "sq", "Albanian"],
  ["DZ", "Algeria", "ar", "Arabic"],
  ["AD", "Andorra", "ca", "Catalan"],
  ["AO", "Angola", "pt", "Portuguese"],
  ["AG", "Antigua and Barbuda", "en", "English"],
  ["AR", "Argentina", "es", "Spanish"],
  ["AM", "Armenia", "hy", "Armenian"],
  ["AU", "Australia", "en", "English"],
  ["AT", "Austria", "de", "German"],
  ["AZ", "Azerbaijan", "az", "Azerbaijani"],
  ["BS", "Bahamas", "en", "English"],
  ["BH", "Bahrain", "ar", "Arabic"],
  ["BD", "Bangladesh", "bn", "Bengali"],
  ["BB", "Barbados", "en", "English"],
  ["BY", "Belarus", "be", "Belarusian"],
  ["BE", "Belgium", "nl", "Dutch"],
  ["BZ", "Belize", "en", "English"],
  ["BJ", "Benin", "fr", "French"],
  ["BT", "Bhutan", "dz", "Dzongkha"],
  ["BO", "Bolivia", "es", "Spanish"],
  ["BA", "Bosnia and Herzegovina", "bs", "Bosnian"],
  ["BW", "Botswana", "en", "English"],
  ["BR", "Brazil", "pt", "Portuguese"],
  ["BN", "Brunei", "ms", "Malay"],
  ["BG", "Bulgaria", "bg", "Bulgarian"],
  ["BF", "Burkina Faso", "fr", "French"],
  ["BI", "Burundi", "fr", "French"],
  ["CV", "Cabo Verde", "pt", "Portuguese"],
  ["KH", "Cambodia", "km", "Khmer"],
  ["CM", "Cameroon", "fr", "French"],
  ["CA", "Canada", "en", "English"],
  ["CF", "Central African Republic", "fr", "French"],
  ["TD", "Chad", "fr", "French"],
  ["CL", "Chile", "es", "Spanish"],
  ["CN", "China", "zh", "Chinese"],
  ["CO", "Colombia", "es", "Spanish"],
  ["KM", "Comoros", "ar", "Arabic"],
  ["CG", "Congo", "fr", "French"],
  ["CD", "Congo (DRC)", "fr", "French"],
  ["CR", "Costa Rica", "es", "Spanish"],
  ["CI", "Côte d’Ivoire", "fr", "French"],
  ["HR", "Croatia", "hr", "Croatian"],
  ["CU", "Cuba", "es", "Spanish"],
  ["CY", "Cyprus", "el", "Greek"],
  ["CZ", "Czechia", "cs", "Czech"],
  ["DK", "Denmark", "da", "Danish"],
  ["DJ", "Djibouti", "fr", "French"],
  ["DM", "Dominica", "en", "English"],
  ["DO", "Dominican Republic", "es", "Spanish"],
  ["EC", "Ecuador", "es", "Spanish"],
  ["EG", "Egypt", "ar", "Arabic"],
  ["SV", "El Salvador", "es", "Spanish"],
  ["GQ", "Equatorial Guinea", "es", "Spanish"],
  ["ER", "Eritrea", "ti", "Tigrinya"],
  ["EE", "Estonia", "et", "Estonian"],
  ["SZ", "Eswatini", "en", "English"],
  ["ET", "Ethiopia", "am", "Amharic"],
  ["FJ", "Fiji", "en", "English"],
  ["FI", "Finland", "fi", "Finnish"],
  ["FR", "France", "fr", "French"],
  ["GA", "Gabon", "fr", "French"],
  ["GM", "Gambia", "en", "English"],
  ["GE", "Georgia", "ka", "Georgian"],
  ["DE", "Germany", "de", "German"],
  ["GH", "Ghana", "en", "English"],
  ["GR", "Greece", "el", "Greek"],
  ["GD", "Grenada", "en", "English"],
  ["GT", "Guatemala", "es", "Spanish"],
  ["GN", "Guinea", "fr", "French"],
  ["GW", "Guinea-Bissau", "pt", "Portuguese"],
  ["GY", "Guyana", "en", "English"],
  ["HT", "Haiti", "fr", "French"],
  ["HN", "Honduras", "es", "Spanish"],
  ["HU", "Hungary", "hu", "Hungarian"],
  ["IS", "Iceland", "is", "Icelandic"],
  ["IN", "India", "hi", "Hindi"],
  ["ID", "Indonesia", "id", "Indonesian"],
  ["IR", "Iran", "fa", "Persian"],
  ["IQ", "Iraq", "ar", "Arabic"],
  ["IE", "Ireland", "en", "English"],
  ["IL", "Israel", "he", "Hebrew"],
  ["IT", "Italy", "it", "Italian"],
  ["JM", "Jamaica", "en", "English"],
  ["JP", "Japan", "ja", "Japanese"],
  ["JO", "Jordan", "ar", "Arabic"],
  ["KZ", "Kazakhstan", "kk", "Kazakh"],
  ["KE", "Kenya", "sw", "Swahili"],
  ["KI", "Kiribati", "en", "English"],
  ["KP", "North Korea", "ko", "Korean"],
  ["KR", "South Korea", "ko", "Korean"],
  ["KW", "Kuwait", "ar", "Arabic"],
  ["KG", "Kyrgyzstan", "ky", "Kyrgyz"],
  ["LA", "Laos", "lo", "Lao"],
  ["LV", "Latvia", "lv", "Latvian"],
  ["LB", "Lebanon", "ar", "Arabic"],
  ["LS", "Lesotho", "en", "English"],
  ["LR", "Liberia", "en", "English"],
  ["LY", "Libya", "ar", "Arabic"],
  ["LI", "Liechtenstein", "de", "German"],
  ["LT", "Lithuania", "lt", "Lithuanian"],
  ["LU", "Luxembourg", "fr", "French"],
  ["MG", "Madagascar", "mg", "Malagasy"],
  ["MW", "Malawi", "en", "English"],
  ["MY", "Malaysia", "ms", "Malay"],
  ["MV", "Maldives", "dv", "Dhivehi"],
  ["ML", "Mali", "fr", "French"],
  ["MT", "Malta", "mt", "Maltese"],
  ["MH", "Marshall Islands", "en", "English"],
  ["MR", "Mauritania", "ar", "Arabic"],
  ["MU", "Mauritius", "en", "English"],
  ["MX", "Mexico", "es", "Spanish"],
  ["FM", "Micronesia", "en", "English"],
  ["MD", "Moldova", "ro", "Romanian"],
  ["MC", "Monaco", "fr", "French"],
  ["MN", "Mongolia", "mn", "Mongolian"],
  ["ME", "Montenegro", "sr", "Serbian"],
  ["MA", "Morocco", "ar", "Arabic"],
  ["MZ", "Mozambique", "pt", "Portuguese"],
  ["MM", "Myanmar", "my", "Burmese"],
  ["NA", "Namibia", "en", "English"],
  ["NR", "Nauru", "en", "English"],
  ["NP", "Nepal", "ne", "Nepali"],
  ["NL", "Netherlands", "nl", "Dutch"],
  ["NZ", "New Zealand", "en", "English"],
  ["NI", "Nicaragua", "es", "Spanish"],
  ["NE", "Niger", "fr", "French"],
  ["NG", "Nigeria", "en", "English"],
  ["MK", "North Macedonia", "mk", "Macedonian"],
  ["NO", "Norway", "no", "Norwegian"],
  ["OM", "Oman", "ar", "Arabic"],
  ["PK", "Pakistan", "ur", "Urdu"],
  ["PW", "Palau", "en", "English"],
  ["PS", "Palestine", "ar", "Arabic"],
  ["PA", "Panama", "es", "Spanish"],
  ["PG", "Papua New Guinea", "en", "English"],
  ["PY", "Paraguay", "es", "Spanish"],
  ["PE", "Peru", "es", "Spanish"],
  ["PH", "Philippines", "tl", "Filipino"],
  ["PL", "Poland", "pl", "Polish"],
  ["PT", "Portugal", "pt", "Portuguese"],
  ["QA", "Qatar", "ar", "Arabic"],
  ["RO", "Romania", "ro", "Romanian"],
  ["RU", "Russia", "ru", "Russian"],
  ["RW", "Rwanda", "rw", "Kinyarwanda"],
  ["KN", "Saint Kitts and Nevis", "en", "English"],
  ["LC", "Saint Lucia", "en", "English"],
  ["VC", "Saint Vincent and the Grenadines", "en", "English"],
  ["WS", "Samoa", "sm", "Samoan"],
  ["SM", "San Marino", "it", "Italian"],
  ["ST", "Sao Tome and Principe", "pt", "Portuguese"],
  ["SA", "Saudi Arabia", "ar", "Arabic"],
  ["SN", "Senegal", "fr", "French"],
  ["RS", "Serbia", "sr", "Serbian"],
  ["SC", "Seychelles", "en", "English"],
  ["SL", "Sierra Leone", "en", "English"],
  ["SG", "Singapore", "en", "English"],
  ["SK", "Slovakia", "sk", "Slovak"],
  ["SI", "Slovenia", "sl", "Slovenian"],
  ["SB", "Solomon Islands", "en", "English"],
  ["SO", "Somalia", "so", "Somali"],
  ["ZA", "South Africa", "en", "English"],
  ["SS", "South Sudan", "en", "English"],
  ["ES", "Spain", "es", "Spanish"],
  ["LK", "Sri Lanka", "si", "Sinhala"],
  ["SD", "Sudan", "ar", "Arabic"],
  ["SR", "Suriname", "nl", "Dutch"],
  ["SE", "Sweden", "sv", "Swedish"],
  ["CH", "Switzerland", "de", "German"],
  ["SY", "Syria", "ar", "Arabic"],
  ["TW", "Taiwan", "zh", "Chinese"],
  ["TJ", "Tajikistan", "tg", "Tajik"],
  ["TZ", "Tanzania", "sw", "Swahili"],
  ["TH", "Thailand", "th", "Thai"],
  ["TL", "Timor-Leste", "pt", "Portuguese"],
  ["TG", "Togo", "fr", "French"],
  ["TO", "Tonga", "to", "Tongan"],
  ["TT", "Trinidad and Tobago", "en", "English"],
  ["TN", "Tunisia", "ar", "Arabic"],
  ["TR", "Turkey", "tr", "Turkish"],
  ["TM", "Turkmenistan", "tk", "Turkmen"],
  ["TV", "Tuvalu", "en", "English"],
  ["UG", "Uganda", "en", "English"],
  ["UA", "Ukraine", "uk", "Ukrainian"],
  ["AE", "United Arab Emirates", "ar", "Arabic"],
  ["GB", "United Kingdom", "en", "English"],
  ["US", "United States", "en", "English"],
  ["UY", "Uruguay", "es", "Spanish"],
  ["UZ", "Uzbekistan", "uz", "Uzbek"],
  ["VU", "Vanuatu", "en", "English"],
  ["VA", "Vatican City", "it", "Italian"],
  ["VE", "Venezuela", "es", "Spanish"],
  ["VN", "Vietnam", "vi", "Vietnamese"],
  ["YE", "Yemen", "ar", "Arabic"],
  ["ZM", "Zambia", "en", "English"],
  ["ZW", "Zimbabwe", "en", "English"],
];
var NATIONS = NATION_ROWS.map(function (row) {
  return { iso: row[0], country: row[1], lang: row[2], language: row[3] };
});
var STRINGS = {
  en: { home: "Home", videos: "Videos", shorts: "Shorts", wall: "Wall", about: "About", upload: "Upload", invert: "Invert", search: "Search clips", searchBtn: "Search", breaking: "Breaking", doom: "Doom scroll", latest: "Latest clips", hemp: "Hemp · Cannabis · Psychedelics", culture: "Cannabis & culture", world: "News & world", rising: "On the rise", news: "News", channel: "Channel Baul", allnews: "All news", friends: "Friends", online: "Online now", mind: "What’s on your mind?", write: "Write something…", share: "Share", saved: "Saved on this device", vlink: "Video link", like: "Like", comment: "Comment", repost: "Repost", undo: "Undo repost", posts: "Posts", reposts: "Reposts", network: "Network", yt: "YouTube channel", personality: "Personality", said: "What they said", back: "Back to the wall", quiet: "is on the wall, still quiet.", langPh: "Nation or language" },
  es: { home: "Inicio", videos: "Videos", shorts: "Shorts", wall: "Muro", about: "Acerca de", upload: "Subir", invert: "Invertir", search: "Buscar clips", searchBtn: "Buscar", breaking: "Última hora", doom: "Doom scroll", latest: "Últimos clips", hemp: "Cáñamo · Cannabis · Psicodélicos", culture: "Cannabis y cultura", world: "Noticias y mundo", rising: "En alza", news: "Noticias", channel: "Channel Baul", allnews: "Todas", friends: "Amigos", online: "En línea", mind: "¿Qué estás pensando?", write: "Escribe algo…", share: "Compartir", saved: "Guardado en este dispositivo", vlink: "Enlace de video", like: "Me gusta", comment: "Comentar", repost: "Repost", undo: "Deshacer", posts: "Posts", reposts: "Reposts", network: "Red", yt: "Canal de YouTube", personality: "Personalidad", said: "Lo que dijeron", back: "Volver al muro", quiet: "está en el muro, todavía en silencio.", langPh: "País o idioma" },
  fr: { home: "Accueil", videos: "Vidéos", shorts: "Shorts", wall: "Mur", upload: "Publier", invert: "Inverser", search: "Chercher des clips", searchBtn: "Chercher", breaking: "Urgent", doom: "Doom scroll", latest: "Derniers clips", hemp: "Chanvre · Cannabis · Psychédéliques", culture: "Cannabis et culture", world: "Actu et monde", rising: "En hausse", news: "Actu", channel: "Channel Baul", allnews: "Toute l’actu", friends: "Amis", online: "En ligne", mind: "Quoi de neuf ?", write: "Écris quelque chose…", share: "Partager", saved: "Enregistré sur cet appareil", vlink: "Lien vidéo", like: "J’aime", comment: "Commenter", repost: "Repost", undo: "Annuler", posts: "Posts", reposts: "Reposts", network: "Réseau", yt: "Chaîne YouTube", personality: "Personnalité", said: "Ce qu’ils ont dit", back: "Retour au mur", quiet: "est sur le mur, encore silencieux.", langPh: "Pays ou langue" },
  pt: { home: "Início", videos: "Vídeos", shorts: "Shorts", wall: "Mural", upload: "Enviar", invert: "Inverter", search: "Buscar clipes", searchBtn: "Buscar", breaking: "Urgente", doom: "Doom scroll", latest: "Últimos clipes", hemp: "Cânhamo · Cannabis · Psicodélicos", culture: "Cannabis e cultura", world: "Notícias e mundo", rising: "Em alta", news: "Notícias", channel: "Channel Baul", allnews: "Todas", friends: "Amigos", online: "Online", mind: "No que você está pensando?", write: "Escreva algo…", share: "Compartilhar", saved: "Salvo neste aparelho", vlink: "Link de vídeo", like: "Curtir", comment: "Comentar", repost: "Repost", undo: "Desfazer", posts: "Posts", reposts: "Reposts", network: "Rede", yt: "Canal no YouTube", personality: "Personalidade", said: "O que disseram", back: "Voltar ao mural", quiet: "está no mural, ainda quieto.", langPh: "País ou idioma" },
  ar: { home: "الرئيسية", videos: "فيديو", shorts: "شورتس", wall: "الجدار", upload: "رفع", invert: "عكس", search: "ابحث في المقاطع", searchBtn: "بحث", breaking: "عاجل", doom: "تمرير", latest: "أحدث المقاطع", hemp: "قنب · كانابيس · مهلوسات", culture: "القنب والثقافة", world: "الأخبار والعالم", rising: "صاعد", news: "أخبار", channel: "Channel Baul", allnews: "كل الأخبار", friends: "الأصدقاء", online: "متصل الآن", mind: "بماذا تفكر؟", write: "اكتب شيئاً…", share: "مشاركة", saved: "محفوظ على هذا الجهاز", vlink: "رابط فيديو", like: "إعجاب", comment: "تعليق", repost: "إعادة نشر", undo: "تراجع", posts: "منشورات", reposts: "إعادات", network: "الشبكة", yt: "قناة يوتيوب", personality: "الطابع", said: "ما قالوه", back: "العودة إلى الجدار", quiet: "على الجدار، وما زال هادئاً.", langPh: "دولة أو لغة" },
  bn: { home: "হোম", videos: "ভিডিও", shorts: "শর্টস", wall: "ওয়াল", upload: "আপলোড", invert: "উল্টো", search: "ক্লিপ খুঁজুন", searchBtn: "খুঁজুন", breaking: "ব্রেকিং", doom: "ডুম স্ক্রল", latest: "নতুন ক্লিপ", hemp: "হেম্প · ক্যানাবিস · সাইকেডেলিক", culture: "ক্যানাবিস ও সংস্কৃতি", world: "সংবাদ ও বিশ্ব", rising: "উপরে", news: "সংবাদ", channel: "চ্যানেল বাউল", allnews: "সব সংবাদ", friends: "বন্ধু", online: "এখন অনলাইন", mind: "মনে কী?", write: "কিছু লিখুন…", share: "শেয়ার", saved: "এই ডিভাইসে সেভ", vlink: "ভিডিও লিংক", like: "লাইক", comment: "মন্তব্য", repost: "রিপোস্ট", undo: "বাতিল", posts: "পোস্ট", reposts: "রিপোস্ট", network: "নেটওয়ার্ক", yt: "ইউটিউব চ্যানেল", personality: "স্বভাব", said: "যা বলেছে", back: "ওয়ালে ফিরুন", quiet: "ওয়ালে আছে, এখনো চুপ।", langPh: "দেশ বা ভাষা" },
  hi: { home: "होम", videos: "वीडियो", shorts: "शॉर्ट्स", wall: "वॉल", upload: "अपलोड", invert: "पलटें", search: "क्लिप खोजें", searchBtn: "खोज", breaking: "ब्रेकिंग", doom: "डूम स्क्रॉल", latest: "नई क्लिप", hemp: "हेंप · कैनबिस · साइकेडेलिक", culture: "कैनबिस और संस्कृति", world: "खबरें और दुनिया", rising: "उभरता", news: "खबरें", channel: "Channel Baul", allnews: "सभी खबरें", friends: "दोस्त", online: "अभी ऑनलाइन", mind: "क्या सोच रहे हो?", write: "कुछ लिखो…", share: "शेयर", saved: "इस डिवाइस पर सेव", vlink: "वीडियो लिंक", like: "लाइक", comment: "कमेंट", repost: "रीपोस्ट", undo: "वापस", posts: "पोस्ट", reposts: "रीपोस्ट", network: "नेटवर्क", yt: "यूट्यूब चैनल", personality: "स्वभाव", said: "उन्होंने क्या कहा", back: "वॉल पर वापस", quiet: "वॉल पर है, अभी चुप।", langPh: "देश या भाषा" },
  ur: { home: "ہوم", videos: "ویڈیوز", shorts: "شارٹس", wall: "وال", upload: "اپ لوڈ", invert: "الٹ", search: "کلپس تلاش", searchBtn: "تلاش", breaking: "بریکنگ", doom: "ڈوم سکرول", latest: "نئی کلپس", hemp: "ہیمپ · کینابیس · سائیکیڈیلک", culture: "کینابیس اور ثقافت", world: "خبریں اور دنیا", rising: "ابھرتا", news: "خبریں", channel: "Channel Baul", allnews: "تمام خبریں", friends: "دوست", online: "ابھی آن لائن", mind: "کیا سوچ رہے ہو؟", write: "کچھ لکھو…", share: "شیئر", saved: "اس ڈیوائس پر محفوظ", vlink: "ویڈیو لنک", like: "لائک", comment: "تبصرہ", repost: "ری پوسٹ", undo: "واپس", posts: "پوسٹس", reposts: "ری پوسٹ", network: "نیٹ ورک", yt: "یوٹیوب چینل", personality: "مزاج", said: "انہوں نے کیا کہا", back: "وال پر واپس", quiet: "وال پر ہے، ابھی خاموش۔", langPh: "ملک یا زبان" },
  zh: { home: "首页", videos: "视频", shorts: "短视频", wall: "墙", upload: "上传", invert: "反色", search: "搜索片段", searchBtn: "搜索", breaking: "快讯", doom: "往下刷", latest: "最新片段", hemp: "大麻 · 汉麻 · 致幻", culture: "大麻与文化", world: "新闻与世界", rising: "上升", news: "新闻", channel: "Channel Baul", allnews: "全部新闻", friends: "朋友", online: "在线", mind: "你在想什么？", write: "写点什么…", share: "分享", saved: "保存在这台设备", vlink: "视频链接", like: "赞", comment: "评论", repost: "转发", undo: "撤销", posts: "帖子", reposts: "转发", network: "网络", yt: "YouTube 频道", personality: "性格", said: "他们说过的话", back: "回到墙", quiet: "在墙上，还没说话。", langPh: "国家或语言" },
  ja: { home: "ホーム", videos: "動画", shorts: "ショート", wall: "ウォール", upload: "投稿", invert: "反転", search: "クリップを検索", searchBtn: "検索", breaking: "速報", doom: "ドゥームスクロール", latest: "新しいクリップ", hemp: "ヘンプ · 大麻 · サイケデリック", culture: "大麻と文化", world: "ニュースと世界", rising: "上昇中", news: "ニュース", channel: "Channel Baul", allnews: "すべてのニュース", friends: "友達", online: "オンライン", mind: "いま何を考えてる？", write: "何か書いて…", share: "シェア", saved: "この端末に保存", vlink: "動画リンク", like: "いいね", comment: "コメント", repost: "リポスト", undo: "取り消し", posts: "投稿", reposts: "リポスト", network: "ネットワーク", yt: "YouTube チャンネル", personality: "人となり", said: "本人の言葉", back: "ウォールに戻る", quiet: "ウォールにいる。まだ静か。", langPh: "国または言語" },
  ko: { home: "홈", videos: "영상", shorts: "쇼츠", wall: "담벼락", upload: "업로드", invert: "반전", search: "클립 검색", searchBtn: "검색", breaking: "속보", doom: "둠 스크롤", latest: "최근 클립", hemp: "헴프 · 대마 · 사이키델릭", culture: "대마와 문화", world: "뉴스와 세계", rising: "급상승", news: "뉴스", channel: "Channel Baul", allnews: "모든 뉴스", friends: "친구", online: "온라인", mind: "무슨 생각 중이야?", write: "뭔가 적어…", share: "공유", saved: "이 기기에 저장됨", vlink: "영상 링크", like: "좋아요", comment: "댓글", repost: "리포스트", undo: "취소", posts: "글", reposts: "리포스트", network: "네트워크", yt: "YouTube 채널", personality: "성격", said: "실제로 한 말", back: "담벼락으로", quiet: "담벼락에 있고, 아직 조용하다.", langPh: "국가 또는 언어" },
  de: { home: "Start", videos: "Videos", shorts: "Shorts", wall: "Pinnwand", upload: "Hochladen", invert: "Invertieren", search: "Clips suchen", searchBtn: "Suchen", breaking: "Eilmeldung", doom: "Doom scroll", latest: "Neueste Clips", hemp: "Hanf · Cannabis · Psychedelika", culture: "Cannabis und Kultur", world: "News und Welt", rising: "Im Aufwind", news: "News", channel: "Channel Baul", allnews: "Alle News", friends: "Freunde", online: "Gerade online", mind: "Was denkst du?", write: "Schreib etwas…", share: "Teilen", saved: "Auf diesem Gerät gespeichert", vlink: "Videolink", like: "Gefällt mir", comment: "Kommentar", repost: "Repost", undo: "Rückgängig", posts: "Beiträge", reposts: "Reposts", network: "Netzwerk", yt: "YouTube-Kanal", personality: "Persönlichkeit", said: "Was sie gesagt haben", back: "Zurück zur Pinnwand", quiet: "ist an der Pinnwand, noch still.", langPh: "Land oder Sprache" },
  ru: { home: "Главная", videos: "Видео", shorts: "Шорты", wall: "Стена", upload: "Загрузить", invert: "Инверсия", search: "Искать клипы", searchBtn: "Искать", breaking: "Срочно", doom: "Лента", latest: "Новые клипы", hemp: "Конопля · Каннабис · Психоделики", culture: "Каннабис и культура", world: "Новости и мир", rising: "На подъёме", news: "Новости", channel: "Channel Baul", allnews: "Все новости", friends: "Друзья", online: "Сейчас онлайн", mind: "О чём думаешь?", write: "Напиши что-нибудь…", share: "Поделиться", saved: "Сохранено на этом устройстве", vlink: "Ссылка на видео", like: "Нравится", comment: "Комментарий", repost: "Репост", undo: "Отменить", posts: "Посты", reposts: "Репосты", network: "Сеть", yt: "Канал YouTube", personality: "Характер", said: "Что они сказали", back: "Назад на стену", quiet: "на стене, пока молчит.", langPh: "Страна или язык" },
  tr: { home: "Ana sayfa", videos: "Videolar", shorts: "Shorts", wall: "Duvar", upload: "Yükle", invert: "Ters çevir", search: "Klip ara", searchBtn: "Ara", breaking: "Son dakika", doom: "Doom scroll", latest: "Son klipler", hemp: "Kenevir · Cannabis · Psikedelik", culture: "Cannabis ve kültür", world: "Haberler ve dünya", rising: "Yükselen", news: "Haberler", channel: "Channel Baul", allnews: "Tüm haberler", friends: "Arkadaşlar", online: "Şimdi çevrimiçi", mind: "Aklından ne geçiyor?", write: "Bir şey yaz…", share: "Paylaş", saved: "Bu cihazda kayıtlı", vlink: "Video linki", like: "Beğen", comment: "Yorum", repost: "Repost", undo: "Geri al", posts: "Gönderiler", reposts: "Repostlar", network: "Ağ", yt: "YouTube kanalı", personality: "Kişilik", said: "Ne söylediler", back: "Duvara dön", quiet: "duvarda, henüz sessiz.", langPh: "Ülke veya dil" },
  it: { home: "Home", videos: "Video", shorts: "Shorts", wall: "Bacheca", upload: "Carica", invert: "Inverti", search: "Cerca clip", searchBtn: "Cerca", breaking: "Ultim’ora", doom: "Doom scroll", latest: "Ultime clip", hemp: "Canapa · Cannabis · Psichedelici", culture: "Cannabis e cultura", world: "Notizie e mondo", rising: "In crescita", news: "Notizie", channel: "Channel Baul", allnews: "Tutte", friends: "Amici", online: "Online ora", mind: "A cosa pensi?", write: "Scrivi qualcosa…", share: "Condividi", saved: "Salvato su questo dispositivo", vlink: "Link video", like: "Mi piace", comment: "Commenta", repost: "Repost", undo: "Annulla", posts: "Post", reposts: "Repost", network: "Rete", yt: "Canale YouTube", personality: "Personalità", said: "Cosa hanno detto", back: "Torna alla bacheca", quiet: "è sulla bacheca, ancora in silenzio.", langPh: "Nazione o lingua" },
  nl: { home: "Home", videos: "Video’s", shorts: "Shorts", wall: "Muur", upload: "Uploaden", invert: "Omkeren", search: "Clips zoeken", searchBtn: "Zoeken", breaking: "Breaking", doom: "Doom scroll", latest: "Nieuwste clips", hemp: "Hennep · Cannabis · Psychedelica", culture: "Cannabis en cultuur", world: "Nieuws en wereld", rising: "Stijgend", news: "Nieuws", channel: "Channel Baul", allnews: "Al het nieuws", friends: "Vrienden", online: "Nu online", mind: "Waar denk je aan?", write: "Schrijf iets…", share: "Delen", saved: "Op dit apparaat bewaard", vlink: "Videolink", like: "Leuk", comment: "Reageer", repost: "Repost", undo: "Ongedaan", posts: "Posts", reposts: "Reposts", network: "Netwerk", yt: "YouTube-kanaal", personality: "Karakter", said: "Wat ze zeiden", back: "Terug naar de muur", quiet: "staat op de muur, nog stil.", langPh: "Land of taal" },
  pl: { home: "Start", videos: "Wideo", shorts: "Shorts", wall: "Ściana", upload: "Wyślij", invert: "Odwróć", search: "Szukaj klipów", searchBtn: "Szukaj", breaking: "Pilne", doom: "Doom scroll", latest: "Najnowsze klipy", hemp: "Konopie · Cannabis · Psychodeliki", culture: "Cannabis i kultura", world: "Wiadomości i świat", rising: "Rośnie", news: "Wiadomości", channel: "Channel Baul", allnews: "Wszystkie", friends: "Znajomi", online: "Teraz online", mind: "O czym myślisz?", write: "Napisz coś…", share: "Udostępnij", saved: "Zapisane na tym urządzeniu", vlink: "Link do wideo", like: "Lubię", comment: "Komentarz", repost: "Repost", undo: "Cofnij", posts: "Wpisy", reposts: "Reposty", network: "Sieć", yt: "Kanał YouTube", personality: "Osobowość", said: "Co powiedzieli", back: "Wróć na ścianę", quiet: "jest na ścianie, jeszcze cicho.", langPh: "Kraj lub język" },
  vi: { home: "Trang chủ", videos: "Video", shorts: "Shorts", wall: "Tường", upload: "Tải lên", invert: "Đảo màu", search: "Tìm clip", searchBtn: "Tìm", breaking: "Nóng", doom: "Doom scroll", latest: "Clip mới", hemp: "Gai dầu · Cannabis · Ảo giác", culture: "Cannabis và văn hóa", world: "Tin và thế giới", rising: "Đang lên", news: "Tin", channel: "Channel Baul", allnews: "Mọi tin", friends: "Bạn bè", online: "Đang online", mind: "Bạn đang nghĩ gì?", write: "Viết gì đó…", share: "Chia sẻ", saved: "Đã lưu trên máy này", vlink: "Link video", like: "Thích", comment: "Bình luận", repost: "Đăng lại", undo: "Hoàn tác", posts: "Bài", reposts: "Đăng lại", network: "Mạng", yt: "Kênh YouTube", personality: "Tính cách", said: "Họ đã nói", back: "Về tường", quiet: "ở trên tường, vẫn im.", langPh: "Quốc gia hoặc ngôn ngữ" },
  id: { home: "Beranda", videos: "Video", shorts: "Shorts", wall: "Dinding", upload: "Unggah", invert: "Balik", search: "Cari klip", searchBtn: "Cari", breaking: "Terkini", doom: "Doom scroll", latest: "Klip terbaru", hemp: "Hemp · Cannabis · Psikedelik", culture: "Cannabis dan budaya", world: "Berita dan dunia", rising: "Naik", news: "Berita", channel: "Channel Baul", allnews: "Semua berita", friends: "Teman", online: "Sedang online", mind: "Lagi mikir apa?", write: "Tulis sesuatu…", share: "Bagikan", saved: "Tersimpan di perangkat ini", vlink: "Tautan video", like: "Suka", comment: "Komentar", repost: "Repost", undo: "Urungkan", posts: "Posting", reposts: "Repost", network: "Jaringan", yt: "Kanal YouTube", personality: "Kepribadian", said: "Yang mereka tulis", back: "Kembali ke dinding", quiet: "ada di dinding, masih diam.", langPh: "Negara atau bahasa" },
  th: { home: "หน้าแรก", videos: "วิดีโอ", shorts: "ช็อตส์", wall: "วอลล์", upload: "อัปโหลด", invert: "กลับสี", search: "ค้นคลิป", searchBtn: "ค้นหา", breaking: "ข่าวด่วน", doom: "ดูต่อ", latest: "คลิปล่าสุด", hemp: "เฮมพ์ · กัญชา · ไซคีเดลิก", culture: "กัญชาและวัฒนธรรม", world: "ข่าวและโลก", rising: "กำลังมา", news: "ข่าว", channel: "Channel Baul", allnews: "ข่าวทั้งหมด", friends: "เพื่อน", online: "ออนไลน์อยู่", mind: "กำลังคิดอะไร?", write: "เขียนอะไรสักอย่าง…", share: "แชร์", saved: "บันทึกในเครื่องนี้", vlink: "ลิงก์วิดีโอ", like: "ถูกใจ", comment: "คอมเมนต์", repost: "รีโพสต์", undo: "เลิกทำ", posts: "โพสต์", reposts: "รีโพสต์", network: "เครือข่าย", yt: "ช่อง YouTube", personality: "นิสัย", said: "ที่เขาพูด", back: "กลับไปที่วอลล์", quiet: "อยู่บนวอลล์ ยังเงียบอยู่", langPh: "ประเทศหรือภาษา" },
  sw: { home: "Nyumbani", videos: "Video", shorts: "Shorts", wall: "Ukuta", upload: "Pakia", invert: "Geuza", search: "Tafuta klipu", searchBtn: "Tafuta", breaking: "Dharura", doom: "Doom scroll", latest: "Klipu mpya", hemp: "Hemp · Cannabis · Psychedelic", culture: "Cannabis na utamaduni", world: "Habari na dunia", rising: "Inapanda", news: "Habari", channel: "Channel Baul", allnews: "Habari zote", friends: "Marafiki", online: "Mtandaoni sasa", mind: "Unafikiria nini?", write: "Andika kitu…", share: "Shiriki", saved: "Imehifadhiwa kwenye kifaa hiki", vlink: "Kiungo cha video", like: "Penda", comment: "Toa maoni", repost: "Repost", undo: "Tendua", posts: "Machapisho", reposts: "Repost", network: "Mtandao", yt: "Kituo cha YouTube", personality: "Tabia", said: "Walichosema", back: "Rudi ukutani", quiet: "yuko ukutani, bado kimya.", langPh: "Taifa au lugha" },
  fa: { home: "خانه", videos: "ویدیو", shorts: "شورت", wall: "دیوار", upload: "بارگذاری", invert: "وارونه", search: "جستجوی کلیپ", searchBtn: "جستجو", breaking: "فوری", doom: "پیمایش", latest: "کلیپ‌های تازه", hemp: "شاهدانه · کانابیس · سایکدلیک", culture: "کانابیس و فرهنگ", world: "خبر و جهان", rising: "در حال رشد", news: "اخبار", channel: "Channel Baul", allnews: "همه اخبار", friends: "دوستان", online: "الان آنلاین", mind: "به چی فکر می‌کنی؟", write: "چیزی بنویس…", share: "هم‌رسانی", saved: "روی این دستگاه ذخیره شد", vlink: "لینک ویدیو", like: "پسند", comment: "نظر", repost: "بازنشر", undo: "برگرداندن", posts: "پست‌ها", reposts: "بازنشرها", network: "شبکه", yt: "کانال یوتیوب", personality: "شخصیت", said: "حرف خودشان", back: "برگشت به دیوار", quiet: "روی دیوار است و هنوز ساکت.", langPh: "کشور یا زبان" },
  uk: { home: "Головна", videos: "Відео", shorts: "Шортс", wall: "Стіна", upload: "Завантажити", invert: "Інверсія", search: "Шукати кліпи", searchBtn: "Шукати", breaking: "Терміново", doom: "Стрічка", latest: "Нові кліпи", hemp: "Коноплі · Канабіс · Психоделіки", culture: "Канабіс і культура", world: "Новини і світ", rising: "Зростає", news: "Новини", channel: "Channel Baul", allnews: "Усі новини", friends: "Друзі", online: "Зараз онлайн", mind: "Про що думаєш?", write: "Напиши щось…", share: "Поділитися", saved: "Збережено на цьому пристрої", vlink: "Посилання на відео", like: "Подобається", comment: "Коментар", repost: "Репост", undo: "Скасувати", posts: "Дописи", reposts: "Репости", network: "Мережа", yt: "Канал YouTube", personality: "Характер", said: "Що вони сказали", back: "Назад на стіну", quiet: "на стіні, ще мовчить.", langPh: "Країна або мова" },
};

function nationByIso(iso) {
  var want = String(iso || "US").toUpperCase();
  for (var i = 0; i < NATIONS.length; i++) if (NATIONS[i].iso === want) return NATIONS[i];
  return NATIONS.find(function (n) { return n.iso === "US"; });
}

function setSiteLang(code) {
  CB_LANG = STRINGS[code] ? code : "en";
  var htmlLang = code || "en";
  if (String(code).indexOf("bn") === 0) htmlLang = "bn";
  document.documentElement.lang = htmlLang;
}

function tr(key) {
  var pack = STRINGS[CB_LANG] || STRINGS.en;
  return (pack && pack[key]) || STRINGS.en[key] || key;
}

function flagSrc(iso, w) {
  return "https://flagcdn.com/w" + (w || 80) + "/" + String(iso || "us").toLowerCase() + ".png";
}

STRINGS.te = { home: "హోమ్", videos: "వీడియోలు", shorts: "షార్ట్స్", wall: "వాల్", upload: "అప్‌లోడ్", invert: "బోర్లా", search: "క్లిప్‌లు వెతకండి", searchBtn: "వెతకండి", breaking: "బ్రేకింగ్", doom: "డూమ్ స్క్రోల్", latest: "కొత్త క్లిప్‌లు", hemp: "హెంప్ · క్యానబిస్ · సైకిడెలిక్", culture: "క్యానబిస్ మరియు సంస్కృతి", world: "వార్తలు మరియు ప్రపంచం", rising: "పైకి", news: "వార్తలు", channel: "Channel Baul", allnews: "అన్ని వార్తలు", friends: "స్నేహితులు", online: "ఇప్పుడు ఆన్‌లైన్", mind: "ఏమి అనుకుంటున్నావు?", write: "ఏదైనా రాయండి…", share: "షేర్", saved: "ఈ పరికరంలో సేవ్", vlink: "వీడియో లింక్", like: "లైక్", comment: "వ్యాఖ్య", repost: "రీపోస్ట్", undo: "రద్దు", posts: "పోస్టులు", reposts: "రీపోస్టులు", network: "నెట్‌వర్క్", yt: "యూట్యూబ్ ఛానెల్", personality: "స్వభావం", said: "వాళ్లు చెప్పింది", back: "వాల్‌కు తిరిగి", quiet: "వాల్‌పై ఉన్నారు, ఇంకా మౌనం.", langPh: "దేశం లేదా భాష" };
STRINGS.ta = { home: "முகப்பு", videos: "வீடியோக்கள்", shorts: "ஷார்ட்ஸ்", wall: "சுவர்", upload: "பதிவேற்று", invert: "தலைகீழ்", search: "கிளிப் தேடு", searchBtn: "தேடு", breaking: "பிரேக்கிங்", doom: "டூம் ஸ்க்ரோல்", latest: "புதிய கிளிப்கள்", hemp: "ஹெம்ப் · கன்னபிஸ் · சைகடெலிக்", culture: "கன்னபிஸ் மற்றும் பண்பாடு", world: "செய்திகளும் உலகமும்", rising: "ஏறுமுகம்", news: "செய்தி", channel: "Channel Baul", allnews: "அனைத்து செய்திகள்", friends: "நண்பர்கள்", online: "இப்போது ஆன்லைன்", mind: "என்ன யோசிக்கிறாய்?", write: "ஏதாவது எழுது…", share: "பகிர்", saved: "இந்த சாதனத்தில் சேமிப்பு", vlink: "வீடியோ இணைப்பு", like: "லைக்", comment: "கருத்து", repost: "ரீபோஸ்ட்", undo: "பின்வாங்கு", posts: "பதிவுகள்", reposts: "ரீபோஸ்ட்கள்", network: "நெட்வொர்க்", yt: "யூடியூப் சேனல்", personality: "குணம்", said: "அவர்கள் சொன்னது", back: "சுவருக்குத் திரும்பு", quiet: "சுவரில் இருக்கிறார், இன்னும் அமைதி.", langPh: "நாடு அல்லது மொழி" };
STRINGS.ca = { home: "Inici", videos: "Vídeos", shorts: "Shorts", wall: "Mur", upload: "Puja", invert: "Inverteix", search: "Cerca clips", searchBtn: "Cerca", breaking: "Última hora", doom: "Doom scroll", latest: "Últims clips", hemp: "Cànem · Cànnabis · Psicodèlics", culture: "Cànnabis i cultura", world: "Notícies i món", rising: "A l’alça", news: "Notícies", channel: "Channel Baul", allnews: "Totes", friends: "Amics", online: "En línia", mind: "Què penses?", write: "Escriu alguna cosa…", share: "Comparteix", saved: "Desat en aquest dispositiu", vlink: "Enllaç de vídeo", like: "M’agrada", comment: "Comenta", repost: "Repost", undo: "Desfés", posts: "Posts", reposts: "Reposts", network: "Xarxa", yt: "Canal de YouTube", personality: "Personalitat", said: "El que han dit", back: "Torna al mur", quiet: "és al mur, encara en silenci.", langPh: "País o llengua" };
STRINGS.ms = { home: "Laman utama", videos: "Video", shorts: "Shorts", wall: "Dinding", upload: "Muat naik", invert: "Songsangkan", search: "Cari klip", searchBtn: "Cari", breaking: "Terkini", doom: "Doom scroll", latest: "Klip terbaru", hemp: "Hem · Kanabis · Psikedelik", culture: "Kanabis dan budaya", world: "Berita dan dunia", rising: "Menaik", news: "Berita", channel: "Channel Baul", allnews: "Semua berita", friends: "Rakan", online: "Dalam talian", mind: "Apa yang kamu fikirkan?", write: "Tulis sesuatu…", share: "Kongsi", saved: "Disimpan pada peranti ini", vlink: "Pautan video", like: "Suka", comment: "Komen", repost: "Repost", undo: "Buat asal", posts: "Catatan", reposts: "Repost", network: "Rangkaian", yt: "Saluran YouTube", personality: "Personaliti", said: "Apa yang mereka kata", back: "Kembali ke dinding", quiet: "ada di dinding, masih senyap.", langPh: "Negara atau bahasa" };
STRINGS.yue = { home: "主頁", videos: "片", shorts: "短片", wall: "牆", upload: "上載", invert: "反色", search: "搵片", searchBtn: "搵", breaking: "突發", doom: "一路碌", latest: "最新片段", hemp: "大麻 · 漢麻 · 迷幻", culture: "大麻同文化", world: "新聞同世界", rising: "升緊", news: "新聞", channel: "Channel Baul", allnews: "全部新聞", friends: "朋友", online: "而上網", mind: "你諗緊咩？", write: "寫啲嘢…", share: "分享", saved: "存咗喺呢部機", vlink: "片連結", like: "鍾意", comment: "留言", repost: "轉發", undo: "撤銷", posts: "帖", reposts: "轉發", network: "網絡", yt: "YouTube 頻道", personality: "性格", said: "佢哋講過嘅", back: "返去牆", quiet: "喺牆上，仲未出聲。", langPh: "國家或者語言" };
["bn-noi", "bn-dhk", "bn-syl", "bn-kus", "bn-ctg", "bn-bar", "bn-ckm", "bn-fen"].forEach(function (code) {
  STRINGS[code] = STRINGS.bn;
});

var SHOP_UI = {
  en: { shop: "Shop", apparel: "Apparel", goods: "Goods", shopHemp: "Hemp", decor: "Home decor", shawls: "Shawls", ektara: "Ektara", ask: "Ask for this", asked: "Asked", checkout: "Checkout", available: "Available", addToCart: "Add to cart", dropSoon: "Drop soon", dropToast: "Saved on this device. That is not a purchase.", shopLead: "Channel Baul gear. Available items go in the cart. Pay opens one Stripe page for that cart." },
  es: { shop: "Tienda", apparel: "Ropa", goods: "Más", decor: "Decoración", shawls: "Chales", ektara: "Ektara", ask: "Pedir esto", asked: "Pedido", dropSoon: "Pronto", dropToast: "La drop aún no cobra. Guardado en este dispositivo.", shopLead: "Cosas de Channel Baul. Todavía no hay pago." },
  fr: { shop: "Boutique", apparel: "Vêtements", goods: "Le reste", decor: "Déco", shawls: "Châles", ektara: "Ektara", ask: "Demander", asked: "Demandé", dropSoon: "Bientôt", dropToast: "La drop n’encaisse pas encore. Enregistré sur cet appareil.", shopLead: "Le matos Channel Baul. Pas encore de paiement." },
  pt: { shop: "Loja", apparel: "Roupas", goods: "O resto", decor: "Decoração", shawls: "Xales", ektara: "Ektara", ask: "Pedir isto", asked: "Pedido", dropSoon: "Em breve", dropToast: "A drop ainda não cobra. Salvo neste aparelho.", shopLead: "Peças da Channel Baul. Pagamento ainda fechado." },
  ar: { shop: "المتجر", apparel: "ملابس", goods: "الباقي", decor: "ديكور", shawls: "شالات", ektara: "إكتارا", ask: "اطلب هذا", asked: "طُلب", dropSoon: "قريباً", dropToast: "الدفعة ليست مفتوحة للدفع بعد. حُفظ على هذا الجهاز.", shopLead: "أغراض Channel Baul. الدفع غير مفتوح بعد." },
  bn: { shop: "দোকান", apparel: "পোশাক", goods: "বাকি জিনিস", decor: "ঘরের সাজ", shawls: "শাল", ektara: "একতারা", ask: "এটা চাই", asked: "চেয়েছি", dropSoon: "শীঘ্রই", dropToast: "ড্রপ এখনো পেমেন্টের জন্য খোলা নয়। এই ডিভাইসে সেভ হয়েছে।", shopLead: "Channel Baul-এর জিনিস। পেমেন্ট এখনো খোলা নয়।" },
  hi: { shop: "दुकान", apparel: "कपड़े", goods: "बाकी सामान", decor: "घर की सजावट", shawls: "शॉल", ektara: "एकतारा", ask: "यह चाहिए", asked: "माँग लिया", dropSoon: "जल्द", dropToast: "ड्रॉप अभी भुगतान के लिए खुली नहीं है। इस डिवाइस पर सेव हो गया।", shopLead: "Channel Baul का सामान। भुगतान अभी बंद है।" },
  ur: { shop: "دکان", apparel: "کپڑے", goods: "باقی سامان", decor: "گھر کی سجاوٹ", shawls: "شال", ektara: "ایکتارا", ask: "یہ چاہیے", asked: "مانگ لیا", dropSoon: "جلد", dropToast: "ڈراپ ابھی ادائیگی کے لیے کھلی نہیں۔ اس ڈیوائس پر محفوظ۔", shopLead: "Channel Baul کا سامان۔ ادائیگی ابھی بند ہے۔" },
  zh: { shop: "商店", apparel: "服饰", goods: "其他", decor: "家居", shawls: "披肩", ektara: "埃克塔拉", ask: "想要这个", asked: "已记下", dropSoon: "即将", dropToast: "这一轮还不能付款。已保存在这台设备。", shopLead: "Channel Baul 的东西。付款还没开。" },
  ja: { shop: "ショップ", apparel: "服", goods: "その他", decor: "住まい", shawls: "ショール", ektara: "エクターラ", ask: "これが欲しい", asked: "希望済み", dropSoon: "近日", dropToast: "ドロップはまだ支払いに開いていません。この端末に保存しました。", shopLead: "Channel Baul の品。支払いはまだです。" },
  ko: { shop: "샵", apparel: "옷", goods: "그 외", decor: "홈데코", shawls: "숄", ektara: "엑타라", ask: "이거 원함", asked: "남김", dropSoon: "곧", dropToast: "드롭은 아직 결제할 수 없습니다. 이 기기에 저장했습니다.", shopLead: "Channel Baul 물건. 결제는 아직입니다." },
  de: { shop: "Shop", apparel: "Kleidung", goods: "Der Rest", decor: "Wohnen", shawls: "Schals", ektara: "Ektara", ask: "Das will ich", asked: "Gemerkt", dropSoon: "Bald", dropToast: "Der Drop nimmt noch kein Geld. Auf diesem Gerät gespeichert.", shopLead: "Channel Baul Sachen. Zahlung ist noch zu." },
  ru: { shop: "Магазин", apparel: "Одежда", goods: "Остальное", decor: "Для дома", shawls: "Шали", ektara: "Эктара", ask: "Хочу это", asked: "Отмечено", dropSoon: "Скоро", dropToast: "Дроп ещё не принимает оплату. Сохранено на этом устройстве.", shopLead: "Вещи Channel Baul. Оплаты пока нет." },
  tr: { shop: "Dükkan", apparel: "Giyim", goods: "Gerisi", decor: "Ev dekoru", shawls: "Şallar", ektara: "Ektara", ask: "Bunu istiyorum", asked: "İstendi", dropSoon: "Yakında", dropToast: "Drop henüz ödemeye açık değil. Bu cihaza kaydedildi.", shopLead: "Channel Baul eşyası. Ödeme henüz kapalı." },
  it: { shop: "Negozio", apparel: "Abbigliamento", goods: "Il resto", decor: "Casa", shawls: "Scialli", ektara: "Ektara", ask: "Lo voglio", asked: "Segnato", dropSoon: "Presto", dropToast: "Il drop non incassa ancora. Salvato su questo dispositivo.", shopLead: "Cose Channel Baul. Il pagamento è ancora chiuso." },
  nl: { shop: "Winkel", apparel: "Kleding", goods: "De rest", decor: "Wonen", shawls: "Sjaals", ektara: "Ektara", ask: "Deze wil ik", asked: "Gevraagd", dropSoon: "Binnenkort", dropToast: "De drop neemt nog geen betaling. Op dit apparaat bewaard.", shopLead: "Channel Baul spullen. Betalen kan nog niet." },
  pl: { shop: "Sklep", apparel: "Ubrania", goods: "Reszta", decor: "Dom", shawls: "Szale", ektara: "Ektara", ask: "Chcę to", asked: "Zapisane", dropSoon: "Wkrótce", dropToast: "Drop nie przyjmuje jeszcze płatności. Zapisane na tym urządzeniu.", shopLead: "Rzeczy Channel Baul. Płatność jeszcze zamknięta." },
  vi: { shop: "Cửa hàng", apparel: "Quần áo", goods: "Còn lại", decor: "Trang trí", shawls: "Khăn choàng", ektara: "Ektara", ask: "Muốn món này", asked: "Đã ghi", dropSoon: "Sắp mở", dropToast: "Đợt hàng chưa mở thanh toán. Đã lưu trên máy này.", shopLead: "Đồ Channel Baul. Chưa mở thanh toán." },
  id: { shop: "Toko", apparel: "Pakaian", goods: "Lainnya", decor: "Dekor rumah", shawls: "Selendang", ektara: "Ektara", ask: "Mau ini", asked: "Dicatat", dropSoon: "Segera", dropToast: "Drop belum membuka pembayaran. Tersimpan di perangkat ini.", shopLead: "Barang Channel Baul. Pembayaran belum dibuka." },
  th: { shop: "ร้าน", apparel: "เสื้อผ้า", goods: "อย่างอื่น", decor: "ของแต่งบ้าน", shawls: "ผ้าคลุม", ektara: "เอ็กตารา", ask: "อยากได้ชิ้นนี้", asked: "ขอแล้ว", dropSoon: "เร็วๆ นี้", dropToast: "ดรอปยังไม่เปิดจ่ายเงิน เก็บบนเครื่องนี้แล้ว", shopLead: "ของ Channel Baul ยังไม่เปิดจ่ายเงิน" },
  sw: { shop: "Duka", apparel: "Nguo", goods: "Mengine", decor: "Mapambo", shawls: "Shuka", ektara: "Ektara", ask: "Nataka hii", asked: "Imehifadhiwa", dropSoon: "Hivi karibuni", dropToast: "Drop bado haijafunguliwa malipo. Imehifadhiwa kwenye kifaa hiki.", shopLead: "Vitu vya Channel Baul. Malipo bado yamefungwa." },
  fa: { shop: "فروشگاه", apparel: "لباس", goods: "بقیه", decor: "دکور خانه", shawls: "شال", ektara: "اکتارا", ask: "این را می‌خواهم", asked: "ثبت شد", dropSoon: "به‌زودی", dropToast: "دراپ هنوز برای پرداخت باز نیست. روی این دستگاه ذخیره شد.", shopLead: "جنس Channel Baul. پرداخت هنوز باز نیست." },
  uk: { shop: "Крамниця", apparel: "Одяг", goods: "Решта", decor: "Для дому", shawls: "Шалі", ektara: "Ектара", ask: "Хочу це", asked: "Записано", dropSoon: "Скоро", dropToast: "Дроп ще не приймає оплату. Збережено на цьому пристрої.", shopLead: "Речі Channel Baul. Оплати ще немає." },
  te: { shop: "షాప్", apparel: "బట్టలు", goods: "మిగతావి", decor: "ఇంటి సొబగు", shawls: "షాలు", ektara: "ఎక్తారా", ask: "ఇది కావాలి", asked: "అడిగాను", dropSoon: "త్వరలో", dropToast: "డ్రాప్ ఇంకా చెల్లింపుకు తెరవలేదు. ఈ పరికరంలో సేవ్ అయింది.", shopLead: "Channel Baul వస్తువులు. చెల్లింపు ఇంకా మూసి ఉంది." },
  ta: { shop: "கடை", apparel: "ஆடை", goods: "மற்றவை", decor: "வீட்டு அலங்காரம்", shawls: "சால்வை", ektara: "எக்தாரா", ask: "இது வேண்டும்", asked: "கேட்டேன்", dropSoon: "விரைவில்", dropToast: "டிராப் இன்னும் பணம் செலுத்த திறக்கவில்லை. இந்த சாதனத்தில் சேமித்தது.", shopLead: "Channel Baul பொருட்கள். பணம் இன்னும் திறக்கவில்லை." },
  ca: { shop: "Botiga", apparel: "Roba", goods: "La resta", decor: "Decoració", shawls: "Xals", ektara: "Ektara", ask: "Vull això", asked: "Demanat", dropSoon: "Aviat", dropToast: "La drop encara no cobra. Desat en aquest dispositiu.", shopLead: "Coses de Channel Baul. El pagament encara és tancat." },
  ms: { shop: "Kedai", apparel: "Pakaian", goods: "Lain-lain", decor: "Hiasan rumah", shawls: "Selendang", ektara: "Ektara", ask: "Nak ini", asked: "Diminta", dropSoon: "Tidak lama lagi", dropToast: "Drop belum dibuka untuk bayaran. Disimpan pada peranti ini.", shopLead: "Barang Channel Baul. Bayaran belum dibuka." },
  yue: { shop: "舖", apparel: "衫", goods: "其他", decor: "家居", shawls: "披肩", ektara: "埃克塔拉", ask: "想要呢件", asked: "記低咗", dropSoon: "就嚟", dropToast: "呢輪仲未開付款。存咗喺呢部機。", shopLead: "Channel Baul 嘅嘢。付款未開。" },
};
var HEMP_UI = {
  en: { hempNav: "Hemp", hempKicker: "Tell Congress before Friday, December 11", hempTitle: "Keep hemp legal.", hempDays: "Days", hempHours: "Hours", hempMinutes: "Minutes", hempSeconds: "Seconds", hempUntil: "Time until December 11, 2026", hempPast: "The new federal hemp definition took effect December 11, 2026.", hempCall: "Call Congress now", hempSign: "Sign the petition", hempShare: "Share this page", hempStats: "What the ban deletes", hempAsk: "The ask", hempLaw: "What the law does", hempTimeline: "How we got here", hempAct: "Ways you can help", hempFaq: "Hemp FAQ", hempNews: "Latest hemp news", hempSticker: "Keep Hemp Legal: Channel Baul hemp page" },
  es: { hempNav: "Cáñamo", hempKicker: "Habla con el Congreso antes del viernes 11 de diciembre", hempTitle: "Que el cáñamo siga legal.", hempDays: "Días", hempHours: "Horas", hempMinutes: "Minutos", hempSeconds: "Segundos", hempCall: "Llama al Congreso", hempSign: "Firma la petición", hempShare: "Compartir", hempAsk: "Lo que pedimos", hempFaq: "Preguntas sobre el cáñamo", hempNews: "Noticias del cáñamo" },
};
Object.keys(HEMP_UI).forEach(function (code) {
  var extra = HEMP_UI[code];
  Object.keys(extra).forEach(function (k) { STRINGS[code][k] = extra[k]; });
});

Object.keys(SHOP_UI).forEach(function (code) {
  if (!STRINGS[code]) return;
  var extra = SHOP_UI[code];
  Object.keys(extra).forEach(function (k) { STRINGS[code][k] = extra[k]; });
});

var MULTI = {
  IN: [["hi", "Hindi"], ["te", "Telugu"], ["ta", "Tamil"], ["bn", "Kolkata Bengali"]],
  BD: [["bn-noi", "Noakhali dialect"], ["bn-dhk", "Dhaka dialect"], ["bn-syl", "Sylhet dialect"], ["bn-kus", "Kushtia dialect"], ["bn-ctg", "Chittagong dialect"], ["bn-bar", "Barishal dialect"], ["bn-ckm", "Chakma dialect"], ["bn-fen", "Feni dialect"]],
  CN: [["zh", "Mandarin"], ["yue", "Cantonese"]],
  CA: [["en", "English"], ["fr", "French"]],
  BE: [["nl", "Dutch"], ["fr", "French"], ["de", "German"]],
  CH: [["de", "German"], ["fr", "French"], ["it", "Italian"]],
  PK: [["ur", "Urdu"], ["en", "English"]],
  ES: [["es", "Spanish"], ["ca", "Catalan"]],
  SG: [["en", "English"], ["ms", "Malay"], ["zh", "Chinese"], ["ta", "Tamil"]],
};

function nationLangs(iso) {
  var n = nationByIso(iso);
  var rows = MULTI[n.iso] || [[n.lang, n.language]];
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (STRINGS[rows[i][0]]) out.push({ code: rows[i][0], name: rows[i][1] });
  }
  if (!out.length) out.push({ code: "en", name: "English" });
  return out;
}
