let currentFilter = "全部";
let currentQuizIndex = 0;
let score = 0;
let totalAnswered = 0;
let hasAnsweredCurrent = false;

function initFilters() {
  const characters = ["全部", ...new Set(quotesData.map(q => q.character))];
  const filterContainer = document.getElementById("char-filters");
  filterContainer.innerHTML = characters.map(char =>
    `<button class="filter-chip ${char === currentFilter ? 'active' : ''}" onclick="filterByCharacter('${char}')">${char}</button>`
  ).join("");
}

function filterByCharacter(char) {
  currentFilter = char;
  initFilters();
  renderQuotes();
}

function toggleFurigana() {
  document.body.classList.toggle("hide-furigana");
}

function renderQuotes() {
  const container = document.getElementById("quotes-container");
  const filtered = currentFilter === "全部" ? quotesData : quotesData.filter(q => q.character === currentFilter);
  container.innerHTML = filtered.map(item => `
    <div class="quote-card">
      <span class="char-badge">${item.character}</span>
      <div class="jp-line">${item.jpHtml}</div>
      <div class="zh-line">${item.zh}</div>
      <div class="fun-box"><strong>💡 日語好玩之處：</strong>${item.funPoint}</div>
      <div class="vocab-title">📖 重點單字與表現</div>
      <div class="vocab-grid">
        ${item.vocab.map(v => `
          <div class="vocab-item">
            <span class="vocab-word">${v.word}</span>（${v.reading}）<br>
            <span>${v.meaning}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function switchTab(tab) {
  document.getElementById("tab-learn").classList.remove("active");
  document.getElementById("tab-quiz").classList.remove("active");
  if (tab === "learn") {
    document.getElementById("tab-learn").classList.add("active");
    document.getElementById("learn-view").style.display = "block";
    document.getElementById("quiz-view").classList.remove("active");
  } else {
    document.getElementById("tab-quiz").classList.add("active");
    document.getElementById("learn-view").style.display = "none";
    document.getElementById("quiz-view").classList.add("active");
    if (totalAnswered === 0) loadQuiz(0);
  }
}

function loadQuiz(index) {
  hasAnsweredCurrent = false;
  const quizItem = quotesData[index].quiz;
  document.getElementById("quiz-question").textContent = `Q${totalAnswered + 1}. 【${quotesData[index].character}篇】${quizItem.question}`;
  const optionsContainer = document.getElementById("quiz-options");
  optionsContainer.innerHTML = quizItem.options.map((opt, i) =>
    `<button class="option-btn" onclick="checkAnswer(${i}, ${quizItem.answerIndex}, '${quizItem.explanation.replace(/'/g, "\\'")}')">${opt}</button>`
  ).join("");
  const feedback = document.getElementById("quiz-feedback");
  feedback.style.display = "none";
  feedback.innerHTML = "";
}

function checkAnswer(selected, correct, explanation) {
  if (hasAnsweredCurrent) return;
  hasAnsweredCurrent = true;
  totalAnswered++;
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correct) btn.classList.add("correct");
    if (idx === selected && selected !== correct) btn.classList.add("wrong");
  });
  if (selected === correct) score++;
  document.getElementById("score-display").textContent = `得分：${score} / ${totalAnswered}`;
  const feedback = document.getElementById("quiz-feedback");
  feedback.style.display = "block";
  feedback.innerHTML = `<strong>${selected === correct ? "⭕ 答對了！" : "❌ 再接再厲！"}</strong><br>${explanation}`;
}

function loadNextQuiz() {
  currentQuizIndex = (currentQuizIndex + 1) % quotesData.length;
  loadQuiz(currentQuizIndex);
}

initFilters();
renderQuotes();
