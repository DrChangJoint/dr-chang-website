# 網站圖片生成需求清單 — 張書豪醫師個人網站

> 用途：交給其他 AI（ChatGPT / Gemini 等）讀取並生成圖片。
> 網站：https://drchangjoint.github.io/dr-chang-website/
> 產生日期：2026-12-30。圖片完成後交回 Muse 整合上站（放 `assets/images/`）。
> 交接方式：張書豪醫師可直接把本文件內容貼給 ChatGPT/Gemini；本文件推送到 GitHub 後也可給 repo 連結：
> https://github.com/DrChangJoint/dr-chang-website/blob/main/IMAGE_REQUIREMENTS.md

---

## 1. 現況盤點（2026-12-30）

- 全站目前 **0 張圖片**：首頁、衛教專欄、最新消息、門診資訊、英文版、5 篇文章頁全部純文字＋CSS 色塊。
- 首頁 hero 是淺藍漸層色塊；專長三卡、衛教精選卡、專欄文章卡都沒有封面圖。
- 沒有 favicon、沒有 logo、沒有 OG 分享圖（分享到 Facebook/LINE 時無預覽圖）。
- 門診頁是虛線佔位框；最新消息（國家新創獎）無配圖。
- 網站配色（生成圖片請對齊）：
  - 主藍 `#14507e`、深藍 `#0d3a5f`、淺藍底 `#eaf3fa`、強調藍綠 `#1b7f9e`、文字 `#22303c`。
- 版面寬度 1080px，手機優先；卡片最小寬 280px。

## 2. 共通風格規範（每一張都適用）

- **風格**：與粉專衛教圖一致——淺藍底（`#eaf3fa` 附近）、圓潤插圖、乾淨留白、親切不冰冷；主色用主藍 `#14507e`／深藍 `#0d3a5f`，點綴藍綠 `#1b7f9e`。除特別註明「照片感」外，一律插圖風，不要寫實照片、不要 3D 渲染感。
- **人物**：若出現醫師，畫年輕卡通醫師（約三十多歲）、**不戴眼鏡**、白袍＋藍色領帶、姿勢生動有手勢、不要白髮不要顯老；盡量神似張書豪醫師本人（生成 AI 若能讀參考照片，請醫師另行提供；不能則依此描述）。
- **文字**：圖內文字越少越好。需要署名時固定寫「輔大醫院骨科 張書豪醫師」，深藍底白字條或深藍字，字體粗、大、清楚。中文文字 AI 容易生成錯字——**能不放字就不放字**，標題字由網站 HTML 疊加；只有 OG 圖與專欄封面可放字，且必須逐字檢查，錯字就重生。
- **禁忌（醫療法規＋觀感）**：
  - 不血腥手術畫面、不露骨解剖、不恐怖傷口。
  - 不術前／術後對比、不保證療效的暗示（如「跑跳如飛」誇張畫面）、不排名、不促銷。
  - 不出現可識別的真實病患臉孔；病患一律卡通長輩形象。
  - 不出現其他醫院／廠牌 logo、不出現未授權商標（AccuKnee 字樣可用，是團隊系統名）。
  - 不戴眼鏡的卡通醫師（醫師本人要求）。
- **交付規格**：
  - 格式：插圖用 PNG 或 WebP；照片感用 JPG/WebP；favicon 用 PNG（512×512，再由 Muse 縮出各尺寸）。
  - 解析度：依各圖需求，至少需求尺寸的 1 倍，建議 2 倍（Retina）。
  - 檔案大小：單張 ≤ 400 KB（hero ≤ 600 KB）；太大請先壓縮，網站載入速度優先。
  - 命名：英文小寫＋連字號，依各圖指定檔名，交回時不要改名。
  - 存放：`assets/images/`（文章封面放 `assets/images/articles/`）。
  - 每張附 alt 文字（本文件已給建議，生成 AI 不用做）。

## 3. 清單總覽

### 必備（P0，先做這批）共 14 項

