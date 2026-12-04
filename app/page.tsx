export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#"><span className="brand-mark" /><span><span className="brand-name">EDWARD LIN</span><span className="brand-sub mono" style={{display:"block"}}>林哲宇 / ARCH·DEV</span></span></a>
          <nav className="nav mono"><a className="active" href="#about">01. Profile</a><a href="#focus">02. Focus</a><a href="#works">03. Works ↗</a><a href="#writing">04. Writing ↗</a><a href="#contact">05. Contact</a></nav>
          <div className="header-actions"><span className="timezone mono"><i className="timezone-dot" />Taipei (UTC+8)</span><a className="contact-button mono" href="#contact">聯絡我 ↗</a></div>
        </div>
      </header>
      <main className="container">
        <section className="hero">
          <div className="status-row"><div className="status-pill mono"><i className="status-dot" /><strong>Staff Frontend Engineer &amp; Product Designer</strong><span className="secondary">| 接受具挑戰性的諮詢與架構專案</span></div><span className="status-location mono">Taipei / Remote Ready</span></div>
          <h1>嗨，我是 <em>Edward Lin</em>。</h1>
          <p className="hero-subtitle">專注於打造兼具<strong>工程嚴謹度</strong>與<strong>當代版面美感</strong>的現代 Web 產品與數位工具。</p>
          <p className="manifesto">擁有 7 年以上大型前端系統設計、設計系統構建與人機互動研發經驗。我相信頂級的軟體體驗誕生於結構化邏輯與感官敏銳度的交界處：在微秒級的渲染效能、清晰的型別系統與極致克制的瑞士網格之間，持續找尋形式與功能的平衡。</p>
          <div className="metrics">
            <div className="metric"><div className="metric-top mono"><span>Experience</span><span>01</span></div><div className="metric-value">7+ <small>YEARS</small></div><p>分散式架構與產品工程</p></div>
            <div className="metric"><div className="metric-top mono"><span>Systems</span><span>02</span></div><div className="metric-value">100K+ <small>MAU</small></div><p>服務過的高併發應用與工具</p></div>
            <div className="metric"><div className="metric-top mono"><span>Philosophy</span><span>03</span></div><div className="metric-value">Swiss / Clean</div><p>理性網格與字體排印</p></div>
            <div className="metric"><div className="metric-top mono"><span>Status</span><span>04</span></div><div className="metric-value">Available</div><p>諮詢 · 全端顧問 · 演講</p></div>
          </div>
          <div className="actions"><a className="button primary mono" href="#works">檢視精選專案 (Works) ↓</a><a className="button secondary mono" href="#about">資歷與思維 (Profile) →</a><a className="text-link mono" href="#contact">發送諮詢訊息 ↗</a></div>
        </section>

        <section className="section" id="about">
          <div className="section-heading"><div className="kicker mono">[ 01 / Profile &amp; Trajectory ]</div><div className="heading-row"><h2>關於我 / 背景脈絡</h2><span className="heading-meta mono">Taipei, Taiwan · Distributed Web Systems</span></div><p className="intro">結合軟體架構實踐與瑞士國際主義版面哲學，深信少即是多（Weniger, aber besser），專注解決複雜資訊系統中的認知負荷問題。</p></div>
          <div className="narrative"><p>我是 Edward（林哲宇）。在過去的七年間，我曾擔任初創團隊的首位架構工程師、中型產品團隊的 Staff 前端負責人，並持續獨立維護多個設計工具與開源生態組件。我擅長將混沌的業務需求提煉為清爽、可延伸的元件抽象，同時確保終端使用者獲得極致輕快（Snappy）且具無障礙標準的互動體驗。</p><p>在純工程之外，我對字體排印（Typography）、排版節奏與微交互動畫抱有極大熱忱。我認為優秀的數位產品不應依賴浮誇的裝飾，而是透過層次分明的資訊排版、精準的留白與清晰的語義標記，讓軟體如同精密瑞士腕錶般自然運作。</p></div>
          <div className="quote-grid"><div className="quote"><strong className="mono">Engineering Creed // 信條</strong><p>「架構的優雅不在於引入了多少抽象層，而在於能否以最直覺的資料流動與清晰的邊界，經受住時間與規模的考驗。」</p></div><div className="facts mono"><div><span>LOC:</span><span>Taipei, Taiwan</span></div><div><span>Specialty:</span><span>Design Systems &amp; Web</span></div><div><span>Degree:</span><span>CS &amp; HCI</span></div></div></div>
          <div className="career-head mono"><span>Career Chronology // 職涯履歷</span><span>2018 — 2026 Present</span></div>
          <div className="timeline">
            <article className="job"><div className="job-head"><h3>Staff Frontend Architect / Principal Designer</h3><span className="job-date mono">2023.03 — Present</span></div><div className="job-company mono">Studio Prism · Distributed Web Systems</div><p>主導企業級設計系統與微前端架構重構，統一跨 4 個產品線的 120+ 個核心組件。主導效能最佳化，將關鍵路徑的 LCP 降低 42%，並引入嚴格的型別推導與可存取性（WCAG AAA）標準。</p><div className="tags"><span className="tag mono">Next.js 15</span><span className="tag mono">Turborepo</span><span className="tag mono">Design Tokens</span><span className="tag mono">Radix UI</span></div></article>
            <article className="job"><div className="job-head"><h3>Senior Product Engineer</h3><span className="job-date mono">2021.01 — 2023.02</span></div><div className="job-company mono">Forma Technologies · Cloud Workspace Platform</div><p>負責雲端協同畫布的前端引擎核心開發，使用 Canvas 與 WebGL 解決百萬級節點平移縮放時的渲染瓶頸。與跨國團隊密切配合，完成從 Figma 設計到生產環境的高精度還原。</p><div className="tags"><span className="tag mono">TypeScript</span><span className="tag mono">WebGL / Pixi.js</span><span className="tag mono">Web Workers</span><span className="tag mono">Zustand</span></div></article>
            <article className="job"><div className="job-head"><h3>Frontend &amp; UI Systems Developer</h3><span className="job-date mono">2018.07 — 2020.12</span></div><div className="job-company mono">Nexus Interactive Lab</div><p>專注於互動式數據可視化產品與文化機構品牌網站開發。建立模組化 CSS/SVG 規範，並獲得多次 Awwwards Site of the Day 提名。</p><div className="tags"><span className="tag mono">React</span><span className="tag mono">D3.js</span><span className="tag mono">CSS Grid</span></div></article>
          </div>
        </section>

        <section className="section" id="focus">
          <div className="section-heading"><div className="kicker mono">[ 02 / Expertise &amp; Disciplines ]</div><div className="heading-row"><h2>FOCUS / 專注方向</h2><span className="heading-meta mono">4 條並行的探索支線 · 系統健壯性與介面感官</span></div></div>
          <div className="pillars">
            <article className="pillar"><div className="pillar-head"><div className="pillar-title"><span className="pillar-num mono">01 //</span><h3>Front-end Architecture</h3></div><span className="pillar-label mono">Engineering &amp; Scale</span></div><p>建構具備高可維護性、嚴格型別安全與卓越執行時效能的大型前端架構。專注於現代單元化組件模型、狀態管理流向精簡化、SSR/SSG 快取策略以及 Monorepo 工程管線自動化。</p><div className="tags"><span className="tag mono">Next.js / React 19</span><span className="tag mono">TypeScript Strict</span><span className="tag mono">Turborepo / Vite</span><span className="tag mono">Zustand / TanStack</span></div></article>
            <article className="pillar"><div className="pillar-head"><div className="pillar-title"><span className="pillar-num mono">02 //</span><h3>Interface &amp; Interaction Design</h3></div><span className="pillar-label mono">Typography &amp; Tokens</span></div><p>深研瑞士國際主義平面設計與現代人機互動理論。以 Design Tokens 建構連接 Figma 與生產代碼的設計系統，雕琢 60fps 微互動與零死角無障礙體驗。</p><div className="tags"><span className="tag mono">Design Systems</span><span className="tag mono">Swiss Typography</span><span className="tag mono">Tailwind CSS</span><span className="tag mono">WCAG 2.2 AAA</span></div></article>
            <article className="pillar"><div className="pillar-head"><div className="pillar-title"><span className="pillar-num mono">03 //</span><h3>Continuous Learning &amp; Systems</h3></div><span className="pillar-label mono">Inquiry &amp; Reflection</span></div><p>維持對底層計算邏輯的探索與拆解習慣。從編譯器語法樹、瀏覽器渲染流水線，到跨領域的認知心理學與形式美學史，將系統抽象化思維注入日常開發決策。</p><div className="tags"><span className="tag mono">AST &amp; Code Modding</span><span className="tag mono">Browser Pipelines</span><span className="tag mono">Cognitive Science</span><span className="tag mono">Rust / WASM</span></div></article>
            <article className="pillar"><div className="pillar-head"><div className="pillar-title"><span className="pillar-num mono">04 //</span><h3>Creative Tools &amp; Engineering</h3></div><span className="pillar-label mono">Craftsmanship &amp; OSS</span></div><p>享受從零到一雕琢獨立產品的歷程。開發讓創作者更有效率的文字排版標本生成器、本地優先 Markdown 引擎與輕量級開發者 CLI。</p><div className="tags"><span className="tag mono">Local-first Engines</span><span className="tag mono">Micro-SaaS</span><span className="tag mono">Open-Source Libraries</span><span className="tag mono">Developer Tooling</span></div></article>
          </div>
        </section>

        <section className="section" id="works">
          <div className="section-heading"><div className="kicker mono">[ 03 / Selected Works ]</div><div className="heading-row"><h2>WORKS / 精選成果</h2><span className="heading-meta mono">34+ Projects Active · Open Source &amp; Systems</span></div></div>
          <article className="work-card"><div className="work-card-top"><div><div className="mono" style={{color:"#777",fontSize:"10px"}}>Project 01 · Production · 2025</div><h3><a href="https://github.com/linn991119-netizen/new" target="_blank" rel="noreferrer">Typeflow Specimen — 動態字體標本與微排版工作站 ↗</a></h3></div><a className="mono" style={{fontSize:"9px",textDecoration:"underline"}} href="/projects/editorial-monolith">View Case ↗</a></div><p>專為介面設計師打造的瀏覽器端高精準度字體調校工具。支援 OpenType 功能切換、可變字重軸微調、雙語並排網格對齊以及即時 CSS 排版規範匯出。</p><div className="tags"><span className="tag mono">TypeScript</span><span className="tag mono">Canvas API</span><span className="tag mono">Web Font Loader</span></div></article>
          <article className="work-card"><div className="work-card-top"><div><div className="mono" style={{color:"#777",fontSize:"10px"}}>Project 02 · Open Source · 2024</div><h3>Aura Engine — 本地優先的極簡 Markdown 知識庫核心</h3></div></div><p>基於 IndexedDB 與 CRDT 的無服務端個人知識庫框架。支援純文字雙向連結、自訂瑞士風格排版樣式與極小容量快速冷啟動體驗。</p><div className="tags"><span className="tag mono">Yjs (CRDT)</span><span className="tag mono">IndexedDB</span><span className="tag mono">WASM-MD</span></div></article>
          <article className="work-card"><div className="work-card-top"><div><div className="mono" style={{color:"#777",fontSize:"10px"}}>Project 03 · Design System · 2024</div><h3><a href="/projects/editorial-monolith">Editorial Monolith Design System — 系統級樣式體系</a></h3></div><a className="mono" style={{fontSize:"9px",textDecoration:"underline"}} href="/projects/editorial-monolith">Documentation ↗</a></div><p>為工程導向產品研發的極簡出版物排版設計系統。包含精確的 1px 邊界標記、多層次等寬狀態欄與完全解耦的語意化色彩 Tokens。</p><div className="tags"><span className="tag mono">Style Dictionary</span><span className="tag mono">Storybook 8</span><span className="tag mono">WCAG Tested</span></div></article>
        </section>

        <section className="section" id="writing">
          <div className="section-heading"><div className="kicker mono">[ 04 / Essays &amp; Writing ]</div><div className="heading-row"><h2>SIGNALS / 思維片段</h2><span className="heading-meta mono">Essays &amp; Case Reviews · Architecture</span></div></div>
          <div className="article"><div className="article-row"><div><div className="mono" style={{color:"#777",fontSize:"9px"}}>2026.02 · Essay · 8 Min</div><h3>論瑞士網格系統在現代動態 Web 應用的解構與重生</h3></div><span className="mono" style={{fontSize:"9px",color:"#777"}}>Read Article ↗</span></div><p>探討在不同螢幕斷點與流動資料源的挑戰下，如何保留 Josef Müller-Brockmann 式的嚴謹網格美學。</p></div>
          <div className="article"><div className="article-row"><div><div className="mono" style={{color:"#777",fontSize:"9px"}}>2025.11 · Architecture · 12 Min</div><h3>微前端與無狀態設計系統：十萬級日活工具的架構覆盤</h3></div><span className="mono" style={{fontSize:"9px",color:"#777"}}>Read Article ↗</span></div><p>從組件邊界、跨產品一致性與效能量測，整理大型前端平台的實務演進經驗。</p></div>
        </section>
        <section className="section" id="contact"><div className="contact-row"><div><div className="kicker mono">[ 05 / Contact ]</div><h2>讓我們討論下一個<br />值得解決的問題。</h2></div><a className="button primary mono" href="mailto:hello@example.com">發送訊息 ↗</a></div></section>
      </main>
      <footer className="footer"><div className="container footer-inner"><span>© 2026 Edward Lin · All rights reserved</span><span className="mono">GitHub · LinkedIn · Email</span></div></footer>
    </>
  );
}
