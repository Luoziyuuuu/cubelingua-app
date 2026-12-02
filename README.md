# CubeLingua｜方塊英語研究所

用**同一份 JSON 資料源**同時驅動 **遊戲化英語學習網頁 App（詞根闖關測驗＋情境互動點讀）** 與 **後端 Remotion 1080×1920 直式短影音產線**。

## 專案結構

- `src/data/rootAffixLessons.json` — 詞根與前綴課程資料（`vert`、`cede`、`ex-`、`sub-`、`trans-`），**新增詞根改這支**
- `src/data/sceneLessons.json` — 生活情境熱區資料（便利店、藥店、機場），**新增情境改這支**
- `src/app/RootQuiz.tsx` — 詞根闖關遊戲（關卡星等、愛心、Combo 連擊、60 秒衝刺、詞根拼圖題 + `ts-fsrs` 到期複習）
- `src/app/CubeShopModal.tsx` — 方塊金幣與耳機小方塊造型屋
- `src/app/App.tsx` — 公開學習 Web App（詞根闖關測驗＋情境互動點讀）
- `src/config/media.ts` — 音檔路徑設定（支援透過 `VITE_AUDIO_BASE_URL` 外移至 Cloudflare R2）
- `src/components/HeadphoneCube.tsx` — 可換裝的「戴耳機圓角小方塊」品牌主角
- `src/remotion/` — 後端短影音模板與頻道頭貼生成器
- `scripts/generate-audio.mjs` / `generate-sfx.mjs` / `render-all.mjs` — 配音生成與批次出片腳本

## 常用指令

```bash
# 1. 啟動本地網頁預覽
npm run dev

# 2. 若有修改單字/例句，重新生成英文配音 (.mp3)
npm run gen:audio

# 3. 打包網頁成品 (dist/)
npm run build

# 4. 啟動 Remotion Studio 視覺化影片工作台
npm run studio

# 5. 一次輸出全部詞根與情境短影音到 out/
npm run render:all
```

## 商業擴充與部署建議（Cloudflare Pages + R2）

1. **商業免費託管（Cloudflare Pages）**：連結 GitHub 倉庫 `Luoziyuuuu/cubelingua-app`，Build command 填 `npm run build`，輸出目錄填 `dist`（專案已附 `public/_headers` 靜態快取設定）。
2. **大詞庫音檔外移（Cloudflare R2）**：當 `public/audio/` 成長到數百 MB 時，把音檔上傳至 R2 並設定環境變數 `VITE_AUDIO_BASE_URL=https://你的-r2-網域`，即可自動切換為雲端載入（見 `src/config/media.ts`）。
3. **批次自動化產片**：已內建 `scripts/render-all.mjs`（`npm run render:all`），一鍵將所有詞根與情境課程批次輸出為 1080×1920 MP4。
