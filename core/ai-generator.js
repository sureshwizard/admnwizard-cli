const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generatePortfolio(role) {
  const prompt = `
  Create a developer portfolio JSON for a ${role}.

  Return ONLY JSON:
  {
    "title": "",
    "name": "",
    "skills": [],
    "projects": [
      {
        "title": "",
        "description": "",
        "tech": [],
        "link": "",
        "impact": ""
      }
    ]
  }
  `;

  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  const text = res.choices[0].message.content;

  const json = text.match(/\{[\s\S]*\}/)[0];

  return JSON.parse(json);
}

module.exports = { generatePortfolio };