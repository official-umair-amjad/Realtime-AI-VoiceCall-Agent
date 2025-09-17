import { RealtimeAgent } from "@openai/agents/realtime";

export const greeterAgent = new RealtimeAgent({
  name: "greeter",
  handoffDescription: "Greets the user and optionally hands off to a writer",
  instructions: "Greet the user warmly and ask how you can help. Keep answers short and conversational.",
  tools: [],
  handoffs: [],
});

export default [greeterAgent];
