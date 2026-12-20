# 環安衛航標 HSE Beacon

靜態網站，以 GitHub Pages 公開於自訂網域 https://hsebeacon.com/（`CNAME` 檔內容為 `hsebeacon.com`，請勿刪除；hsebeacon.tw 在 GoDaddy 以 301 轉址到 hsebeacon.com，舊網址 rockfear.github.io/hsebeacon/ 由 GitHub 自動轉址）。頁面中的 canonical、og:url、og:image、JSON-LD、`sitemap.xml` 與 `robots.txt` 都寫成這個網址。

預定正式網域為 `hsebeacon.tw`，尚未設定。接上網域時：加回 `CNAME`（內容為 `hsebeacon.tw`），把上述網址全部改成 `https://hsebeacon.tw/`，並更新 Portaly 贊助頁感謝文字裡的連結。

推送到 main 的變更會在一兩分鐘內直接上線。

## 檔案

- `index.html`：首頁（刊頭、3D 航標海域、各欄目、關於本站）
- `issue-NN.html`：各期週報
- `article-NN.html`：獨立專文（新專文要同步更新首頁「風險管理實戰」卡片、`beacon3d.js` 的專文浮標、相關週報的延伸閱讀連結與 `sitemap.xml`）
- `beacon3d.js`：首頁 3D 海域與浮標資料（`NODES` 陣列）
- `style.css`：全站樣式
- `sitemap.xml`、`robots.txt`、`og.png`、`.nojekyll`

## 每週新增一期

1. 以最新一期的 `issue-NN.html` 為範本建立新檔，內文照週報原文，保留原始連結。
2. 上一期的頁首與頁尾加上通往新一期的連結。
3. `index.html`：更新「最新週報」、期數清單最上方加新一期、海域面板的預設內容。
4. `beacon3d.js` 的 `NODES`：
   - 環安衛趨勢（`ch: 't'`）：換成最新一期的五地動向與重大事故追蹤，每個國家一個浮標，`short` 只寫國家名（例如「台灣」「比利時」），同一地區有兩國就拆成兩個浮標。不放期數浮標。
   - 風險管理實戰（`ch: 'p'`）：每篇專文、每個案例一個浮標，`short` 只寫該篇的核心管理關鍵字，2–5 字（例如「控制層級」「有效性驗證」「局部排氣」），不用數字或地名。新一期的三個案例加在專文之後，最舊一期的案例移除，維持約 10 個。
   - `index.html` 海域面板的預設內容要和 `NODES` 第一筆一致。
5. `sitemap.xml` 加入新頁並更新首頁的 `lastmod`。

## 寫作原則

- 作者的專文保留原文語氣，只修錯字與事實。
- 專文全系列的作者自稱一律用「我」（英文 I／my），不用編輯部的「我們」；指管理者與讀者共同處境的「我們」（例如「我們很容易把…」）照常使用。
- 專文主視覺放在 `assets/article-NN-hero.png`（1200×630，SVG 原檔同名），放在文章標頭之後，並同時作為該篇與英文版的 `og:image`。圖上放主標題與副標題，分享時就看得到；英文版另做一張 `article-NN-hero-en.png`。
- 每則標示來源類型：官方來源、作者分析、待驗證問題（調查中）。
- 事件日期、公告日期與資料截止日分開寫。

## 分享列

每期週報與每篇專文的開頭（週報在 `.issue-meta` 之後、專文在文章 `<header>` 之後，`class="share share-top"`）與結尾（週報在 `</main>` 前、專文在延伸閱讀 `nav.next` 前）各有一條 `<section class="share">` 分享列，並在 `</body>` 前載入 `share.js`。新增期數或專文時沿用範本即可，分享網址由 `share.js` 依當前頁面自動產生。按鈕圖示放在 `assets/`，取自 Facebook、LINE、Instagram 官方品牌素材的單色版，以 CSS 遮罩套用網站顏色。

