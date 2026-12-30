// Lector guides and comparison pages. Facts come from the Lector README and
// /lector/index.html (version 1.2.0); competitor facts were checked on their own
// sites on December 1, 2026. Build with: node assets/guides/build.mjs

const UPDATED = '2026-12-01';

// Pages by language. Sources, checked December 18, 2026:
// - Lector repo (commit a1a9daf): README (Languages, Limitations, Look up a word),
//   LectorKit Script.swift (which engine reads which script; Vision added Hindi and Marathi
//   in macOS 26), RecognitionBackend.swift (Vision reads Bengali, Gujarati and Tibetan as
//   Devanagari, Persian and Urdu as Arabic, Khmer and Lao as Thai; the two-letter Persian
//   check), LanguageDetector.swift (kanji and Chinese script rules), WordLookup.swift
//   (readings), Languages.swift (targets), TranslationJob.swift (Apple first, pack only when
//   Apple can't), OpusMTCatalog+Models.swift (which packs exist, sizes).
// - Apple: apple.com/macos/feature-availability (#live-text, #translate-system-wide-translation)
//   and apple.com/ios/feature-availability (#live-text-live-text), read December 18, 2026.
// - Checks run on macOS 27.3 (26C5047e): VisionKit ImageAnalyzer.supportedTextRecognitionLanguages
//   (the Live Text API) and Vision's supported languages both listed en fr it de es pt zh yue ko
//   ja ru uk th vi ar tr id cs da nl no ms pl ro sv fi hi mr; Translation's LanguageAvailability
//   reported ja ko zh ar th hi supported and fa el unsupported. The sample readings in each
//   "What we saw" table come from LectorKit's ScreenTextReader and Vision (TextRecognizer) run
//   on text drawn the way LectorKit's own tests draw it (system font, 15 pt, 2x).
const LANG_CHECKED = '2026-12-18';
const MAC_LT = 'https://www.apple.com/macos/feature-availability/#live-text';
const IOS_LT = 'https://www.apple.com/ios/feature-availability/#live-text-live-text';
const MAC_TR = 'https://www.apple.com/macos/feature-availability/#translate-system-wide-translation';
const VK = 'https://developer.apple.com/documentation/visionkit/imageanalyzer';
const T = (lang, text, rtl = false) => `<span lang="${lang}"${rtl ? ' dir="rtl"' : ''}>${text}</span>`;
const LANG_SOURCES = `Apple's lists as of December 18, 2026: <a href="${MAC_LT}">Live Text on Mac</a>, <a href="${IOS_LT}">Live Text on iPhone</a>, <a href="${MAC_TR}">system-wide Translation</a>. The Live Text API row is what <a href="${VK}">VisionKit</a> reported on macOS 27.3.`;
const TEST_NOTE = "Tested December 18, 2026 on macOS 27.3. Each sample was drawn black on white in the system font at 15 points and Retina scale, then read by Apple's Vision recognizer and by Lector's reader. Apple's recognizer rates each line 0.3, 0.5 or 1.";
const glance = (name, rows) => ({ head: ['', name], rows, note: LANG_SOURCES });
const sample = (rows) => ({ head: ['What we drew', "Apple's recognizer", 'Lector'], rows, note: TEST_NOTE });