| # | 圖片 | 放置頁面 | 尺寸 | 檔名 |
|---|---|---|---|---|
| 1 | 首頁 Hero 主視覺 | index / en | 1600×1000（16:10） | `assets/images/hero-main.webp` |
| 2 | 醫師形象插圖 | index 醫師介紹 | 1000×1200（5:6 直式） | `assets/images/doctor-portrait.webp` |
| 3 | 專長圖：微創人工膝關節 | index 專長卡 | 1200×800（3:2） | `assets/images/specialty-knee.webp` |
| 4 | 專長圖：微創人工髖關節 | index 專長卡 | 1200×800（3:2） | `assets/images/specialty-hip.webp` |
| 5 | 專長圖：即視膝 AccuKnee | index 專長卡 | 1200×800（3:2） | `assets/images/specialty-accuknee.webp` |
| 6 | OG 分享圖 | 全站分享預覽 | 1200×630 | `assets/images/og-default.png` |
| 7 | Favicon / Logo 標誌 | 全站頁籤 | 512×512 | `assets/images/favicon.png` |
| 8–12 | 衛教文章封面 ×5 | education 卡片＋文章頁首 | 1200×800（3:2） | `assets/images/articles/<slug>.webp` |
| 13 | 國家新創獎消息圖 | news＋首頁消息 | 1200×800（3:2） | `assets/images/news-award-2026.webp` |
| 14 | 門診頁配圖 | clinic | 1200×800（3:2） | `assets/images/clinic.webp` |

### 加分（P1，有餘力再做）共 6 項

| # | 圖片 | 放置頁面 | 尺寸 | 檔名 |
|---|---|---|---|---|
| 15 | 衛教分類封面：是否開刀 | education | 1200×600（2:1） | `assets/images/category-decision.webp` |
| 16 | 衛教分類封面：術後生活 | education | 1200×600（2:1） | `assets/images/category-recovery.webp` |
| 17 | 英文版 Hero（無字版） | en/index | 1600×1000 | `assets/images/hero-en.webp` |
| 18 | 頁尾／區塊背景紋理 | 全站 | 1600×600 可平鋪 | `assets/images/bg-pattern.webp` |
| 19 | 404／空狀態插圖 | 404 頁 | 1000×800 | `assets/images/not-found.webp` |
| 20 | 社群連結圖示組（FB/Threads） | 頁尾 | 各 256×256 | `assets/images/icon-facebook.png`、`icon-threads.png` |

> 之後每新增一篇衛教文，比照第 8–12 項規格多生一張封面（3:2、淺藍底圓潤插圖、無字）。

---

## 4. 逐張需求與生成 Prompt

每張 prompt 可直接複製給生成 AI（英文 prompt＋中文說明）。共通風格已寫進每段 prompt，不必另外貼第 2 節；但若生成 AI 能讀長文件，建議整份文件一起給它。

### 1. 首頁 Hero 主視覺（P0）

- 用途：首頁最上方主視覺，桌機右圖左文、手機上圖下文；英文版共用。
- 尺寸：1600×1000（16:10），主體置右或置中，左側留白給標題字（HTML 疊加）。
- 構圖：年輕卡通醫師（白袍藍領帶、不戴眼鏡）微笑比手勢，旁邊一位卡通長輩扶助行器輕鬆散步；背景淺藍漸層＋淡淡膝關節／髖關節線條圖示；溫暖明亮。
- 圖內文字：無。
- Alt：`輔大醫院骨科張書豪醫師與人工關節衛教主視覺`
- Prompt（EN）：
  ```
  Warm flat vector illustration, light blue background (#eaf3fa) fading to white, main blue #14507e and teal #1b7f9e accents, rounded friendly shapes, clean negative space on the left side for headline text. A young cartoon orthopedic doctor in his 30s, white coat, blue tie, NO glasses, smiling and gesturing welcomingly, standing beside a cheerful elderly patient walking comfortably with a walker. Subtle line-art icons of a knee joint and hip joint floating softly in the background. Bright, trustworthy, medical-education style, no text, no words, no logo, no blood, no surgery scene. 16:10 composition.
  ```
- 中文說明：左側留白、無字、醫師不戴眼鏡、長輩散步傳達「術後日常」而非療效保證。

### 2. 醫師形象插圖（P0）

- 用途：首頁「醫師介紹」區塊旁，直式人物圖。
- 尺寸：1000×1200（5:6 直式），半身。
- 構圖：年輕卡通醫師半身、白袍藍領帶、不戴眼鏡、親切微笑、一手比讚或攤手說明；淺藍圓形背景框。
- 圖內文字：無（署名由 HTML 寫）。
- Alt：`輔大醫院骨科張書豪醫師卡通形象`
- Prompt（EN）：
  ```
  Flat vector illustration portrait, half-body of a young cartoon orthopedic doctor in his 30s, white coat, blue tie, NO glasses, friendly confident smile, one hand gesturing as if explaining to a patient. Light blue circular background (#eaf3fa), main blue #14507e and teal #1b7f9e accents, rounded shapes, clean and professional, no text, no words, no logo. Vertical 5:6 composition.
  ```