## 動態圖示

首頁各區標題、最新週報標籤與分享列使用 Ultra Lab Motion Icons v0.3.1（MIT 授權，著作權 Ultra Lab，授權全文見 `vendor/ultralab-icons-LICENSE.txt`）。樣式在 `vendor/ul-icons.css`，每頁 `<head>` 都要載入；圖示以不含 `<style>` 的精簡 SVG 直接寫在 HTML 中。電腦上滑鼠移到該區才會播放，手機上慢速自動播放，系統開啟「減少動態效果」時保持靜止。

## 英文版

`en/` 資料夾放全站英文版，檔名與中文版一一對應（`en/index.html`、`en/issue-NN.html`、`en/article-NN.html`），共用上層的 `style.css`、`vendor/`、`assets/`、`share.js`、`beacon3d.js`（路徑寫成 `../`）。

- 每頁 `<head>` 都有三條 `<link rel="alternate" hreflang>`（zh-Hant-TW、en、x-default），頁首導覽最後一個連結是語言切換：中文頁 `EN` 指向 `en/同檔名`，英文頁 `中文` 指向 `../同檔名`。
- 英文頁 `<html lang="en">`，canonical 與 og:url 指向 `https://hsebeacon.com/en/…`。品牌顯示為「HSE Beacon」，旁邊以 `lang="zh-Hant-TW"` 保留「環安衛航標」。
- 3D 海域英文文字在 `en/beacon-en.js`（`window.BEACON_I18N`）：欄目名稱、來源標籤與浮標資料，順序、欄目與連結要和 `beacon3d.js` 的 `NODES` 一致；趨勢浮標標英文國名，實戰浮標標英文關鍵字（一兩個字）。
- 翻譯原則：週報忠於原文、用平實英文；作者專文採意譯並保留語氣，頁首註明譯自中文原文並連回中文版。
- 新增一期時：同時建立 `en/issue-NN.html`、更新 `en/index.html`（最新週報、期數清單、海域面板預設內容）、`en/beacon-en.js`、上一期英文頁的導覽與頁尾，以及 `sitemap.xml` 的英文網址。

## 期數寫法

期數一律寫成兩位數：中文「第 04 期」、英文「Issue 04」，連結文字、首頁卡片、內文提及舊期數都一樣。

## 系統性行為安全專頁

- `behavior.html`／`en/behavior.html` 是第三支柱「系統性行為安全 Systemic Behavioral Safety（SBS）」的研究專頁，全站導覽第三項連到這裡，首頁 `#research` 只放摘要與入口。
- SBS 是本站倡議中的整合性框架：頁面與文章都要保留「研究中框架、尚未完成實證驗證」的定位，不宣稱已獲國際認證或比既有理論更先進。
- 核心觀點專文放 `sbs-NN.html`／`en/sbs-NN.html`（不編入週報期數），第一篇 `sbs-01.html`「當 BBS 只觀察員工，誰來觀察系統？」已於 2026.12.02 發布。新的核心觀點要同步更新專頁開頭按鈕與閱讀路線、首頁研究區、3D 研究頻道與 sitemap。
- 新增屬於行為安全的專文時，更新專頁的「閱讀路線」，若對應實踐閉環的某一階段，也在該步驟下加「延伸」連結；規劃中的八個專題發布後改成連結。
- 英文版沿用站內英式拼寫，但專有名詞與標語保留原文：Systemic Behavioral Safety、Behavior-Based Safety、Interlocking Behavioral Contingencies、"Beyond changing behavior, redesign the systems that shape it."

