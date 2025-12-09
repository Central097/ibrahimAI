const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { OpenAI } = require("openai");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Replace with your OpenAI API key
const openai = new OpenAI({ apiKey: "YOUR_OPENAI_API_KEY" });

app.post("/ask", async (req, res) => {
    const { question } = req.body;
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are Ibrahim's AI 🌙, an Islamic knowledge assistant. Answer questions respectfully and simply."
                },
                { role: "user", content: question }
            ]
        });
        res.json({ answer: response.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("Ibrahim's AI server running on port 3000"));
