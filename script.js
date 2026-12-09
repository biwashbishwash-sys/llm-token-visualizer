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
        let lastTokenCount = 0;

        function updateCost() {
            const pricePerMillion = parseFloat(modelSelect.value);


            const cost = (lastTokenCount / 1_000_000) * pricePerMillion;
            document.getElementById("costCount").innerText = cost.toFixed(6);
        }

        async function analyzeText() {
            const response = await fetch("/tokenize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: userInput.value })
            });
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
            const formattedList = result.tokens.map(tk => `'${tk.replace(/\n/g, "\\n")}'`).join(", ");
            document.getElementById("arrayOutput").innerText = `${formattedList}`;


            result.tokens.forEach((tk, i) => {
                const tokenId = result.encode[i];

                // Colored token
                const span = document.createElement("span");
                span.className = "token";
                span.style.backgroundColor = colors[tokenId % colors.length];
                span.title = `Token ID: ${tokenId}`;
                span.innerText = tk.replace(/ /g, "·");
                output.appendChild(span);

                // Raw numeric ID
                const idSpan = document.createElement("span");
                idSpan.className = "token-id";
                idSpan.innerText = tokenId;
                idOutput.appendChild(idSpan);
            });
        }

        userInput.addEventListener("input", analyzeText);
        modelSelect.addEventListener("change", updateCost);
        document.getElementById("clearBtn").addEventListener("click", () => {
            userInput.value = "";
            analyzeText();
        });
        
        const viewSelect = document.getElementById("viewSelect");

            viewSelect.addEventListener("change", () => {
                const selected = viewSelect.value;

                document.getElementById("visualSection").style.display = 
                    (selected === "all" || selected === "visual") ? "block" : "none";

                document.getElementById("idsSection").style.display = 
                    (selected === "all" || selected === "ids") ? "block" : "none";

                document.getElementById("decodedSection").style.display = 
                    (selected === "all" || selected === "decoded") ? "block" : "none";
            });