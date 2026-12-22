# CJ Benchmark V13｜自動成長版更新教學
2026-12-22

## 1. 內容與運作方式

V12 的 10 個完整車系、52 個配置、85 筆設計參考、原本 130 個素材全部保留。
原有 CSS、人物動畫、初始畫面編排及資料檔未更動。新增的車系與照片由
auto-data.js 追加到原有陣列，使原有搜尋、品牌/年份/零件篩選、車型頁、
收藏、比較、Moodboard 依舊能讀取；收藏 ID 及瀏覽器 localStorage 的鍵沒有改名。

Wikidata（CC0 結構化資料）→ Wikimedia Commons（逐檔授權檢查）→
Python → 驗證 → GitHub commit → 原 Cloudflare Pages 網站自動建置。

- 每天日本時間 03:23（UTC 前一日 18:23）；GitHub 排程可能延遲。
- 每次預設最多 10 個新車系，每車系最多 4 張照片；手動可設 1–20。
- 每次掃描最多 60 個候選車系；每個候選只找 Wikidata P18 或 Commons
  structured depicts 指向該車系的圖檔，來源不足則略過；非 10 款保證。
- 只接受明確 CC BY/CC BY-SA 2.0、2.5、3.0、4.0 或 CC0、作者可識別、
  可用 HTTPS 原圖與授權頁、無明顯限制的 JPEG/PNG/WebP。800px 縮圖保留於
  assets/auto/，詳細資料顯示作者、原始檔案頁、授權及縮放資訊。
- 比對英文名稱、Wikidata QID、Commons SHA、下載檔 SHA256，拒絕精確重複；
  不是視覺相似度辨識，仍可能存在同車不同名稱、裁切或同場照片。
- 不猜測世代、配置、照片年份；只在來源有唯一明確上市日期時記錄上市年份。
  以檔名明確文字粗分類 Interior / Exterior / Dashboard / Steering wheel /
  Door panel / Center console / Seats，未確認者不強行分類。
- 現版以新增車系為主，尚未實現既有車系的持續補圖、所有世代和車型版本的自動補足、
  供應商技術、CMF 視覺 AI 辨識或自動修復歷史失效圖。
- 自動新增素材上限：3,000 張或 150 MB（較先達者）。單圖下載上限 650 KB。
  不購買 API、不需要付費 AI、不需要自行架伺服器。公開 GitHub repo 標準 runner 免費；
  Cloudflare 仍須遵守免費方案額度。未來擴大規模前請評估 repo 容量及網站性能。
- 不含私人憑證、API key 或額外金鑰。排程使用 GitHub 內建短效 GITHUB_TOKEN。
- V12 圖片不是此次授權驗證的範圍。公開網站原有照片仍應確認發布及商業使用權。
  Commons 授權與分類基於來源提供的 metadata，非法律擔保；人工發現問題應移除並停用
  workflow 直到修復，避免重匯。不得把第三方素材宣告成自己所有。

## 2. Windows 安裝（使用你已安裝的 GitHub Desktop）

1. 打開 GitHub Desktop，確認 Current repository: CJ-Benchmark、branch: main。
   按 Fetch origin，如顯示 Pull origin 則先 Pull。確認沒有自己尚未提交的修改。
2. Repository → Show in Explorer，打開本機 CJ-Benchmark 資料夾。
   **先把這個資料夾完整複製到其他位置作備份**（不要將備份放入 repo）。
3. 將 V13 ZIP 解壓到另外一個資料夾。複製解壓後的所有檔案及資料夾到
   CJ-Benchmark 根目錄，有同名檔案選取取代。不要覆蓋或刪除 .git 資料夾。
   必須包含 .github/workflows/cj-grow.yml、automation、auto-data.js、
   assets/auto/.gitkeep。若看不到資料夾，Explorer → 檢視 → 顯示 → 隱藏的項目。
   正確路徑：CJ-Benchmark/index.html；不是 CJ-Benchmark/V13/index.html。
4. 回到 GitHub Desktop，在 Changes 核對變更。原有素材大量不應被刪除。
   Summary 輸入 CJ Benchmark V13 - self-growing database。
5. 按 Commit to main，接著 Push origin。
   注意：Push 到 main 會觸發 Cloudflare 發布；若希望先測試再發正式站，可先從
   Branch → New branch 建立 v13-preview，將檔案放在該 branch，等待 Cloudflare
   Preview deployment，確認後再合併到 main。自動蒐集只在 main 執行。
