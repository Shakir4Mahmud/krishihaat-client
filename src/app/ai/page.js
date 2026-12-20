import { HarvestAssistant } from "@/components/ai/HarvestAssistant";

export const metadata = {
  title: "AI Assistant",
  description: "Ask KrishiHaat's Gemini-powered assistant about crops, harvests and pre-orders.",
};

export default function AiPage() {
  return <HarvestAssistant />;
}
