<img src="./public/logo.png" width="68" alt="mcpsvr logo"/>

# 发现优秀的 MCP Servers

[English Version](./README.md)

MCPSvr 是从 [5ire](http://github.com/nanbingxyz/5ire) 衍生出的一个项目，目的是提供一个开放的 MCP Servers 市场，你可以在这里找到优秀的工具，也可以提交你自己的 MCP Server.

**这里的Servers支持像 5ire 这样的 MCP 客户端直接安装和运行。**

首页支持按分类和关键词查找。选择多个分类时，会显示属于任一所选分类的 Server，关键词会进一步缩小结果范围。分类有条目后才会显示在首页。

![](https://private-user-images.githubusercontent.com/11755645/416956309-c034bef6-5ecd-4cc1-b0ea-e5226ae1a4b4.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NDA1NDA0MzYsIm5iZiI6MTc0MDU0MDEzNiwicGF0aCI6Ii8xMTc1NTY0NS80MTY5NTYzMDktYzAzNGJlZjYtNWVjZC00Y2MxLWIwZWEtZTUyMjZhZTFhNGI0LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNTAyMjYlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjUwMjI2VDAzMjIxNlomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTNmYzI3NjA0MmRlMzhjYWM2MWQwMGE2ZGFlNDczMDczNTY4NWY4MGVkMmMxNzY1YjMxOTgzZmI2Y2RjNGRjMmMmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0In0.MOkPRVxzPaxfXX1DZI5MWsOMKNKgqSZ35G62CQolb3c)

## 如何提交

每个 MCP Server 在 `servers/` 下有一个独立的 JSON 文件。客户端仍可通过站点的 [`/servers.json`](https://mcpsvr.com/servers.json) 一次获取完整目录。

1. Fork 仓库，在 `servers/` 下直接新建 JSON 文件。文件名取 `key` 的小写形式，空格换成连字符，再加 `.json` 后缀。例如 `MyServer` 对应 `servers/myserver.json`。
2. 按下方格式在文件中写入一个 JSON 对象。更新已有 Server 时，编辑它对应的文件。
3. 在仓库根目录运行 `npm run generate:servers`，校验文件并生成全量目录。
4. 提交 PR，附上对应的 Server 文件和项目主页或文档链接。生成的 `public/servers.json` 由构建流程维护。

全量数组按 `key` 的字母顺序排列，忽略大小写。运行 `npm run dev` 或 `npm run build` 时会自动生成目录。

### 格式

```json
{
  "name": "Server Identifier",
  "key": "MyServer",
  "category": "developer-tools",
  "description": "Concise implementation overview",
  "command": "Execution environment specifier (e.g., uvx, npx, python, node)",
  "args": [
    "Required runtime arguments"
  ],
  "env": {
    "ENVIRONMENT_VARIABLE": "Value assignment"
  },
  "homepage": "Official documentation URL"
}
```

### 注意事项

1. `key` 不区分大小写且必须唯一，以英文字母或数字开头。由英文字母和数字组成的各段可用单个空格或连字符分隔。
2. `name` 可选，省略时会显示 `key`。
3. `env` 和 `homepage` 可选。
4. `category` 必填。按下表原样填写一个小写英文分类值，使用 JSON 字符串。

### 如何选择分类

从用户为什么会安装这个 Server 出发，按它的主要用途选择。如果它有多项能力，以项目文档重点介绍的用途为准。例如，PostgreSQL 连接器归入 Data & Analytics，Notion 工作区连接器归入 Knowledge & Documents，航班查询归入 Maps & Travel。如果表中没有合适的分类，可以在 PR 中提议新增。

| 分类值 | 首页标签 | 适用场景 |
| --- | --- | --- |
| `ai-and-agents` | AI & Agents | AI 模型调用、Agent 框架、记忆、评测和 MCP 发现 |
| `blockchain` | Blockchain | 链上数据、钱包、智能合约和 DeFi |
| `browser-and-desktop` | Browser & Desktop | 浏览器与设备自动化、截图、本地文件和终端操作 |
| `cloud-and-devops` | Cloud & DevOps | 托管、部署、基础设施管理和生产监控 |
| `commerce-and-logistics` | Commerce & Logistics | 购物、订单、发货、履约和配送 |
| `communication` | Communication | 邮件、即时消息、通话、会议和团队会议记录 |
| `data-and-analytics` | Data & Analytics | 数据库、SQL、数据管道和通用分析 |
| `developer-tools` | Developer Tools | 代码、版本控制、API 文档和软件测试 |
| `education` | Education | 学习平台、课程、辅导和学业测评 |
| `finance` | Finance | 银行、金融行情、投资、房贷和税务计算 |
| `jobs-and-recruiting` | Jobs & Recruiting | 职位搜索、求职申请、候选人搜索和招聘 |
| `knowledge-and-documents` | Knowledge & Documents | 笔记、知识库、文档分享和知识检索 |
| `legal-and-compliance` | Legal & Compliance | 法律检索、合同审阅和监管合规 |
| `maps-and-travel` | Maps & Travel | 地理编码、导航、航班、酒店和租车 |
| `marketing-and-sales` | Marketing & Sales | 广告、SEO、客户调研、CRM、销售拓展和社媒发布 |
| `media-and-design` | Media & Design | 图像、音频、视频、字幕和 3D 素材的制作与编辑 |
| `productivity` | Productivity | 任务、项目、日历、办公套件和跨应用工作流 |
| `science-and-health` | Science & Health | 科学文献、科研工具和健康信息 |
| `security-and-identity` | Security & Identity | 威胁情报、访问控制、凭据和安全审计 |
| `smart-home-and-iot` | Smart Home & IoT | 联网设备、家庭自动化和传感器 |
| `sports-and-entertainment` | Sports & Entertainment | 体育比分与赛程，以及游戏、节目或活动发现 |
| `utilities` | Utilities | 时区换算、文件格式转换等通用辅助工具 |
| `web-search` | Web Search | 公开网页搜索、抓取和内容提取 |

### 用户自定义参数

若 Server 需要用户填入参数，请遵守以下的约定
```
{{paramName@paramType::paramDescription}}
```
该约定允许应用程序提取出需要自定义的参数，以合适的交互方式供用户填写。

例如
```json
{
    "name": "File System",
    "key": "FileSystem",
    "category": "browser-and-desktop",
    "command": "npx",
    "description": "The server will only allow operations within directories specified via args.",
    "args": [
      "-y",
      "@modelcontextprotocol/server-filesystem",
      "{{dirs@list::directories you about to access. Trailing slash in path required.}}"
    ],
    "homepage":"https://github.com/modelcontextprotocol/servers"
  }
```
该配置将提取出如下参数
```json
{
  "name":"dirs",
  "type":"list",
  "description": "directories you about to access. Trailing slash in path required."
}
```

* paramName 在当前 server 内必须唯一，由大小写字母和数字组成，且不能以数字开头
* paramType 目前支持 string, list 和 number, 请确保使用正确的类型
* description 可选
