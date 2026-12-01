# English Motion Studio

用**同一份 JSON 資料源**同時驅動 **Remotion 1080×1920 直式短影音** 與 **互動式英語點讀 Web App**。

## 專案結構

- `src/data/types.ts` — 單字與情境熱區資料型別定義
- `src/data/rootAffixLessons.ts` — 詞根詞綴課程資料（`vert` 家族、`precede`）
- `src/data/sceneLessons.ts` — 便利商店實景圖解熱區與例句資料
- `src/components/RootMotionGraphic.tsx` — 詞根幾何角色動畫（由影格 `frame` 驅動）
- `src/components/ConvenienceStoreArtwork.tsx` — 便利商店向量插畫場景
- `src/remotion/RootAffixVideo.tsx` — 詞根短影音排版模板（1080×1920）
- `src/remotion/SceneTourVideo.tsx` — 實景運鏡導覽短影音模板（1080×1920）
- `src/app/App.tsx` — 互動式學習 Web App（內嵌 `@remotion/player`、點讀熱區、遮字測驗、`ts-fsrs` 間隔重複排程）

## 常用指令

```bash
# 1. 啟動互動式學習 App（含內建 Remotion 影片預覽）
npm run dev

# 2. 啟動 Remotion Studio 視覺化時間軸編輯器
npm run studio

# 3. 若有修改單字/例句，先重新生成英文配音 (.mp3)
npm run gen:audio

# 4. 批次輸出含配音的 1080x1920 直式短影音 (.mp4)
npm run render:vert     # 輸出 out/vert-series.mp4
npm run render:precede  # 輸出 out/precede.mp4
npm run render:scene    # 輸出 out/convenience-store.mp4
```

## 下一步擴充建議

1. **新增單字／情境**：直接編輯 `src/data/rootAffixLessons.ts` 或 `src/data/sceneLessons.ts`，Web App 與 MP4 影片會同步更新。
2. **串接高品質離線語音**：搭配 GitHub 上的 `hexgrad/kokoro`（Kokoro-82M）預先產生 MP3，放入 `public/audio/` 並透過 Remotion `<Audio />` 合成進影片。
3. **批次自動化產片**：撰寫 Node.js 腳本讀取單字清單，調用 `@remotion/renderer` 的 `renderMedia()` 一次產出整套短影音。
