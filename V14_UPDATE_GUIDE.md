# CJ Benchmark V14：資料庫收集修復更新

## 安裝（不覆蓋網站）
1. 打開 GitHub Desktop，選 CJ-Benchmark / main，按 Pull origin，如果有本機未提交修改先備份。
2. 按 Show in Explorer。把解壓後的 `automation` 和 `.github` 兩個資料夾合併到專案根目錄，確認只替換下面兩個程式檔，加入一個測試檔：
   - automation/collector.py
   - .github/workflows/cj-grow.yml
   - automation/test_v14.py（新增）
3. 不替換 auto-data.js、automation/state.json、assets、網站其他檔案。不要刪除其他既有 workflow。
4. 回 GitHub Desktop，確認只有上述三個檔案變更，Commit to main，然後 Push origin。
5. GitHub → Actions → CJ Benchmark - grow database → Run workflow。選 main，Preview only 保持勾選，limit=10，mode=single，執行。預覽不會寫入資料庫。
6. 預覽成功且紀錄有 Added 非零後，再 Run workflow，取消勾選 Preview only，limit=10，mode=single。首批優先處理一個全新車系，之後夜間排程會繼續。若沒有可用種子車型則回到原來的 Wikidata 自動發現。
7. 打開 Actions 最新執行的 Summary，檢查 New vehicle families、new photos。推送有新增資料後，再等 Cloudflare Pages 部署完成、重新整理網站。
8. Cloudflare Worker 原樣保留：日本時間 19:00（0 10 * * * UTC）、00:00（0 15 * * * UTC）；afternoon 一小時、night 三小時。這次不新增 GitHub 自己的 schedule，避免兩套排程重複執行。

## 改善
- 尊重 maxlag=5 與 Retry-After，最長四次 API 嘗試；批次失敗後再等待，排程時段內重試。保留已驗證及已提交的批次。
- 先跑已核對車型清單，透過 Commons 精確車型分類尋找圖片，不需要向 Wikidata 查詢車型 metadata。每個種子車系首次最多 8 張，優先內裝。若無法新增，回到 Wikidata 自動發現。
- 內裝標籤增加 HMI、頂棚、氛圍燈、CMF；只對有明確檔名證據的圖片分類。保留原先圖片授權核對、checksum、重複檢測、150MB 及 3000 張總上限。
- 讀取目前 repository 的 state，不帶入舊版資料。成功後驗證、提交；執行沒有新增時 Summary 顯示 0，全部批次都失敗時 workflow 變紅。
- 年份、世代、配置未確認時保留 Unspecified / Unassigned，不推測。
- 種子清單：Xiaomi SU7、Kia EV9、Lotus Eletre、Toyota Crown Sport、Hyundai Ioniq 5、BMW iX、Honda e、NIO ET5、BYD Seal。已存在的車型不重複添加。

## 其他優先參考圖庫入口（外連索引）
- [NetCarShow: BMW iX](https://www.netcarshow.com/bmw/2022-ix/)
- [汽車之家：小米 SU7](https://car.m.autohome.com.cn/pic/series/6962.html)
- [汽車之家：蔚來 ET5 內裝](https://www.autohome.com.cn/cars/imglist-x-x-6453-x-10-x-x-x-x-1.html)
- [Lotus 官方 Eletre press](https://www.lotuscars.com/en/press/models/eletre?channel=app)

這些是供設計研究使用的外連索引；本版自動下載只處理通過 Commons 授權及來源驗證的照片，並沒有從其他站點批量下載。官圖來源的獨立匯入器及不同年份/世代/trim 自動配對屬於後續擴充，不在這次修復範圍。

## 驗證與限制
使用保留在工作區的 V13 基礎網站做離線測試；現有 GitHub 最新版 collector/workflow 未能直接讀取。安裝前先 Pull，檢查三個變更檔案。新測試涵蓋 API maxlag 重試、持續延遲、內裝分類、獨立種子收集、預覽不寫入及重複排除。實際連線需由 GitHub Actions 的預覽和正式收集驗證；若 Commons 與 Wikidata 同時不可用，仍可能沒有新增。
