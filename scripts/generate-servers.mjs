import { readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";

const source = new URL("../servers/", import.meta.url);
const output = new URL("../public/servers.json", import.meta.url);
const temporaryOutput = new URL(`../.servers-${process.pid}.json.tmp`, import.meta.url);
const categories = Object.keys(JSON.parse(readFileSync(new URL("../lib/server-categories.json", import.meta.url), "utf8")));
const servers = new Map();

for (const entry of readdirSync(source, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".json")) continue;

  const filename = entry.name;
  const contents = readFileSync(new URL(encodeURIComponent(filename), source), "utf8");
  let server;
  try {
    server = JSON.parse(contents);
  } catch (error) {
    throw new Error(`servers/${filename}: invalid JSON`, { cause: error });
  }

  if (typeof server?.key !== "string" || !/^[a-z][a-z0-9]*(?:[ -][a-z0-9]+)*$/i.test(server.key)) {
    throw new Error(`servers/${filename}: expected a key starting with a letter, with letters, digits, or single spaces or hyphens as separators`);
  }

  if (!categories.includes(server.category)) {
    throw new Error(`servers/${filename}: category is required and must be one of: ${categories.join(", ")}`);
  }

  const key = server.key.toLowerCase();
  const previous = servers.get(key);
  if (previous) {
    throw new Error(`servers/${filename}: duplicate key "${server.key}" in servers/${previous.filename}`);
  }
  servers.set(key, { filename, server });
}

if (servers.size === 0) {
  throw new Error("No server entries found in servers/");
}

const catalog = [...servers.keys()].sort().map((key) => {
  const { filename, server } = servers.get(key);
  const expectedFilename = `${key.replaceAll(" ", "-")}.json`;
  if (filename !== expectedFilename) {
    throw new Error(`servers/${filename}: rename this file to ${expectedFilename} to match its key`);
  }
  return server;
});

try {
  writeFileSync(temporaryOutput, `${JSON.stringify(catalog, null, 2)}\n`);
  renameSync(temporaryOutput, output);
} finally {
  rmSync(temporaryOutput, { force: true });
}
