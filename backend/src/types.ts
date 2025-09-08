export type Message = {
  from: "user" | "customer_agent" | "insurer_agent" | "system";
  text: string;
};

export type Conversation = {
  id: string;
  userId: string;
  transcript: Message[];
  payment?: { status: "pending" | "assumed_success"; link?: string };
  policy?: { id?: string; status?: "issued" };
};
