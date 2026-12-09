const API_URL = "http://127.0.0.1:8000/tokenize";

const colors = [
    "#93c5fd", // Blue
    "#86efac", // Green
    "#fde047", // Yellow
    "#fca5a5", // Red
    "#d8b4fe", // Purple
    "#fdba74", // Orange
    "#5eead4", // Teal
    "#f9a8d4", // Pink
    "#cbd5e1", // Slate
    "#bef264"  // Lime
];

const userInput = document.getElementById("userInput");
const modelSelect = document.getElementById("modelSelect");
const viewSelect = document.getElementById("viewSelect");
const clearBtn = document.getElementById("clearBtn");

let lastTokenCount = 0;
let activeController = null;

function updateCost() {
    const pricePerMillion = parseFloat(modelSelect.value);
    const cost = (lastTokenCount / 1_000_000) * pricePerMillion;
    document.getElementById("costCount").innerText = cost.toFixed(6);
}

function renderEmptyState() {
    lastTokenCount = 0;
    document.getElementById("tCount").innerText = "0";
    document.getElementById("cCount").innerText = "0";
    document.getElementById("output").innerHTML = "";
    document.getElementById("idOutput").innerHTML = "";
    document.getElementById("arrayOutput").innerText = "";
    updateCost();
}

async function analyzeText() {
    const text = userInput.value;

    if (activeController) {
        activeController.abort();
    }

    if (text === "") {
        renderEmptyState();
        return;
    }

    activeController = new AbortController();

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
            signal: activeController.signal
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const result = await response.json();

        lastTokenCount = result.token_count;
        document.getElementById("tCount").innerText = result.token_count;
        document.getElementById("cCount").innerText = result.char_count;
        updateCost();

        const output = document.getElementById("output");
        const idOutput = document.getElementById("idOutput");
        output.innerHTML = "";
        idOutput.innerHTML = "";

        // Format tokens like a Python list: ['hey', ' whats', ' up', '?']
        const formattedList = result.tokens
            .map(tk => `'${tk.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n")}'`)
            .join(", ");
        document.getElementById("arrayOutput").innerText = `[${formattedList}]`;

        result.tokens.forEach((tk, i) => {
            const tokenId = result.encode[i];

            // Colored token (matching token IDs share the same color)
            const span = document.createElement("span");
            span.className = "token";
            span.style.backgroundColor = colors[tokenId % colors.length];
            span.title = `Token ID: ${tokenId}`;
            span.innerText = tk.replace(/ /g, "·").replace(/\n/g, "↵");
            output.appendChild(span);

            // Raw numeric ID
            const idSpan = document.createElement("span");
            idSpan.className = "token-id";
            idSpan.innerText = tokenId;
            idOutput.appendChild(idSpan);
        });
    } catch (error) {
        if (error.name === "AbortError") {
            return;
        }
        document.getElementById("output").innerText =
            "Unable to reach tokenizer API at http://127.0.0.1:8000. Make sure the FastAPI server is running.";
    }
}

userInput.addEventListener("input", analyzeText);
modelSelect.addEventListener("change", updateCost);

clearBtn.addEventListener("click", () => {
    userInput.value = "";
    analyzeText();
});

viewSelect.addEventListener("change", () => {
    const selected = viewSelect.value;

    document.getElementById("visualSection").style.display =
        (selected === "all" || selected === "visual") ? "block" : "none";

    document.getElementById("idsSection").style.display =
        (selected === "all" || selected === "ids") ? "block" : "none";

    document.getElementById("decodedSection").style.display =
        (selected === "all" || selected === "decoded") ? "block" : "none";
});
