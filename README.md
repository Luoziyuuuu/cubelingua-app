# CubeLingua｜方塊英語研究所

用**同一份 JSON 資料源**同時驅動 **公開學習網頁 App（詞根考題測驗＋情境互動點讀）** 與 **後端 Remotion 1080×1920 直式短影音產線**。

## 專案結構

- `src/data/rootAffixLessons.json` — 詞根與前綴課程資料（`vert`、`cede`、`ex-`、`sub-`、`trans-`），**新增詞根改這支**
- `src/data/sceneLessons.json` — 生活情境熱區資料（便利店、藥店、機場），**新增情境改這支**
- `src/app/RootQuiz.tsx` — 詞根考題測驗（看詞選義 / 例句填空 / 聽音辨字 + `ts-fsrs` 複習）
- `src/app/App.tsx` — 公開學習 Web App（詞根考題測驗＋情境互動點讀）
- `src/components/HeadphoneCube.tsx` — 原創「戴耳機圓角小方塊」品牌主角
- `src/components/RootMotionGraphic.tsx` — 8 種詞根幾何動畫模板
- `src/components/ConvenienceStoreArtwork.tsx` / `PharmacyArtwork.tsx` / `AirportArtwork.tsx` — 場景向量插畫
- `src/remotion/RootAffixVideo.tsx` / `SceneTourVideo.tsx` / `ChannelAvatar.tsx` — 短影音與頻道頭貼模板
- `scripts/generate-audio.mjs` — 自動生成全部單字與例句的英文配音 MP3
- `scripts/generate-sfx.mjs` — 生成背景輕音樂與轉場音效 WAV
- `scripts/render-all.mjs` — 批次輸出全部課程 MP4 到 `out/`

## 常用指令

```bash
# 1. 啟動本地網頁預覽（含詞根考題與情境點讀）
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

## 已完成並超越原本的 3 項擴充

1. **新增單字／情境**：改為更直覺的純資料檔 `src/data/rootAffixLessons.json` 與 `src/data/sceneLessons.json`，`RootQuiz`、情境點讀與 Remotion Studio 會自動同步出現新題庫。
2. **自動語音與音效**：已透過 `scripts/generate-audio.mjs`（`msedge-tts`）與 `scripts/generate-sfx.mjs` 自動產出 98 個 MP3 語音＋輕音樂＋音效並掛進 `<Audio />`（未來若有商業離線需求，也可把生音腳本換成 `hexgrad/kokoro`）。
3. **批次自動化產片**：已內建 `scripts/render-all.mjs`（`npm run render:all`），一鍵將所有詞根與情境課程批次輸出為 1080×1920 MP4。