- 中文說明：這張最需要「像本人、年輕、不戴眼鏡」；若生成 AI 支援參考圖，請醫師提供本人照片當參考。

### 3. 專長圖：微創人工膝關節置換（P0）

- 用途：首頁專長卡片圖。
- 尺寸：1200×800（3:2）。
- 構圖：圓潤插圖版膝關節剖面示意（骨頭＋人工關節組件，教科書式乾淨示意，非血腥），旁邊小圖示：散步、上下樓梯。
- 圖內文字：無。
- Alt：`微創人工膝關節置換示意圖`
- Prompt（EN）：
  ```
  Clean flat vector medical illustration of a human knee joint with a total knee replacement implant, textbook-style schematic, rounded shapes, light blue background (#eaf3fa), main blue #14507e and teal #1b7f9e, soft shadows, small simple icons of walking and stairs beside it. Friendly patient-education style, absolutely no blood, no wound, no surgery scene, no text, no words. 3:2 composition.
  ```

### 4. 專長圖：微創人工髖關節置換（P0）

- 用途：首頁專長卡片圖。尺寸 1200×800（3:2），風格同第 3 張成套。
- 構圖：髖關節＋人工髖組件（球頭與髖臼杯）乾淨示意，旁邊小圖示：散步、坐椅子。
- 圖內文字：無。Alt：`微創人工髖關節置換示意圖`
- Prompt（EN）：
  ```
  Clean flat vector medical illustration of a human hip joint with a total hip replacement implant (ball and socket components), textbook-style schematic, rounded shapes, light blue background (#eaf3fa), main blue #14507e and teal #1b7f9e, soft shadows, small simple icons of walking and sitting on a chair beside it. Friendly patient-education style, absolutely no blood, no wound, no surgery scene, no text, no words. 3:2 composition, matching style with a knee replacement illustration.
  ```

### 5. 專長圖：即視膝 AccuKnee 混合實境導航（P0）

- 用途：首頁專長卡片圖。尺寸 1200×800（3:2）。
- 構圖：卡通醫師戴著混合實境頭戴裝置（MR headset），眼前浮現半透明膝關節 3D 全息影像與導航線條；科技感但保持圓潤親切，不要科幻冷硬。
- 圖內文字：可放「AccuKnee」英文小字（拼字須正確），不放中文。
- Alt：`即視膝 AccuKnee 混合實境人工膝關節導航示意圖`
- Prompt（EN）：
  ```
  Flat vector illustration, a young cartoon orthopedic doctor in his 30s wearing a mixed-reality headset, white coat, blue tie, looking at a translucent holographic 3D knee joint model floating in front of him with soft navigation guide lines and angle markers. Light blue background (#eaf3fa), main blue #14507e and teal #1b7f9e, rounded friendly shapes, modern medical technology but warm and approachable, no blood, no surgery scene, no Chinese text; the word "AccuKnee" in small clean letters is optional. 3:2 composition.
  ```
- 中文說明：強調「混合實境導航」概念，不畫真實手術房、不畫傷口。

### 6. OG 分享圖（P0）

- 用途：網站連結分享到 Facebook／LINE／Threads 時的預覽圖，全站共用一張。
- 尺寸：1200×630（1.91:1），重要內容置中（邊緣會被裁）。
- 構圖：左側年輕卡通醫師（不戴眼鏡），右側大字標題；深藍或淺藍底。
- 圖內文字（必須逐字正確，錯字重生）：
  - 主標：「輔大醫院骨科 張書豪醫師」
  - 副標：「微創人工關節置換｜人工關節衛教」
- Alt：`輔大醫院骨科張書豪醫師 微創人工關節置換`
- Prompt（EN）：
  ```
  Social sharing banner 1200x630, flat vector illustration, light blue background (#eaf3fa) with deep blue band (#0d3a5f) at bottom. Left side: young cartoon orthopedic doctor in his 30s, white coat, blue tie, NO glasses, smiling and gesturing. Right side: large bold Traditional Chinese title text "輔大醫院骨科 張書豪醫師" and smaller subtitle "微創人工關節置換｜人工關節衛教". Main blue #14507e, teal #1b7f9e accents, rounded shapes, clean, keep all content centered with safe margins.
  ```
