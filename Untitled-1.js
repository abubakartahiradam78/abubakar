api/help.js
export default async function handler(req, res) {
  const question = req.body.question;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a helpful tutor. Explain step by step." },
        { role: "user", content: question }
      ]
    })
  });

  const data = await response.json();
  res.status(200).json(data);
}
const response = await fetch("/api/help", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ question })
});

const data = await response.json();
answerBox.innerText = data.choices[0].message.content;
