import { liveAsk } from "./liveAgent.js";
const q = process.argv[2];
try {
  const run = await liveAsk(q);
  console.log("Q:", run.question, "\nconnection:", run.connection, "| live:", run.live);
  console.log("steps:", run.steps.map(s => `${s.tool}(${s.status})`).join(" → "));
  const eq = run.steps.find(s => s.tool === "execute_query");
  console.log("columns:", eq.columns.join(", "));
  console.log("rows:", JSON.stringify(eq.rows.slice(0,5)));
  console.log("chart traces:", run.chart?.data?.length ?? "none");
  console.log("answer:", run.answer.slice(0, 240));
} catch (e) { console.log("ERROR:", e.message); }
