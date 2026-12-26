let currentFilter = "全部";
let currentQuizIndex = 0;
let quizScore = 0;
let answeredCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function initFilters() {
  const container = document.getElementById("character-filters");
  container.innerHTML = "";
  CHARACTERS.forEach(char => {
    const btn = el("button", "filter-btn" + (char === currentFilter ? " active" : ""), char);
    btn.addEventListener("click", () => {
      currentFilter = char;
      initFilters();
      renderQuotes();
    });
    container.appendChild(btn);
  });
}

function renderQuotes() {
  const listContainer = document.getElementById("quotes-list");
  listContainer.innerHTML = "";
  const filtered = currentFilter === "全部"
    ? QUOTES_DATA
    : QUOTES_DATA.filter(item => item.character === currentFilter);

  filtered.forEach((item, idx) => {
    const card = el("article", "quote-card");

    const header = el("div", "card-header");
    header.appendChild(el("span", "char-badge", item.character));
    header.appendChild(el("span", "quote-index", "第 " + (idx + 1) + " / " + filtered.length + " 句"));
    card.appendChild(header);

    const jpBox = el("div", "jp-quote");
    item.segments.forEach(seg => {
      if (seg.length === 2) {
        const ruby = document.createElement("ruby");
        ruby.appendChild(document.createTextNode(seg[0]));
        const rt = el("rt", "", seg[1]);
        ruby.appendChild(rt);
        jpBox.appendChild(ruby);
      } else {
        jpBox.appendChild(document.createTextNode(seg[0]));
      }
    });
    card.appendChild(jpBox);

    card.appendChild(el("div", "zh-quote", item.zh));

    const funBox = el("div", "fun-point-box");
    funBox.appendChild(el("div", "fun-point-title", "💡 日語好玩之處"));
    funBox.appendChild(el("div", "fun-point-text", item.funPoint));
    card.appendChild(funBox);

    card.appendChild(el("div", "vocab-title", "📖 重點單字整理"));
    const vocabGrid = el("div", "vocab-grid");
    item.vocab.forEach(v => {
      const vItem = el("div", "vocab-item");
      vItem.appendChild(el("div", "vocab-word", v.word));
      vItem.appendChild(el("div", "vocab-reading", v.reading));
      vItem.appendChild(el("div", "vocab-meaning", v.meaning));
      vocabGrid.appendChild(vItem);
    });
    card.appendChild(vocabGrid);

    listContainer.appendChild(card);
  });
}

function renderQuiz() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";

  if (currentQuizIndex >= QUOTES_DATA.length) {
    const percentage = Math.round((quizScore / QUOTES_DATA.length) * 100);
    let comment = "太厲害了！你已經完全掌握戰國時代的日語奧秘！";
    if (percentage < 60) comment = "再回去翻翻台詞帖複習一下語氣與單字，下次一定能拿高分！";
    else if (percentage < 90) comment = "表現很棒！對日語語感與單字已經有相當不錯的掌握囉！";

    const summary = el("div", "quiz-summary");
    summary.appendChild(el("h2", "", "🎉 戰國日語小測驗完成！"));
    summary.appendChild(el("p", "", "你的最終得分：" + quizScore + " / " + QUOTES_DATA.length + "（正確率 " + percentage + "%）"));
    summary.appendChild(el("p", "", comment));

    const restartBtn = el("button", "restart-btn", "🔄 重新挑戰測驗");
    restartBtn.addEventListener("click", () => {
      currentQuizIndex = 0;
      quizScore = 0;
      answeredCount = 0;
      renderQuiz();
    });
    summary.appendChild(restartBtn);
    container.appendChild(summary);
    return;
  }

  const currentItem = QUOTES_DATA[currentQuizIndex];
  const q = currentItem.quiz;

  const header = el("div", "quiz-header");
  header.appendChild(el("div", "quiz-progress", "題目 " + (currentQuizIndex + 1) + " / " + QUOTES_DATA.length));
  const scoreBoard = el("div", "quiz-score-board", "目前得分：" + quizScore + " / " + answeredCount);
  header.appendChild(scoreBoard);
  container.appendChild(header);

  container.appendChild(el("span", "quiz-char-tag", "出題角色：" + currentItem.character));
  container.appendChild(el("div", "quiz-question", q.question));

  const optionsWrap = el("div", "quiz-options");
  const expBox = el("div", "quiz-explanation");
  const statusEl = el("div", "explanation-status");
  expBox.appendChild(statusEl);
  expBox.appendChild(el("div", "", q.explanation));

  const nextBtn = el("button", "next-btn", currentQuizIndex + 1 === QUOTES_DATA.length ? "查看最終成績 ➡️" : "下一題 ➡️");
  nextBtn.addEventListener("click", () => {
    currentQuizIndex++;
    renderQuiz();
  });

  const optionBtns = [];
  q.options.forEach((opt, idx) => {
    const btn = el("button", "option-btn", ["A", "B", "C"][idx] + ". " + opt);
    btn.addEventListener("click", () => {
      answeredCount++;
      const isCorrect = idx === q.answer;
      if (isCorrect) quizScore++;

      optionBtns.forEach((b, bIdx) => {
        b.disabled = true;
        if (bIdx === q.answer) b.classList.add("correct");
        else if (bIdx === idx && !isCorrect) b.classList.add("wrong");
      });

      scoreBoard.textContent = "目前得分：" + quizScore + " / " + answeredCount;
      statusEl.textContent = isCorrect ? "✅ 答對了！" : "❌ 答錯囉！";
      statusEl.className = "explanation-status " + (isCorrect ? "is-correct" : "is-wrong");
      expBox.classList.add("show");
      nextBtn.classList.add("show");
    });
    optionBtns.push(btn);
    optionsWrap.appendChild(btn);
  });

  container.appendChild(optionsWrap);
  container.appendChild(expBox);
  container.appendChild(nextBtn);
}

document.getElementById("furigana-btn").addEventListener("click", () => {
  const isHidden = document.body.classList.toggle("hide-furigana");
  document.getElementById("furigana-icon").textContent = isHidden ? "🙈" : "👁️";
  document.getElementById("furigana-label").textContent = isHidden ? "顯示假名（查看讀音）" : "隱藏假名（自我測驗）";
});

document.getElementById("tab-quotes").addEventListener("click", () => {
  document.getElementById("quotes-view").classList.add("active");
  document.getElementById("quiz-view").classList.remove("active");
  document.getElementById("tab-quotes").classList.add("active");
  document.getElementById("tab-quiz").classList.remove("active");
});

document.getElementById("tab-quiz").addEventListener("click", () => {
  document.getElementById("quotes-view").classList.remove("active");
  document.getElementById("quiz-view").classList.add("active");
  document.getElementById("tab-quotes").classList.remove("active");
  document.getElementById("tab-quiz").classList.add("active");
  renderQuiz();
});

initFilters();
renderQuotes();
