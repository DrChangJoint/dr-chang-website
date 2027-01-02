# 網站跨 AI 自動化流程 V1.0（2027-01-02 張書豪核准建立）

目標：讓考慮人工關節的病患在 Google 搜尋得到張書豪醫師。Facebook 貼文幾乎不被索引，網站衛教長文是搜尋入口；三 AI 持續供稿、查核、整合，PI（張書豪）是唯一核准者。

網站：https://drchangjoint.github.io/dr-chang-website/ ｜ Repo：DrChangJoint/dr-chang-website

## 分工

| 角色 | 負責 | 交付 |
|---|---|---|
| ChatGPT | 衛教長文、SEO 候選稿（標題問句、搜尋意圖、meta、結構化資料草稿）、網站圖片、英譯 | Drive 交接包（見下） |
| Gemini | SEO 查核、競品分析、關鍵字缺口、醫療說法與法規紅線複查 | Drive 查核報告 |
| Muse | 每日檢查 Drive 新交接、去重、整合、推送 GitHub Pages、驗證上線、回報、辦公室登記 | 上線連結與清單 |
| PI 張書豪 | 醫療內容與正式發布核准 | 核准／退回 |

## Drive 交接站

- 主資料夾：`Website_SEO`（id `1FK0ds3i1XlVP2vB3mLQH17QucULjt1Q6`，在「人工關節衛教備份」下）
  https://drive.google.com/drive/folders/1FK0ds3i1XlVP2vB3mLQH17QucULjt1Q6
- 每批交接必含三件，缺一不整合、回報缺件：
  1. **索引/handoff**（txt/md）：本批清單、來源、狀態、待 PI 決定事項。
  2. **manifest**（json）：每篇 `slug / title / category / searchIntent / description / canonical / publishPath / status / sourcePosts / references / imageCandidate / deployStatus`。
  3. **內容檔**：長文（md 優先，html 候選可）、圖片（英文檔名）。
- 命名：`YYYYMMDD_Website_<主題>_V<版號>_<狀態>`；版本遞增不覆蓋舊檔。
- 原始檔不刪除、不覆蓋；每家只寫自己交付，不改他家檔案。

## 狀態機（manifest status）

`DRAFT` → `PENDING_PI_ARTICLE_APPROVAL`（候選，noindex）→ PI 核准 → `APPROVED` → Muse 整合推送 → `DEPLOYED`（填真實 URL、日期）→ 收錄驗證另記（部署 ≠ Google 已收錄）。

## 核准邊界（紅線）

- 醫療內容不自行修改說法；整合只做格式、SEO 欄位、連結、圖片配置。
- 未經 PI 核准的候選稿不正式發布、不冒填審閱者/日期、不宣稱已收錄。
- 已核准上線的衛教文同步、SEO 欄位補強、圖片替換、sitemap/列表更新，Muse 可自動整合推送。
- 同搜尋意圖只保留一個主頁：新候選與既有頁重複時合併到原網址，不建重複頁（例：腳腫候選 `knee-replacement-swelling` 與已上線 `swollen-foot-after-tka` 同意圖，待 PI 決定合併方式，不自動再發一篇）。
- 門診時間、學經歷、得獎等事實不編造；週二夜診已取消不列。
- 法規紅線見 COLLABORATION.md（不保證療效、不排名、不用見證招攬、不價格促銷）。

## Muse 每日自動檢查（排程 `website-handoff-check-daily`，約 09:05 台灣）

1. 讀 Website_SEO 資料夾與 manifest/handoff，比對本地已處理清單（`handoff-inbox/processed.json`）去重。
2. 無新交接：靜默，不打擾。
3. 有新交接：驗證三件齊全、去重搜尋意圖、查法規紅線；已核准者整合推送並驗證 Pages built 與頁面 200；待 PI 核准者整理成清單回報，不發布。
4. 更新 education 列表、sitemap、canonical、Article 結構化資料；每篇專屬主題圖，不共用圖。
5. 回報上線連結/待核准清單；登記 AI 自動化辦公室 Muse紀錄（B:M、先查執行識別碼防重複）。

## 驗收

推送後查 GitHub Pages 狀態 built、抽查新頁 HTTP 200、標題/meta/canonical 正確、圖片顯示、站內連結可達。失敗據實回報，不假稱上線。

## 給 ChatGPT / Gemini 的固定指令（PI 可直接貼）

ChatGPT：「依 WEBSITE_AUTOMATION.md 交接格式，把網站衛教長文/SEO 候選/圖片交到 Drive Website_SEO，附 handoff 索引與 manifest.json，status 標 PENDING_PI_ARTICLE_APPROVAL，不自行發布。」
Gemini：「依 WEBSITE_AUTOMATION.md 查核 Website_SEO 新交接的 SEO、競品缺口與醫療/法規紅線，報告交回 Drive，不改原文。」

## 網站美化需求佇列（2027-01-02 張書豪核准）

- 佇列檔：Drive Website_SEO 內 `WEBSITE_DESIGN_QUEUE.md`（本地副本 `design-queue/WEBSITE_DESIGN_QUEUE.md`），每項含 queueId／用途／尺寸／風格／prompt／檔名／優先序／狀態。
- ChatGPT 開工先讀佇列，挑 TODO 最高優先批次製作，素材上傳回 Website_SEO 附 handoff＋manifest，檔名完全一致、不覆蓋舊檔。
- Muse 每日檢查同時：(1) 盤點網站視覺缺口（缺圖、共用圖、OG 缺專屬圖、手機版問題）補進佇列；(2) 讀 ChatGPT 上傳素材，非解剖圖自動整合推送驗證；(3) 解剖圖（關節剖面／X 光／植入物）與 likeness 圖列 PENDING_PI，待 PI 核對才上線；(4) 同步佇列狀態並回報。
- 社群圖標只用官方品牌資產，不 AI 仿繪 logo。