- 中文說明：這張中文錯字風險最高；若生成 AI 中文不穩，改生無字版（醫師＋膝髖圖示），文字由 Muse 用程式疊加。

### 7. Favicon / Logo 標誌（P0）

- 用途：瀏覽器頁籤小圖示＋網站標誌。
- 尺寸：512×512 正方形，縮到 16×16 仍可辨識（圖形要極簡）。
- 構圖：深藍圓角方形底＋白色簡化膝關節線條，或「膝」字抽象化；不要人臉（太小看不清）。
- 圖內文字：無（或單一「膝」字，須正確）。
- Prompt（EN）：
  ```
  Minimal app icon, rounded square, deep blue background (#0d3a5f), simple white line icon of a knee joint in the center, one teal accent dot (#1b7f9e), flat vector, extremely simple and bold shapes readable at 16x16 pixels, no text, no letters, no face.
  ```

### 8–12. 衛教文章封面 ×5（P0）

- 用途：衛教專欄卡片圖＋文章頁首圖；之後新文章比照辦理。
- 尺寸：1200×800（3:2）；淺藍底、圓潤插圖、**無字**（標題由 HTML 顯示）；主體置中偏右。
- 共通 Prompt 骨架（EN，換掉主體句即可）：
  ```
  Flat vector patient-education illustration, light blue background (#eaf3fa), main blue #14507e and teal #1b7f9e, rounded friendly shapes, [SUBJECT], no text, no words, no blood, no wound, warm and reassuring mood, 3:2 composition.
  ```

| # | 文章 | 檔名 | 主體句 [SUBJECT]（EN） | 中文構圖 | Alt |
|---|---|---|---|---|---|
| 8 | 換完人工膝關節，走越多就恢復越快嗎？ | `assets/images/articles/walk-more-recovery.webp` | an elderly patient walking in a park checking a smartwatch step counter, with a bench nearby for resting | 長輩公園散步看手錶步數，旁邊有長椅 | 換膝後散步與步數 |
| 9 | 換完人工膝關節，傷口旁邊麻麻的，是神經受傷了嗎？ | `assets/images/articles/numbness-after-tka.webp` | an elderly patient sitting and gently touching the side of their knee, with soft dotted lines showing skin sensation, calm expression | 長輩坐著輕摸膝蓋側邊，虛線表示皮膚感覺 | 換膝後傷口旁麻木感 |
| 10 | X 光磨損很嚴重，但不太痛，可以先不開嗎？ | `assets/images/articles/xray-severe-no-pain.webp` | a doctor pointing at a knee X-ray film on a light box while an elderly patient listens calmly | 醫師指著膝蓋 X 光片向長輩說明 | 膝蓋 X 光磨損評估 |
| 11 | 膝蓋痛到要吃止痛藥才睡得著，是不是就該開刀了？ | `assets/images/articles/night-pain.webp` | an elderly person sitting up in bed at night holding their knee, moon and stars outside the window, soft night-blue tones | 夜裡長輩坐床上扶膝，窗外月亮 | 膝蓋夜間痛影響睡眠 |
| 12 | 人工關節開完，過海關、做核磁共振會不會有問題？ | `assets/images/articles/airport-mri.webp` | a cheerful elderly traveler walking through an airport security gate with a suitcase, and a simple MRI scanner icon nearby | 長輩拉行李過機場安檢門，旁邊 MRI 圖示 | 人工關節過海關與核磁共振 |

### 13. 國家新創獎消息圖（P0）

- 用途：最新消息頁＋首頁消息區。
- 尺寸：1200×800（3:2）。
- 構圖：獎盃／獎牌＋混合實境頭戴裝置＋膝關節全息影像，慶祝氛圍（彩帶、星光），深藍＋金色點綴；不畫真人臉孔、不仿造獎牌原文。
- 圖內文字：無（獎項名稱由 HTML 寫，避免生成錯誤獎名）。
- Alt：`即視膝榮獲國家新創獎學研新創獎`
- Prompt（EN）：
  ```
  Flat vector celebration illustration, a golden trophy and medal beside a mixed-reality headset and a holographic knee joint model, confetti and sparkles, deep blue background (#0d3a5f) with light blue and gold accents, rounded shapes, proud and festive but professional, no people faces, no text, no words, no logo. 3:2 composition.
  ```
