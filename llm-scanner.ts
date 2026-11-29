// llm-scanner.ts
import OpenAI from 'openai';
import * as fs from 'fs';

// DeepSeek uses the OpenAI library format
const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || 'YOUR_DEEPSEEK_API_KEY_HERE',
  baseURL: 'https://api.deepseek.com/v1', 
});

export async function llmScanFile(filePath: string) {
  const sourceCode = fs.readFileSync(filePath, 'utf8');
  console.log(`\n🤖 Running DeepSeek LLM Semantic Review on ${filePath}...`);

  const prompt = `
    You are an expert AI Security Guardrail. Review the following AI-generated code.
    Analyze it for logic flaws, hallucinated packages, or subtle security vulnerabilities.
    Return your response STRICTLY as a JSON array of objects with this schema:
    [{ "line": number, "issue": "description", "severity": "HIGH" | "MEDIUM" | "LOW" }]
    If there are no issues, return []. Do not include markdown formatting like \`\`\`json.

    Code to analyze:
    ${sourceCode}
  `;

  try {
    const response = await deepseek.chat.completions.create({
      model: 'deepseek-coder', 
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.1,
    });

    const responseText = response.choices[0].message.content || '[]';
    return JSON.parse(responseText);
  } catch (error) {
    console.error("LLM Scan failed. Check your API key.", error);
    return [];
  }
}