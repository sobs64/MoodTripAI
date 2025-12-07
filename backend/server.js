import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ---- Replace with your key ----
// Use environment variable for security
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";

// ---- Helper function: call OpenAI ----
async function callOpenAI(messages) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      messages,
      temperature: 0.7,
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

// ---- Main API Route ----
app.post("/generate", async (req, res) => {
  const { mood, duration, people } = req.body;

  try {
    const systemPrompt = `
You are MoodTripAI. You MUST return **strict JSON** with the following keys:

{
  "destination": "string",
  "coordinates": {
    "latitude": 0.0,
    "longitude": 0.0
  },
  "overview": "string",
  "weather": {
    "summary": "string",
    "temperature": "string",
    "tips": "string"
  },
  "activities": [
    "activity 1",
    "activity 2",
    "activity 3"
  ],
  "hotels": {
    "budget": ["hotel 1", "hotel 2"],
    "midrange": ["hotel 1", "hotel 2"],
    "luxury": ["hotel 1", "hotel 2"]
  },
  "budget": {
    "minimum": "string",
    "comfortable": "string",
    "notes": "string"
  }
}

- NO paragraphs
- NO markdown
- NO prose
- Only return JSON
`;


    const userPrompt = `
Mood: ${mood}
Duration: ${duration}
Travellers: ${people}

Generate the best destination and a complete trip plan.
`;

    const result = await callOpenAI([
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ]);

    // Try parsing JSON output
    let json;
    try {
      json = JSON.parse(result);
    } catch (e) {
      json = { error: "AI did not return valid JSON", raw: result };
    }

    console.log("Backend sending response:", JSON.stringify(json).substring(0, 200));
    res.json(json);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
