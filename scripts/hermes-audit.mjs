#!/usr/bin/env node
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  auditPath,
  formatTextReport,
  shouldFail,
} from "./lib/hermes-audit.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const failOnArg = args.find((arg) => arg.startsWith("--fail-on="));
const failOn = (failOnArg?.split("=")[1] ?? "high").toLowerCase();
const targetArg = args.find((arg) => !arg.startsWith("--")) ?? ".";
const target = path.resolve(process.cwd(), targetArg);

const validLevels = new Set(["low", "medium", "high", "critical"]);
if (!validLevels.has(failOn)) {
  console.error(`Invalid --fail-on value: ${failOn}`);
  console.error("Use one of: low, medium, high, critical");
  process.exit(2);
}

try {
  await fs.access(target);
  const findings = await auditPath(target);

  if (json) {
    console.log(
      JSON.stringify(
        {
          target,
          failOn,
          failed: shouldFail(findings, failOn),
          findings,
        },
        null,
        2,
      ),
    );
  } else {
    console.log(formatTextReport(findings));
    console.log(`Scanned: ${target}`);
    console.log(`Fail-on: ${failOn}`);
  }

  if (shouldFail(findings, failOn)) process.exitCode = 1;
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 2;
}
