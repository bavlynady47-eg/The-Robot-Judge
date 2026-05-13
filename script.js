const statusText = document.getElementById('status');
const resultText = document.getElementById('final-decision');
const loader = document.getElementById('loader');
const inputField = document.getElementById('optionsInput');
const btn = document.getElementById('executeBtn');

const processMessages = [
    "ESTABLISHING SECURE CONNECTION...",
    "UPLOADING OPTIONS TO CLOUD...",
    "ANALYZING PROBABILITY VECTORS...",
    "RUNNING HEURISTIC ALGORITHMS...",
    "DECISION FINALIZED."
];

btn.addEventListener('click', () => {
    const rawInput = inputField.value;
    if (!rawInput) return alert("CRITICAL ERROR: NO OPTIONS DETECTED");

    const options = rawInput.split(',').map(item => item.trim()).filter(item => item !== "");
    
    if (options.length < 2) return alert("ERROR: AT LEAST 2 OPTIONS REQUIRED");

    // UI Reset
    btn.disabled = true;
    resultText.innerText = "";
    loader.classList.remove('hidden');
    
    let step = 0;
    const processInterval = setInterval(() => {
        statusText.innerText = processMessages[step];
        step++;
        
        if (step >= processMessages.length) {
            clearInterval(processInterval);
            renderResult(options);
        }
    }, 700);
});

function renderResult(options) {
    loader.classList.add('hidden');
    const winner = options[Math.floor(Math.random() * options.length)];
    resultText.innerText = ">> " + winner.toUpperCase();
    btn.disabled = false;
}