- 中文說明：若醫師有頒獎現場真實照片，優先用真照片（經確認可公開），此圖為備案。

### 14. 門診頁配圖（P0）

- 用途：門診資訊頁（目前佔位框，補上門診時間後一起上）。
- 尺寸：1200×800（3:2）。
- 構圖：溫馨門診診間：卡通醫師與長輩病患及家屬在桌邊聊天說明，牆上掛膝關節示意圖；不出現醫院 logo、不出現掛號號碼等假資訊。
- 圖內文字：無。
- Alt：`輔大醫院骨科門診諮詢示意圖`
- Prompt（EN）：
  ```
  Flat vector illustration of a warm orthopedic clinic consultation room, a young cartoon doctor in white coat and blue tie, NO glasses, talking kindly with an elderly patient and a family member across a desk, knee joint chart on the wall, light blue tones (#eaf3fa, #14507e, #1b7f9e), rounded friendly shapes, no text, no words, no hospital logo, no numbers. 3:2 composition.
  ```

### 15. 衛教分類封面：是否開刀（P1）

- 尺寸 1200×600（2:1），檔名 `assets/images/category-decision.webp`。
- 構圖：天平兩端（一邊保守治療：藥布、復健；一邊手術評估：膝關節圖示），醫師在旁說明——傳達「評估再決定」，不偏向手術。
- Prompt（EN）：
  ```
  Flat vector illustration, a balance scale with conservative treatment icons (heat patch, exercise band) on one side and a knee joint icon on the other, a young cartoon doctor explaining beside it, light blue background (#eaf3fa), main blue #14507e, teal #1b7f9e, rounded shapes, no text, no words. 2:1 wide composition.
  ```
- Alt：`人工關節是否開刀評估`

### 16. 衛教分類封面：術後生活（P1）

- 尺寸 1200×600（2:1），檔名 `assets/images/category-recovery.webp`。
- 構圖：長輩在家日常：散步、坐椅子站起、扶樓梯扶手，三個小場景拼貼。
- Prompt（EN）：
  ```
  Flat vector illustration, three small everyday scenes of an elderly person after knee replacement: walking at home, standing up from a chair, holding a stair handrail, light blue background (#eaf3fa), main blue #14507e, teal #1b7f9e, rounded friendly shapes, no text, no words. 2:1 wide composition.
  ```
- Alt：`人工關節術後日常生活`

### 17. 英文版 Hero（P1）

- 與第 1 張同構圖無字版即可共用；若要區隔，換長輩騎腳踏車／園藝場景，尺寸 1600×1000，檔名 `assets/images/hero-en.webp`。
- Prompt：同第 1 張，把散步換成 `an elderly patient gardening happily`。

### 18. 背景紋理（P1）

- 尺寸 1600×600，檔名 `assets/images/bg-pattern.webp`；極淡的膝／髖線條圖示平鋪，透明度低，不干擾文字。
- Prompt（EN）：
  ```
  Very subtle seamless pattern of thin line icons (knee joint, hip joint, walking figure) in pale blue #c9dfee on white background, minimal, lots of white space, flat vector, no text.
  ```

### 19. 404／空狀態插圖（P1）

- 尺寸 1000×800，檔名 `assets/images/not-found.webp`。
- 構圖：卡通醫師拿地圖找路、旁邊路牌，幽默但不輕浮；路牌無字。
- Prompt（EN）：
  ```
  Flat vector illustration, a young cartoon doctor in white coat holding a map looking for directions beside a blank signpost, light blue background (#eaf3fa), main blue #14507e, teal #1b7f9e, rounded shapes, gentle humor, no text, no words, no numbers.
  ```
- Alt：`找不到頁面`

### 20. 社群圖示組（P1）

- Facebook、Threads 圖示各 256×256 PNG，檔名 `assets/images/icon-facebook.png`、`assets/images/icon-threads.png`。
- 說明：優先用官方品牌圖示（依各平台品牌規範），不要 AI 仿造 logo；此項可由 Muse 直接處理，不必交其他 AI 生成。

---

## 5. 交付與驗收

1. 生成 AI 依檔名交付圖片（PNG/WebP/JPG），不要改名、不要加浮水印。
2. 醫師（或 Muse）逐張檢查：中文錯字、醫師有無戴眼鏡、解剖是否離譜、有無血腥／療效暗示、色調是否對齊網站藍。
3. 通過後交 Muse 放進 `assets/images/` 並改 HTML/CSS 上站；圖片與門診資料一起推送（依醫師指示時機）。
4. 之後新衛教文封面：比照第 8–12 項骨架 prompt，檔名 `assets/images/articles/<文章 slug>.webp`。

