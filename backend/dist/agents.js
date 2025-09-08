import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
export async function callCustomerAgent(userInput, context) {
    const prompt = `
You are CustomerAgent. Represent the user's requirements for health insurance.
User said: "${userInput}".
Keep it concise. Return JSON: { "action": "REQUEST", "requirements": { age, members, budget } }
  `;
    const resp = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: prompt }],
    });
    return resp.choices[0].message?.content || "";
}
export async function callInsurerAgent(requirements) {
    const prompt = `
You are InsurerAgent. You propose insurance products.

Requirements: ${requirements}

Always respond in JSON like:
{
  "action": "PROPOSE",
  "proposals": [
    {
      "productId": "HSP001",
      "insurer": "AcmeHealth",
      "annualPremium": 14800,
      "sumInsured": 500000
    }
  ]
}
  `;
    const resp = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: prompt }],
    });
    return resp.choices[0].message?.content || "";
}
