
// QUESTIONS
const questions = [
  {
    q: "ഇസ്‌ലാമിന്റെ അവസാന പ്രവാചകൻ ആര്?",
    options: ["മൂസാ (അ)", "ഈസാ (അ)", "മുഹമ്മദ് നബി (സ)", "ഇബ്രാഹീം (അ)"],
    answer: 2
  },
  {
    q: "ഖുർആൻ എവിടെ വെച്ചാണ് ആദ്യമായി വെളിപ്പെട്ടത്?",
    options: ["മദീന", "മക്ക", "തായിഫ്", "ബദർ"],
    answer: 1
  },
  {
    q: "ഹിജ്റ ഏത് സംഭവമാണ്?",
    options: [
      "നബി മക്കയിൽ ജനിച്ചത്",
      "മക്കയിൽ നിന്ന് മദീനയിലേക്ക് കുടിയേറൽ",
      "ഖുർആൻ പൂർണ്ണമായത്",
      "ബദർ യുദ്ധം"
    ],
    answer: 1
  },
  {
    q: "ബദർ യുദ്ധം നടന്ന വർഷം?",
    options: ["2 ഹിജ്റ", "5 ഹിജ്റ", "10 ഹിജ്റ", "1 ഹിജ്റ"],
    answer: 0
  },
  {
    q: "ഇസ്‌ലാമിന്റെ ആദ്യ ഖലീഫ ആര്?",
    options: ["ഉമർ (റ)", "ഉസ്മാൻ (റ)", "അലി (റ)", "അബൂബക്കർ (റ)"],
    answer: 3
  },
  {
    q: "ഖുർആനിൽ എത്ര സൂറകൾ ഉണ്ട്?",
    options: ["110", "114", "120", "100"],
    answer: 1
  },
  {
    q: "മക്കയിൽ ഉള്ള വിശുദ്ധ മസ്ജിദ്?",
    options: ["മസ്ജിദ് നബവി", "അൽ-അക്സാ", "മസ്ജിദ് ഹറം", "കൂബാ മസ്ജിദ്"],
    answer: 2
  },
  {
    q: "ഹിജ്റ നടന്ന നഗരം ഏത്?",
    options: ["മക്ക", "മദീന", "ജിദ്ദ", "തായിഫ്"],
    answer: 1
  },
  {
    q: "ഖുർആൻ വെളിപ്പെടുത്തിയത് ആര് വഴി?",
    options: ["ജിബ്രീൽ (അ)", "മലാഖ് മിക്കായീൽ", "ഇസ്രാഫീൽ", "അസ്രാഈൽ"],
    answer: 0
  },
  {
    q: "ബദർ യുദ്ധത്തിൽ മുസ്ലിംകൾ വിജയിച്ചതാണോ?",
    options: ["അതെ", "അല്ല", "തുല്യം", "അറിയില്ല"],
    answer: 0
  }
];

let index = 0;
let score = 0;
let time = 60;
let timer;

// LOAD QUESTION
function loadQuestion(){

  if(index >= questions.length){
    showResult();
    return;
  }

  let q = questions[index];

  document.getElementById("question").innerText = q.q;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

 q.options.forEach((opt, i) => {

  let btn = document.createElement("div");
  btn.className = "option";
  btn.innerText = opt;

  btn.onclick = () => checkAnswer(i);  // 👈 FIX

  optionsDiv.appendChild(btn);
});
}

// CHECK ANSWER
function checkAnswer(optIndex){

  if(optIndex === questions[index].answer){
    score++;
  }

  index++;
  loadQuestion();
}

// TIMER
function startTimer(){

  timer = setInterval(() => {

    time--;
    document.getElementById("time").innerText = time;

    if(time <= 0){
      clearInterval(timer);
      showResult();
    }

  },1000);
}

// RESULT
function showResult(){

  clearInterval(timer);

  let resultBox = document.getElementById("result");

  resultBox.innerHTML = `
    <h2>Your Score: ${score}/${questions.length}</h2>
    <p>${score >= 2 ? "PASS " : "FAIL 😢"}</p>
  `;

  // 🎉 CONFETTI ON PASS
  if(score >= 2 && window.confetti){

    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 }
    });

    confetti({
      particleCount: 100,
      spread: 120,
      origin: { x: 0.2 }
    });

    confetti({
      particleCount: 100,
      spread: 120,
      origin: { x: 0.8 }
    });
  }
}

// INIT
loadQuestion();
startTimer();