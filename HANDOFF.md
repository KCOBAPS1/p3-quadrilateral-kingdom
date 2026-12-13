# 四邊形王國（三年級動態版）｜專案交接文件（HANDOFF）

## 1. 正式線上連結與數據試算表
- **Vercel 正式網址（iPadOS Safari / 課堂投影適用）**：https://p3-quadrilateral-kingdom.vercel.app/
- **GitHub 儲存庫**：https://github.com/KCOBAPS1/p3-quadrilateral-kingdom
- **學生數據 Google 試算表（表單 2）**：https://docs.google.com/spreadsheets/d/19xFszIvuTcH8JefYT_sVbMHIcm3WmUcYV6X-A7sKHHU/edit
- **Apps Script 自動寫入端點（掛接於 Vercel `/api/submit.js`）**：`https://script.google.com/macros/s/AKfycbx3LOEZrZl699hRhyyAJU30SjAABMwUtXpThpNPk2eOrv1OWm4U9pxLCTFwYgsPy40i/exec`

## 2. 最新 v1.2 優化項目（已完成）
- [x] **修正藍圖連線與數格提示重疊**：12 關藍圖只繪製真實外框邊（絕不畫出誤導性對角線），並將流動數格箭頭固定放置於圖形外側，不遮擋目標格點。
- [x] **純白底紙＋黑色網線／黑點**：鎖定畫布永遠為白底黑線（格仔紙）與白底黑點（釘點紙），深色模式下亦維持試卷／工作紙視覺標準。
- [x] **強制輪流切換底紙**：藍圖 1–12 關自動單數關「格仔紙」、雙數關「釘點紙」；自由鍛造每次成功後亦自動輪流切換。
- [x] **大幅放大畫布與戰鬥卡牌**：畫布放大至 `viewBox 380×380`（最高 `410×410px`）、戰鬥手牌放大至 `104×148px`、鍛造獎勵卡與 GIF 同步放大。
- [x] **Google Sheet 數據提交**：內建學生資料欄（班別、學號、姓名）與一鍵上傳至 Google 試算表功能（支援 Apps Script Web App 網址或 `?sheetUrl=` 分享參數）。

## 3. 啟用 Google 試算表一鍵自動寫入（老師 30 秒設定）
1. 開啟 [三年級《四邊形王國》學生學習數據紀錄表](https://docs.google.com/spreadsheets/d/14TL-EGN1-UOQelRA6CkzulbUXdAS2QIlgsl69HkuTYk/edit)。
2. 點選頂部選單：**擴充功能 → Apps Script**，貼上以下程式碼並儲存：
```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("學生紀錄");
  var d = JSON.parse(e.postData.contents);
  sheet.appendRow([
    d.timestamp || new Date().toLocaleString("zh-HK"),
    d.cls, d.no, d.name, d.blueprints, d.slantedCrafted,
    d.totalCrafted, d.clearedLevels, d.quizCorrect, d.quizAnswered, d.accuracy
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```
3. 點擊右上角 **部署 → 新增部署作業 → 類型選「網頁應用程式」→ 存取權選「所有人」→ 部署**，複製產生的 `https://script.google.com/macros/s/.../exec` 網址。
4. 可貼入 `index.html` 的 `DEFAULT_SHEET_WEBAPP_URL`（或直接在遊戲網址後加上 `?sheetUrl=你的AppsScript網址` 分發給學生）即可全班自動寫入試算表！