## 6. 優先順序建議

先做 P0 的 1、2、6、7（首頁門面＋分享＋頁籤），再做 3–5 專長卡與 8–12 文章封面，最後 13、14 與 P1。全部 P0 做完，網站從「純文字」變成完整圖文站。

---

## 7. V1.2 評估（2026-12-30，V1.1 上站後）

V1.1 的 19 張圖已全數上站，整體風格一致（淺藍底、圓潤插圖、醫師不戴眼鏡、年輕）。以下分三部分：**要修的圖**、**可新增的圖**、**醫療科技風放置點**。生成規格比照第 5 節（WebP、≤400KB、不改名、無浮水印）；科技風圖另有專屬風格規範（見 7.3）。

### 7.1 要修／要核對的圖（依優先級）

| 優先級 | 檔案 | 問題 | 修法 |
|---|---|---|---|
| P0 核對 | `specialty-hip.webp`、`specialty-knee.webp` | 植入物為 AI 生成半寫實渲染，解剖與假體形狀（髖臼杯角度、股骨柄長度、膝假體襯墊）須醫師逐項核對；右側小圖示（走路／坐椅／爬梯）偏通用 icon，與主圖風格略不一致 | 醫師核對後決定：小修（重生成假體特寫）或換成「術前規劃螢幕＋假體」科技風版本（見 7.3 第 2、3 張），順便統一風格 |
| P0 核對 | `articles/xray-severe-no-pain.webp` | 燈箱上膝 X 光為 AI 生成，骨骼形態須核對，避免病患誤認真實影像 | 核對無誤可留；或改成示意線條圖並在 alt 註明「示意圖」 |
| P1 | `news-award-2026.webp` | 深藍底＋獎盃象徵插畫，與全站淺色風格落差大（目前當亮點可接受）；無真實獲獎感 | 有正式頒獎照片（2026-12-29 現場照）優先替換；或重生成淺藍底版本與全站一致 |
| P1 | 醫師臉孔重複 | hero、portrait、og、category-decision、clinic、xray、not-found 共 7 張同臉同姿勢家族，連續瀏覽易膩 | 新增 2–3 種姿勢變體（側身講解、手術衣、與團隊討論）輪替，見 7.2 |
| P2 | `bg-pattern.webp` | 紋理極淡，頁尾幾乎看不出來 | 可加深一階或維持；不影響閱讀可不修 |
| P2 | `articles/airport-mri.webp` | MRI 機器外型簡化、機場安檢門比例略卡通 | 內容正確即可，屬風格選擇 |

### 7.2 可新增的圖（一般風格，延續 V1.1）

1. **半膝（單髁）專長卡**（P0）— 主治專長含微創半膝，但專長區只有膝／髖／AccuKnee 三卡，半膝是差異化項目值得獨立一卡（屆時專長區改 2×2 或四卡）。
   - 尺寸 1200×800，檔名 `assets/images/specialty-uka.webp`
   - Prompt：`Semi-realistic medical illustration of a unicompartmental (partial) knee replacement: knee joint cross-section showing only the inner compartment resurfaced with a small metallic implant, healthy cartilage preserved on the outer side, light blue background #eaf3fa, main blue #14507e, teal accent #1b7f9e, clean, no text, no blood.`
   - Alt：`微創人工半膝（單髁）關節置換示意圖`
2. **醫師姿勢變體 ×2**（P1）— 手術衣版（科技區用）、與家屬講解版（門診／衛教頁輪替）。尺寸 1000×1200，檔名 `doctor-scrubs.webp`、`doctor-consult.webp`。Prompt 骨架同 V1.1 醫師形象，換服裝與姿勢；不戴眼鏡、年輕、像本人（附參考照）。
3. **就醫流程圖**（P1）— 門診頁新增「初診→評估→手術→復健回診」四格橫幅，家屬最需要的資訊。尺寸 1600×600，檔名 `clinic-journey.webp`。Prompt：`Four-panel flat illustration journey: elderly patient consultation, X-ray evaluation, surgery with navigation screen, walking rehabilitation with walker; light blue background, rounded shapes, consistent characters, no text.`
4. **骨質疏鬆／骨折專長小圖**（P2）— 若專長區擴充。檔名 `specialty-osteoporosis.webp`，1200×800。
5. **團隊／醫院外觀**（P2）— 門診頁放輔大醫院外觀或骨科團隊照（真實照片優先，需授權確認），提升信任感。檔名 `clinic-hospital.webp`。

