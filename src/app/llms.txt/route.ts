import { llmsSummary } from "@/lib/llms";

export function GET() {
  return new Response(llmsSummary(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
