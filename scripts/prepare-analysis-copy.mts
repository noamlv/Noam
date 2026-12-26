import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { z } from "zod";
import { analysisLibrary } from "../lib/analysis-library.ts";

// Local drafts only: the production build never needs Ollama or a provider key.
const port = Number(process.env.NOAM_OLLAMA_PORT ?? 11434);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Puerto local inválido");
const schema = z.object({
  title: z.string().trim().min(3).max(100),
  summary: z.string().trim().min(25).max(480),
  answer: z.string().trim().min(25).max(480)
});
const file = "content/analysis-copy.json";
const reviewed = await readFile(file, "utf8").catch((error) => {
  if (error.code === "ENOENT") return "{}";
  throw error;
});
const existing = JSON.parse(reviewed);
const drafts: Record<string, unknown> = {};
for (const { slug, title, description, period, findings } of analysisLibrary) {
  const source = JSON.stringify({ title, description, period, findings });
  const revision = createHash("sha256").update(source).digest("hex");
  if (existing[slug]?.revision === revision) {
    drafts[slug] = existing[slug];
    continue;
  }
  const result = await fetch(`http://127.0.0.1:${port}/api/generate`, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(120_000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "qwen3:4b-instruct-2507-q4_K_M",
      stream: false,
      format: "json",
      system: [
        "Use only the facts in this public Peruvian study. Return a JSON object with three string fields.",
        "title: translate the title into natural English.",
        "summary: in two short English sentences explain what people can compare and one specific finding.",
        "answer: translate the summary into plain Spanish for a visitor asking about this topic.",
        "Do not add facts. Keep dates, numbers and critical distinctions such as partial results and records versus people."
      ].join(" "),
      prompt: source,
      options: { temperature: 0, num_predict: 420 }
    })
  });
  if (!result.ok) throw new Error(`${slug}: Ollama HTTP ${result.status}`);
  const { response } = await result.json();
  drafts[slug] = { revision, ...schema.parse(JSON.parse(response)) };
  console.log(`Borrador: ${slug}`);
}
await mkdir("tmp", { recursive: true });
await writeFile("tmp/analysis-copy.json", JSON.stringify(drafts, null, 2) + "\n");
console.log(`Revisar tmp/analysis-copy.json antes de incorporar cambios en ${file}.`);
