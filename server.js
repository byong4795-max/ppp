
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>鼠鼠資料庫問答｜全聯乾貨新人小幫手</title>

<style>
* {
  box-sizing: border-box;
}

:root {
  --green: #567c60;
  --dark-green: #385642;
  --light-green: #edf3e9;
  --cream: #faf9f3;
  --text: #354238;
  --gray: #7c887e;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--cream);
  color: var(--text);
  font-family: "Noto Sans TC", "Microsoft JhengHei", sans-serif;
}

header {
  background: var(--green);
  color: white;
  padding: 22px 18px;
  text-align: center;
}

header h1 {
  margin: 0;
  font-size: 25px;
}

header p {
  margin: 8px 0 0;
  font-size: 14px;
  opacity: .9;
}

.container {
  width: min(900px, 94%);
  margin: 28px auto;
}

.status {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 12px 15px;
  background: white;
  border: 1px solid #e2e9df;
  border-radius: 12px;
  margin-bottom: 15px;
  font-size: 13px;
  color: var(--gray);
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #d49b48;
  flex-shrink: 0;
}

.status-dot.ready {
  background: #58a66b;
}

.chat-panel {
  background: white;
  border: 1px solid #e5e9e1;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 5px 22px rgba(40, 60, 40, .06);
}

.chat-title {
  padding: 17px 20px;
  background: var(--light-green);
  border-bottom: 1px solid #e1e9dd;
  font-weight: bold;
}

.chat-box {
  height: 470px;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.message {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  max-width: 88%;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.avatar {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--light-green);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 21px;
}

.user .avatar {
  background: #e9eee9;
}

.bubble {
  padding: 13px 15px;
  border-radius: 5px 16px 16px 16px;
  background: var(--light-green);
  line-height: 1.8;
  font-size: 15px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.user .bubble {
  background: var(--green);
  color: white;
  border-radius: 16px 5px 16px 16px;
}

.message-meta {
  margin-top: 5px;
  font-size: 11px;
  color: var(--gray);
}

.user .message-meta {
  text-align: right;
}

.input-area {
  border-top: 1px solid #e9ece7;
  padding: 15px;
  background: #fff;
}

.input-row {
  display: flex;
  gap: 9px;
}

#question {
  flex: 1;
  min-width: 0;
  border: 1px solid #d9e1d6;
  border-radius: 12px;
  padding: 13px 15px;
  font-size: 15px;
  outline: none;
  font-family: inherit;
}

#question:focus {
  border-color: var(--green);
}

button {
  border: none;
  border-radius: 10px;
  padding: 11px 15px;
  cursor: pointer;
  font-size: 14px;
  font-family: inherit;
  transition: .15s;
}

button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.send-btn {
  background: var(--green);
  color: white;
  font-weight: bold;
}

.send-btn:hover {
  background: var(--dark-green);
}

.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 11px;
}

.tool-btn {
  background: #f0f3ee;
  color: #536557;
}

.tool-btn:hover {
  background: #e3eade;
}

.hint {
  color: var(--gray);
  font-size: 12px;
  margin: 12px 2px 0;
  line-height: 1.7;
}

footer {
  text-align: center;
  padding: 20px;
  color: #929b91;
  font-size: 12px;
}

@media (max-width: 600px) {
  header h1 {
    font-size: 21px;
  }

  .container {
    width: 96%;
    margin: 14px auto;
  }

  .chat-box {
    height: 58vh;
    min-height: 350px;
    padding: 13px;
  }

  .message {
    max-width: 96%;
  }

  .input-row {
    gap: 6px;
  }

  .send-btn {
    padding: 10px 13px;
  }

  #question {
    padding: 11px;
  }
}
</style>
</head>

<body>

<header>
  <h1>🐹 鼠鼠資料庫問答</h1>
  <p>全聯乾貨新人小幫手｜只根據教學資料庫回答</p>
</header>

<main class="container">

  <div class="status">
    <span class="status-dot" id="statusDot"></span>
    <span id="statusText">正在讀取教學資料庫……</span>
  </div>

  <section class="chat-panel">
    <div class="chat-title">
      🐹 和鼠鼠聊聊
    </div>

    <div class="chat-box" id="chatBox">
      <div class="message">
        <div class="avatar">🐹</div>
        <div>
          <div class="bubble">哈囉！我是鼠鼠！

你可以問我全聯乾貨工作、補貨、撿單、收銀等問題。

我只會根據教學資料庫回答。如果資料庫沒有相關內容，我就會老實告訴你喔！</div>
          <div class="message-meta">鼠鼠</div>
        </div>
      </div>
    </div>

    <div class="input-area">
      <form id="chatForm">
        <div class="input-row">
          <input
            id="question"
            type="text"
            placeholder="輸入你想詢問的問題……"
            autocomplete="off"
            required
          >
          <button class="send-btn" id="sendBtn" type="submit">
            送出
          </button>
        </div>
      </form>

      <div class="tools">
        <button class="tool-btn" id="voiceBtn" type="button">
          🎤 語音輸入
        </button>
        <button class="tool-btn" id="readBtn" type="button">
          🔊 朗讀最後回答
        </button>
        <button class="tool-btn" id="stopBtn" type="button">
          ⏹ 停止朗讀
        </button>
        <button class="tool-btn" id="clearBtn" type="button">
          🗑 清除對話
        </button>
      </div>

      <p class="hint">
        提醒：鼠鼠只會檢索 knowledge.md 中的內容，不會自行補充資料庫以外的資訊。
      </p>
    </div>
  </section>
