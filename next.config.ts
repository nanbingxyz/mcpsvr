import { execFileSync } from "node:child_process";
import { join } from "node:path";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) {
    execFileSync(process.execPath, [join(__dirname, "scripts/generate-servers.mjs")], {
      stdio: "inherit",
    });
  }

  return { output: "export" };
}
