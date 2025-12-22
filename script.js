// Quiz data model
const questions = [
    {
        id: 1,
        text: "Should we litter?",
        videoId: "PmbOizXQtSY",
        options: [
            { id: "a", text: "Yes, we should litter", correct: false },
            { id: "b", text: "No, we should not litter", correct: true },
            { id: "c", text: "It is not littering if you are not in a public place", correct: false },
            { id: "d", text: "It is not littering if you are not in a public place", correct: false }
        ],
        explanation: "Littering is not only about putting trash in a bin, it is about putting trash in a place where it is not supposed to be."
    },
    {
        id: 2,
        text: "What mistake did the kid do while brushing his teeth?",
        videoId: "Yk-0OalMtDs",
        options: [
            { id: "a", text: "Did not brush his teeth properly", correct: false },
            { id: "b", text: "Did not brush his teeth for 2 minutes", correct: false },
            { id: "c", text: "Left tap on while brushing his teeth", correct: true},
            { id: "d", text: "Did not brush his teeth for 4 minutes", correct: false }
        ],
        explanation: "It is important to close the tap while brushing your teeth to stop the water from running down the drain and to save water."
    },
    {
        id: 3,
        text: "Is putting lights on bad?",
        videoId: "",
        options: [
            { id: "a", text: "Yes, it is bad", correct: true },
            { id: "b", text: "No, it is good", correct: false },
            { id: "c", text: "It is good for the environment", correct: false },
            { id: "d", text: "It is good for the economy", correct: false }
        ],
        explanation: "Putting lights on is bad for the environment and the economy"
    },
    {
        id: 4,
        text: "Should we recycle plastic bottles when possible?",
        videoId: "",
        options: [
            { id: "a", text: "Yes, recycling reduces waste", correct: true },
            { id: "b", text: "No, recycling doesn't help", correct: false },
            { id: "c", text: "Only if they're very dirty", correct: false },
            { id: "d", text: "Only if made of glass", correct: false }
        ],
        explanation: "Recycling plastic reduces landfill waste and the need for new plastic production."
    },
    {
        id: 5,
        text: "Is it safe to run with scissors?",
        videoId: "",
        options: [
            { id: "a", text: "Yes, it's fine", correct: false },
            { id: "b", text: "Only when supervised", correct: false },
            { id: "c", text: "No, it's dangerous", correct: true },
            { id: "d", text: "Only outdoors", correct: false }
        ],
        explanation: "Running with sharp objects can cause serious injuries; walk and keep them pointed down."
    },
    {
        id: 6,
        text: "When crossing the road, should you look both ways first?",
        videoId: "",
        options: [
            { id: "a", text: "Yes, always look both ways", correct: true },
            { id: "b", text: "No, just listen for cars", correct: false },
            { id: "c", text: "Only at night", correct: false },
            { id: "d", text: "Only if traffic is heavy", correct: false }
        ],
        explanation: "Looking both ways helps you spot oncoming vehicles and cross safely."
    },
    {
        id: 7,
        text: "Is it safe to share your account passwords with friends?",
        videoId: "",
        options: [
            { id: "a", text: "Yes, if you trust them", correct: false },
            { id: "b", text: "No, never share passwords", correct: true },
            { id: "c", text: "Only for games", correct: false },
            { id: "d", text: "Only temporary ones", correct: false }
        ],
        explanation: "Sharing passwords can compromise your privacy and security; use account-sharing features instead."
    },
    {
        id: 8,
        text: "Should you overwater indoor plants frequently?",
        videoId: "",
        options: [
            { id: "a", text: "Yes, they always need more water", correct: false },
            { id: "b", text: "No, overwatering can harm plants", correct: true },
            { id: "c", text: "Only in winter", correct: false },
            { id: "d", text: "Only if leaves are brown", correct: false }
        ],
        explanation: "Most indoor plants prefer well-drained soil and can suffer root rot if overwatered."
    }
];
    
// State
let currentIndex = 0;
const selectedAnswersByQuestionId = new Map();
let submitted = false;

// Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const feedbackEl = document.getElementById("feedback");
const resultEl = document.getElementById("result");
const videoEl = document.getElementById("video");
const videoWrapperEl = document.getElementById("videoWrapper");
const videoFallbackEl = document.getElementById("videoFallback");
const videoLinkEl = document.getElementById("videoLink");

// Set to true to disable iframe embeds globally and show links only
const FORCE_LINK_ONLY = false;