</main>

<footer>
  鼠鼠新人教學系統｜資料庫限定回答
</footer>

<script>
"use strict";

// ========================================
// 設定
// ========================================

const DATABASE_URL = "./knowledge.md";

const NOT_FOUND_MESSAGE =
  "吱吱……這個問題目前不在鼠鼠的資料庫中，無法提供答案。請詢問主管或資深同事確認喔！";

let knowledgeRecords = [];
let databaseReady = false;
let lastAnswer = "";

// ========================================
// HTML 元素
// ========================================

const chatBox = document.getElementById("chatBox");
const questionInput = document.getElementById("question");
const chatForm = document.getElementById("chatForm");
const sendBtn = document.getElementById("sendBtn");

const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");

// ========================================
// 載入資料庫
// ========================================

async function loadDatabase() {
  try {
    const response = await fetch(
      DATABASE_URL + "?v=" + Date.now()
    );

    if (!response.ok) {
      throw new Error("資料庫讀取失敗，HTTP " + response.status);
    }

    const content = await response.text();

    if (!content.trim()) {
      throw new Error("knowledge.md 是空的");
    }

    knowledgeRecords = splitDatabase(content);

    if (knowledgeRecords.length === 0) {
      throw new Error("資料庫沒有可搜尋的段落");
    }

    databaseReady = true;

    statusDot.classList.add("ready");
    statusText.textContent =
      "資料庫已載入，共 " + knowledgeRecords.length + " 個資料段落";

    console.log("資料庫載入成功：", knowledgeRecords.length, "個段落");

  } catch (error) {
    databaseReady = false;

    statusDot.classList.remove("ready");
    statusText.textContent =
      "資料庫載入失敗：" + error.message;

    console.error("資料庫錯誤：", error);
  }
}

// ========================================
// 切分資料庫
// ========================================

