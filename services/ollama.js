import fetch from "node-fetch";

export async function generateWithOllama(prompt) {
  const res = await fetch(`${process.env.OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "deepseek-coder:6.7b",
      stream: false,
      options: {
        num_predict: 1200,
        temperature: 0.2
      },
      prompt: `
Return ONLY JSON.
No explanations.
No markdown.

Format:
{
  "files": {
    "src/App.jsx": "code"
  }
}

USER REQUEST:
${prompt}
      `
    })
  });

  const data = await res.json();
  return data?.response;
}
