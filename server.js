
import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("ZEYPOL está funcionando!");
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Envie uma mensagem." });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Você é ZEYPOL, uma inteligência artificial amigável e inteligente. Responda em português.",
      input: message
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao conversar com ZEYPOL." });
  }
});

app.listen(process.env.PORT || 3000);