function extractYoutubeId(idOrUrl) {
    if (!idOrUrl) return "";
    // If already a plain ID (11 chars typical), return as-is
    if (/^[a-zA-Z0-9_-]{11}$/.test(idOrUrl)) return idOrUrl;
    // Try to extract from common URL forms
    const match = String(idOrUrl).match(/[?&]v=([a-zA-Z0-9_-]{11})|youtu\.be\/(.{11})|embed\/(.{11})/);
    if (!match) return "";
    return (match[1] || match[2] || match[3] || "").slice(0, 11);
}

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

function renderQuestion() {
    const q = questions[currentIndex];
    questionEl.textContent = q.text;
    progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

    if (videoEl && videoWrapperEl) {
        if (q.videoId) {
            const id = extractYoutubeId(q.videoId);
            const base = "https://www.youtube-nocookie.com/embed/";
            let params = "?rel=0&modestbranding=1&playsinline=1";
            if (location.protocol === "http:" || location.protocol === "https:") {
                try {
                    params += `&origin=${encodeURIComponent(location.origin)}`;
                } catch (_) { /* ignore */ }
            }
            const nextSrc = `${base}${id}${params}`;
            // Update fallback link
            if (videoFallbackEl && videoLinkEl) {
                videoLinkEl.href = `https://www.youtube.com/watch?v=${id}`;
                videoFallbackEl.style.display = "block";
            }
            if (FORCE_LINK_ONLY) {
                // Link-only mode
                videoEl.src = "";
                videoWrapperEl.style.display = "none";
            } else {
                // Embed mode
                videoEl.src = nextSrc;
                videoWrapperEl.style.display = "";
            }
        } else {
            // Hide video when none is provided for this question
            videoEl.src = "";
            videoWrapperEl.style.display = "none";
            if (videoFallbackEl) videoFallbackEl.style.display = "none";
        }
    }

    optionsEl.innerHTML = "";
    q.options.forEach((opt) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.className = "option";
        btn.type = "button";
        btn.textContent = opt.text;
        btn.dataset.optionId = opt.id;

        const saved = selectedAnswersByQuestionId.get(q.id);
        if (saved === opt.id) {
            btn.classList.add("selected");
        }

        btn.addEventListener("click", () => {
            if (submitted) return; // lock after submit
            selectedAnswersByQuestionId.set(q.id, opt.id);
            updateOptionSelection();
            updateNavState();
            feedbackEl.textContent = "";
        });

        li.appendChild(btn);
        optionsEl.appendChild(li);
    });

    updateOptionSelection();
    updateNavState();
}

function updateOptionSelection() {
    const q = questions[currentIndex];
    const selectedId = selectedAnswersByQuestionId.get(q.id);
    document.querySelectorAll(".option").forEach((el) => {
        el.classList.toggle("selected", el.dataset.optionId === selectedId);
    });
}

function updateNavState() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === questions.length - 1 || submitted;
    submitBtn.disabled = selectedAnswersByQuestionId.size < questions.length || submitted;
}

function goNext() {
    if (currentIndex < questions.length - 1) {
        currentIndex += 1;
        feedbackEl.textContent = "";
        renderQuestion();
    }
}

function goPrev() {
    if (currentIndex > 0) {
        currentIndex -= 1;
        feedbackEl.textContent = "";
        renderQuestion();
    }
}

function submitQuiz() {
    if (submitted) return;
    if (selectedAnswersByQuestionId.size < questions.length) {
        feedbackEl.textContent = "Please answer all questions before submitting.";
        return;
    }
    submitted = true;

    let score = 0;
    questions.forEach((q, idx) => {
        const selectedId = selectedAnswersByQuestionId.get(q.id);
        const correctOption = q.options.find((o) => o.correct);
        if (selectedId === correctOption.id) score += 1;

        if (idx === currentIndex) {
            // mark current question options for visual feedback
            document.querySelectorAll(".option").forEach((el) => {
                const isSelected = el.classList.contains("selected");
                const isCorrect = el.dataset.optionId === correctOption.id;
                el.classList.toggle("correct", isCorrect);
                el.classList.toggle("incorrect", isSelected && !isCorrect);
            });
        }
    });

    const percent = Math.round((score / questions.length) * 100);
    resultEl.hidden = false;
    resultEl.textContent = `Your score: ${score}/${questions.length} (${percent}%)`;
    feedbackEl.textContent = "Submitted! Review your answers or reload to try again.";
    updateNavState();
}

prevBtn.addEventListener("click", goPrev);
nextBtn.addEventListener("click", goNext);
submitBtn.addEventListener("click", submitQuiz);

// Initialize
renderQuestion();