const LANG_PAGES = [
  // ───────────────────────────── Japanese
  {
    slug: 'japanese-ocr-mac',
    title: 'Copy Japanese Text From a Screenshot on Mac',
    description: 'Copy Japanese out of any window, image or game on a Mac, and translate it in place. What Live Text covers, and why vertical text fails.',
    h1: 'Copy and translate Japanese text on a Mac',
    crumb: 'Japanese',
    blurb: "Read by Apple's recognizer, with no spaces added. Vertical columns don't read.",
    updated: LANG_CHECKED,
    answer: `<p>For a Japanese screenshot or photo, try Live Text first: open it in Preview, drag across the text and press <kbd>⌘C</kbd>. Apple's iPhone list includes Japanese, and on macOS 27.3 the Live Text framework reports it too, even though Apple's Mac page leaves it out. For Japanese you can't select, such as a game menu or an app window, Lector's <kbd>⌘⇧2</kbd> copies it and <kbd>⌘⇧1</kbd> draws the translation over it. Lector reads horizontal Japanese only.</p>`,
    sections: [
      {
        h: 'What macOS does with Japanese',
        html: `<p>Selectable Japanese, on a web page or in a document, can be translated with Control-click › Translate, since Japanese is on Apple's system-wide Translation list. Japanese inside an image depends on Live Text, and the table shows where Apple lists it.</p>`,
        table: glance('Japanese', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Listed'],
          ['Live Text API on macOS 27.3', 'Reports Japanese'],
          ["Apple's system-wide Translation", 'Listed'],
          ['Lector reads it with', "Apple's Vision recognizer. Lector bundles no Japanese model of its own"],
          ['Vertical columns', "Not read"],
          ['Lector translates with', "Apple's on-device Translation"],
          ['Look Up shows', 'The reading in hiragana over the kanji'],
        ]),
      },
      {
        h: 'Copy Japanese with Lector',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag a box around the text. Lector copies Japanese the way it's written, without spaces between characters, and still splits each line into words so you can drag across part of a sentence. In our test, ${T('ja', '設定を保存しました。')} became six pickable pieces: ${T('ja', '設定 / を / 保存 / し / まし / た。')}</p>
<p>Short kanji labels are where screen OCR usually slips. Apple's recognizer often misses a two-character menu item in a large capture or reads it with low confidence, so Lector takes a second, closer look at those spots and keeps CJK labels of two characters or more even when the confidence is low. Menu items set apart with full-width spaces, like ${T('ja', '設定\u3000保存\u3000削除')}, come out as separate lines.</p>`,
      },
      {
        h: 'Translate Japanese in place',
        html: `<p>Press <kbd>⌘⇧1</kbd> and each paragraph is replaced by its translation, at the original's size. Apple's on-device Translation does the work. If you turn on instant drafts in Settings › Translation, a Japanese to English pack of about 111 MB drafts the screen first.</p>
<p>Text with kana in it is plainly Japanese. Kanji on its own is harder, because Japanese and Chinese share most characters. Lector settles it in this order: a form only one language uses (${T('ja', '検索')} is Japanese), then kana or clearly Japanese text elsewhere in the capture, then the language you picked for that app before, and failing all of those, Chinese. On a screen of bare kanji labels, press <kbd>Tab</kbd> until the bar under the capture says Japanese, and Lector remembers it for the app. The <a href="/lector/guides/translate-games-mac/">game translation guide</a> covers names and glossaries.</p>`,
      },
      {
        h: 'Look up how a word is read',
        html: `<p>Right-click a word in a grab or a translation and choose Look Up. You get the word with its reading in hiragana, its translation and what your Mac's dictionaries say. Katakana words show no reading, because katakana already spells the sound. A kanji word the Mac has no reading for shows none rather than half of one. Looking up a word doesn't count as a translation.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>The full sentence was easy for both. Lector's second look shows on the labels, which Apple's recognizer returned with low confidence and which Lector kept. The vertical column is the honest failure: neither engine read any of it.</p>`,
        table: sample([
          [`${T('ja', '設定を保存しました。次回の起動時に反映されます。')} (Settings saved. They take effect next launch.)`, 'Read exactly, confidence 1', 'Read exactly, detected as Japanese'],
          [`${T('ja', '設定')} (Settings)`, 'Read, confidence 0.5', 'Read, Japanese'],
          [`${T('ja', '保存')} (Save) and ${T('ja', '終了')} (Quit)`, 'Read, confidence 0.3', 'Both read, Japanese'],
          [`${T('ja', '吾輩は猫である')}, one character per line`, 'Nothing', 'Nothing'],
        ]),
      },
      {
        h: 'Where it fails',
        html: `<p>Vertical Japanese, which covers most manga and many book scans, isn't something Lector reads. <a href="/lector/vs/textsniper/">TextSniper</a> lists vertical Japanese if you need it. Handwriting doesn't read reliably either, and heavily stylized game fonts can come out wrong, which shows up as an odd translation. A larger window and a tight box around the text help more than anything else.</p>`,
      },
    ],
    faq: [
      ['Does Live Text read Japanese on a Mac?', "<p>Apple's Mac feature page doesn't list Japanese, but its iPhone page does, and on macOS 27.3 the Live Text framework reports Japanese among its languages. Try it on your Mac in Preview first.</p>"],
      ['Can Lector read manga or other vertical Japanese?', '<p>No. In our test a vertical column came back empty. Lector reads horizontal lines.</p>'],
      ['Why did Lector translate Japanese as Chinese?', '<p>A capture of kanji with no kana gives Lector nothing that marks it as Japanese. Press <kbd>Tab</kbd> to translate it as Japanese, and the choice sticks for that app.</p>'],
      ['How many Japanese translations are free?', "<p>The free plan has 100 grabs and 10 translations a month. Look Up doesn't count toward either.</p>"],
    ],
    related: ['chinese-ocr-mac', 'translate-games-mac', 'korean-ocr-mac', 'live-text-languages'],
  },

  // ───────────────────────────── Chinese
  {
    slug: 'chinese-ocr-mac',
    title: 'Chinese OCR on Mac: Copy Simplified or Traditional Text',
    description: 'Copy Chinese text from images and apps on a Mac and translate it in place. Where Live Text is enough, how Simplified and Traditional are told apart, and the limits.',
    h1: 'Copy and translate Chinese text on a Mac',
    crumb: 'Chinese',
    blurb: "On Apple's Mac Live Text list. Lector tells Simplified from Traditional.",
    updated: LANG_CHECKED,
    answer: `<p>Chinese is on Apple's Mac Live Text list, in Simplified, Traditional and Cantonese, so for a photo or screenshot open in Preview, Photos or Safari, Live Text is all you need. For Chinese in other apps, such as a settings window, a game or a video, Lector's <kbd>⌘⇧2</kbd> copies it from any part of the screen and <kbd>⌘⇧1</kbd> translates it in place. Lector tells Simplified from Traditional by the character forms, and translates between the two.</p>`,
    sections: [
      {
        h: 'When Live Text is enough',
        html: `<p>For an image file, Live Text covers Chinese at no cost. Drag across the characters, press <kbd>⌘C</kbd>, or Control-click and choose Translate. Mandarin Chinese is on Apple's system-wide Translation list. Live Text stops at images in the apps that support it, which is where a screen reader like Lector takes over.</p>`,
        table: glance('Chinese', [
          ["Apple's Live Text list for Mac", 'Listed: Simplified, Traditional, Cantonese'],
          ["Apple's Live Text list for iPhone", 'Listed'],
          ['Live Text API on macOS 27.3', 'Reports Simplified and Traditional Chinese and Cantonese'],
          ["Apple's system-wide Translation", 'Mandarin Chinese listed'],
          ['Lector reads it with', "Apple's Vision recognizer"],
          ['Vertical columns', 'Not read'],
          ['Lector translates into', 'Chinese, Simplified or Chinese, Traditional'],
          ['Look Up shows', 'Pinyin with tone marks'],
        ]),
      },
      {
        h: 'Copy Chinese from any app',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag over the text. Chinese is copied without spaces between characters, and each line is cut into words, so you can drag across a phrase instead of copying the whole line. Short labels such as ${T('zh-Hans', '设置')} and ${T('zh-Hans', '删除')}, which Apple's recognizer tends to miss in a large capture, get a second, closer look.</p>`,
      },
      {
        h: 'Simplified or Traditional',
        html: `<p>Lector works out which one it's looking at from characters the two write differently, such as ${T('zh-Hant', '設')} and ${T('zh-Hans', '设')}, ${T('zh-Hant', '刪')} and ${T('zh-Hans', '删')}, ${T('zh-Hant', '檢')} and ${T('zh-Hans', '检')}. When a label has none of those, it takes the script of the rest of the capture, and Simplified when nothing tells.</p>
<p>Translate Into lists Chinese twice, as Simplified and as Traditional. Pick Simplified and press <kbd>⌘⇧1</kbd> over Traditional text, and Lector translates it into Simplified. The other way round works too. Text already in the script you picked stays as it is.</p>
<p>Kanji with no kana is treated as Chinese unless the capture shows it's Japanese. If an app is really in Japanese, press <kbd>Tab</kbd> to switch, and Lector remembers that for the app.</p>`,
      },
      {
        h: 'Pinyin in Look Up',
        html: `<p>Right-click a word over a grab or a translation and choose Look Up. You get the pinyin with tone marks, the translation into your language and what your Mac's dictionaries say. Select several characters on one line first to look them up together.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>Both engines read Simplified cleanly. The Traditional sentence lost one character, ${T('zh-Hant', '的')}, in both, so read a copied sentence back before you send it. Lector named each Traditional line as Traditional.</p>`,
        table: sample([
          [`${T('zh-Hans', '您的文件已保存到桌面。')} (Your file has been saved to the desktop.)`, 'Read exactly, confidence 1', 'Read exactly, detected as Simplified'],
          [`${T('zh-Hans', '设置')} (Settings) and ${T('zh-Hans', '删除')} (Delete)`, 'Read, confidence 0.3 and 0.5', 'Both read'],
          [`${T('zh-Hant', '您的檔案已儲存到桌面。')} (the same, in Traditional)`, T('zh-Hant', '您檔案已儲存到桌面。'), `${T('zh-Hant', '您檔案已儲存到桌面。')}, detected as Traditional`],
          [`${T('zh-Hans', '您的文件已保存')}, one character per line`, `${T('zh-Hans', '您')} only`, `${T('zh-Hans', '您')} only`],
        ]),
      },
      {
        h: 'Limits',
        html: `<p>Vertical Chinese doesn't read: in the test, a column of seven characters came back as its first character. Handwriting doesn't read reliably, and calligraphic or heavily stylized fonts can misread. Zoom in and capture only the text you need.</p>`,
      },
    ],
    faq: [
      ['Does Live Text read Traditional Chinese on a Mac?', "<p>Yes. Apple's Mac Live Text list includes Traditional and Simplified Chinese and Cantonese.</p>"],
      ['Can Lector turn Traditional Chinese into Simplified?', '<p>Set Translate Into to Chinese, Simplified and press <kbd>⌘⇧1</kbd> over the Traditional text. Lector translates it into Simplified in place.</p>'],
      ['Does Lector read vertical Chinese?', '<p>No. It reads horizontal lines only.</p>'],
    ],
    related: ['japanese-ocr-mac', 'translate-text-on-screen-mac', 'korean-ocr-mac', 'live-text-languages'],
  },

  // ───────────────────────────── Korean
  {
    slug: 'korean-ocr-mac',
    title: 'Translate Korean on Your Mac Screen, or Copy It',
    description: "Translate Korean in any Mac app or copy it as text. Which Apple tools cover Korean, why translating into Korean needs Apple's language download, and what to expect.",
    h1: 'Translate and copy Korean text on a Mac',
    crumb: 'Korean',
    blurb: "Read by Apple's recognizer. Into Korean, only Apple's Translation.",
    updated: LANG_CHECKED,
    answer: `<p>If you can select the Korean, Control-click it and choose Translate: Korean is on Apple's system-wide Translation list. Korean in an image may work with Live Text, which Apple lists for Korean on iPhone and which reports Korean on macOS 27.3. For Korean you can't select, such as a game, an app window or a paused video, Lector's <kbd>⌘⇧1</kbd> paints the translation over it and <kbd>⌘⇧2</kbd> copies the Hangul as text.</p>`,
    sections: [
      {
        h: "Apple's tools and Korean",
        html: `<p>Apple's Mac Live Text page doesn't name Korean, though the framework behind Live Text reports it on macOS 27.3. Try Preview before anything else. Translation is on firmer ground: Korean is on Apple's list in both directions.</p>`,
        table: glance('Korean', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Listed'],
          ['Live Text API on macOS 27.3', 'Reports Korean'],
          ["Apple's system-wide Translation", 'Listed'],
          ['Lector reads it with', "Apple's Vision recognizer"],
          ['Spacing', 'Kept as written: Korean puts spaces between words'],
          ['Lector translates with', "Apple's on-device Translation, both ways"],
          ['Offline pack', 'Korean to English only. Nothing translates into Korean offline'],
          ['Look Up shows', 'A romanized reading'],
        ]),
      },
      {
        h: 'Translate Korean in place',
        html: `<p>Press <kbd>⌘⇧1</kbd>, then drag a box or press Space and click a window. Each paragraph is covered and rewritten in your language. <kbd>Space</kbd> shows the Korean again.</p>
<p>Translating into Korean, say an English app for a Korean reader, always uses Apple's Translation. Lector's offline packs include Korean to English (about 116 MB, used for instant drafts if you turn them on) but none that write Korean. If Korean isn't downloaded on the Mac yet, macOS asks to download it the first time. On a Mac set to Korean, Korean sits near the top of the Translate Into list.</p>`,
      },
      {
        h: 'Copy Korean with Lector',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag over the text. Korean keeps its spaces between words, so a copied sentence pastes the way it looks. Two-syllable menu labels such as ${T('ko', '파일')} and ${T('ko', '편집')} are read even when Apple's recognizer is unsure of them. Lines that wrap are joined into one paragraph.</p>
<p>Right-click a word and choose Look Up to see a romanized reading, the translation and what your Mac's dictionaries say. Look Up doesn't count as a translation.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>The sentence came back exactly from both engines. Apple's recognizer gave the two labels a middling confidence score, and Lector kept them and named every line Korean.</p>`,
        table: sample([
          [`${T('ko', '설정이 저장되었습니다. 다음에 다시 시작할 때 적용됩니다.')} (Settings saved. They apply the next time you restart.)`, 'Read exactly, confidence 1', 'Read exactly, detected as Korean'],
          [`${T('ko', '파일')} (File) and ${T('ko', '편집')} (Edit)`, 'Read, confidence 0.5', 'Both read, Korean'],
        ]),
      },
      {
        h: 'Limits',
        html: `<p>Handwriting doesn't read reliably, and stylized game or comic fonts sometimes misread. Lector reads one frame per shortcut, so pause a video on the line you want.</p>`,
      },
    ],
    faq: [
      ['Does Live Text read Korean on a Mac?', "<p>Apple lists Korean for Live Text on iPhone, not on its Mac page. On macOS 27.3 the Live Text framework reports Korean, so try Preview on your Mac.</p>"],
      ['Can I translate English into Korean offline?', "<p>Only through Apple's Translation once Korean is downloaded on the Mac. Lector has no offline pack that writes Korean.</p>"],
      ['Do Korean translations count against the free plan?', "<p>Yes, each <kbd>⌘⇧1</kbd> counts as one of the free plan's 10 translations a month. Look Up doesn't count.</p>"],
    ],
    related: ['japanese-ocr-mac', 'translate-text-on-screen-mac', 'chinese-ocr-mac', 'copy-text-from-video-mac'],
  },

  // ───────────────────────────── Arabic
  {
    slug: 'arabic-ocr-mac',
    title: 'Arabic OCR on Mac: Copy Arabic Text From the Screen',
    description: "Copy Arabic from images, PDFs and apps on a Mac in reading order, and translate it in place. What Apple's tools read, and how Lector handles right-to-left text.",
    h1: 'Copy and translate Arabic text on a Mac',
    crumb: 'Arabic',
    blurb: "Missing from Apple's Live Text lists. Copied in reading order.",
    updated: LANG_CHECKED,
    answer: `<p>Arabic isn't on Apple's Live Text lists for Mac or iPhone, although on macOS 27.3 the Live Text framework does report Arabic, so what Preview gives you depends on your macOS version. Lector copies Arabic from any part of the screen with <kbd>⌘⇧2</kbd> on macOS 15 and later, in reading order, and <kbd>⌘⇧1</kbd> draws the translation over it. Arabic you can select already translates for free with Control-click › Translate.</p>`,
    sections: [
      {
        h: "What Apple's tools do with Arabic",
        html: `<p>Translation is the strong part: Arabic is on Apple's system-wide Translation list, so selectable Arabic on a web page or in an email translates in a popover. Reading Arabic out of pixels is newer and less documented.</p>`,
        table: glance('Arabic', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Not listed'],
          ['Live Text API on macOS 27.3', 'Reports Arabic'],
          ["Apple's system-wide Translation", 'Listed'],
          ['Lector reads it with', "Apple's Vision recognizer where it reads Arabic, checked against Lector's own Arabic-script model"],
          ['Direction', 'Right to left. Copied in logical order, so it pastes correctly'],
          ['Lector translates with', "Apple's on-device Translation"],
          ['Look Up shows', 'No romanization, since it would leave out the vowels'],
        ]),
      },
      {
        h: 'Copy Arabic with Lector',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag a box over the Arabic. Words come out in the order they're read, which is also the order Arabic is stored in, so the text pastes correctly into a document. Blocks of text side by side are put in order from right to left.</p>
<p>Lector carries its own Arabic-script model as well as using Apple's recognizer. On Macs where Apple's recognizer doesn't list Arabic, that model does the reading. Where it does, Lector still checks each line for letters Arabic doesn't use, such as ${T('fa', 'پ چ ژ گ', true)} or Urdu's ${T('ur', 'ٹ ڈ ڑ', true)}, so Persian and Urdu don't get flattened into Arabic. A page mixing Arabic with Hebrew or English is read line by line in each script.</p>`,
      },
      {
        h: 'Translate from and into Arabic',
        html: `<p>Press <kbd>⌘⇧1</kbd> over Arabic and each paragraph is rewritten in your language where it sits. Apple's on-device Translation handles Arabic. With instant drafts turned on, an Arabic to English pack (about 114 MB) shows a draft first.</p>
<p>Translating into Arabic, Lector keeps one shared right edge for each column of text. On a Mac whose region uses Arabic, Arabic is offered near the top of the Translate Into list.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>Apple's recognizer read Arabic perfectly on macOS 27.3, and Lector returned the same text. The difference showed on the mixed sample, where the Hebrew line was invisible to Apple's recognizer.</p>`,
        table: sample([
          [`${T('ar', 'تم حفظ الإعدادات. ستطبق عند إعادة التشغيل.', true)} (Settings saved. They apply on restart.)`, 'Read exactly, confidence 1', 'Read exactly, detected as Arabic'],
          [`${T('ar', 'ملف', true)} (File) and ${T('ar', 'تحرير', true)} (Edit)`, 'Read, confidence 1', 'Both read'],
          [`${T('ar', 'مرحبا بكم في المدينة', true)} above ${T('he', 'ברוכים הבאים לעיר', true)} (Welcome to the city, in Arabic and Hebrew)`, 'The Arabic line only', 'Both lines, detected as Arabic and Hebrew'],
        ]),
      },
      {
        h: 'Limits',
        html: `<p>Handwritten Arabic doesn't read reliably, and ornate calligraphy or decorative display fonts can misread. As with any OCR, bigger and sharper text reads better, so zoom a scan to full size before you capture it.</p>`,
      },
    ],
    faq: [
      ['Does Live Text support Arabic on a Mac?', "<p>Apple's Live Text lists don't include Arabic. On macOS 27.3 the Live Text framework reports Arabic, so newer Macs may select it in Preview. Lector reads Arabic on macOS 15 and later.</p>"],
      ['Will copied Arabic paste in the right order?', '<p>Yes. Lector copies Arabic in reading order, the order a document stores it in.</p>'],
      ['Can Lector read a page in Arabic and Persian?', '<p>Yes. Each line is checked for Persian letters, so Persian lines keep theirs. The <a href="/lector/guides/persian-ocr-mac/">Persian guide</a> covers where that check falls short.</p>'],
    ],
    related: ['persian-ocr-mac', 'hebrew-ocr-mac', 'live-text-languages', 'translate-text-on-screen-mac'],
  },

  // ───────────────────────────── Persian
  {
    slug: 'persian-ocr-mac',
    title: 'Persian (Farsi) OCR on Mac That Keeps Persian Letters',
    description: "Copy Farsi text on a Mac without چ, پ, ژ and گ turning into Arabic letters, and translate it in place. What Apple's tools miss, and where short labels still slip.",
    h1: 'Copy and translate Persian text on a Mac',
    crumb: 'Persian',
    blurb: 'Keeps Persian letters in sentences. Translation is rough.',
    updated: LANG_CHECKED,
    answer: `<p>Apple doesn't list Persian for Live Text or for its Translate feature, and its text recognizer reads Persian as Arabic: ${T('fa', 'چ', true)} comes back as ${T('ar', 'ج', true)} and the half-space disappears. Lector's <kbd>⌘⇧2</kbd> keeps the Persian letters in sentences and copies them in reading order. <kbd>⌘⇧1</kbd> translates Persian with an offline pack, and Lector tells you that translation is rough.</p>`,
    sections: [
      {
        h: "What Apple's tools do with Persian",
        html: `<p>Persian is missing from every Apple list we checked, including the languages the Live Text framework reports on macOS 27.3. Pointed at Persian, Apple's recognizer still returns text, with Arabic letters swapped in: ${T('fa', 'چطور', true)} became ${T('ar', 'جطور', true)}, ${T('fa', 'یک', true)} became ${T('ar', 'يك', true)}, and ${T('fa', 'می‌خواهم', true)} lost its half-space. Apps that use Apple's recognizer get that same reading.</p>`,
        table: glance('Persian', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Not listed'],
          ['Live Text API on macOS 27.3', 'Not reported'],
          ["Apple's system-wide Translation", 'Not listed'],
          ['Lector reads it with', "Its own Arabic-script model, with Apple's recognizer alongside"],
          ['Direction', 'Right to left. Copied in logical order'],
          ['Lector translates with', 'An offline many-language pack, about 114 MB, labeled rough'],
          ['Look Up shows', 'No romanization'],
        ]),
      },
      {
        h: 'How Lector keeps the Persian letters',
        html: `<p>Lector reads Arabic-script text twice, with Apple's recognizer and with its own Arabic-script model. When the model's reading of a line has at least two letters Arabic doesn't use, such as ${T('fa', 'پ چ ژ گ', true)} or the half-space, Lector keeps that reading. Urdu works the same way, with its own letters such as ${T('ur', 'ٹ ڈ ڑ ں ے', true)}.</p>
<p>Language detection has the same problem and the same fix. macOS's language recognizer takes Persian for Arabic, so Lector decides by those letters too, and a sentence with them is translated as Persian.</p>`,
      },
      {
        h: 'Short labels can still come out in Arabic letters',
        html: `<p>The two-letter rule protects sentences. A one-word menu item often has none of those letters, or only one, and then Lector goes with Apple's reading. In our test ${T('fa', 'پرونده', true)} came back as ${T('ar', 'يرونده', true)}, losing its ${T('fa', 'پ', true)}, and all three labels were taken for Arabic.</p>
<p>If you translate a Persian app's menus, add the app in Settings › Translation and set its language to Persian. That decides the language for labels whose letters leave it open. It doesn't change the letters Lector copied, so check copied labels before you paste them anywhere that matters.</p>`,
      },
      {
        h: 'Translating Persian',
        html: `<p>Apple's Translation doesn't cover Persian, so Lector uses an offline Opus-MT pack. The first time, it downloads the many-language pack (about 114 MB) and shows the progress in the bar under the capture. Many-language packs are the weakest kind, and the bar says so: "Persian: rough translation". It's enough to follow a page, and not something to send anyone as finished text.</p>
<p>Translating into Persian also goes through a many-language pack. Between Persian and a language other than English, the translation passes through English, which loses more.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>On the sentence, Lector kept every Persian letter and the half-space, and swapped the Persian comma for a Latin one. On short labels it did no better than Apple's recognizer.</p>`,
        table: sample([
          [`${T('fa', 'سلام، حال شما چطور است؟ من می‌خواهم یک بلیت قطار برای فردا صبح به تهران بخرم.', true)} (Hello, how are you? I want to buy a train ticket to Tehran for tomorrow morning.)`, `${T('fa', 'سلام، حال شما جطور است؟ من مى خواهم يك بليت قطار براى فردا صبح به تهران بخرم.', true)} Arabic letters, no half-space`, `${T('fa', 'سلام, حال شما چطور است؟ من می‌خواهم یک بلیت قطار برای فردا صبح به تهران بخرم.', true)} Detected as Persian`],
          [`${T('fa', 'تنظیمات', true)} (Settings), ${T('fa', 'ذخیره', true)} (Save), ${T('fa', 'پرونده', true)} (File)`, `${T('ar', 'تنظيمات', true)}, ${T('ar', 'ذخيره', true)}, ${T('ar', 'يرونده', true)}`, 'The same, detected as Arabic'],
        ]),
      },
    ],
    faq: [
      ['Does Live Text read Persian?', "<p>No. Persian isn't on Apple's Live Text lists, and Apple's recognizer writes the nearest Arabic letters instead.</p>"],
      ['Is the Persian translation good?', '<p>It\'s rough, and Lector labels it that way. Apple\'s Translation doesn\'t cover Persian, so Lector uses an offline many-language pack.</p>'],
      ['Does Lector read Urdu too?', '<p>Yes, by the same letter check: Urdu letters such as ٹ, ڈ and ے tell it apart from Arabic.</p>'],
    ],
    related: ['arabic-ocr-mac', 'live-text-languages', 'hebrew-ocr-mac', 'translate-text-on-screen-mac'],
  },

  // ───────────────────────────── Greek
  {
    slug: 'greek-ocr-mac',
    title: "Greek OCR on Mac: Copy Greek Text Live Text Can't Read",
    description: "Apple's recognizer turns Greek into look-alike Latin letters. How to copy Greek text from images and apps on a Mac, and how translation from and into Greek works.",
    h1: 'Copy and translate Greek text on a Mac',
    crumb: 'Greek',
    blurb: "Not on Apple's lists. Read by Lector's own Greek model.",
    updated: LANG_CHECKED,
    answer: `<p>Apple doesn't list Greek for Live Text, and in our test its text recognizer turned ${T('el', 'Καλημέρα')} into "KalnuÉpa". Lector reads Greek with its own bundled Greek model: <kbd>⌘⇧2</kbd> copies it from any part of the screen and <kbd>⌘⇧1</kbd> draws a translation over it. Apple's Translate feature doesn't cover Greek either, so Lector translates it with offline packs, and from Greek into English the result is rough.</p>`,
    sections: [
      {
        h: "What Apple's tools do with Greek",
        html: `<p>Greek is on none of Apple's lists. Pointed at Greek, Apple's recognizer returns Latin letters that look similar, at middling confidence, and apps built on that recognizer inherit the problem.</p>`,
        table: glance('Greek', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Not listed'],
          ['Live Text API on macOS 27.3', 'Not reported'],
          ["Apple's system-wide Translation", 'Not listed'],
          ['Lector reads it with', 'Its own bundled Greek model'],
          ['Greek into English', 'Many-language pack, about 114 MB, labeled rough'],
          ['English into Greek', 'A dedicated pack, about 150 MB'],
          ['Look Up shows', 'A romanized reading'],
        ]),
      },
      {
        h: 'Copy Greek with Lector',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag a box around the Greek. Lector notices text Apple's recognizer read poorly or left out, tries its script models on it, and keeps the one that reads it with near-certain confidence. For Greek, that's the Greek model.</p>
<p>Mixed pages need care, because the Greek model reads English or French as Greek look-alikes. Lector keeps Apple's reading for every Latin-script line it read well, and uses the Greek model only where the Greek is. In our test a French sentence, a Greek sentence and the word "Save" came out in their own scripts.</p>`,
      },
      {
        h: 'Translating from and into Greek',
        html: `<p>Apple's Translation doesn't cover Greek, so Lector uses offline Opus-MT packs and downloads the one it needs the first time, with the progress in the bar under the capture.</p>
<ul>
<li><strong>Greek into English</strong> uses a many-language pack, the weakest kind. The bar says "Greek: rough translation".</li>
<li><strong>English into Greek</strong> has a pack of its own, so translating an English app or page into Greek reads better.</li>
<li><strong>Greek into French, Swedish, Finnish or Arabic</strong> also has direct packs. Other pairs pass through English.</li>
</ul>
<p>Right-click a word and choose Look Up to see a romanized reading, the translation and what your Mac's dictionaries say.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>Apple's recognizer produced Latin look-alikes and missed one label entirely. Lector read all three lines, with one accent wrong: ${T('el', 'είναι')} came back as ${T('el', 'εἰναι')}, with a breathing mark in place of the accent.</p>`,
        table: sample([
          [`${T('el', 'Καλημέρα! Πού είναι ο σταθμός του μετρό;')} (Good morning! Where is the metro station?)`, 'KalnuÉpa! Noú Eíval o otaluóç Tou petpó; (confidence 0.5)', `${T('el', 'Καλημέρα! Πού εἰναι ο σταθμός του μετρό;')}`],
          [`${T('el', 'Αποθήκευση')} (Save)`, 'Nothing', T('el', 'Αποθήκευση')],
          [`${T('el', 'Ρυθμίσεις')} (Settings)`, 'PuluíosIc (confidence 0.5)', T('el', 'Ρυθμίσεις')],
        ]),
      },
      {
        h: 'Limits',
        html: `<p>Check accents in anything you copy, since the test shows they can slip. Handwriting doesn't read reliably, and decorative fonts can misread. Larger, sharper text reads better.</p>`,
      },
    ],
    faq: [
      ['Does Live Text read Greek on a Mac?', "<p>No. Greek isn't on Apple's Live Text lists, and Apple's recognizer reads it as look-alike Latin letters.</p>"],
      ['Why is Greek to English translation marked rough?', "<p>Apple's Translation doesn't cover Greek, and the only offline pack from Greek into English is a many-language one. English into Greek has its own pack.</p>"],
      ['Can Lector read a page in Greek and English?', '<p>Yes. Each line is read in its own script, and the English stays English.</p>'],
    ],
    related: ['live-text-languages', 'hebrew-ocr-mac', 'copy-text-from-image-mac', 'translate-text-on-screen-mac'],
  },

  // ───────────────────────────── Thai
  {
    slug: 'thai-ocr-mac',
    title: 'Thai OCR on Mac: Copy and Translate Thai Text',
    description: 'Copy Thai text from any Mac app and pick single words even though Thai has no spaces. What Live Text covers, and how Lector reads and translates Thai.',
    h1: 'Copy and translate Thai text on a Mac',
    crumb: 'Thai',
    blurb: 'Pick single words, though Thai has no spaces.',
    updated: LANG_CHECKED,
    answer: `<p>Thai is on Apple's iPhone Live Text list, and on macOS 27.3 the Live Text framework reports it too, so Live Text in Preview, Photos and Safari is the free route for images. Lector copies Thai from any part of the screen with <kbd>⌘⇧2</kbd>, adds no spaces, and still lets you pick single words out of a line. <kbd>⌘⇧1</kbd> translates Thai in place with Apple's on-device Translation.</p>`,
    sections: [
      {
        h: "Apple's tools and Thai",
        html: `<p>Thai is on Apple's system-wide Translation list, so selectable Thai translates with Control-click › Translate. For images, Apple's Mac page doesn't name Thai, but the framework reports it on macOS 27.3.</p>`,
        table: glance('Thai', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Listed'],
          ['Live Text API on macOS 27.3', 'Reports Thai'],
          ["Apple's system-wide Translation", 'Listed'],
          ['Lector reads it with', "Apple's Vision recognizer, with Lector's own Thai, Lao and Khmer models for what it misreads"],
          ['Spacing', 'No spaces between words. Lector adds none'],
          ['Lector translates with', "Apple's on-device Translation"],
          ['Look Up shows', 'A romanized reading, without tone marks'],
        ]),
      },
      {
        h: 'Copy Thai with Lector',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag over the Thai. Thai runs words together, and Lector copies it the same way. It still cuts each line into words at Thai word boundaries, so a multi-line capture lights up words you can drag across one by one. In our test ${T('th', 'บันทึกการตั้งค่าแล้ว')} split into ${T('th', 'บันทึก / การตั้งค่า / แล้ว')}.</p>
<p>Apple's recognizer reads Lao and Khmer as Thai. Lector checks those lines with its own Lao and Khmer models, so a page in either doesn't come back as Thai nonsense.</p>`,
      },
      {
        h: 'Translate Thai in place',
        html: `<p>Press <kbd>⌘⇧1</kbd> and each paragraph is covered with its translation in a matching color, with numbers, prices and times left as they are. Apple's on-device Translation handles Thai in both directions. A Thai to English pack (about 114 MB) gives instant drafts if you turn them on. There's no dedicated pack into Thai, so translations into Thai come from Apple.</p>
<p>Right-click a word and choose Look Up for a romanized reading, the translation and what your Mac's dictionaries say. Lector leaves out the tone and vowel marks of the transliteration scheme, which mostly get in the way of someone sounding a word out.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>Thai was one of the easy ones. Apple's recognizer read everything with full confidence, and Lector kept its reading.</p>`,
        table: sample([
          [`${T('th', 'บันทึกการตั้งค่าแล้ว ยินดีต้อนรับสู่กรุงเทพ')} (Settings saved. Welcome to Bangkok.)`, 'Read exactly, confidence 1', 'Read exactly, detected as Thai'],
          [`${T('th', 'ไฟล์')} (File) and ${T('th', 'แก้ไข')} (Edit)`, 'Read, confidence 1', 'Both read'],
        ]),
      },
      {
        h: 'Limits',
        html: `<p>Handwriting doesn't read reliably, and decorative fonts can misread. As with any OCR, bigger and sharper text reads better, so zoom in before you capture.</p>`,
      },
    ],
    faq: [
      ['Does Live Text read Thai on a Mac?', "<p>Apple lists Thai for Live Text on iPhone, and on macOS 27.3 the framework behind Live Text reports Thai. Apple's Mac page doesn't list it.</p>"],
      ['Will copied Thai have spaces added between words?', '<p>No. Lector copies Thai as it\'s written. The word boundaries are only used for picking words.</p>'],
      ['Does Lector read Lao and Khmer?', "<p>Yes, with bundled models. Apple's recognizer reads both as Thai, so Lector checks those lines itself.</p>"],
    ],
    related: ['live-text-languages', 'copy-text-from-image-mac', 'translate-text-on-screen-mac', 'hindi-ocr-mac'],
  },

  // ───────────────────────────── Hindi
  {
    slug: 'hindi-ocr-mac',
    title: 'Hindi OCR on Mac: Copy Devanagari Text From the Screen',
    description: "Copy Hindi from images and apps on a Mac, on macOS 15 and later, and translate it in place. What Apple's tools read, and why Bengali isn't mistaken for Hindi.",
    h1: 'Copy and translate Hindi text on a Mac',
    crumb: 'Hindi',
    blurb: "Read on macOS 15 and later. Bengali isn't taken for Hindi.",
    updated: LANG_CHECKED,
    answer: `<p>Hindi isn't on Apple's Live Text lists, but Apple's text recognizer added Hindi and Marathi in macOS 26, and on macOS 27.3 the Live Text framework reports both. Lector reads Devanagari on every Mac it runs on, using Apple's recognizer where it can and its own bundled model on macOS 15. <kbd>⌘⇧2</kbd> copies Hindi from any part of the screen, and <kbd>⌘⇧1</kbd> translates it in place with Apple's on-device Translation.</p>`,
    sections: [
      {
        h: "Apple's tools and Hindi",
        html: `<p>Hindi is on Apple's system-wide Translation list, so selectable Hindi translates with Control-click › Translate on any recent Mac. Reading Hindi out of an image depends on your macOS version.</p>`,
        table: glance('Hindi', [
          ["Apple's Live Text list for Mac", 'Not listed'],
          ["Apple's Live Text list for iPhone", 'Not listed'],
          ['Live Text API on macOS 27.3', 'Reports Hindi and Marathi'],
          ["Apple's system-wide Translation", 'Listed'],
          ['Lector reads it with', "Apple's Vision recognizer on macOS 26 and later, its own Devanagari model on macOS 15"],
          ['Lector translates with', "Apple's on-device Translation"],
          ['Offline packs', 'Hindi to English and English to Hindi, about 112 MB each, for instant drafts'],
          ['Look Up shows', 'A romanized reading'],
        ]),
      },
      {
        h: 'Copy Hindi with Lector',
        html: `<p>Press <kbd>⌘⇧2</kbd> and drag over the text. Lector asks the running macOS which languages Apple's recognizer reads. On macOS 26 and later it reads Hindi, and Lector uses that. On macOS 15 it doesn't, and Lector reads Devanagari with its own model instead.</p>
<p>Apple's recognizer has one habit worth knowing: it reads Bengali, Gujarati and Tibetan as Devanagari, with full confidence. Lector doesn't trust a Devanagari reading on its own. It checks those lines against its Bengali, Gujarati, Gurmukhi, Odia and Tibetan models, and in our test that turned a Bengali sentence Apple's recognizer had garbled back into Bengali.</p>`,
      },
      {
        h: 'Translate Hindi in place',
        html: `<p>Press <kbd>⌘⇧1</kbd> and each paragraph is rewritten in your language, at the original's size, with numbers and prices left alone. Apple's on-device Translation handles Hindi in both directions. Dedicated offline packs exist both ways too, so with instant drafts turned on, a full screen is drafted in about half a second and Apple's version replaces the draft as it arrives.</p>
<p>Right-click a word and choose Look Up to see it romanized, translated and as your Mac's dictionaries describe it. Look Up doesn't count as a translation.</p>`,
      },
      {
        h: 'What we saw in a test',
        html: `<p>On macOS 27.3, Apple's recognizer read the Hindi perfectly, and Lector kept it. The Bengali row shows why Lector double-checks Devanagari.</p>`,
        table: sample([
          [`${T('hi', 'सेटिंग्स सहेजी गईं। अगली बार शुरू करने पर लागू होंगी।')} (Settings saved. They apply the next time it starts.)`, 'Read exactly, confidence 1', 'Read exactly, detected as Hindi'],
          [`${T('hi', 'फ़ाइल')} (File) and ${T('hi', 'सहायता')} (Help)`, 'Read, confidence 1', 'Both read'],
          [`${T('bn', 'আপনার ফাইল সংরক্ষিত হয়েছে।')} (Bengali: Your file has been saved.)`, `${T('hi', 'प्रात्रवात फारेल मश्तम्फिण श्याश।')} Devanagari nonsense, confidence 1`, `${T('bn', 'আপনার ফাইল সংরক্ষিত হয়েছে।')} Detected as Bengali`],
        ]),
      },
      {
        h: 'Limits',
        html: `<p>Our readings come from macOS 27.3. On macOS 15, Lector's own Devanagari model does the reading, and we didn't test that here. Handwriting doesn't read reliably, and decorative fonts can misread.</p>`,
      },
    ],
    faq: [
      ['Does Live Text read Hindi on a Mac?', "<p>Hindi isn't on Apple's Live Text lists. On macOS 27.3 the Live Text framework reports Hindi and Marathi, so recent Macs may select Hindi in Preview. Lector reads Hindi on macOS 15 and later.</p>"],
      ['Does Lector read Bengali, Tamil and other Indic scripts?', "<p>Yes. It bundles models for Bengali, Gujarati, Gurmukhi, Odia, Tamil, Telugu, Kannada, Malayalam and Sinhala. Translation for those depends on the offline packs, since Apple's Translation doesn't list them.</p>"],
      ['Can I translate Hindi without an internet connection?', "<p>Yes, once the language is on the Mac: Apple's Hindi download, or Lector's Hindi pack.</p>"],
    ],
    related: ['live-text-languages', 'thai-ocr-mac', 'translate-text-on-screen-mac', 'copy-text-from-image-mac'],
  },
];

