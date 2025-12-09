const form = document.querySelector("#chat-form");
const input = document.querySelector("#user-input");
const chatBox = document.querySelector("#chat-box");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const question = input.value;
    addMessage("user", question);
    input.value = "";

    try {
        const response = await fetch("http://localhost:3000/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        const data = await response.json();
        addMessage("ai", data.answer);
    } catch (err) {
        addMessage("ai", "⚠️ Error: " + err.message);
    }
});

function addMessage(sender, text) {
    const p = document.createElement("p");
    p.classList.add(sender === "user" ? "user-msg" : "ai-msg");
    p.innerHTML = text;
    chatBox.appendChild(p);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll
}
