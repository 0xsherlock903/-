
const questions = {
  "أحاديث": [
    {
      q: "ما هو الحديث الذي يبدأ بـ (إنما الأعمال...)?",
      options: ["بالنيات", "بالأهداف", "بالعزائم", "بالأقوال"],
      answer: "بالنيات"
    }
  ],
  "أسئلة_عامة": [
    {
      q: "ما هو أكبر كوكب في المجموعة الشمسية؟",
      options: ["الأرض", "زحل", "المشتري", "المريخ"],
      answer: "المشتري"
    }
  ],
  "إعلام": [
    {
      q: "من هو مؤسس قناة الجزيرة؟",
      options: ["وضاح خنفر", "حمد بن خليفة", "فيصل القاسم", "جمال ريان"],
      answer: "حمد بن خليفة"
    }
  ],
  "تاريخ": [
    {
      q: "في أي عام سقطت الدولة الأموية؟",
      options: ["132 هـ", "100 هـ", "200 هـ", "50 هـ"],
      answer: "132 هـ"
    }
  ],
  "مسلسلات": [
    {
      q: "من هو بطل مسلسل 'الهيبة'؟",
      options: ["تيم حسن", "قصي خولي", "عابد فهد", "باسل خياط"],
      answer: "تيم حسن"
    },
    {
      q: "من بطلة مسلسل 'Friends'؟",
      options: ["Rachel", "Monica", "Phoebe", "كلهم"],
      answer: "كلهم"
    }
  ],
  "خمن_الصورة": [
    {
      q: "من في الصورة؟",
      image: "images/actor_arab.jpg",
      options: ["محمد رمضان", "تيم حسن", "أحمد حلمي", "قصي خولي"],
      answer: "تيم حسن"
    },
    {
      q: "من في الصورة؟",
      image: "images/actor_foreign.jpg",
      options: ["Leonardo DiCaprio", "Brad Pitt", "Johnny Depp", "Tom Cruise"],
      answer: "Brad Pitt"
    },
    {
      q: "ما هذا الشعار؟",
      image: "images/brand_logo.jpg",
      options: ["Nike", "Adidas", "Apple", "Samsung"],
      answer: "Apple"
    }
  ]
};

let currentQuestionIndex = 0;
let currentCategory = "";
let score = 0;
let timer;
let timeLeft = 60;

const categorySelect = document.getElementById("category-select");
const startBtn = document.getElementById("start-btn");
const questionBox = document.getElementById("question-box");
const questionDiv = document.getElementById("question");
const questionImage = document.getElementById("question-image");
const optionsDiv = document.getElementById("options");
const timerDiv = document.getElementById("timer");
const scoreDiv = document.getElementById("score");

startBtn.onclick = () => {
  currentCategory = categorySelect.value;
  if (!currentCategory || !questions[currentCategory]) return;
  currentQuestionIndex = 0;
  score = 0;
  questionBox.style.display = "block";
  scoreDiv.style.display = "none";
  showQuestion();
};

function showQuestion() {
  clearInterval(timer);
  timeLeft = 60;
  timerDiv.innerText = `الوقت المتبقي: ${timeLeft} ثانية`;
  timer = setInterval(() => {
    timeLeft--;
    timerDiv.innerText = `الوقت المتبقي: ${timeLeft} ثانية`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);

  const categoryQuestions = questions[currentCategory];
  if (currentQuestionIndex >= categoryQuestions.length) {
    endGame();
    return;
  }

  const q = categoryQuestions[currentQuestionIndex];
  questionDiv.innerText = q.q;
  optionsDiv.innerHTML = "";
  if (q.image) {
    questionImage.src = q.image;
    questionImage.style.display = "block";
  } else {
    questionImage.style.display = "none";
  }

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => {
      clearInterval(timer);
      if (opt === q.answer) score++;
      nextQuestion();
    };
    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  currentQuestionIndex++;
  showQuestion();
}

function endGame() {
  questionBox.style.display = "none";
  scoreDiv.innerText = `انتهت اللعبة! نتيجتك: ${score}`;
  scoreDiv.style.display = "block";
}
