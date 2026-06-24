import './style.css'

const app = document.querySelector('#app')

const state = {
  intro: {
    name: '',
    major: '',
    skills: '',
    project: '',
    experience: '',
    formal: '目前尚未生成正式版內容。',
    short: '目前尚未生成簡短版內容。',
    spoken: '目前尚未生成口語版內容。',
    comment: '完成資料輸入後，系統將依內容自動整理不同版本。'
  },
  career: {
    coding: 3,
    design: 3,
    comm: 3,
    handsOn: 3,
    type: '尚未完成分析。',
    reason: '請先調整各項傾向分數後再執行分析。',
    advice: '完成分析後，系統將提供相對應的補強建議。',
    joke: '目前先保留判讀，避免在資料不足時過度推論。'
  },
  project: {
    title: '',
    tech: '',
    goal: '',
    result: '',
    apply: '',
    resume: '尚未生成履歷版摘要。',
    report: '尚未生成報告版摘要。',
    speech: '尚未生成口語版摘要。',
    highlight: '尚未生成亮點版摘要。',
    comment: '待輸入完整專題資訊後，系統將自動整理對應文本。'
  }
}

const gameState = {
  size: 16,
  cell: 20,
  snake: [
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 }
  ],
  direction: 'right',
  nextDirection: 'right',
  food: { x: 11, y: 8 },
  score: 0,
  timer: null,
  over: false
}

const uiState = { gameOpen: false }
let keyBound = false

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function getLongestFocus(items) {
  return items.sort((a, b) => b.value.length - a.value.length)[0].key
}