export default {
  dir: '/lector/',
  name: 'Lector',
  cli: false,
  theme: { canvas: '#0C0808', surface: '#140E0D', elevated: '#1C1413', card: '#231917', ink: '#F8EAD2', body: '#B9A9A2', mute: '#908079', accent: '#E58A82', onAccent: '#1A0B0A' },
  mark: { src: '/lector/assets/lector-mark.png', w: 23, h: 28 },
  icon: '/lector/assets/lector-appicon-dark-320.png',
  og: '/lector/assets/lector-og.jpg?v=2',
  ogAlt: "A page of Japanese text with one line repainted in English by Lector: Read any screen. In your language.",
  primary: { label: 'Download', href: 'https://github.com/Wodiom/Lector/releases/latest/download/Lector.dmg' },
  secondary: { label: 'Pricing', href: '/lector/#pricing' },
  pitch: "A menu-bar app that copies any text on your Mac's screen, or paints a translation over it in place. Free for 100 grabs and 10 translations a month.",
  footerLinks: [
    ['Guides', '/lector/guides/'],
    ['Privacy', '/lector/privacy.html'],
    ['Terms', '/lector/terms.html'],
    ['Security', '/lector/security.html'],
    ['License', '/lector/license.html'],
    ['Contact', 'mailto:support@wodiom.com'],
    ['Source', 'https://github.com/Wodiom/Lector'],
  ],

  videos: [
    {
      slug: 'lector-demo',
      title: 'Video: Lector Copies and Translates Text on a Mac Screen',
      h1: 'Lector copying and translating text on a Mac',
      description: 'Watch Lector on a Mac: a Japanese game translated in place, words copied out of a scanned cookbook page, and a French news article turned into English.',
      html: `<p>First, a box drawn over a Japanese game puts its menus and dialogue into English where they stand. Then Lector picks the words out of a scanned cookbook page, and dragging across a sentence copies it. Last, a French news article is translated over the original.</p>
<p><kbd>⌘⇧1</kbd> translates and <kbd>⌘⇧2</kbd> copies. The guides go through <a href="/lector/guides/translate-games-mac/">translating a game</a> and <a href="/lector/guides/copy-text-from-image-mac/">copying text from an image</a>.</p>`,
      file: '/lector/assets/lector-overview.mp4', thumb: '/lector/assets/lector-overview-thumb.jpg', w: 1600, h: 1000, seconds: 47,
      uploaded: '2026-12-30T12:00:00+02:00',
    },
  ],

  hub: {
    title: 'Lector guides: reading and translating your screen',
    description: 'How to copy and translate text on a Mac from images, paused videos and games, language by language, and how Lector compares with TextSniper.',
    h1: 'Guides for reading text off your Mac screen',
    intro: "How to copy text you can't select, translate an app or a game in another language, and read scripts that macOS skips. Each guide starts with what your Mac already does for free.",
    appsHeading: 'By language',
  },

  guides: [
    // ───────────────────────────── G1
    {
      slug: 'copy-text-from-image-mac',
      title: 'How to Copy Text From an Image on a Mac',
      description: "Copy text out of a screenshot, photo or any part of your Mac's screen. Start with Live Text in Preview and Photos, then what to do when it can't reach the text.",
      h1: 'How to copy text from an image or a screenshot on a Mac',
      crumb: 'Copy text from an image',
      updated: UPDATED,
      answer: `<p>If the image is open in Preview, Photos or Safari, macOS already does it: hold the pointer over the text, drag to select it, then press <kbd>⌘C</kbd>. That's Live Text. For text it can't reach, such as a button, a game menu or a window that won't let you select anything, take a screenshot and open it in Preview, or use a screen OCR app like Lector, which copies from any part of the screen with one shortcut.</p>`,
      media: { src: '/lector/assets/lector-grab-poster.webp', video: '/lector/assets/lector-grab.mp4', w: 1555, h: 1080, alt: 'A scanned cookbook page on a Mac. Lector lights up its words and copies the ones dragged across.', caption: 'Lector on a scanned cookbook page: press ⌘⇧2, drag over the text, pick the words you want. <a href="/lector/videos/lector-demo/">Watch the full demo</a>' },
      sections: [
        {
          h: 'Copy text from an image with Live Text',
          html: `<p>Live Text is part of macOS and costs nothing. Apple documents it in <a href="https://support.apple.com/guide/photos/live-text-interact-a-photo-pht6bc6bd5f5/mac">Photos</a>, <a href="https://support.apple.com/guide/preview/interact-with-text-in-a-photo-prvw625a5b2c/mac">Preview</a> and <a href="https://support.apple.com/guide/safari/interact-with-text-in-a-picture-ibrw20183ad7/mac">Safari</a>, and it also works in Quick Look.</p>
<ol>
<li>Open the image in one of those apps. For a file in Finder, select it and press Space to open Quick Look.</li>
<li>Move the pointer over the text.</li>
<li>Drag across the words you want.</li>
<li>Press <kbd>⌘C</kbd>, or Control-click the selection and choose Copy Text (Copy in Safari).</li>
</ol>
<p>The same Control-click menu offers Look Up and Translate, and phone numbers, addresses and links become clickable. Live Text reads only the languages on Apple's list, which leaves out Arabic, Hebrew, Greek and Hindi among others. The <a href="/lector/guides/live-text-languages/">Live Text languages guide</a> has the full list.</p>`,
        },
        {
          h: "When the text isn't in an image file",
          html: `<p>Plenty of text on a Mac is drawn on screen without being selectable: labels in a settings window, an error dialog, a slide in a screen share, a photo inside an app that doesn't support Live Text. The free workaround is to turn it into an image first.</p>
<ol>
<li>Press <kbd>⌘⇧4</kbd> and drag a box around the text. macOS saves a screenshot to the Desktop.</li>
<li>Open the screenshot in Preview.</li>
<li>Select the text with Live Text and copy it.</li>
<li>Delete the screenshot when you're done, or your Desktop fills up with them.</li>
</ol>
<p>This works, but it's four steps and a file for every snippet. If you do it a few times a week, a screen OCR app saves the round trip.</p>`,
        },
        {
          h: 'Copy from any part of the screen with one shortcut',
          html: `<p>Lector sits in the menu bar. Press <kbd>⌘⇧2</kbd> and you get the same crosshair as <kbd>⌘⇧4</kbd>. Drag a box around the text, or press Space and click a window to take the whole window.</p>
<ul>
<li>A single line goes straight to the clipboard. Paste it and you're done.</li>
<li>With more than one line, the words light up. Drag across the ones you want and press <kbd>⌘C</kbd>. <kbd>⌘A</kbd> selects everything, and a double-click picks a whole line.</li>
<li>Lines that wrap are copied as one paragraph, so you don't paste a column of broken lines into your notes.</li>
<li><kbd>Esc</kbd> or a click outside cancels.</li>
</ul>
<p>Picking words out of a capture is the part that saves the most time. You can drag over a whole receipt and copy only the order number, instead of pasting everything and deleting what you didn't want. If the text is in another language, press <kbd>Tab</kbd> and Lector translates what you grabbed in place, without capturing it again.</p>
<p>Nothing is saved. Lector captures only when you press a shortcut, using macOS's own screenshot tool, and the capture goes to a private temporary file that it reads and deletes straight away. The free plan covers 100 grabs a month.</p>`,
        },
        {
          h: 'Other apps that do this',
          html: `<p>Several Mac apps copy text off the screen, and the right one depends on what else you need.</p>
<ul>
<li><a href="https://textsniper.app/">TextSniper</a> is the long-running paid option ($7.99 for one Mac on its site). It also reads QR codes and barcodes and can speak text aloud. See <a href="/lector/vs/textsniper/">Lector vs TextSniper</a>.</li>
<li><a href="https://sindresorhus.com/text-lens">Text Lens</a> ($6, macOS 26 or later) can read an image file or the clipboard, and keeps tables as tab-separated text.</li>
<li>CleanShot X includes text recognition as one feature of a larger screenshot and recording app.</li>
</ul>
<p>These all use Apple's text recognizer, so they read the same languages Live Text does. Lector adds a bundled Tesseract for the scripts Apple skips, and translation drawn over the original. It only reads what's on screen, though: it doesn't open image files or read QR codes. If you're unsure whether you need an app at all, <a href="/lector/vs/live-text/">Live Text vs Lector</a> covers where the built-in tool is enough.</p>`,
        },
        {
          h: 'If the copied text comes out wrong',
          html: `<p>OCR reads pixels, so bigger and sharper text reads better. Zoom the page or the image before you capture, and capture only the area you need, so a nearby logo or a sidebar doesn't end up in the result. Handwriting and vertical Japanese don't read reliably in Lector, and heavily stylized fonts sometimes come out wrong. For those, retyping a short phrase is often faster than fixing a bad reading.</p>`,
        },
      ],
      faq: [
        ['Can I copy text from a screenshot without saving the screenshot?', '<p>Not with the built-in tools: Live Text needs an image open in an app. Lector reads the capture from a temporary file and deletes it straight away, so nothing lands on your Desktop.</p>'],
        ['Why does Lector ask for Screen Recording?', "<p>Reading text off the screen needs that permission. macOS asks you to relaunch the app after you allow it. Lector doesn't need Accessibility.</p>"],
        ['Does it work on Intel Macs?', '<p>Lector needs macOS 15 or later and runs on Apple Silicon and Intel Macs.</p>'],
        ['What counts as a grab on the free plan?', '<p>A grab counts once text is found, so an empty capture doesn\'t use one. The free plan has 100 a month, and the count starts over on the 1st.</p>'],
      ],
      related: ['copy-text-from-video-mac', 'translate-text-on-screen-mac', 'live-text-languages'],
    },

    // ───────────────────────────── G2
    {
      slug: 'copy-text-from-video-mac',
      title: 'Copy Text From a Paused Video on Mac (YouTube Too)',
      description: 'Pause the frame, then copy the slide, the code or the subtitle. Live Text in QuickTime Player and Safari, and what works for YouTube in Chrome or other players.',
      h1: 'How to copy text from a video on a Mac',
      crumb: 'Copy text from a video',
      updated: UPDATED,
      answer: `<p>Pause on the frame that shows the text. In Apple's own apps, such as QuickTime Player and Safari, Live Text lets you drag across text in a paused frame and copy it (macOS Ventura or later). Many other players and browsers don't support Live Text, so there you take a screenshot of the frame and copy from it in Preview, or press <kbd>⌘⇧2</kbd> in a screen OCR app like Lector, which reads whatever the window shows.</p>`,
      sections: [
        {
          h: 'Live Text on a paused frame',
          html: `<p>Apple <a href="https://www.apple.com/newsroom/2022/06/macos-ventura-brings-powerful-productivity-tools-new-continuity-features-to-mac/">added paused video frames to Live Text in macOS Ventura</a>. In a player that supports it:</p>
<ol>
<li>Pause where the text is on screen. If the player has a full-screen mode, use it first: larger text reads more accurately.</li>
<li>Move the pointer over the text and drag to select it.</li>
<li>Press <kbd>⌘C</kbd>, or Control-click for Copy, Look Up and Translate.</li>
</ol>
<p>Pick the frame carefully. Slides that animate in, a lower-third that's still fading, or motion blur on a fast pan all give worse results than a frame where the text has settled.</p>`,
        },
        {
          h: 'YouTube in Chrome, VLC, and video calls',
          html: `<p>Live Text only works where the app supports it. A YouTube video in Chrome, a file in a third-party player, or a slide someone is sharing on a call may give you nothing to select. The free route is a screenshot:</p>
<ol>
<li>Pause the video and make it full screen.</li>
<li>Press <kbd>⌘⇧4</kbd> and drag over the slide or the caption.</li>
<li>Open the screenshot from the Desktop in Preview, select the text and copy it.</li>
</ol>
<p>A video call won't wait for you to pause, so capture as soon as the slide appears. For a recorded talk, YouTube often has a transcript: open the description and look for Show transcript. That gets you the spoken words, but not what's written on the slides.</p>`,
        },
        {
          h: 'Copy from any player with Lector',
          html: `<p>Lector reads the screen, so it doesn't matter which app is playing the video. Pause, press <kbd>⌘⇧2</kbd>, and drag a box around the text.</p>
<p>A few cases where that helps:</p>
<ul>
<li><strong>A reference on a lecture slide.</strong> Drag over the whole slide. The words light up, and you drag across just the citation and press <kbd>⌘C</kbd>.</li>
<li><strong>A link in a lower-third.</strong> If you capture only that one line, it goes straight to the clipboard with no extra step.</li>
<li><strong>A paragraph on a slide that wraps across four lines.</strong> Lector joins wrapped lines into one paragraph, so it pastes as a sentence instead of four fragments.</li>
<li><strong>A subtitle in a language you don't read.</strong> Press <kbd>⌘⇧1</kbd> instead, and the translation is drawn over the subtitle at the same size. <kbd>Space</kbd> flips back to the original. Or grab with <kbd>⌘⇧2</kbd> first and press <kbd>Tab</kbd> to translate what you grabbed.</li>
</ul>
<p>For terminal commands or code in a tutorial, capture one line at a time. Code reads less reliably than prose with any OCR tool, so check the result before you run it.</p>`,
        },
        {
          h: "Video that won't capture",
          html: `<p>Some streaming services block screen capture, and macOS then records a black frame where the video was. When that happens no screen-reading app can see the text, Lector included, because there's nothing in the capture to read. If <kbd>⌘⇧4</kbd> gives you a black rectangle, that's the reason.</p>
<p>Fast subtitles are the other problem. Lector reads one frame per shortcut, so pause on each line you want. Pausing is also the reliable way to keep a subtitle on screen long enough to read its translation.</p>`,
        },
      ],
      faq: [
        ['Can I copy text from a YouTube video without pausing?', '<p>You can capture a playing video, but text that\'s moving or fading reads badly. Pausing on a clear frame gives a much better result with any tool.</p>'],
        ['Does Live Text work on videos in Chrome?', "<p>Apple documents Live Text in its own apps. If a paused frame in Chrome has nothing to select, use a screenshot or a screen OCR app instead.</p>"],
        ['How many grabs does a video session use in Lector?', "<p>One per capture that finds text. The free plan has 100 grabs a month. The Text plan ($9 once) makes grabs unlimited.</p>"],
      ],
      related: ['copy-text-from-image-mac', 'translate-text-on-screen-mac', 'translate-games-mac'],
    },

    // ───────────────────────────── G3
    {
      slug: 'translate-text-on-screen-mac',
      title: 'Translate Text on Your Mac Screen, in Any App',
      description: "Translate a screenshot, a photo or an app's menus on a Mac. Apple's built-in Translate and Live Text come first, then how to translate text you can't select.",
      h1: 'How to translate text on your screen on a Mac',
      crumb: 'Translate text on screen',
      updated: UPDATED,
      answer: `<p>If you can select the text, select it, Control-click and choose Translate: macOS shows the translation in a small popover. If the text is in an image open in Preview, Photos or Safari, select it with Live Text first and do the same. For text you can't select at all, such as a settings window in German or a screenshot someone sent you, Lector's <kbd>⌘⇧1</kbd> paints the translation over the original, in place.</p>`,
      media: { src: '/lector/assets/lector-translate-poster.webp', video: '/lector/assets/lector-translate.mp4', w: 1555, h: 1080, alt: 'A French newspaper article on a Mac. Lector paints the English translation over it, keeping the headline above the body text.', caption: 'A French article translated in place with ⌘⇧1. <a href="/lector/videos/lector-demo/">Watch the full demo</a>' },
      sections: [
        {
          h: "Selectable text: Apple's Translate",
          html: `<p>Apple's guide <a href="https://support.apple.com/guide/mac-help/translate-text-on-mac-mchldd8b3c15/mac">Translate text on Mac</a> covers this. Select the text in almost any app, Control-click, choose Translate, and pick a language. For a whole web page, Safari can translate the page itself in the languages it supports.</p>
<p>Languages you use often can be downloaded so translation works offline, under System Settings › General › Language &amp; Region › Translation Languages.</p>`,
        },
        {
          h: 'Text inside an image or a screenshot',
          html: `<p>Open the image in Preview or Photos, drag across the text with Live Text, Control-click and choose Translate. A screenshot works the same way once it's open in Preview.</p>
<p>Two lists limit this route. Live Text has to be able to read the script, and Apple's translator has to support the language pair. Hebrew is a good example: Apple translates it, but Live Text can't read it out of an image, so the chain breaks at the first step. The result also comes back in a popover, away from the picture, so you lose which line was which on a busy page.</p>`,
        },
        {
          h: "Text you can't select at all",
          html: `<p>This is where Lector comes in. Say an app opens its settings in German, like the Archive Utility window below. Press <kbd>⌘⇧1</kbd>, then press Space and click the window (or drag a box around part of it). Each label is replaced in place by its English translation, and the window still looks like a settings window.</p>
<p>The translation keeps the original's look as far as it can:</p>
<ul>
<li>Each paragraph is covered in its own background colour and rewritten in a matching text colour.</li>
<li>Text of the same size comes out the same size, bold stays bold, and headings stay above body text.</li>
<li>Labels stay centred on their buttons. Neighbouring text is translated together, so "Save" comes out as the button and not the verb "rescue".</li>
<li>Times, prices, keyboard shortcuts, code and web addresses stay as they are, and so does text already in your language.</li>
<li>Each paragraph is translated from its own language, so a chat in three languages comes out as three translations.</li>
</ul>
<p>Press <kbd>Space</kbd> to switch between the translation and the original. Drag across words and press <kbd>⌘C</kbd> to copy part of it, or press <kbd>⌘C</kbd> with nothing selected to copy all of it. If Lector guesses the language wrong, <kbd>Tab</kbd> tries the next likely one and Lector remembers your choice for that app.</p>`,
          media: { src: '/lector/assets/lector-settings-en.webp', w: 1600, h: 1000, alt: "macOS Archive Utility's settings window, originally in German, with every label translated to English in place.", caption: 'Archive Utility\'s German settings, translated in place. The bar under the capture says German to English.' },
        },
        {
          h: 'Picking the language you translate into',
          html: `<p>Choose it from the menu bar (Translate Into) or in Settings › Translation. The list puts the likeliest first: the language you use now, the ones you've translated into lately, and your Mac's languages and region. Chinese is offered as both Simplified and Traditional.</p>`,
        },
        {
          h: 'Where the translation comes from',
          html: `<p>Everything runs on your Mac. Lector uses Apple's on-device Translation, which gives the better result at about a second per sentence. An offline Opus-MT language pack drafts a full screen in about half a second, and Apple's translation replaces the draft as it arrives. Packs are 100 to 250 MB, and Lector downloads one on its own only for a language Apple's Translation doesn't cover. Offline translation between two languages that aren't English goes through English, which loses some nuance. When a language could only be translated by the rough many-language pack (Persian, for example), the bar under the capture says so.</p>`,
        },
      ],
      faq: [
        ['Does Lector send my text to a translation server?', "<p>No. Reading and translating both happen on your Mac. The only downloads are language packs from Hugging Face, and captured text is never stored or sent.</p>"],
        ['How many translations do I get for free?', '<p>10 a month on the free plan, 30 on Text ($9 once) and unlimited on Translate ($15 once). A translation counts when it starts.</p>'],
        ['Can I translate a whole web page this way?', "<p>For a web page, Safari's built-in page translation is quicker when it supports the language. Use <kbd>⌘⇧1</kbd> for text inside images on the page, or for languages Safari doesn't translate.</p>"],
      ],
      related: ['translate-games-mac', 'google-lens-mac', 'copy-text-from-image-mac'],
    },

    // ───────────────────────────── G4
    {
      slug: 'translate-games-mac',
      title: 'Playing a Japanese Game on Mac? Translate Its Text',
      description: 'Textractor is Windows only, so on a Mac you translate games by reading the screen. How to translate menus and dialogue, keep names straight, and where OCR fails.',
      h1: 'How to translate game text on a Mac',
      crumb: 'Translate games',
      updated: UPDATED,
      answer: `<p>Textractor, the usual tool for pulling text out of visual novels, is Windows only, so on a Mac you translate a game by reading the screen. The free way is to point Google Lens on your phone at the monitor, or to screenshot the dialogue and use Live Text in Preview. Lector does it on the Mac itself: press <kbd>⌘⇧1</kbd> over the dialogue box or menu, and the translation is drawn over the original text.</p>`,
      media: { src: '/lector/assets/lector-demo-poster.webp', video: '/lector/assets/lector-demo.mp4', w: 1728, h: 1080, alt: 'A Japanese RPG menu and dialogue box on a Mac, translated into English in place by Lector.', caption: 'A Japanese RPG menu, translated in place with ⌘⇧1. <a href="/lector/videos/lector-demo/">Watch the full demo</a>' },
      sections: [
        {
          h: 'Check the free options first',
          html: `<p>Before anything else, look at the game's language settings and its store page. Some releases include an English text option that's easy to miss.</p>
<p>If there isn't one, two free routes work on any game:</p>
<ul>
<li><strong>Your phone.</strong> Google Lens in the Google app translates whatever the camera sees. It's fine for a menu you'll read once, and tiring for a 40-hour story.</li>
<li><strong>Screenshot and Live Text.</strong> Press <kbd>⌘⇧4</kbd>, open the screenshot in Preview, select the Japanese with Live Text, Control-click and choose Translate. Live Text reads Japanese and Chinese, so this works, but it's several steps per line of dialogue.</li>
</ul>`,
        },
        {
          h: 'Translate a menu or a dialogue box in place',
          html: `<p>With Lector running, press <kbd>⌘⇧1</kbd> and drag a box around the dialogue box. Or press Space and click the game's window to translate everything in it at once. The English replaces the Japanese inside each box, at the same size, and numbers such as HP 248 / 310 stay as they are.</p>
<p>Press <kbd>Space</kbd> to see the Japanese again, and <kbd>Esc</kbd> or a click outside to go back to playing. Lector only captures when you press the shortcut, so it doesn't take anything from the game while you play. It reads pixels, so it works the same whether the game is native, runs through a compatibility layer or sits in an emulator window.</p>`,
        },
        {
          h: 'Teach it the game',
          html: `<p>Games are hard for language detection: a menu full of two-character kanji labels could be Japanese or Chinese. If Lector guesses wrong, press <kbd>Tab</kbd> to try the next likely language. It remembers your choice for that app, so a Japanese game stays Japanese next time. The remembered language only decides text Lector can't tell for itself, like a short label or kanji with no kana.</p>
<p>Names are the other problem. A character called Cloud can come out as weather. Right-click the name in the original (press <kbd>Space</kbd> over a translation to see it) and choose Keep as Written, or Always Translate As… to give it one spelling. Each game gets its own glossary, listed under Settings › Glossary. Lector also offers to keep names that keep turning up (press <kbd>N</kbd>), but that works best in languages written with capitals and rarely finds Japanese names, so for a Japanese game add the main cast yourself.</p>`,
        },
        {
          h: 'Learning Japanese while you play',
          html: `<p>Right-click a word over a translation or a grab and choose Look Up. A small window shows the reading (kana over kanji), the translation into your language and what your Mac's dictionaries say. Select several words on one line first to look them up together. Look Up doesn't count as a translation, so it doesn't use up the free plan's 10 translations a month.</p>`,
        },
        {
          h: 'Where it struggles',
          html: `<p>Be realistic about OCR on games. Heavily stylized fonts sometimes read badly or not at all, and that shows up as an odd translation. Vertical Japanese doesn't read reliably, which rules out most manga-style text boxes. Things that help: play in a larger window, turn up the in-game text size if there's an option, and capture just the text box rather than the whole scene.</p>`,
        },
      ],
      faq: [
        ['Does it translate automatically as the dialogue advances?', '<p>No. Each <kbd>⌘⇧1</kbd> translates what\'s on screen once, so press it again when the dialogue changes.</p>'],
        ['Will it work with Steam games or games in CrossOver?', "<p>Lector reads what's on screen, so how the game runs doesn't matter, as long as macOS can capture the window.</p>"],
        ['Which plan suits a long game?', '<p>The free plan has 10 translations a month and Text has 30. For a story-heavy game, Translate ($15 once) is the one with unlimited translations.</p>'],
      ],
      related: ['translate-text-on-screen-mac', 'google-lens-mac', 'copy-text-from-video-mac'],
    },

    // ───────────────────────────── G5
    {
      slug: 'google-lens-mac',
      title: 'Is There Google Lens for Mac? What to Use Instead',
      description: 'Google makes no Lens app for macOS. How to use Lens in Chrome on a Mac, what it can and can\'t see, and how to get Lens-style translation in every other app.',
      h1: 'Google Lens on a Mac',
      crumb: 'Google Lens for Mac',
      updated: UPDATED,
      answer: `<p>There's no Google Lens app for macOS. On a Mac, Lens is part of Chrome: right-click an image and choose Search with Google Lens, or choose Search this tab with Google Lens from Chrome's menu. It only sees what's inside that Chrome tab, and it sends a screenshot to Google. For Lens-style translation painted over text in other apps, Lector does it on your Mac with <kbd>⌘⇧1</kbd>.</p>`,
      media: { src: '/lector/assets/lector-translate-done.webp', w: 1555, h: 1080, alt: 'A French news article on a Mac with its headline and paragraphs replaced in place by an English translation.', caption: 'Lens-style translation outside the browser: a French article after ⌘⇧1.' },
      sections: [
        {
          h: 'Use Lens in Chrome',
          html: `<p>Google's help page <a href="https://support.google.com/chrome/answer/15086890?hl=en&amp;co=GENIE.Platform%3DDesktop">Search with Google Lens in Chrome</a> lists the steps. Google has to be Chrome's default search engine.</p>
<ol>
<li>Open the page in Chrome.</li>
<li>Click the three-dot More menu and choose Search this tab with Google Lens, or right-click the page and choose the same.</li>
<li>Click, highlight text, or drag a box anywhere on the page. Results open in the side panel.</li>
</ol>
<p>For a single picture, right-click it and choose Search with Google Lens. Google lists copying and translating text among the things Lens does, alongside visual search. You can pin the Lens button to Chrome's toolbar if you use it often.</p>`,
        },
        {
          h: 'What Lens in Chrome can\'t reach',
          html: `<p>Lens in Chrome works on web pages. It doesn't see the rest of your Mac: a PDF open in Preview, a desktop app's settings, a game, a video in another player, or Safari. The workaround is to take a screenshot and upload it to Google Images in any browser, which runs the picture through Lens. That works, at the cost of a file and an upload per screenshot.</p>
<p>Privacy is the other difference. Google's page says that when you use Lens on a page, a screenshot of the page and page data are sent to Google, and the part you select is sent to Google Search, where it shows up in your Google activity.</p>`,
        },
        {
          h: 'Lens-style translation in any Mac app',
          html: `<p>The Lens feature most people want on a Mac is the translation that sits on top of the original text. Lector does that for anything on the screen. Press <kbd>⌘⇧1</kbd>, drag a box (or press Space and click a window), and each paragraph is covered with its own background colour and rewritten in your language in a matching colour, at the original's size. Headings stay headings. Labels stay centred on their buttons.</p>
<p>You can copy from the translation the same way you'd copy text: drag across words and press <kbd>⌘C</kbd>, or double-click a paragraph. <kbd>Space</kbd> flips to the original and back.</p>
<p>The text is read and translated on the Mac. Lector captures only when you press a shortcut, and the capture is deleted as soon as it's read.</p>`,
        },
        {
          h: 'What Lens does that Lector doesn\'t',
          html: `<p>Lens is a visual search engine. It identifies plants and landmarks, finds where to buy a shirt in a photo, and answers questions about a page. Lector only reads text: it copies it or translates it. If you need visual search, Lens in Chrome or on your phone is the tool. If what you want from Lens is reading and translating text in Mac apps, Lector covers that without a browser.</p>
<p>For copying rather than translating, Lector's <kbd>⌘⇧2</kbd> grabs text from any part of the screen. The <a href="/lector/guides/copy-text-from-image-mac/">guide to copying text from an image</a> covers it, and so does the built-in Live Text route.</p>`,
        },
      ],
      faq: [
        ['Is Google Lens free on a Mac?', '<p>Yes. It\'s built into Chrome and needs Google set as Chrome\'s default search engine.</p>'],
        ['Can I use Google Lens in Safari?', '<p>Not directly. Safari has Live Text for text in images, or you can upload a screenshot to Google Images, which searches it with Lens.</p>'],
        ['Does Lector need an internet connection?', "<p>Reading and translating happen on the Mac. Lector downloads a language pack only for a language Apple's Translation doesn't cover, and checks a license key when you enter one.</p>"],
      ],
      related: ['translate-text-on-screen-mac', 'translate-games-mac', 'copy-text-from-image-mac'],
    },

    // ───────────────────────────── G6
    {
      slug: 'live-text-languages',
      title: 'Which Languages Does Live Text Read on a Mac?',
      description: "Live Text's languages as of December 2026: what it reads, the scripts it leaves out (Arabic, Hebrew, Greek, Hindi, Persian, Urdu) and how to read them on a Mac.",
      h1: 'Live Text languages on the Mac, and how to read the missing ones',
      crumb: 'Live Text languages',
      updated: UPDATED,
      answer: `<p>Apple's feature-availability pages list the languages Live Text reads. The longer list (on Apple's iPhone page) covers English, Chinese, Cantonese, Japanese, Korean, French, German, Italian, Spanish, Portuguese, Russian, Ukrainian, Thai, Vietnamese, Turkish and a group of other European languages. Neither Apple list includes Arabic, Hebrew, Persian, Urdu, Greek or Hindi. For those scripts you need another tool, such as Google Drive's free OCR for files or Lector for text on screen.</p>`,
      sections: [
        {
          h: "Apple's list",
          html: `<p>Apple publishes Live Text languages on its <a href="https://www.apple.com/macos/feature-availability/#live-text">macOS feature-availability page</a> and its <a href="https://www.apple.com/ios/feature-availability/#live-text-live-text">iPhone page</a>. The two differ. On December 1, 2026 the macOS page listed Chinese (Simplified and Traditional), Cantonese, regional English, regional French, German, Italian and Brazilian Portuguese. The iPhone page lists all of those plus Japanese, Korean, Spanish, European Portuguese, Russian, Ukrainian, Thai, Vietnamese, Turkish, Indonesian, Malay, Czech, Danish, Dutch, Norwegian, Polish, Romanian and Swedish. Live Text on a current Mac reads Japanese and Korean, so the iPhone list is the better guide.</p>
<p>Apps that call Apple's text recognizer directly report a slightly different set. TextSniper's App Store listing says Arabic arrived in macOS Sequoia, and Finnish, Hindi and Marathi in macOS 27 Golden Gate. So a current Mac may read some Arabic or Hindi even though Apple's Live Text lists don't name them. Hebrew, Persian, Urdu, Greek, Georgian and Armenian appear in none of these lists.</p>`,
          table: {
            head: ['Script or language', "Apple's Live Text lists", 'Lector'],
            rows: [
              ['Latin-script European languages', 'Yes', "Yes (Apple's Vision)"],
              ['Chinese, Japanese, Korean', 'Yes (horizontal text)', 'Yes, horizontal. Vertical Japanese is unreliable'],
              ['Russian, Ukrainian', 'Yes (iPhone list)', 'Yes. Serbian and Macedonian are told apart from Russian and Bulgarian'],
              ['Thai, Vietnamese', 'Yes (iPhone list)', 'Yes'],
              ['Arabic', 'Not listed', 'Yes'],
              ['Persian, Urdu', 'Not listed', 'Yes, told apart from Arabic by their own letters'],
              ['Hebrew', 'Not listed', 'Yes, with or without vowel points'],
              ['Greek', 'Not listed', 'Yes'],
              ['Hindi, Bengali, Tamil and other Indic scripts', 'Not listed', 'Yes'],
              ['Georgian, Armenian, Khmer, Ethiopic', 'Not listed', 'Yes'],
            ],
            note: 'Apple lists checked December 1, 2026 on <a href="https://www.apple.com/macos/feature-availability/#live-text">apple.com/macos/feature-availability</a> and <a href="https://www.apple.com/ios/feature-availability/#live-text-live-text">apple.com/ios/feature-availability</a>.',
          },
        },
        {
          h: "Can you add a language to Live Text?",
          html: `<p>No. Live Text's languages come with macOS, and Apple adds them in new releases. Changing your Mac's language doesn't extend what Live Text can read. If the script you need isn't covered, the options are an online OCR service or an app that brings its own recognizer.</p>`,
        },
        {
          h: 'Free OCR for scripts Live Text skips',
          html: `<p>Google Drive reads text out of image files and PDFs in a long list of languages, including Arabic, Hebrew, Persian, Urdu, Greek, Hindi, Georgian, Armenian and Khmer. Upload the file, right-click it in Drive and choose Open with › Google Docs. Google's <a href="https://support.google.com/drive/answer/176692?hl=en">help page</a> sets the limits: files of 2 MB or less, text at least 10 pixels high, and the page right side up. Bold and line breaks usually survive, while tables and columns usually don't. The file goes to Google, so it suits documents you're fine uploading.</p>`,
        },
        {
          h: 'How Lector reads them on screen',
          html: `<p>Lector uses two recognizers. Apple's Vision handles Latin, Cyrillic, Chinese, Japanese, Korean and the rest of its set, including short labels like menu items. A bundled Tesseract reads the scripts Vision can't, including Hebrew, Arabic, Persian, Urdu, the Indic scripts, Greek, Georgian, Armenian, Thai, Khmer and Ethiopic. A page that mixes scripts is read line by line in each one, so a Greek quotation inside an English paragraph, or Hebrew next to Arabic, comes out whole.</p>
<p>Persian and Urdu need a specific fix. Apple's recognizer reads them as Arabic and writes the nearest Arabic letter, so چ comes out as ج. Lector looks for the letters Arabic doesn't have and, when it finds them, uses the reading that kept them. The same check tells Serbian apart from Russian.</p>
<p>All of this happens on the Mac, and nothing you capture is uploaded. Press <kbd>⌘⇧2</kbd> to copy, or <kbd>⌘⇧1</kbd> to translate. Reading a script and translating it are separate: a language Apple's Translation doesn't cover gets an offline pack, and the bar under the capture says when that result is rough.</p>
<p>The language guides go into each one, with test readings: <a href="/lector/guides/arabic-ocr-mac/">Arabic</a>, <a href="/lector/guides/persian-ocr-mac/">Persian</a>, <a href="/lector/guides/greek-ocr-mac/">Greek</a>, <a href="/lector/guides/hindi-ocr-mac/">Hindi</a>, <a href="/lector/guides/thai-ocr-mac/">Thai</a>, <a href="/lector/guides/japanese-ocr-mac/">Japanese</a>, <a href="/lector/guides/chinese-ocr-mac/">Chinese</a> and <a href="/lector/guides/korean-ocr-mac/">Korean</a>.</p>`,
        },
      ],
      faq: [
        ['Does Live Text support Arabic?', "<p>Arabic isn't on Apple's Live Text lists. TextSniper, which uses Apple's recognizer, lists Arabic from macOS Sequoia, so results on a current Mac vary. Lector reads Arabic with its bundled recognizer.</p>"],
        ['Does Live Text read Greek or Hebrew?', '<p>Neither is on Apple\'s lists. For Hebrew specifically, see the <a href="/lector/guides/hebrew-ocr-mac/">Hebrew OCR guide</a>.</p>'],
        ['Does Lector read handwriting in these scripts?', "<p>No. Handwriting doesn't read reliably in any script, and neither does vertical Japanese.</p>"],
        ['Is a TextSniper-style app any better for these languages?', '<p>Apps built on Apple\'s recognizer read the same set as Live Text. <a href="/lector/vs/textsniper/">Lector vs TextSniper</a> compares the two side by side.</p>'],
      ],
      related: ['hebrew-ocr-mac', 'copy-text-from-image-mac', 'textsniper'],
    },

    // ───────────────────────────── G7
    {
      slug: 'hebrew-ocr-mac',
      title: 'Hebrew OCR on a Mac, With or Without Niqqud',
      description: "Live Text can't read Hebrew. How to copy Hebrew text from an image, a scan or the screen on a Mac, keep right-to-left order, and translate Hebrew in place.",
      h1: 'Hebrew OCR on a Mac',
      crumb: 'Hebrew OCR',
      updated: UPDATED,
      answer: `<p>macOS has no built-in way to read Hebrew out of an image: Hebrew isn't on Apple's Live Text list. For a file, Google Drive's Open with Google Docs reads Hebrew for free. For Hebrew on screen, such as a scanned page, a video or an app, Lector reads it with or without niqqud, pastes it in the right order, and can translate it in place.</p>`,
      sections: [
        {
          h: 'What macOS does with Hebrew',
          html: `<p>Apple's Live Text languages (listed on its <a href="https://www.apple.com/macos/feature-availability/#live-text">feature-availability page</a>) don't include Hebrew, so drag-selecting Hebrew in a photo in Preview or Photos gets you nothing usable. Apps built on Apple's recognizer inherit the gap: neither TextSniper's language list nor Text Lens's includes Hebrew.</p>
<p>Translation is a different story. Apple's system-wide Translation supports Hebrew, so Hebrew text you <em>can</em> select, on a web page or in an email, can be translated with Control-click › Translate. The missing piece is only getting Hebrew out of pixels.</p>`,
        },
        {
          h: 'Free OCR for Hebrew files',
          html: `<p>If you have the file, Google Drive reads Hebrew:</p>
<ol>
<li>Upload the image or PDF to Google Drive.</li>
<li>Right-click it and choose Open with › Google Docs.</li>
<li>Google Docs opens a new document with the text it read.</li>
</ol>
<p>Per <a href="https://support.google.com/drive/answer/176692?hl=en">Google's help page</a>, the file should be 2 MB or less with text at least 10 pixels high, and lists, tables and columns usually don't survive. That's fine for a letter or an article, and weak for a two-column siddur page. For whole scanned books, document OCR apps that handle Hebrew exist; check their Hebrew support on the vendor's own page before you buy.</p>`,
        },
        {
          h: 'Copy Hebrew from the screen with Lector',
          html: `<p>Lector bundles Tesseract for the scripts Apple's recognizer skips, and Hebrew is one of them. Press <kbd>⌘⇧2</kbd>, drag a box over the Hebrew, and pick the words you want.</p>
<ul>
<li><strong>Niqqud.</strong> Lector reads Hebrew with or without vowel points, so a children's book, a pointed prayer text and a newspaper all work.</li>
<li><strong>Order.</strong> Words come out right to left, which is also the order Hebrew is stored in, so the text pastes correctly into a Hebrew document. Blocks of text that sit side by side are ordered right to left as well.</li>
<li><strong>Mixed lines.</strong> A Hebrew sentence with "iPhone 15" in the middle is read line by line in each script, and the English part isn't duplicated.</li>
<li><strong>Hebrew next to Arabic.</strong> Each line is read in its own script, so a bilingual sign or a page that quotes both comes out whole.</li>
</ul>
<p>Nothing leaves the Mac. That matters for a scanned ID or a bank letter you'd rather not upload to an online OCR site.</p>`,
        },
        {
          h: 'Translating from Hebrew, and into Hebrew',
          html: `<p>Press <kbd>⌘⇧1</kbd> over a Hebrew news page, a government form or an Israeli app, and the translation is drawn over each paragraph in your language. <kbd>Space</kbd> flips back to the Hebrew.</p>
<p>The other direction works too. Translating an English page into Hebrew, Lector keeps one shared right edge for each column, so the result reads like a Hebrew page instead of English text flipped over. On a Mac set up for Israel, Hebrew is offered near the top of the Translate Into list.</p>
<p>Right-click a word and choose Look Up to see its translation and what your Mac's dictionaries say. Look Up shows no romanization for Hebrew, because one written without vowels wouldn't tell you how to say the word.</p>`,
        },
        {
          h: 'Limits',
          html: `<p>Handwritten Hebrew doesn't read reliably, so a handwritten note or a cursive letter is a job for a person. Decorative display fonts can misread. As with any OCR, larger and sharper text reads better: zoom a scan to full size before you capture it.</p>`,
        },
      ],
      faq: [
        ['Does Live Text read Hebrew?', "<p>No. Hebrew isn't on Apple's Live Text language list, on the Mac or on iPhone.</p>"],
        ['Can I translate Hebrew on my Mac for free?', '<p>Yes, if you can select the text: Control-click it and choose Translate. For Hebrew inside an image, use Google Drive\'s OCR first, or Lector\'s free plan, which includes 10 translations a month.</p>'],
        ['Can Lector read a page with both Hebrew and Arabic?', '<p>Yes. A page that mixes scripts is read line by line in each one.</p>'],
      ],
      related: ['live-text-languages', 'translate-text-on-screen-mac', 'copy-text-from-image-mac'],
    },
  ],

  apps: LANG_PAGES,

  vs: [
    // ───────────────────────────── V1
    {
      slug: 'textsniper',
      title: 'Lector vs TextSniper: Which Mac OCR App to Get',
      description: 'TextSniper and Lector both copy text off your Mac screen with ⌘⇧2. Compared on price, languages, translation, QR codes and macOS support, as of December 2026.',
      h1: 'Lector vs TextSniper',
      crumb: 'vs TextSniper',
      updated: UPDATED,
      answer: `<p>Both are menu-bar apps that copy text off the screen with a shortcut, and both are paid once. TextSniper is the better pick if you need QR and barcode scanning, text-to-speech, vertical Chinese or Japanese, capture from your iPhone camera, or support for a Mac older than macOS 15. Lector is the better pick if you want translation drawn over the screen, need Hebrew, Greek, Persian or another script Apple's recognizer skips, or want a free plan to start with.</p>`,
      sections: [
        {
          h: 'Feature by feature',
          html: `<p>TextSniper's facts come from its website and its Mac App Store listing. Lector's come from its own page.</p>`,
          table: {
            head: ['', 'Lector', 'TextSniper'],
            rows: [
              ['Price', 'Free plan; Text $9 once; Translate $15 once', '$7.99 (1 Mac), $9.99 (3 Macs) on its site; App Store $5.99 during a sale'],
              ['Updates', 'Included with paid plans', 'Major upgrades cost extra'],
              ['Try before buying', 'Free plan: 100 grabs and 10 translations a month', '7-day money-back guarantee'],
              ['macOS', '15 or later', '12 or later'],
              ['Text recognition', "Apple's Vision plus a bundled Tesseract", "Apple's recognizer; languages depend on your macOS version"],
              ['Hebrew, Greek, Persian, Urdu, Georgian, Armenian, Khmer', 'Yes', 'Not in its language list'],
              ['Arabic, Hindi', 'Yes', 'Arabic from macOS Sequoia; Hindi from macOS 27'],
              ['Vertical Chinese, Japanese, Korean', 'Unreliable', 'Yes'],
              ['Translation', 'Painted over the original, in place', 'Not listed on its site or App Store page'],
              ['Pick some words out of a capture', 'Yes', 'Copies the whole selection'],
              ['QR codes and barcodes', 'No', 'Yes'],
              ['Text to speech', 'No', 'Yes'],
              ['iPhone or iPad camera capture', 'No', 'Yes'],
              ['Default shortcut', '⌘⇧2 (grab), ⌘⇧1 (translate)', '⌘⇧2'],
              ['Data', 'On device, no analytics', 'On device; App Store says Data Not Collected'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://textsniper.app/">textsniper.app</a> and the <a href="https://apps.apple.com/us/app/textsniper/id1528890965">TextSniper App Store page</a> (version 1.13.1).',
          },
        },
        {
          h: 'Where TextSniper is the better pick',
          html: `<p>TextSniper does more around plain text capture. If you scan QR codes from your screen, have text read aloud, or pull text from Japanese or Chinese written top to bottom, it handles all three and Lector doesn't. It also takes text from your iPhone or iPad camera, so a paper page can go straight to the Mac. And it runs on macOS 12, while Lector needs macOS 15.</p>
<p>If you only ever copy English or another language Apple reads, and never need translation, TextSniper's single purchase covers you.</p>`,
        },
        {
          h: 'Where Lector is the better pick',
          html: `<p>Translation is the main difference. Lector's <kbd>⌘⇧1</kbd> paints the translation over the original text at the same size and weight, so a settings window or a game menu stays readable in place. After a grab, <kbd>Tab</kbd> translates what you grabbed without capturing again. TextSniper's own pages don't list translation.</p>
<p>Scripts are the second. Because TextSniper uses Apple's recognizer, its language list follows macOS and doesn't include Hebrew, Greek, Persian or Urdu. Lector reads those with a bundled Tesseract, and tells Persian and Urdu apart from Arabic by their own letters. The <a href="/lector/guides/live-text-languages/">Live Text languages guide</a> has the full picture.</p>
<p>Lector also lets you pick words: a multi-line capture lights up its words, and you drag across only the ones you need. And the free plan means you can use it for a month before deciding.</p>`,
        },
        {
          h: 'Running both',
          html: `<p>Some people keep TextSniper for QR codes and add Lector for translation. Both use <kbd>⌘⇧2</kbd> by default, so change one. In Lector it's under Settings › General. In TextSniper, click its menu-bar icon and choose Change Shortcut.</p>`,
        },
      ],
      faq: [
        ['Does TextSniper translate text?', "<p>Translation isn't listed on TextSniper's website or its App Store page as of December 1, 2026. You can copy text with it and paste it into a translator.</p>"],
        ['Does TextSniper read Hebrew?', "<p>Hebrew isn't in TextSniper's language list, which follows the macOS version. Lector reads Hebrew with or without vowel points.</p>"],
        ['Which is cheaper?', '<p>For copying text only, TextSniper\'s single-Mac license is $7.99 and Lector Text is $9. Lector has a free plan, and its paid plans include updates. TextSniper charges for major upgrades.</p>'],
      ],
      related: ['live-text', 'live-text-languages', 'copy-text-from-image-mac'],
    },

    // ───────────────────────────── V2
    {
      slug: 'live-text',
      title: 'Is Live Text Enough? Live Text vs Lector on Mac',
      description: 'Live Text is free and built into macOS. Where it covers you (Photos, Preview, Safari, paused video) and where a screen OCR app like Lector does more.',
      h1: 'Live Text vs Lector',
      crumb: 'vs Live Text',
      updated: UPDATED,
      answer: `<p>For a photo or image open in Photos, Preview or Safari, or a paused video in Apple's apps, Live Text is enough and costs nothing. Lector is for text Live Text can't reach: buttons, menus, games and windows in any app, scripts that aren't on Apple's list such as Hebrew and Greek, and translation drawn over the original instead of in a popover.</p>`,
      sections: [
        {
          h: 'What Live Text does well',
          html: `<p>Live Text is already on your Mac and needs no setup. In Photos, Preview and Safari you drag across text in a picture and copy it. Since macOS Ventura it also works on <a href="https://www.apple.com/newsroom/2022/06/macos-ventura-brings-powerful-productivity-tools-new-continuity-features-to-mac/">paused video frames</a>. It recognizes phone numbers, email addresses, street addresses and links, so you can call, write or open a map straight from a photo. Control-click a selection for Look Up and Translate.</p>
<p>There's no monthly limit and no permission to grant, and it works on your whole photo library without capturing anything.</p>`,
        },
        {
          h: 'Where Live Text stops',
          html: `<p>Live Text works inside the apps that support it, on images. A greyed-out label in a settings window, a game menu, a chart in a desktop app, or a picture in an app that hasn't adopted Live Text gives you nothing to select. The workaround is a screenshot opened in Preview, which is a file and four steps for each snippet.</p>
<p>Languages are the second limit. Apple's Live Text list leaves out Arabic, Hebrew, Persian, Urdu, Greek and Hindi. And Live Text's Translate shows the result in a popover, away from the picture, which is hard to follow on a page with many lines.</p>`,
        },
        {
          h: 'Side by side',
          html: `<p>Live Text's details come from Apple's documentation. Lector's come from its own page.</p>`,
          table: {
            head: ['', 'Lector', 'Live Text'],
            rows: [
              ['Price', 'Free plan (100 grabs, 10 translations a month); $9 or $15 once', 'Free, part of macOS'],
              ['Where it works', 'Any part of the screen, in any app', 'Images in apps that support it, such as Photos, Preview, Safari and Quick Look; paused video in Apple\'s apps'],
              ['How you start', '⌘⇧2 to copy, ⌘⇧1 to translate, then drag a box', 'Hover over text in an image and drag'],
              ['Hebrew, Greek, Persian, Urdu', 'Yes', 'Not on Apple\'s list'],
              ['Translation', 'Painted over the original, same size and weight', 'Popover with the translated text'],
              ['Pick words from a capture', 'Yes', 'Yes, by selecting'],
              ['Call a number, open an address', 'No', 'Yes'],
              ['Permission needed', 'Screen Recording', 'None'],
              ['macOS', '15 or later', 'Built in since macOS Monterey; video since Ventura'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://support.apple.com/guide/safari/interact-with-text-in-a-picture-ibrw20183ad7/mac">support.apple.com (Live Text in Safari)</a>, <a href="https://www.apple.com/macos/feature-availability/#live-text">apple.com/macos/feature-availability</a> and <a href="https://www.apple.com/newsroom/2022/06/macos-ventura-brings-powerful-productivity-tools-new-continuity-features-to-mac/">Apple Newsroom (macOS Ventura)</a>.',
          },
        },
        {
          h: 'Where Live Text is the better pick',
          html: `<p>If your text is mostly in photos and screenshots you open anyway, and in a language on Apple's list, stay with Live Text. It's already there, it turns phone numbers and addresses into actions, which Lector doesn't, and it doesn't need Screen Recording access. Translating a menu photo from a trip is a Live Text job.</p>`,
        },
        {
          h: 'Where Lector earns its place',
          html: `<p>Lector is worth it when you keep hitting Live Text's edges: copying from apps that won't let you select, translating an app or a game that's in another language, or reading Hebrew, Arabic, Persian or Greek. <kbd>⌘⇧2</kbd> works on whatever is on screen, and <kbd>⌘⇧1</kbd> rewrites each paragraph in your language where it sits, keeping headings above body text and labels centred on buttons. The <a href="/lector/guides/translate-text-on-screen-mac/">screen translation guide</a> shows it on a German settings window.</p>
<p>Lector doesn't replace Live Text on your Mac; the two work side by side. If you're comparing paid screen OCR apps instead, see <a href="/lector/vs/textsniper/">Lector vs TextSniper</a>.</p>`,
        },
      ],
      faq: [
        ['Is Live Text enough for copying text on a Mac?', "<p>For images in Photos, Preview and Safari, yes. For text in other apps, in games, or in scripts Apple doesn't read, you need a screen OCR tool.</p>"],
        ['Why can\'t I select text in some apps with Live Text?', '<p>Live Text works only in apps that support it, and only on images. Text drawn by an app that doesn\'t support it can\'t be selected that way.</p>'],
        ['Does Lector replace Live Text?', '<p>It covers what Live Text can\'t reach. Live Text still has things Lector lacks, such as calling a phone number from a photo.</p>'],
      ],
      related: ['textsniper', 'copy-text-from-image-mac', 'live-text-languages'],
    },
  ],
};
