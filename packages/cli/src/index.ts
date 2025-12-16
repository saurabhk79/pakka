#!/usr/bin/env node
import { Command } from "commander";
// import { init } from "./commands/init";
import { analyze } from "./commands/analyze";
import { instant } from "./commands/instant";
// import { prompt } from "./commands/prompt";

const program = new Command();

program
  .name("ctx")
  .description("Persistent repo context for AI")
  .version("0.1.0");

// program.command("init").action(init);
program.command("analyze").action(analyze);
program.command("instant").action(instant);
// program.command("prompt").argument("<task>").action(prompt);

program.parse();
