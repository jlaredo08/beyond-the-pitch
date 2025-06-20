
export default async function handler(req, res) {
  const { repCompany, linkedin, targetCompany, style } = req.body;

  const prompt = `
You're a GTM strategist working at ${repCompany}. 
You’re reaching out to a contact whose LinkedIn is: ${linkedin} 
and who works at: ${targetCompany}.
Use the outreach tone: "${style}".

Generate:
1. Cold email (with subject)
2. LinkedIn DM
3. Cold call opener
4. CTA to move the conversation forward

Use Sandler methodology if relevant. Keep it sharp and tailored.
`;

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7
      })
    });

    const json = await openaiRes.json();
    const output = json.choices?.[0]?.message?.content || "No output";

    res.status(200).json({ output });
  } catch (e) {
    res.status(500).json({ error: "Something went wrong", details: e.message });
  }
}