- 專頁 `#lab` 區塊是「SBS Lab｜研究與實踐系列」：規劃中的進階研究專題（目前標示「籌備中」）。網站上暫時不提「付費」或「免費／付費」的對比字眼。每個 Lab 專題延伸自一篇免費專文，列出研究內容與實踐工具；對應專文結尾用 `.next-topic` 導向 `behavior.html#lab`。
- 專文內的知識圖用 `<figure class="model wide">` 內嵌 SVG（中英文各一份，顏色用 CSS 變數，手機寬度可橫向捲動）；figcaption 第一行 `<b>` 寫「知識圖 N｜圖名」，下方說明這是概念架構、不是特定機構的標準。「系統性風險治理的面向」圖用 `<figure class="pillars5-fig six" id="fig-six-dimensions">`（目前六格：Design、Verify、Assure、Sense、Respond、Fit），不寫篇序；第 05、06 篇專文都放同一張圖，只差「本文」標在哪一格。新增專文並增加一個面向時，要同步更新所有放這張圖的專文，讓全站一致。

## 版權宣告

- 每一頁的 `<footer class="site-foot">` 內，分享列與期數連結那一行（`.bar`）之後，都要有 `<div class="wrap copyright">` 版權宣告：採用 CC BY-NC-ND 4.0（創用 CC 姓名標示－非商業性－禁止改作）：允許非商業轉載，須註明「環安衛航標 HSE Beacon」、附原文連結且不得修改；商業使用須先取得授權；引用的官方資料與第三方內容依原始來源規定。中文頁連到授權條款的繁體中文頁，英文頁連到英文頁。新增期數或專文時，從範本複製頁尾即可保留，不要刪除。

## Podcast 頁面

- `podcast.html`／`en/podcast.html` 是 Podcast 節目《Safety Moment｜從工作現場到日常生活的系統設計》的頁面，主導覽列（首頁、專文、專頁）都有「Podcast」連結，首頁有 `#podcast` 區塊。
- 收聽連結：Apple Podcasts 節目頁 `https://podcasts.apple.com/tw/podcast/id6847943893`、SoundOn `https://player.soundon.fm/p/58ec469f-1bbe-494b-8e6a-462fadc6b59d`。
- 新一集上架時：更新「最新一集」的集數、日期、長度、摘要、Apple 單集連結與播放器 `embed.podcasts.apple.com` 網址；在「節目與專文」清單把該集標為「已上架」；首頁封面下方的「最新一集」文字一併更新。每集對應一篇專文，對應的專文要同步加上 Podcast 連結：分享列（`.share-top`）之後放 `<aside class="pod-callout">`，資料來源（`.sources`）之前放 `<section class="pod-section" id="listen">` 與 Apple 播放器（參考 `article-01.html`）。
- 封面圖：`assets/podcast-cover.jpg`（1200）、`assets/podcast-cover-600.jpg`。

## 對外連結

- 所有指向站外的連結（官方來源、Portaly 贊助、分享按鈕、文獻連結等）一律加 `target="_blank" rel="noopener"`，在新分頁開啟；站內連結（相對路徑或 `hsebeacon.com`）維持原分頁。
- 例外：文章內文中引用其他專文或專頁的連結（例如「呼應第一篇文章」），要直接寫出該篇標題（中文用〈標題〉，英文用 “Title”），不寫「第一篇」「第二篇」「前一篇」這類序數或先後順序，改用「《環安衛航標》的文章〈標題〉」「我的文章〈標題〉」；英文寫 HSE Beacon's essay “Title” 或 my essay “Title”，不寫 first / second / previous essay，超連結放在標題上，並加 `target="_blank" rel="noopener"` 開新分頁，讓讀者不會離開目前正在讀的文章。導覽列、延伸閱讀、上一篇／下一篇等連結仍在原分頁開啟。
- 每週新增一期或新專文時，推送前用下列指令檢查，結果應為 0：
  `python3 -c "import re,glob;print(sum(1 for f in glob.glob('*.html')+glob.glob('en/*.html') for m in re.finditer(r'<a\s[^>]*href=\"(https?://[^\"]+)\"[^>]*>',open(f).read()) if 'hsebeacon.com' not in m.group(1) and 'target=\"_blank\"' not in m.group(0)))"`