### 7.3 醫療科技風：放哪裡、怎麼放

**結論：值得新增一個「醫療科技」亮點區，這是本站與一般醫師網站最大的差異化**（即視膝 AccuKnee 國家新創獎）。目前科技元素只有 AccuKnee 專長卡與得獎圖，份量不足。

建議版面（首頁，專長區之後、衛教精選之前）：
- 深藍底（#0d3a5f）全寬區塊，與淺色頁面形成對比，標題「醫療科技｜即視膝 AccuKnee 混合實境導航」
- 左文右圖或三卡：①混合實境導航 ②3D 術前規劃 ③智慧手術室／導航精準定位；每卡一圖＋兩行說明＋得獎徽章
- 同步在 news 頁得獎消息加一張科技圖；英文版首頁加同區塊（國際病患最吃科技敘事）

科技風專屬規範：深藍底 #0d3a5f＋青色光暈 #1b7f9e、全息投影線框、半寫實渲染（不要卡通）、無血腥手術畫面、螢幕上不出現可讀文字／數字（避免 AI 亂碼）、不暗示療效保證。

新增科技圖清單：

1. **MR 導航主視覺**（P0，科技區主圖）1600×1000，`assets/images/tech-accuknee-hero.webp`
   Prompt：`Semi-realistic medical technology illustration: orthopedic surgeon wearing a mixed-reality headset in a modern operating room, glowing cyan holographic knee joint with alignment axes floating in front, deep navy background #0d3a5f, teal light accents #1b7f9e, clean futuristic, no blood, no readable text on screens.`
   Alt：`即視膝 AccuKnee 混合實境人工膝關節導航示意圖`
2. **3D 術前規劃**（P0）1200×800，`assets/images/tech-3d-planning.webp`
   Prompt：`Semi-realistic illustration of 3D preoperative planning: large monitor showing a wireframe 3D knee model with implant sizing overlay, surgeon hand pointing, deep navy and cyan palette, no readable text or numbers on screen, clean medical tech style.`
   Alt：`人工膝關節 3D 術前規劃示意圖`
3. **導航精準定位特寫**（P1）1200×800，`assets/images/tech-navigation-closeup.webp`
   Prompt：`Close-up semi-realistic illustration of computer navigation in knee replacement: holographic alignment lines and angle guides over a knee implant model, cyan glow on deep navy background, precision engineering feel, no blood, no text.`
   Alt：`電腦導航精準定位示意圖`
4. **智慧手術室全景**（P1，科技區背景或英文版）1600×900，`assets/images/tech-smart-or.webp`
   Prompt：`Wide semi-realistic illustration of a smart operating room: navigation screens, mixed-reality headset, robotic arm silhouette in background, deep navy #0d3a5f with cyan accents, calm and clean, no patients' faces, no blood, no readable text.`
   Alt：`智慧手術室示意圖`
5. **即視髖 AccuHip 主視覺**（P0，與 AccuKnee 主視覺成對；醫師 2026-12-30 補充：第21屆國家新創獎・學研新創獎）1600×1000，`assets/images/tech-accuhip-hero.webp`
   Prompt：`Semi-realistic medical technology illustration: orthopedic surgeon wearing a mixed-reality headset in a modern operating room, glowing cyan holographic hip joint and acetabular cup with a translucent safe-zone cone floating in front, deep navy background #0d3a5f, teal light accents #1b7f9e, clean futuristic, no blood, no readable text on screens.`
   Alt：`即視髖 AccuHip 人工髖關節手術 MR 輔助系統示意圖`
6. **數位分身／力線量測**（P2）1200×800，`assets/images/tech-digital-twin.webp` — 全身力線（hip-knee-ankle axis）全息量測圖，衛教文「為什麼手術要量力線」也可共用。

### 7.4 V1.2 優先順序建議

先 P0：半膝專長卡、MR 導航主視覺、3D 術前規劃（＋醫師核對髖／膝假體圖）→ 建首頁醫療科技區；再 P1：醫師姿勢變體、就醫流程圖、得獎圖換真實照片、導航特寫與智慧手術室；P2 視版面再補。