function shell(content) {
  return `
    <div class="site-shell">
      <header class="topbar">
        <div class="topbar-inner">
          <button class="brand" data-route="#home">
            <span class="brand-badge">T</span>
            <span>Takai Career Lab</span>
          </button>
          <nav class="nav-links">
            <button data-route="#home">首頁</button>
            <button data-route="#intro">自我介紹生成器</button>
            <button data-route="#career">職涯方向評估器</button>
            <button data-route="#project">專題摘要整理器</button>
          </nav>
        </div>
      </header>

      ${content}

      <button class="easter-egg-btn" id="eggBtn" aria-label="開啟彩蛋">
        <span class="egg-ring"></span>
        <span class="egg-core">✦</span>
      </button>

      <div class="game-modal ${uiState.gameOpen ? 'show' : ''}" id="gameModal" ${uiState.gameOpen ? '' : 'hidden'}>
        <div class="game-backdrop" id="gameBackdrop"></div>
        <div class="game-dialog" role="dialog" aria-modal="true" aria-label="Snake Mini Game">
          <div class="game-header">
            <div>
              <p class="game-label">互動彩蛋入口</p>
              <h2>Snake Mini Game</h2>
              <p class="game-desc">作為互動亮點模組，本區配置簡易貪食蛇遊戲，兼具展示性與操作性。</p>
            </div>
            <button class="close-btn" id="closeGameModal" aria-label="關閉遊戲">×</button>
          </div>

          <div class="game-layout">
            <div class="game-board-wrap">
              <canvas id="snakeCanvas" width="320" height="320"></canvas>
            </div>

            <div class="game-side">
              <div class="game-info-card">
                <h3>目前分數</h3>
                <p id="snakeScore">0</p>
              </div>

              <div class="game-info-card">
                <h3>狀態說明</h3>
                <p id="snakeStatus">按下開始遊戲後即可操作。</p>
              </div>

              <div class="game-info-card">
                <h3>畫面控制鍵</h3>
                <div class="mobile-controls">
                  <button class="control-btn control-up" data-dir="up" aria-label="向上">↑</button>
                  <div class="control-row">
                    <button class="control-btn" data-dir="left" aria-label="向左">←</button>
                    <button class="control-btn" data-dir="down" aria-label="向下">↓</button>
                    <button class="control-btn" data-dir="right" aria-label="向右">→</button>
                  </div>
                </div>
              </div>

              <div class="game-action-group">
                <button class="main-btn" id="startSnakeGame">開始遊戲</button>
                <button class="sub-game-btn" id="restartSnakeGame">重新開始</button>
              </div>

              <div class="game-info-card">
                <h3>操作方式</h3>
                <p>電腦可使用鍵盤方向鍵，手機與平板可直接點擊畫面控制鍵操作。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}

function getRoute() {
  const hash = window.location.hash || '#home'
  const validRoutes = ['#home', '#intro', '#career', '#project']
  return validRoutes.includes(hash) ? hash : '#home'
}

function homeView() {
  return `
    <main class="page-wrap">
      <section class="hero-card">
        <p class="hero-badge">Takai Career Lab｜互動式履歷與職涯規劃網站</p>
        <h1>履歷表述、職涯探索與專題摘要之互動整合平台</h1>
        <p class="hero-text">
          本平台以個人履歷展示為基礎，整合自我介紹生成、職涯傾向分析與專題摘要整理三項核心模組，
          透過互動式介面提升資訊整合效率與展示完整度，作為個人學習成果之數位化呈現。
        </p>
      </section>

      <section class="summary-grid">
        <article class="summary-card">
          <h2>平台定位</h2>
          <p>以履歷內容整理與職涯發展輔助為主軸，建立兼具互動操作與成果展示功能之整合型介面。</p>
        </article>
        <article class="summary-card">
          <h2>核心模組</h2>
          <p>包含自我介紹生成器、職涯方向評估器與專題摘要整理器，可對應不同展示與表述需求。</p>
        </article>
        <article class="summary-card">
          <h2>應用價值</h2>
          <p>可作為課程成果展示、履歷內容整理、專題簡報前置準備與個人能力盤點之輔助工具。</p>
        </article>
      </section>

      <section class="tool-grid">
        <article class="tool-card">
          <h3>自我介紹生成器</h3>
          <p>依據個人背景、技能與經歷，自動整理不同語境下的自我介紹版本。</p>
          <button class="main-btn" data-route="#intro">進入模組</button>
        </article>
        <article class="tool-card">
          <h3>職涯方向評估器</h3>
          <p>透過多面向傾向評估，提供相對應之職涯方向判讀與能力補強建議。</p>
          <button class="main-btn" data-route="#career">進入模組</button>
        </article>
        <article class="tool-card">
          <h3>專題摘要整理器</h3>
          <p>可依不同使用情境，自動轉換為履歷版、報告版、口語版與亮點版內容。</p>
          <button class="main-btn" data-route="#project">進入模組</button>
        </article>
      </section>

      <section class="resume-panel">
        <h2>個人履歷摘要</h2>
        <div class="resume-grid">
          <div class="resume-item"><strong>姓名：</strong>周大凱</div>
          <div class="resume-item"><strong>學校：</strong>國立勤益科技大學</div>
          <div class="resume-item"><strong>科系：</strong>智慧自動化工程系</div>
          <div class="resume-item"><strong>專題：</strong>基於 MediaPipe 與 BiLSTM 之台灣手語即時溝通系統</div>
          <div class="resume-item"><strong>技能：</strong>Python、SolidWorks、文書處理</div>
          <div class="resume-item"><strong>獲獎：</strong>DSP 創思設計競賽 健康照護組第三名</div>
        </div>
        <div class="resume-actions">
          <a class="sub-btn" href="https://www.takaichou.uk/" target="_blank">查看原個人網站</a>
          <a class="sub-btn" href="resume.pdf" target="_blank">下載 PDF 履歷</a>
        </div>
      </section>
    </main>
  `
}

function introView() {
  return `
    <main class="page-wrap narrow-page">
      <section class="tool-page-card">
        <div class="page-head">
          <div>
            <p class="page-label">功能模組</p>
            <h1>自我介紹生成器</h1>
            <p class="page-desc">本模組可依輸入之個人背景、技能、專題與經歷，自動整理出不同情境下可用的表述版本。</p>
          </div>
          <button class="back-btn" data-route="#home">回首頁</button>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="name">姓名</label>
            <input id="name" type="text" value="${escapeHtml(state.intro.name)}" placeholder="例如：周大凱" />
          </div>

          <div class="form-group">
            <label for="major">科系</label>
            <input id="major" type="text" value="${escapeHtml(state.intro.major)}" placeholder="例如：智慧自動化工程系" />
          </div>

          <div class="form-group">
            <label for="skills">技能</label>
            <input id="skills" type="text" value="${escapeHtml(state.intro.skills)}" placeholder="例如：Python、SolidWorks、文書處理" />
          </div>

          <div class="form-group">
            <label for="project">專題名稱</label>
            <input id="project" type="text" value="${escapeHtml(state.intro.project)}" placeholder="例如：基於 MediaPipe 與 BiLSTM 之台灣手語即時溝通系統" />
          </div>

          <div class="form-group form-group-full">
            <label for="experience">幹部或經歷</label>
            <input id="experience" type="text" value="${escapeHtml(state.intro.experience)}" placeholder="例如：班代、副班代、學藝，負責班級溝通與活動安排" />
          </div>
        </div>

        <div class="action-row">
          <button id="generateIntro" class="main-btn">生成內容</button>
        </div>

        <div class="stack-grid two-col-grid">
          <div class="result-card">
            <h3>正式版</h3>
            <p id="introFormalOutput">${escapeHtml(state.intro.formal)}</p>
          </div>

          <div class="result-card">
            <h3>簡短版</h3>
            <p id="introShortOutput">${escapeHtml(state.intro.short)}</p>
          </div>

          <div class="result-card full-span">
            <h3>口語版</h3>
            <p id="introSpokenOutput">${escapeHtml(state.intro.spoken)}</p>
          </div>

          <div class="result-card full-span">
            <h3>補充評語</h3>
            <p id="funComment" class="fun-box">${escapeHtml(state.intro.comment)}</p>
          </div>
        </div>
      </section>
    </main>
  `
}

function careerView() {
  return `
    <main class="page-wrap narrow-page">
      <section class="tool-page-card">
        <div class="page-head">
          <div>
            <p class="page-label">功能模組</p>
            <h1>職涯方向評估器</h1>
            <p class="page-desc">本模組藉由多面向傾向評估，提供較適合之職涯方向判讀與補強建議。</p>
          </div>
          <button class="back-btn" data-route="#home">回首頁</button>
        </div>

        <div class="slider-grid">
          <div class="slider-box">
            <div class="slider-head">
              <label for="codingRange">程式撰寫興趣</label>
              <span id="codingValue" class="score-badge">${state.career.coding}</span>
            </div>
            <input id="codingRange" type="range" min="1" max="5" value="${state.career.coding}" />
          </div>

          <div class="slider-box">
            <div class="slider-head">
              <label for="designRange">設計與表達興趣</label>
              <span id="designValue" class="score-badge">${state.career.design}</span>
            </div>
            <input id="designRange" type="range" min="1" max="5" value="${state.career.design}" />
          </div>

          <div class="slider-box">
            <div class="slider-head">
              <label for="commRange">溝通協調能力</label>
              <span id="commValue" class="score-badge">${state.career.comm}</span>
            </div>
            <input id="commRange" type="range" min="1" max="5" value="${state.career.comm}" />
          </div>

          <div class="slider-box">
            <div class="slider-head">
              <label for="handsOnRange">動手實作傾向</label>
              <span id="handsOnValue" class="score-badge">${state.career.handsOn}</span>
            </div>
            <input id="handsOnRange" type="range" min="1" max="5" value="${state.career.handsOn}" />
          </div>
        </div>

        <div class="action-row">
          <button id="analyzeCareer" class="main-btn">執行分析</button>
        </div>

        <div class="stack-grid">
          <div class="result-card"><h3>推薦方向</h3><p id="careerType">${escapeHtml(state.career.type)}</p></div>
          <div class="result-card"><h3>分析說明</h3><p id="careerReason">${escapeHtml(state.career.reason)}</p></div>
          <div class="result-card"><h3>建議補強</h3><p id="careerAdvice">${escapeHtml(state.career.advice)}</p></div>
          <div class="result-card"><h3>補充評語</h3><p id="careerJoke" class="fun-box">${escapeHtml(state.career.joke)}</p></div>
        </div>
      </section>
    </main>
  `
}

function projectView() {
  return `
    <main class="page-wrap narrow-page">
      <section class="tool-page-card">
        <div class="page-head">
          <div>
            <p class="page-label">功能模組</p>
            <h1>專題摘要整理器</h1>
            <p class="page-desc">本模組可依輸入內容自動整理為多種格式摘要，提升履歷、報告與簡報使用上的彈性。</p>
          </div>
          <button class="back-btn" data-route="#home">回首頁</button>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="projTitle">專題名稱</label>
            <input id="projTitle" type="text" value="${escapeHtml(state.project.title)}" placeholder="例如：基於 MediaPipe 與 BiLSTM 之台灣手語即時溝通系統" />
          </div>

          <div class="form-group">
            <label for="projTech">使用技術</label>
            <input id="projTech" type="text" value="${escapeHtml(state.project.tech)}" placeholder="例如：MediaPipe、BiLSTM、Python、OpenCV" />
          </div>

          <div class="form-group form-group-full">
            <label for="projGoal">研究目的</label>
            <input id="projGoal" type="text" value="${escapeHtml(state.project.goal)}" placeholder="例如：提升手語辨識的即時性，協助使用者進行更有效率的溝通" />
          </div>

          <div class="form-group form-group-full">
            <label for="projResult">研究成果</label>
            <input id="projResult" type="text" value="${escapeHtml(state.project.result)}" placeholder="例如：完成即時辨識模型建置，並整合辨識與文字輸出功能" />
          </div>

          <div class="form-group form-group-full">
            <label for="projApply">應用價值</label>
            <input id="projApply" type="text" value="${escapeHtml(state.project.apply)}" placeholder="例如：可應用於輔助溝通、人機互動及教育訓練等情境" />
          </div>
        </div>

        <div class="action-row">
          <button id="generateProjectSummary" class="main-btn">整理摘要</button>
        </div>

        <div class="stack-grid two-col-grid">
          <div class="result-card">
            <h3>履歷版摘要</h3>
            <p id="projectResumeOutput">${escapeHtml(state.project.resume)}</p>
          </div>

          <div class="result-card">
            <h3>報告版摘要</h3>
            <p id="projectReportOutput">${escapeHtml(state.project.report)}</p>
          </div>

          <div class="result-card">
            <h3>口語版摘要</h3>
            <p id="projectSpeechOutput">${escapeHtml(state.project.speech)}</p>
          </div>

          <div class="result-card">
            <h3>亮點版摘要</h3>
            <p id="projectHighlightOutput">${escapeHtml(state.project.highlight)}</p>
          </div>

          <div class="result-card full-span">
            <h3>補充評語</h3>
            <p id="projectFunComment" class="fun-box">${escapeHtml(state.project.comment)}</p>
          </div>
        </div>
      </section>
    </main>
  `
}

function render() {
  const route = getRoute()
  if (route === '#home') app.innerHTML = shell(homeView())
  if (route === '#intro') app.innerHTML = shell(introView())
  if (route === '#career') app.innerHTML = shell(careerView())
  if (route === '#project') app.innerHTML = shell(projectView())

  bindCommonEvents()
  bindGameEvents()
  if (route === '#intro') bindIntroEvents()
  if (route === '#career') bindCareerEvents()
  if (route === '#project') bindProjectEvents()

  syncBodyLock()
  drawSnake()
  updateSnakeInfo()
  bindKeyboardOnce()
}

function bindCommonEvents() {
  document.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => { window.location.hash = btn.dataset.route })
  })
}

function generateIntroVariants({ name, major, skills, project, experience }) {
  const focus = getLongestFocus([
    { key: 'skills', value: skills },
    { key: 'project', value: project },
    { key: 'experience', value: experience }
  ])

  let formalTemplates = []
  let shortTemplates = []
  let spokenTemplates = []

  if (focus === 'experience') {
    formalTemplates = [
      `我叫${name}，畢業於${major}。在學期間累積${experience}等經歷，培養了溝通協調、執行安排與團隊合作能力，並同時具備${skills}等相關能力，也參與「${project}」專題研究。未來期望能將上述經驗與所學進一步應用於職場與專業領域。`,
      `${name}畢業於${major}，除具備${skills}等能力外，在學期間亦透過${experience}等經歷累積實務執行與協調經驗，並參與「${project}」專題研究，持續強化自身問題解決與整合能力。`
    ]
    shortTemplates = [
      `我叫${name}，畢業於${major}，具備${skills}等能力，並有${experience}等經歷。`,
      `${name}畢業於${major}，除專題實作外，也透過${experience}累積團隊協作與溝通能力。`
    ]
    spokenTemplates = [
      `大家好，我是${name}，畢業於${major}。我在學期間除了接觸${skills}之外，也有${experience}這些經歷，所以對團隊合作跟事情安排比較有實際經驗，另外也參與了「${project}」的專題製作。`,
      `我是${name}，畢業於${major}。我自己除了有${skills}這些能力，也因為${experience}這些經歷，讓我在溝通跟執行上更有方向，並且有參與「${project}」專題研究。`
    ]
  }

  if (focus === 'project') {
    formalTemplates = [
      `我叫${name}，畢業於${major}。在學期間曾參與「${project}」專題研究，並透過專題實作累積系統整合與問題分析經驗，同時具備${skills}等相關能力，也擁有${experience}等經歷。未來期望將專題成果與在校所學持續延伸至實務應用。`,
      `${name}畢業於${major}，曾參與「${project}」專題研究，並在過程中運用${skills}等能力完成相關實作；此外，亦透過${experience}等經歷培養協調與執行能力。`
    ]
    shortTemplates = [
      `我叫${name}，畢業於${major}，曾參與「${project}」專題研究，並具備${skills}等能力。`,
      `${name}畢業於${major}，專題方向聚焦於「${project}」，並累積${skills}相關能力。`
    ]
    spokenTemplates = [
      `大家好，我是${name}，畢業於${major}。我在學期間有參與「${project}」這個專題，從中累積了不少實作經驗，也接觸到${skills}這些能力，另外也有${experience}這些經歷。`,
      `我是${name}，畢業於${major}。我比較有印象的部分是參與「${project}」專題，過程中除了用到${skills}，也讓我更熟悉專題實作跟整合的流程。`
    ]
  }

  if (focus === 'skills') {
    formalTemplates = [
      `我叫${name}，畢業於${major}。我具備${skills}等相關能力，並曾參與「${project}」專題研究，同時也累積${experience}等經歷，培養了團隊合作與問題解決之能力。未來希望將所學技術與實作經驗進一步應用於專業領域。`,
      `${name}畢業於${major}，具備${skills}等能力，並透過「${project}」專題研究與${experience}等經歷，持續累積整合實作與協作溝通能力。`
    ]
    shortTemplates = [
      `我叫${name}，畢業於${major}，具備${skills}等能力，並有專題與幹部經驗。`,
      `${name}畢業於${major}，擁有${skills}等能力，並曾參與「${project}」專題。`
    ]
    spokenTemplates = [
      `大家好，我是${name}，畢業於${major}。我自己比較主要的能力包含${skills}，另外也參與了「${project}」專題，並且有${experience}這些經歷。`,
      `我是${name}，畢業於${major}。如果用比較簡單的方式介紹自己，我會說我主要累積了${skills}這些能力，也有做過「${project}」專題，並且有${experience}的經驗。`
    ]
  }

  return {
    formal: pickRandom(formalTemplates),
    short: pickRandom(shortTemplates),
    spoken: pickRandom(spokenTemplates),
    comment: pickRandom([
      '本次輸出已具備多版本表述特性，可依履歷、簡報或口語情境彈性使用。',
      '此版本已較不屬於單一句型拼接，而是依內容重點進行不同面向整理。',
      '系統已依輸入內容自動調整敘述重點，使生成結果較具有彈性。',
      '本次文本會因資料重點不同而改變呈現方式，較不易出現完全固定的句型。'
    ])
  }
}

function bindIntroEvents() {
  const name = document.querySelector('#name')
  const major = document.querySelector('#major')
  const skills = document.querySelector('#skills')
  const project = document.querySelector('#project')
  const experience = document.querySelector('#experience')

  const generateBtn = document.querySelector('#generateIntro')
  const introFormalOutput = document.querySelector('#introFormalOutput')
  const introShortOutput = document.querySelector('#introShortOutput')
  const introSpokenOutput = document.querySelector('#introSpokenOutput')
  const funComment = document.querySelector('#funComment')

  name.addEventListener('input', () => state.intro.name = name.value)
  major.addEventListener('input', () => state.intro.major = major.value)
  skills.addEventListener('input', () => state.intro.skills = skills.value)
  project.addEventListener('input', () => state.intro.project = project.value)
  experience.addEventListener('input', () => state.intro.experience = experience.value)

  generateBtn.addEventListener('click', () => {
    const data = {
      name: state.intro.name.trim(),
      major: state.intro.major.trim(),
      skills: state.intro.skills.trim(),
      project: state.intro.project.trim(),
      experience: state.intro.experience.trim()
    }

    if (!data.name || !data.major || !data.skills || !data.project || !data.experience) {
      state.intro.formal = '目前資料尚未完整，系統無法形成具一致性的正式版表述。'
      state.intro.short = '請先補齊基本資料後，再生成簡短版內容。'
      state.intro.spoken = '建議先完成資料輸入，口語版內容才會更自然。'
      state.intro.comment = '系統雖然能整理內容，但前提還是要先有足夠資訊。'
    } else {
      const result = generateIntroVariants(data)
      state.intro.formal = result.formal
      state.intro.short = result.short
      state.intro.spoken = result.spoken
      state.intro.comment = result.comment
    }

    introFormalOutput.textContent = state.intro.formal
    introShortOutput.textContent = state.intro.short
    introSpokenOutput.textContent = state.intro.spoken
    funComment.textContent = state.intro.comment
  })
}

function bindCareerEvents() {
  const codingRange = document.querySelector('#codingRange')
  const designRange = document.querySelector('#designRange')
  const commRange = document.querySelector('#commRange')
  const handsOnRange = document.querySelector('#handsOnRange')
  const codingValue = document.querySelector('#codingValue')
  const designValue = document.querySelector('#designValue')
  const commValue = document.querySelector('#commValue')
  const handsOnValue = document.querySelector('#handsOnValue')
  const careerType = document.querySelector('#careerType')
  const careerReason = document.querySelector('#careerReason')
  const careerAdvice = document.querySelector('#careerAdvice')
  const careerJoke = document.querySelector('#careerJoke')
  const analyzeCareerBtn = document.querySelector('#analyzeCareer')

  codingRange.addEventListener('input', () => { state.career.coding = Number(codingRange.value); codingValue.textContent = codingRange.value })
  designRange.addEventListener('input', () => { state.career.design = Number(designRange.value); designValue.textContent = designRange.value })
  commRange.addEventListener('input', () => { state.career.comm = Number(commRange.value); commValue.textContent = commRange.value })
  handsOnRange.addEventListener('input', () => { state.career.handsOn = Number(handsOnRange.value); handsOnValue.textContent = handsOnRange.value })

  analyzeCareerBtn.addEventListener('click', () => {
    const coding = state.career.coding
    const design = state.career.design
    const comm = state.career.comm
    const handsOn = state.career.handsOn
    const techScore = coding * 2 + handsOn + comm
    const integrationScore = coding + handsOn * 2 + comm
    const communicationScore = comm * 2 + design + handsOn
    const creativeScore = design * 2 + comm + coding

    const scores = [
      { type: 'AI／自動化應用型', score: techScore },
      { type: '技術整合與實作型', score: integrationScore },
      { type: '專案協調與溝通型', score: communicationScore },
      { type: '創意企劃與表達型', score: creativeScore }
    ].sort((a, b) => b.score - a.score)

    const topType = scores[0].type

    if (topType === 'AI／自動化應用型') {
      state.career.type = '你目前較適合：AI／自動化應用型'
      state.career.reason = '整體分數反映出較高之技術邏輯與系統應用傾向，適合朝 AI 應用、自動化整合與智慧系統開發方向發展。'
      state.career.advice = '建議持續補強 Python、資料處理、模型應用與系統整合能力，以提升技術完整度。'
      state.career.joke = '這組分數不是來湊熱鬧的，確實有往技術端發展的味道。'
    }

    if (topType === '技術整合與實作型') {
      state.career.type = '你目前較適合：技術整合與實作型'
      state.career.reason = '動手實作與技術面向分數較佳，顯示具備將構想落實為功能與流程的傾向。'
      state.career.advice = '建議進一步補強硬體整合、除錯能力、流程分析與實務報告整理能力。'
      state.career.joke = '比起只講概念，這組結果比較像真的願意把東西做完的人。'
    }

    if (topType === '專案協調與溝通型') {
      state.career.type = '你目前較適合：專案協調與溝通型'
      state.career.reason = '溝通與協調向度較高，適合朝專案助理、技術業務、跨部門協作與整合工作發展。'
      state.career.advice = '建議補強簡報表達、文件整理、專案工具使用與基礎技術理解。'
      state.career.joke = '這類型通常不是最安靜的那位，但往往是事情真的會被推動的人。'
    }

    if (topType === '創意企劃與表達型') {
      state.career.type = '你目前較適合：創意企劃與表達型'
      state.career.reason = '設計與表達面向較強，適合朝內容企劃、展示設計、簡報規劃與溝通呈現方向發展。'
      state.career.advice = '建議補強版面設計、簡報技巧、使用者體驗思維與基礎技術理解。'
      state.career.joke = '除了實用之外，你顯然也很在意它看起來是不是夠順眼。'
    }

    if (scores[0].score - scores[1].score <= 1) {
      state.career.joke += ' 另外也可看出你具跨向度傾向，並非單一路線型。'
    }

    careerType.textContent = state.career.type
    careerReason.textContent = state.career.reason
    careerAdvice.textContent = state.career.advice
    careerJoke.textContent = state.career.joke
  })
}

function generateProjectVariants({ title, tech, goal, result, apply }) {
  const focus = getLongestFocus([
    { key: 'goal', value: goal },
    { key: 'result', value: result },
    { key: 'apply', value: apply }
  ])

  const resumeTemplates = [
    `本專題「${title}」運用 ${tech} 等技術進行設計與實作，主要目的為 ${goal}，並完成 ${result}，具備 ${apply} 之應用潛力。`,
    `本專題以「${title}」為主題，透過 ${tech} 等技術完成系統設計與整合，並以 ${goal} 為核心方向，最終達成 ${result}。`
  ]

  const reportTemplates = [
    `本研究以「${title}」為主題，採用 ${tech} 等相關技術作為核心方法，研究目的在於 ${goal}。經由系統建置與功能整合後，本專題已完成 ${result}，並展現出 ${apply} 的實際應用價值。`,
    `本專題聚焦於「${title}」，以 ${tech} 作為主要技術基礎，研究目的為 ${goal}。透過整合與測試後，已完成 ${result}，並具備 ${apply} 的應用可能。`
  ]

  const speechTemplates = [
    `我的專題主題是「${title}」，主要運用 ${tech} 這些技術來完成。這個專題想解決的重點是 ${goal}，最後完成了 ${result}，未來可以應用在 ${apply} 這些方向。`,
    `我的專題是「${title}」，內容主要結合 ${tech} 進行實作，目的是 ${goal}。最後我們做出了 ${result}，我認為它可以延伸應用在 ${apply} 等情境。`
  ]

  let highlightTemplates = []

  if (focus === 'result') {
    highlightTemplates = [
      `本專題之亮點在於已完成 ${result}，代表其不僅停留於概念設計，而是具備實際整合與展示能力。`,
      `相較於單純理論分析，本專題更強調成果落地，已完成 ${result}，具備明確之實作導向特色。`
    ]
  }

  if (focus === 'goal') {
    highlightTemplates = [
      `本專題之核心亮點在於研究目的明確，聚焦於 ${goal}，使整體技術應用與成果呈現具一致性。`,
      `本研究以 ${goal} 為主要主軸，目標設定清楚，因而使專題內容具有較佳之聚焦性與完整性。`
    ]
  }

  if (focus === 'apply') {
    highlightTemplates = [
      `本專題之亮點在於具備 ${apply} 的應用潛力，顯示其成果具有延伸至實際情境之可能性。`,
      `除完成研究內容外，本專題亦展現 ${apply} 之應用價值，使其不僅具學習成果，也具實務延伸性。`
    ]
  }

  return {
    resume: pickRandom(resumeTemplates),
    report: pickRandom(reportTemplates),
    speech: pickRandom(speechTemplates),
    highlight: pickRandom(highlightTemplates),
    comment: pickRandom([
      '本次輸出已加入多版本與亮點式整理，可依不同展示情境彈性調整使用。',
      '系統已依輸入內容自動調整摘要重點，較不屬於單一句型直接拼接。',
      '本次整理已兼顧正式性與彈性，可作為履歷、報告與簡報前置版本。',
      '本次輸出會因重點內容不同而改變敘述方式，使結果較具有層次感。'
    ])
  }
}

function bindProjectEvents() {
  const projTitle = document.querySelector('#projTitle')
  const projTech = document.querySelector('#projTech')
  const projGoal = document.querySelector('#projGoal')
  const projResult = document.querySelector('#projResult')
  const projApply = document.querySelector('#projApply')

  const projectResumeOutput = document.querySelector('#projectResumeOutput')
  const projectReportOutput = document.querySelector('#projectReportOutput')
  const projectSpeechOutput = document.querySelector('#projectSpeechOutput')
  const projectHighlightOutput = document.querySelector('#projectHighlightOutput')
  const projectFunComment = document.querySelector('#projectFunComment')
  const generateProjectSummaryBtn = document.querySelector('#generateProjectSummary')

  projTitle.addEventListener('input', () => state.project.title = projTitle.value)
  projTech.addEventListener('input', () => state.project.tech = projTech.value)
  projGoal.addEventListener('input', () => state.project.goal = projGoal.value)
  projResult.addEventListener('input', () => state.project.result = projResult.value)
  projApply.addEventListener('input', () => state.project.apply = projApply.value)

  generateProjectSummaryBtn.addEventListener('click', () => {
    const data = {
      title: state.project.title.trim(),
      tech: state.project.tech.trim(),
      goal: state.project.goal.trim(),
      result: state.project.result.trim(),
      apply: state.project.apply.trim()
    }

    if (!data.title || !data.tech || !data.goal || !data.result || !data.apply) {
      state.project.resume = '資料尚未完整，無法形成具一致性的履歷版摘要。'
      state.project.report = '請補齊專題名稱、技術、目的、成果與應用價值後再執行整理。'
      state.project.speech = '目前口語版摘要尚無法生成，建議先完成基礎內容輸入。'
      state.project.highlight = '目前亮點版摘要尚無法生成，建議先補齊完整資訊。'
      state.project.comment = '摘要整理仍需以完整資料為基礎，否則只能產生片段敘述。'
    } else {
      const result = generateProjectVariants(data)
      state.project.resume = result.resume
      state.project.report = result.report
      state.project.speech = result.speech
      state.project.highlight = result.highlight
      state.project.comment = result.comment
    }

    projectResumeOutput.textContent = state.project.resume
    projectReportOutput.textContent = state.project.report
    projectSpeechOutput.textContent = state.project.speech
    projectHighlightOutput.textContent = state.project.highlight
    projectFunComment.textContent = state.project.comment
  })
}

function bindGameEvents() {
  const eggBtn = document.querySelector('#eggBtn')
  const gameModal = document.querySelector('#gameModal')
  const gameBackdrop = document.querySelector('#gameBackdrop')
  const closeGameModal = document.querySelector('#closeGameModal')
  const startSnakeGame = document.querySelector('#startSnakeGame')
  const restartSnakeGame = document.querySelector('#restartSnakeGame')

  eggBtn.addEventListener('click', () => {
    uiState.gameOpen = true
    gameModal.hidden = false
    gameModal.classList.add('show')
    syncBodyLock()
    resetSnake()
    drawSnake()
    updateSnakeInfo('按下開始遊戲後即可操作。')
  })

  const closeModal = () => {
    uiState.gameOpen = false
    gameModal.classList.remove('show')
    gameModal.hidden = true
    stopSnake()
    syncBodyLock()
  }

  gameBackdrop.addEventListener('click', closeModal)
  closeGameModal.addEventListener('click', closeModal)

  startSnakeGame.addEventListener('click', () => {
    if (gameState.over) resetSnake()
    startSnake()
  })

  restartSnakeGame.addEventListener('click', () => {
    resetSnake()
    startSnake()
  })

  document.querySelectorAll('.control-btn').forEach((btn) => {
    btn.addEventListener('click', () => setSnakeDirection(btn.dataset.dir))
  })
}

function syncBodyLock() {
  document.body.classList.toggle('modal-open', uiState.gameOpen)
}

function bindKeyboardOnce() {
  if (keyBound) return
  window.addEventListener('keydown', (e) => {
    if (!uiState.gameOpen) return
    const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
    if (!keys.includes(e.key)) return
    e.preventDefault()
    if (e.key === 'ArrowUp') setSnakeDirection('up')
    if (e.key === 'ArrowDown') setSnakeDirection('down')
    if (e.key === 'ArrowLeft') setSnakeDirection('left')
    if (e.key === 'ArrowRight') setSnakeDirection('right')
  })
  keyBound = true
}

function resetSnake() {
  stopSnake()
  gameState.snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }]
  gameState.direction = 'right'
  gameState.nextDirection = 'right'
  gameState.score = 0
  gameState.over = false
  placeFood()
}

function startSnake() {
  stopSnake()
  gameState.over = false
  updateSnakeInfo('遊戲進行中，請避開邊界與自身。')
  gameState.timer = setInterval(stepSnake, 160)
}

function stopSnake() {
  if (gameState.timer) {
    clearInterval(gameState.timer)
    gameState.timer = null
  }
}

function setSnakeDirection(dir) {
  const oppositeMap = { up: 'down', down: 'up', left: 'right', right: 'left' }
  const current = gameState.nextDirection
  if (dir === oppositeMap[current]) return
  gameState.nextDirection = dir
}

function placeFood() {
  let valid = false
  while (!valid) {
    const x = Math.floor(Math.random() * gameState.size)
    const y = Math.floor(Math.random() * gameState.size)
    const hitSnake = gameState.snake.some((cell) => cell.x === x && cell.y === y)
    if (!hitSnake) {
      gameState.food = { x, y }
      valid = true
    }
  }
}

function stepSnake() {
  gameState.direction = gameState.nextDirection
  const head = { ...gameState.snake[0] }
  if (gameState.direction === 'up') head.y -= 1
  if (gameState.direction === 'down') head.y += 1
  if (gameState.direction === 'left') head.x -= 1
  if (gameState.direction === 'right') head.x += 1

  const hitWall = head.x < 0 || head.y < 0 || head.x >= gameState.size || head.y >= gameState.size
  const hitSelf = gameState.snake.some((cell) => cell.x === head.x && cell.y === head.y)

  if (hitWall || hitSelf) {
    gameState.over = true
    stopSnake()
    updateSnakeInfo('本回合結束，碰撞已發生。')
    drawSnake()
    return
  }

  gameState.snake.unshift(head)

  if (head.x === gameState.food.x && head.y === gameState.food.y) {
    gameState.score += 1
    placeFood()
    updateSnakeInfo('成功吃到目標，持續前進。')
  } else {
    gameState.snake.pop()
  }

  drawSnake()
  updateSnakeInfo()
}

function updateSnakeInfo(statusText) {
  const scoreEl = document.querySelector('#snakeScore')
  const statusEl = document.querySelector('#snakeStatus')
  if (scoreEl) scoreEl.textContent = String(gameState.score)
  if (statusEl && statusText) statusEl.textContent = statusText
}

function drawSnake() {
  const canvas = document.querySelector('#snakeCanvas')
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  const size = gameState.size
  const cell = gameState.cell

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#0f172a'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'
      ctx.strokeRect(i * cell, j * cell, cell, cell)
    }
  }

  ctx.fillStyle = '#f43f5e'
  ctx.fillRect(gameState.food.x * cell + 2, gameState.food.y * cell + 2, cell - 4, cell - 4)

  gameState.snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? '#60a5fa' : '#22c55e'
    ctx.fillRect(part.x * cell + 2, part.y * cell + 2, cell - 4, cell - 4)
  })

  if (gameState.over) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 24px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2)
  }
}

window.addEventListener('hashchange', render)
if (!window.location.hash) {
  window.location.hash = '#home'
} else {
  render()
}