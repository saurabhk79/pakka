import { ModulesContext } from "../schema/module";
import { TaskIntent } from "../schema/task";

const INTENT_KEYWORDS: Record<TaskIntent["intent"], string[]> = {
  bugfix: ["bug", "fix", "error", "issue", "crash", "broken"],
  feature: ["add", "implement", "support", "feature"],
  refactor: ["refactor", "cleanup", "restructure", "rename"],
  performance: ["optimize", "performance", "slow", "latency"],
  test: ["test", "coverage", "spec"],
  docs: ["doc", "readme", "documentation"],
  unknown: []
};

function detectIntent(text: string): TaskIntent["intent"] {
  const lower = text.toLowerCase();

  for (const [intent, words] of Object.entries(INTENT_KEYWORDS)) {
    if (words.some(w => lower.includes(w))) {
      return intent as TaskIntent["intent"];
    }
  }

  return "unknown";
}

function detectDomains(
  text: string,
  modulesContext: ModulesContext
): string[] {
  const lower = text.toLowerCase();
  const domains = new Set<string>();

  for (const moduleId of Object.keys(modulesContext.modules)) {
    if (lower.includes(moduleId.toLowerCase())) {
      domains.add(moduleId);
    }
  }

  return Array.from(domains);
}

const OPERATION_KEYWORDS = [
  "fix",
  "add",
  "remove",
  "update",
  "optimize",
  "refactor",
  "rename",
  "delete",
  "improve"
];

function detectOperations(text: string): string[] {
  const lower = text.toLowerCase();
  return OPERATION_KEYWORDS.filter(op => lower.includes(op));
}

function inferRiskLevel(
  intent: TaskIntent["intent"],
  domains: string[]
): TaskIntent["riskLevel"] {
  if (intent === "bugfix" && domains.includes("auth")) {
    return "high";
  }

  if (intent === "refactor") {
    return "medium";
  }

  if (intent === "performance") {
    return "medium";
  }

  return "low";
}

export function classifyTask(
  task: string,
  modulesContext: ModulesContext
): TaskIntent {
  const intent = detectIntent(task);
  const domains = detectDomains(task, modulesContext);
  const operations = detectOperations(task);
  const riskLevel = inferRiskLevel(intent, domains);

  return {
    raw: task,
    intent,
    domains,
    operations,
    riskLevel
  };
}
