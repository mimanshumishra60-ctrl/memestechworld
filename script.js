// Scroll Animation Logic
function handleScroll() {
    const elements = document.querySelectorAll('.scroll');
    const windowHeight = window.innerHeight;

    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < windowHeight - 100) {
            el.classList.add('active');
        }
    });
}

// Meme Generator Logic
function generateMeme() {
    const topic = document.getElementById('topic').value;
    const output = document.getElementById('meme-output');

    // Rule-based random text generation (simulating AI)
    const memes = {
        coding: [
            "Why did the coder break up? Too many bugs in the relationship! 🐛💔",
            "Coding: Where 'it's not a bug, it's a feature' is the motto. 😎",
            "Programmer's diet: Coffee, code, repeat. ☕💻"
        ],
        exams: [
            "Exams: The only time 'I don't know' is not acceptable. 🤷‍♂️📚",
            "Studying for exams: Like debugging code, but with more panic. 😱",
            "Exam tip: If in doubt, blame the teacher. 👨‍🏫🚫"
        ],
        bugs: [
            "Bugs in code: Like uninvited guests at a party. 🐛🎉",
            "Debugging: Turning 'it works' into 'it still doesn't'. 😅",
            "Bugs: Nature's way of saying 'try again'. 🌿🔄"
        ],
        internet: [
            "Internet: Where cat videos rule the world. 🐱🌐",
            "Buffering: The internet's way of saying 'hold my beer'. 🍺⏳",
            "WiFi down: Apocalypse level event. 🚨📶"
        ]
    };

    const randomMeme = memes[topic][Math.floor(Math.random() * memes[topic].length)];
    output.textContent = randomMeme;
}

// Button Hover Interaction (CSS handles most, but JS can add dynamic effects if needed)
document.addEventListener('DOMContentLoaded', () => {
    // Attach scroll handler
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // Meme generator button
    const generateBtn = document.getElementById('generate-btn');
    if (generateBtn) {
        generateBtn.addEventListener('click', generateMeme);
    }
});
const scrollElements = document.querySelectorAll(".scroll");

function handleScroll() {
  scrollElements.forEach((el) => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll);