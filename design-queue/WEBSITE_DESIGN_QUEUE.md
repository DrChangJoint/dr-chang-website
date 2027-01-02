# 網站美化需求佇列（Design Queue）V1.0

建立：2027-01-02（張書豪核准）｜維護：Muse 每日檢查補佇列、整合素材
交接站：Google Drive `Website_SEO`（https://drive.google.com/drive/folders/1FK0ds3i1XlVP2vB3mLQH17QucULjt1Q6）
網站：https://drchangjoint.github.io/dr-chang-website/

## ChatGPT 自動讀取與交付規則（固定指令）

1. 每次開工先讀本佇列，挑 `status=TODO` 且優先序最高（P0→P1→P2）的項目製作；一次一批（建議 ≤6 項）。
2. 依每項的用途／尺寸／風格／prompt／檔名生成素材；檔名必須完全一致（英文小寫連字號），不要改名。
3. 完成素材上傳回 Drive `Website_SEO` 資料夾，附 handoff 索引（txt/md）＋ manifest.json，逐項寫 queueId／檔名／尺寸／狀態；狀態標 `PENDING_PI`（解剖相關）或 `READY`（非解剖）。
4. 不自行發布、不改網站、不覆蓋舊檔；版本遞增（`_v2`）並在 handoff 註明。
5. 紅線：不保證療效畫面、不血腥手術場景、不仿造官方 logo（Facebook／Threads 圖標只能用官方品牌資產，不得 AI 仿繪）、圖內中文錯字重生、卡通醫師年輕不戴眼鏡白袍藍領帶。
6. Muse 每日約 09:29 檢查：讀新素材→非解剖圖自動整合推送驗證；解剖圖（關節剖面／X 光／植入物）列清單待 PI 張書豪核對後才上線；佇列狀態同步更新（TODO→IN_PROGRESS→DELIVERED→DEPLOYED／PENDING_PI）。

共通風格：淺藍底 `#eaf3fa`、主藍 `#14507e`、深藍 `#0d3a5f`、青綠 `#1b7f9e`、圓潤扁平插圖、無字（標題由 HTML 顯示，OG 圖除外）、溫暖安心、不血腥。

## 佇列項目