6. 打開 Cloudflare Pages 原有 cj-benchmark 專案 → Deployments，確認新 commit
   顯示 Success。網址與原本相同。保留 V12 備份。

## 3. 第一次啟動與實測

1. 前往 https://github.com/CJChieh/CJ-Benchmark → Actions。
   如提示啟用 workflows，選擇啟用。找到 CJ Benchmark - grow database。
2. Run workflow → main。第一次維持 preview 勾選，limit=3，Run workflow。
   這次會真實查詢 Wikimedia 並驗證圖片，但不保留檔案、不 git commit。
3. 打開這一筆執行紀錄 → Discover and import，查看新增多少車系與照片。
   若綠色打勾但新增 0，代表這批候選無合格照片/重複；不代表故障。
   若 API 或授權 metadata 失敗，log 會顯示問題；請不要新增付費服務或填入憑證。
4. 預覽通過後再 Run workflow，這次**取消 preview 勾選**，limit=3。
   驗證後會自動 commit/push 至 main。查看 GitHub code/commit 和 Cloudflare
   Deployments 是否出現新 commit，確認網站新增車系可瀏覽，點入照片可見授權。
5. 若出現 Permission denied，檢查 Settings → Actions → General，
   repository 是否允許 GitHub Actions 及讀寫內容權限。若有分支保護，勿擅自
   關閉安全保護，可改由管理者審核或另行設計 PR 流程。
6. 以後無須手動 Run workflow，每天自動執行。公開 repo 60 天無活動可能停用
   排程，需重新啟用。免費服務/API 的限制可能改變。
   若 GitHub 已有機器人 commit 但 Cloudflare 沒部署，先檢查 production branch、
   automatic deployments 及 build watch paths；Cloudflare Deployments 可重試/手動
   部署最新 commit，切勿另購付費方案。

## 4. 需要暫停或復原時

- GitHub Actions → CJ Benchmark - grow database → 右上角 ⋯ → Disable workflow。
  已在執行中的工作可另按 Cancel workflow。
- 原本 V12 ZIP 或安裝前的備份仍有效。先停用 workflow，再從 GitHub Desktop History
  找到 V13 提交並 Revert（後續自動更新也要一起回復），commit/push。
  或把 V12 原檔復原，刪除 auto-data.js、automation、.github/workflows/cj-grow.yml
  和 assets/auto，commit/push。不要刪除 .git。Cloudflare 會重新部署原本網站。
- 個人資料為 browser localStorage；日常更新保留同一網域及鍵名，不會跨裝置同步。
- 若要移除有權利疑問的圖片，暫停 workflow，從 automation/state.json 移除照片，
  同時移除無照片的車系或更新 cover，刪除相應本地圖檔，再用 Python：
  `python -c "import sys,json;sys.path.insert(0,'automation');import collector as c;c.JS.write_text(c.render_state(json.loads(c.STATE.read_text())))"`
  `python automation/collector.py --validate`
  後 commit/push。移除公開 repo 歷史中曾發布的素材可能還需要額外清理 Git 歷史；
  如有疑問請尋求專業協助。未建立永久封鎖清單前不要重新啟動可能再次匯入的圖。

## 5. 測試紀錄及限制

本套件已完成離線測試（Python 5 項、Node JS 語法、資料模型驗證及渲染函式測試）。
測試資料為臨時合成 fixture，未寫入發布資料庫；初始自動新增資料為 0 筆。
實際 Wikimedia 端點在工作環境連線逾時，不能聲稱已完成真實資料擷取；
本地 Chromium 可執行檔缺少實際瀏覽器 binary，因此未完成瀏覽器視覺/互動測試。
請務必依第 3 節先做 Run workflow 的真實預覽，再驗證實際網站。
未修改使用者 GitHub、Cloudflare 或已上線網站。

API 與平台參考：
- https://www.wikidata.org/wiki/Wikidata:Data_access
- https://commons.wikimedia.org/wiki/Commons:Machine-readable_data
- https://commons.wikimedia.org/wiki/Commons:Structured_data/Get_involved/Finding_data
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- https://developers.cloudflare.com/pages/configuration/git-integration/
