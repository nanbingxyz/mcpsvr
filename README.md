<p align="center">
  <img src="./public/logo.png" width="68" alt="MCPSvr logo" />
</p>

# MCPSvr

> A community-driven directory for discovering, reviewing, and contributing MCP servers.

<p align="center">
  <a href="https://github.com/nanbingxyz/mcpsvr/stargazers"><img src="https://img.shields.io/github/stars/nanbingxyz/mcpsvr?style=flat-square" alt="GitHub stars" /></a>
  <a href="https://github.com/nanbingxyz/mcpsvr/commits/master"><img src="https://img.shields.io/github/last-commit/nanbingxyz/mcpsvr?style=flat-square" alt="Last commit" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/MCP-community%20directory-6f42c1?style=flat-square" alt="Community directory" />
</p>

[中文说明](./README_cn.md)

MCPSvr is a lightweight web directory for Model Context Protocol servers. It helps developers browse available servers, understand how each one is configured, and contribute new entries through pull requests.

Each server has its own JSON file in `servers/`. MCP clients such as [5ire](http://github.com/nanbingxyz/5ire) can fetch the full registry at [`/servers.json`](https://mcpsvr.com/servers.json) to install and run supported servers directly.

https://github.com/user-attachments/assets/3d1ec8db-2041-4f2d-b72c-eb8ae17ab31c

## Table of Contents
- [Why MCPSvr](#why-mcpsvr)
- [What You Can Do](#what-you-can-do)
- [Project Structure](#project-structure)
- [Run Locally](#run-locally)
- [How to Add a Server](#how-to-add-a-server)
- [Server Schema](#server-schema)
- [Server Categories](#server-categories)
- [Parameter Placeholders](#parameter-placeholders)
- [Contribution Notes](#contribution-notes)

## Why MCPSvr

MCP servers are growing fast, but good discovery is still fragmented. MCPSvr gives the ecosystem a simple shared registry with enough metadata for humans to evaluate tools and for clients to automate setup.

## What You Can Do

- Discover MCP servers by keyword, category, or both
- Review runtime commands, arguments, environment variables, and homepage links
- Contribute new servers or improve existing metadata via pull requests
- Reuse the registry in MCP clients that support direct installation

## Project Structure

```text
.
├── app/                # Next.js app router pages
├── components/         # Reusable UI components
├── lib/                # Utility helpers
├── public/             # Static assets and generated servers.json
├── scripts/            # Registry generator
├── servers/            # One JSON file per MCP server
└── README_cn.md        # Chinese README
```

## Run Locally

### Prerequisites
- Node.js 18+
- npm (or another package manager compatible with `package-lock.json`)

### Install
```bash
npm install
```

### Start the development server
```bash
npm run dev
```

Then open `http://localhost:3000`.

### Build for production
```bash
npm run build
```

Serve `out/` with a static web server. The full registry is exported to `out/servers.json`.

## How to Add a Server

1. Fork the repository and create a JSON file directly under `servers/`. Use the `key` in lowercase as the filename, replace spaces with hyphens, and add the `.json` extension. For example, `MyServer` goes in `servers/myserver.json`.
2. Put one JSON object in the file using the schema below. When updating an existing server, edit its existing file.
3. Run `npm run generate:servers` from the repository root to validate the files and regenerate the registry.
4. Open a pull request with the server's JSON file and a link to the project homepage or documentation. The generated `public/servers.json` is excluded from version control.

The generator sorts the published array alphabetically by `key`, ignoring case. `npm run dev` and `npm run build` both run it automatically at startup.

## Server Schema

```json
{
  "name": "Server Identifier",
  "key": "MyServer",
  "category": "developer-tools",
  "description": "Concise implementation overview",
  "command": "Execution environment specifier (for example uvx, npx, python, node)",
  "args": [
    "Required runtime arguments"
  ],
  "env": {
    "ENVIRONMENT_VARIABLE": "Value assignment"
  },
  "homepage": "Official documentation URL"
}
```

### Field Guidelines
- `key` is case-insensitively unique and starts with an ASCII letter or digit. Single spaces or hyphens may separate groups of letters and digits.
- `category` is required. Use exactly one lowercase English value from the table below, as a JSON string.
- `name` is optional and falls back to `key` when omitted
- `env` and `homepage` are optional but strongly recommended
- Keep descriptions short and practical so clients can display them cleanly

## Server Categories

Choose the category for the main task a user would install the server to do. For a server with several capabilities, use the one emphasized in its documentation. A PostgreSQL connector belongs in Data & Analytics, a Notion workspace connector in Knowledge & Documents, and a flight finder in Maps & Travel. For a new use case that falls outside the table, propose a category in your pull request.

On the homepage, selecting several categories shows servers from any selected category. Keyword search further narrows those results. The homepage shows categories once they have entries.

| Value | Homepage label | Use for |
| --- | --- | --- |
| `ai-and-agents` | AI & Agents | AI model access, agent frameworks, agent memory, evaluation, and MCP discovery |
| `blockchain` | Blockchain | On-chain data, wallets, smart contracts, and DeFi |
| `browser-and-desktop` | Browser & Desktop | Browser and device automation, screenshots, local files, and shell access |
| `cloud-and-devops` | Cloud & DevOps | Hosting, deployment, infrastructure management, and production monitoring |
| `commerce-and-logistics` | Commerce & Logistics | Shopping, orders, shipping, fulfillment, and delivery |
| `communication` | Communication | Email, messaging, calls, meetings, and transcripts of team meetings |
| `data-and-analytics` | Data & Analytics | Databases, SQL, data pipelines, and general-purpose analytics |
| `developer-tools` | Developer Tools | Code, version control, API documentation, and software testing |
| `education` | Education | Learning platforms, courses, tutoring, and assessments |
| `finance` | Finance | Banking, market data, investing, mortgages, and tax calculations |
| `jobs-and-recruiting` | Jobs & Recruiting | Job listings, applications, candidate search, and hiring |
| `knowledge-and-documents` | Knowledge & Documents | Notes, wikis, document sharing, and knowledge retrieval |
| `legal-and-compliance` | Legal & Compliance | Legal research, contract review, and regulatory compliance |
| `maps-and-travel` | Maps & Travel | Geocoding, directions, flights, hotels, and car rentals |
| `marketing-and-sales` | Marketing & Sales | Advertising, SEO, customer research, CRM, outreach, and social publishing |
| `media-and-design` | Media & Design | Creating or editing images, audio, video, captions, and 3D assets |
| `productivity` | Productivity | Tasks, projects, calendars, office suites, and cross-app workflows |
| `science-and-health` | Science & Health | Scientific literature, research tools, and health information |
| `security-and-identity` | Security & Identity | Threat intelligence, access control, credentials, and security auditing |
| `smart-home-and-iot` | Smart Home & IoT | Connected devices, home automation, and sensors |
| `sports-and-entertainment` | Sports & Entertainment | Sports scores, fixtures, and discovery of games, shows, or events |
| `utilities` | Utilities | General-purpose helpers such as time zone and file format conversion |
| `web-search` | Web Search | Public web search, crawling, and content extraction |

## Parameter Placeholders

When a server needs user-provided input, use the placeholder format below:

```text
{{paramName@paramType::paramDescription}}
```

Example:

```json
{
  "name": "File System Access Control",
  "key": "FileSystem",
  "category": "browser-and-desktop",
  "command": "npx",
  "description": "Enforces directory-level operation restrictions through specified arguments",
  "args": [
    "-y",
    "@modelcontextprotocol/server-filesystem",
    "{{dirs@list::directories you are about to access, include trailing slash}}"
  ],
  "homepage": "https://github.com/modelcontextprotocol/servers"
}
```

Supported placeholder types include `string`, `list`, and `number`.

## Contribution Notes

- Prefer accurate metadata over marketing copy
- Double-check command arguments before submitting
- Include a homepage or docs link whenever possible
- If you add a new field in the future, keep the schema backwards compatible for downstream clients