function splitDatabase(content) {
  const lines = content.replace(/\r/g, "").split("\n");

  const records = [];

  let currentHeading = "";
  let currentLines = [];

  function saveRecord() {
    const text = currentLines.join("\n").trim();

    if (text) {
      records.push({
        heading: currentHeading,
        text: text,
        fullText: (currentHeading + "\n" + text).toLowerCase()
      });
    }

    currentLines = [];
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (/^#{1,6}\s+/.test(trimmed)) {
      saveRecord();

      currentHeading = trimmed.replace(/^#{1,6}\s+/, "");
      continue;
    }

    if (!trimmed) {
      saveRecord();
      continue;
    }

    currentLines.push(trimmed);

    if (currentLines.join("\n").length >= 1000) {
      saveRecord();
    }
  }

  saveRecord();

  return records;
}

// ========================================
// 整理問題文字
// ========================================

function normalizeText(text) {
  return String(text)
    .toLowerCase()
    .replace(/[？?！!，,。；;：:、（）()「」『』【】\[\]{}"'`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ========================================
// 取得中文搜尋詞
// ========================================

function getKeywords(question) {
  const cleaned = normalizeText(question);

  const keywords = new Set();

  // 英文與數字
  const englishWords = cleaned.match(/[a-z0-9]+/g) || [];

  for (const word of englishWords) {
    if (word.length >= 2) {
      keywords.add(word);
    }
  }

  // 中文連續文字
  const chineseText = cleaned.replace(/[^一-龥]/g, "");

  // 二字、三字、四字詞組
  for (let size = 2; size <= 4; size++) {
    for (let i = 0; i <= chineseText.length - size; i++) {
      const word = chineseText.slice(i, i + size);
      keywords.add(word);
    }
  }

  return [...keywords];
}

// ========================================
// 搜尋資料庫並計算相關程度
// ========================================

function calculateScore(question, record) {
  const query = normalizeText(question);
  const content = record.fullText;

  let score = 0;

  // 完整問題直接出現在資料中
  if (query.length >= 2 && content.includes(query)) {
    score += 100;
  }

  const keywords = getKeywords(question);

  if (keywords.length === 0) {
    return {
      score,
      matched: 0,
      total: 0
    };
  }

  let matched = 0;

  for (const keyword of keywords) {
    if (content.includes(keyword)) {
      matched++;

      score += keyword.length >= 3 ? 5 : 3;
    }
  }

  const coverage = matched / keywords.length;

  score += coverage * 20;

  return {
    score,
    matched,
    total: keywords.length
  };
}

// ========================================
// 資料庫檢索
// ========================================

function searchDatabase(question) {
  const results = knowledgeRecords.map(record => {
    const result = calculateScore(question, record);

    return {
      record,
      score: result.score,
      matched: result.matched,
      total: result.total,
      coverage: result.total > 0
        ? result.matched / result.total
        : 0
    };
  });

  results.sort((a, b) => b.score - a.score);

  // 至少需要命中足夠的關鍵字
  const validResults = results.filter(item => {
    if (item.score < 5 || item.matched === 0) {
      return false;
    }

    const minimumMatches = Math.min(
      2,
      item.total
    );

    return item.matched >= minimumMatches;
  });

  return validResults.slice(0, 3);
}

// ========================================
// 組合回答
// 僅顯示資料庫原文，不自行生成新資訊
// ========================================

function findAnswer(question) {
  const results = searchDatabase(question);

  if (results.length === 0) {
    return NOT_FOUND_MESSAGE;
  }

  const best = results[0];

  // 命中比例太低，視為沒有找到答案
  if (best.coverage < 0.25) {
    return NOT_FOUND_MESSAGE;
  }

  const selectedResults = results.filter(item => {
    return item.score >= Math.max(5, best.score * 0.5);
  });

  if (selectedResults.length === 0) {
    return NOT_FOUND_MESSAGE;
  }

  const answerParts = [];

  for (const item of selectedResults) {
    const heading = item.record.heading;

    const content = item.record.text;

    const section = heading
      ? "【" + heading + "】\n" + content
      : content;

    if (!answerParts.includes(section)) {
      answerParts.push(section);
    }
  }

  if (answerParts.length === 0) {
    return NOT_FOUND_MESSAGE;
  }

  return "鼠鼠從資料庫找到以下內容：\n\n" +
    answerParts.join("\n\n") +
    "\n\n—— 以上為教學資料庫原文。";
}

// ========================================
// 顯示訊息
// ========================================

function addMessage(type, text) {
  const message = document.createElement("div");
  message.className = "message " + type;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = type === "user" ? "👤" : "🐹";

  const content = document.createElement("div");

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  const meta = document.createElement("div");
  meta.className = "message-meta";
  meta.textContent = type === "user" ? "你" : "鼠鼠";

  content.appendChild(bubble);
  content.appendChild(meta);

  message.appendChild(avatar);
  message.appendChild(content);

  chatBox.appendChild(message);

  chatBox.scrollTop = chatBox.scrollHeight;
}

// ========================================
// 送出問題
// ========================================

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const question = questionInput.value.trim();

  if (!question) {
    return;
  }

  if (!databaseReady) {
    addMessage(
      "bot",
      "鼠鼠目前還沒有成功載入資料庫，請確認 knowledge.md 是否與 index.html 放在同一個資料夾，並且已經發布到網站。"
    );
    return;
  }

  addMessage("user", question);

  questionInput.value = "";
  sendBtn.disabled = true;
  sendBtn.textContent = "搜尋中";

  // 只搜尋資料庫
  setTimeout(() => {
    try {
      const answer = findAnswer(question);

      lastAnswer = answer;

      addMessage("bot", answer);

    } catch (error) {
      console.error("搜尋錯誤：", error);

      const errorMessage =
        "鼠鼠搜尋資料庫時發生問題，請稍後再試。";

      lastAnswer = errorMessage;
      addMessage("bot", errorMessage);

    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = "送出";
      questionInput.focus();
    }
  }, 150);
});

// ========================================
// 清除對話
// ========================================

document.getElementById("clearBtn").addEventListener("click", function() {
  chatBox.innerHTML = "";

  lastAnswer = "";

  addMessage(
    "bot",
    "吱吱！對話已經清除囉！有什麼全聯工作的問題都可以問我。"
  );
});

// ========================================
// 朗讀回答
// ========================================

document.getElementById("readBtn").addEventListener("click", function() {
  if (!lastAnswer) {
    alert("目前還沒有可以朗讀的回答！");
    return;
  }

  if (!("speechSynthesis" in window)) {
    alert("你的瀏覽器不支援語音朗讀。");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(lastAnswer);

  speech.lang = "zh-TW";
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
});

// ========================================
// 停止朗讀
// ========================================

document.getElementById("stopBtn").addEventListener("click", function() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

// ========================================
// 語音輸入
// ========================================

document.getElementById("voiceBtn").addEventListener("click", function() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("目前瀏覽器不支援語音輸入，請使用最新版 Chrome 或 Edge。");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "zh-TW";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = function() {
    document.getElementById("voiceBtn").textContent =
      "🎤 正在聆聽……";
  };

  recognition.onresult = function(event) {
    const result = event.results[0][0].transcript;

    questionInput.value = result;
    questionInput.focus();
  };

  recognition.onerror = function(event) {
    console.error("語音辨識錯誤：", event.error);
    alert("語音輸入失敗，請確認麥克風權限。");
  };

  recognition.onend = function() {
    document.getElementById("voiceBtn").textContent =
      "🎤 語音輸入";
  };

  recognition.start();
});

// ========================================
// 啟動
// ========================================

loadDatabase();

</script>
</body>
</html>
