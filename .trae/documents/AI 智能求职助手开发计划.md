# AI 智能求职助手 (Smart Resume Matcher) 开发计划

根据您的需求，我们将构建一个基于 Next.js + Python (Flask) + MongoDB 的全栈应用。选择 Python 作为后端是因为其在 PDF 解析和 LLM 集成方面拥有丰富的生态系统。

## 📅 阶段一：项目初始化与架构搭建 (Project Setup)
1. **项目结构**：创建 `frontend` (Next.js) 和 `backend` (Flask) 目录。
2. **环境配置**：
   - 配置 `docker-compose.yml` 以编排前端、后端和 MongoDB。
   - 设置后端 Python 虚拟环境及依赖 (`flask`, `pymongo`, `pdfminer.six`, `openai` 等)。
   - 初始化前端 Next.js 项目及 UI 库 (Tailwind CSS)。

## 🧠 阶段二：后端核心功能开发 (Backend Core)
1. **简历解析服务** (`/api/parse_resume`)：
   - 实现 PDF 文件上传处理。
   - 集成 `pdfminer.six` 或 `PyPDF2` 提取文本。
2. **AI 智能服务** (`/api/match` & `/api/interview`)：
   - 集成 LLM 接口（如 OpenAI/DeepSeek 等兼容接口）。
   - 实现“人岗匹配”逻辑：Prompt 工程，对比简历与 JD。
   - 实现“模拟面试”逻辑：根据简历内容生成面试题。
3. **数据存储**：
   - 配置 MongoDB 连接，设计简单的存储结构（保存解析后的简历和历史记录）。

## 💻 阶段三：前端界面与交互 (Frontend UI)
1. **核心页面**：
   - **首页**：功能介绍与入口。
   - **工作台**：
     - 左侧：简历上传与预览（或解析结果显示）。
     - 右侧：JD 输入框与 AI 分析结果展示区。
2. **交互实现**：
   - 异步上传文件并显示解析进度。
   - 实时展示 AI 的打分、修改建议和面试题。
   - Markdown 渲染 AI 返回的结构化建议。

## 🚀 阶段四：容器化与测试 (Docker & QA)
1. 完善 Dockerfile (Frontend & Backend)。
2. 联调测试：确保前后端数据流转通畅。
3. 验证 Docker Compose 一键启动。

---
**技术选型确认**：
- **Frontend**: Next.js (React) + Tailwind CSS
- **Backend**: Python (Flask) - *为了更好地处理 PDF 和 AI 任务*
- **Database**: MongoDB
- **LLM Provider**: 将设计通用的 LLM 调用层（需您提供 API Key）
