# CubeLingua 內容資料架構與交接文件

> 本文件定義 CubeLingua 單字主庫、詞根關卡、實景互動場景及前端架構規範，確保後續內容擴充與「小豬」介面／上架優化可無痛接手。

## 1. 單字主庫格式 (`src/data/packs/pack-*.json` & `src/data/vocabBank.ts`)

每個主題檔為 JSON 陣列，單筆採用精簡 tuple（減少瀏覽器初次下載體積）：

```ts
type RawVocabTuple = [
  word: string,        // 英文原形 (headword，全庫唯一去重)
  pos: string,         // 詞性，如 n. / v. / adj.
  zh: string,          // 繁體中文釋義（含多義以分號隔開）
  exampleEn: string,   // 符合考試或生活場景之英文例句
  exampleZh: string,   // 例句繁中翻譯
  rootTag?: string,    // 可選：詞根字族標記（如有才填）
  partsStr?: string    // 可選：字首詞根拆解 "ex:向外|port:搬運"
];
```

經 `vocabBank.ts` 讀入時會統一補齊為 `VocabEntry`：
- **`exams`**: `'shared' | 'toeic' | 'ielts'`（雙考共用 / TOEIC 多益 / IELTS 雅思，不再與難易度混用）
- **`difficulty`**: `1 | 2 | 3 | 4 | 5`（對齊 L1 入門 A2 → L5 挑戰 C1，多益與雅思兩條路徑皆保有完整階梯）
- **`category`**: `'roots' | 'daily' | 'business' | 'travel' | 'tech' | 'ielts'`

## 2. 三種學習模式對應規則

1. **單字圖鑑＋難度測驗 (`WordBankView.tsx`)**：收錄全庫 **2,786 個唯一詞彙**＋使用者免費匯入的自訂單字；支援依 `主題` × `考試路徑` × `L1–L5 難度` 篩選與抽題。
2. **詞根幾何闖關 (`src/data/rootAffixLessons.json` + `RootQuiz.tsx`)**：收錄 **46 關、271 張**具明確詞根家族與 `parts` 結構的單字；搭配 `RootMotionGraphic` 幾何動畫與預錄 MP3。未達星等門檻時僅允許「預覽試玩（0 ⭐ / 0 🪙）」。
3. **實景互動點讀 (`src/data/sceneLessons.json`)**：收錄 **14 大實景、131 個**具體可視物件；所有 131 個實景單字均已併入主字庫並同步例句。

## 3. 素材命名與音訊策略

- 實景組件：`src/components/{SceneName}Artwork.tsx`（未來可替換或擴充至 24 場景）。
- 語音 MP3：`public/audio/root-{id}-word.mp3` / `scene-{id}-word.mp3`（目前 804 個檔案），圖鑑單字則維持 Web Speech API 即時合成，避免靜態檔數量超過 Cloudflare Pages 上限（20,000 檔）。
- 圖示精靈：`scripts/sync-vocab-emojis.mjs` 將所有字庫對映至 `src/data/vocabPictures.json` 與單一精靈檔 `src/data/emojiSprites.json`。

## 4. `localStorage` 資料遷移與相容性

`gameState.ts` 已設定 `schemaVersion: 2` 與向下相容讀取（舊玩家的金幣、星星、`stageRecords`、造型解鎖、FSRS 紀錄 `ems_fsrs_cards_v1` 全數無損保留）。新增之本地儲存鍵值：
- `cubelingua_study_calendar_v1`：每日學習紀錄與每月 2 次連續凍結護盾
- `cubelingua_custom_words_v1`：自訂單字清單
- `cubelingua_exam_path` / `cubelingua_listening` / `cubelingua_bgm` / `cubelingua_guide_seen`

## 5. 現況統計與後續清單

完整去重數字、各主題與級別筆數、以及距離 Phase 1（5,000 字）與 24 情境之缺口，請見專案根目錄 **`content-manifest.json`**。