| queueId | 用途 | 尺寸 | 風格／構圖 | Prompt（EN） | 檔名 | 優先序 | 狀態 |
|---|---|---|---|---|---|---|---|
| DQ-001 | 坐骨神經痛 vs 髖 文章 OG 分享圖 | 1200×630 | 淺藍底、長輩扶臀部與大腿、醫師指髖部示意、右側留白給標題（Muse 疊字） | Flat vector illustration, elderly patient holding buttock and thigh with soft pain glow, young doctor pointing at hip joint hologram, light blue background, rounded shapes, right side empty space, no text | og-sciatica-or-hip.png | P0 | TODO |
| DQ-002 | 復健越痛越有效 文章 OG | 1200×630 | 長輩復健抬腿、醫師在旁指導、表情輕鬆非痛苦 | Flat vector, elderly patient doing gentle leg-lift rehab exercise with therapist guidance, calm reassuring mood, light blue background, right side empty, no text | og-rehab-pain-myth.png | P0 | TODO |
| DQ-003 | 停用助行器 文章 OG | 1200×630 | 長輩放下助行器穩健散步 | Flat vector, elderly patient walking confidently away from a walker in a park, light blue background, right side empty, no text | og-stop-walker.png | P0 | TODO |
| DQ-004 | 一定要換嗎 文章 OG | 1200×630 | 醫師與長輩及家屬門診討論、膝關節示意圖在牆上 | Flat vector, doctor discussing with elderly patient and family in clinic, knee joint poster on wall, light blue background, right side empty, no text | og-must-replace-knee.png | P0 | TODO |
| DQ-005 | 出國旅遊 文章 OG | 1200×630 | 長輩拉行李箱機場微笑 | Flat vector, cheerful elderly traveler with suitcase at airport, light blue background, right side empty, no text | og-travel-after-joint-replacement.png | P0 | TODO |
| DQ-006 | 人工關節 15 年 文章 OG | 1200×630 | 日曆與膝關節示意、時間感但不恐嚇 | Flat vector, calendar pages beside a clean knee implant schematic, reassuring mood, light blue background, right side empty, no text | og-implant-15-years.png | P0 | TODO |
| DQ-007 | 腳腫 文章 OG | 1200×630 | 長輩坐著抬腳、鞋子放旁邊、安心表情 | Flat vector, elderly patient sitting with leg elevated on cushion, shoes beside, calm mood, light blue background, right side empty, no text | og-swollen-foot-after-tka.png | P0 | TODO |
| DQ-008 | 專長卡候選替換：全膝（解剖待 PI 核對） | 1200×800 | 膝關節＋人工膝組件教科書式乾淨剖面示意 | Clean flat vector medical illustration, total knee replacement implant schematic, textbook style, rounded shapes, light blue background, no blood, no text | specialty-knee_v2.webp | P0 | TODO（交付後 PENDING_PI 解剖核對） |
| DQ-009 | 專長卡候選替換：全髖（解剖待 PI 核對） | 1200×800 | 髖關節＋球頭髖臼杯示意，與全膝成套 | Clean flat vector medical illustration, total hip replacement ball-and-socket schematic matching knee style, light blue background, no blood, no text | specialty-hip_v2.webp | P0 | TODO（交付後 PENDING_PI） |
| DQ-010 | X 光示意候選替換（解剖待 PI 核對） | 1200×800 | 醫師指膝 X 光片；X 光內容須解剖正確、標示為示意非真實影像 | Flat vector, doctor pointing at knee X-ray on light box, schematic only, light blue background, no text | xray-severe-no-pain_v2.webp | P0 | TODO（交付後 PENDING_PI） |
| DQ-011 | 得獎圖候選替換 | 1200×800 | 獎盃＋MR 頭戴＋膝全息，深藍金色；優先真實頒獎照（PI 提供） | Flat vector celebration, golden trophy, mixed-reality headset, holographic knee, deep blue and gold, no faces, no text | news-award-2026_v2.webp | P1 | TODO（真照片優先） |
| DQ-012 | Facebook／Threads 官方社群圖標 | SVG/PNG 官方資產 | 只用 Meta 官方品牌資產，不 AI 仿繪；目前網站為文字連結 | Official brand assets only, do not generate or imitate logos | social-facebook.svg / social-threads.svg | P1 | TODO（官方資產） |
| DQ-013 | 7 篇新衛教專屬封面（無字版，取代圖卡衍生圖） | 1200×800 ×7 | 淺藍底圓潤插圖無字，逐篇主題：坐骨/復健/助行器/一定要換/旅遊/15年/腳腫 | Flat vector patient-education illustration per article topic, light blue background, rounded shapes, no text | articles/<slug>_v2.webp ×7 | P1 | TODO |
| DQ-014 | 首頁 Hero 與醫師形象 likeness 優化 | 1600×1000 / 1000×1200 | 卡通醫師年輕不戴眼鏡、盡量像本人（PI 參考照）、左側留白 | Warm flat vector, young cartoon doctor white coat blue tie no glasses beside elderly patient walking, light blue, left negative space, no text | hero-main_v2.webp / doctor-portrait_v2.webp | P1 | TODO（交付後 PENDING_PI likeness） |
| DQ-015 | Favicon 全尺寸組 | 512/192/180/32/16 | 深藍圓角＋白色膝線條，16px 可辨識 | Minimal app icon, deep blue rounded square, white knee joint line icon, teal dot, no text | favicon-512.png 等 | P2 | TODO |
| DQ-016 | 英文版 Hero／OG | 1600×1000 / 1200×630 | 同中文版風格，英文標題由 Muse 疊加 | Same style as hero, no text, leave title space | hero-en_v2.webp / og-en.png | P2 | TODO |

## 狀態定義

`TODO` 待製作 → `IN_PROGRESS` ChatGPT 製作中 → `DELIVERED` 已上傳 Drive → `PENDING_PI` 待 PI 核對（解剖／likeness）→ `DEPLOYED` Muse 已整合上線（填日期與網址）。退回標 `REJECTED` 並註明原因，版本遞增重交。
