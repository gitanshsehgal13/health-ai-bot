import type { Conversation } from "./types";
import { saveConversation } from "./db.js";
import { callCustomerAgent, callInsurerAgent } from "./agents.js";

export async function startConversation(
  userId: string,
  userInput: string
): Promise<Conversation> {
  const conv: Conversation = {
    id: `conv_${Date.now()}`,
    userId,
    transcript: [{ from: "user", text: userInput }],
    payment: { status: "pending" },
  };

  // 1. Customer agent reformulates
  const customerResp = await callCustomerAgent(userInput, "");
  conv.transcript.push({ from: "customer_agent", text: customerResp });

  // 2. Insurer agent proposes
  const insurerResp = await callInsurerAgent(customerResp);
  conv.transcript.push({ from: "insurer_agent", text: insurerResp });

  // 3. Send payment link (mock)
  const paymentLink = `https://pay.example.com/${conv.id}`;
  conv.transcript.push({
    from: "insurer_agent",
    text: `Payment link: ${paymentLink}`,
  });
  conv.payment = { status: "assumed_success", link: paymentLink };

  // 4. Insurer confirms issuance
  conv.transcript.push({ from: "system", text: "Payment assumed successful" });
  conv.transcript.push({
    from: "insurer_agent",
    text: "Payment confirmed. Policy ID P12345 issued.",
  });
  conv.policy = { id: "P12345", status: "issued" };

  saveConversation(conv);
  return conv;
}
