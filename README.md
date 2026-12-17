# 《未歸》短片故事互動網站

可直接部署到 GitHub Pages 的靜態網站，內容依《未歸》短片故事大綱整理，視覺以提供的海報為基礎：深墨綠、米白、橄欖綠與芥末金，搭配幾何線條和照片拼貼。

## 功能

- 影片播放區
- 使用提供海報的主視覺與海報互動展示
- 《未歸》角色／事件／地點 SVG 關係圖
- 依故事時間順序完成的互動小遊戲
- 手機版響應式版面

## 本機預覽

直接雙擊 `index.html` 即可預覽；或在此資料夾執行：

```bash
python3 -m http.server 8000
```

再開啟 <http://localhost:8000>。

## 放到 GitHub Pages

1. 在 GitHub 建立 repository。
2. 將本資料夾內的 `index.html`、`style.css`、`app.js` 與 `assets/` 上傳到 repository 根目錄。
3. 到 **Settings → Pages**，Source 選 **Deploy from a branch**。
4. Branch 選 `main`、資料夾選 `/ (root)`，按 **Save**。

## 替換素材

- 影片：把 MP4 放入 `assets/`，修改 `index.html` 的 `<source src="...">`。
- 海報：目前使用 `assets/未歸海報.png`（由提供的 PDF 渲染），並保留原始 `assets/未歸.pdf`。
- 影片：目前使用 `assets/未歸.mp4`。
- 關係圖：修改 `index.html` 中 `.relation-map` 的節點與連線。
- 遊戲：修改 `app.js` 中 `updateGame()` 的完成訊息。
