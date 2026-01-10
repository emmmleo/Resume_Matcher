# AI 智能求职助手 (Smart Resume Matcher)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

一个功能强大的全栈应用，旨在帮助求职者利用 AI 技术优化简历，提升求职成功率。通过集成先进的大语言模型 (LLM)，本项目能够深入分析简历与目标职位的匹配度，并提供专业的修改建议和模拟面试服务。

## ✨ 核心功能

1.  **📄 智能简历解析**
    *   支持 PDF 格式简历上传。
    *   利用 `pdfminer.six` 精准提取文本内容，保留关键信息。

2.  **🎯 精准人岗匹配**
    *   输入目标职位的 JD (Job Description)。
    *   系统自动对比简历技能与职位要求，识别核心竞争力与差距。

3.  **🧠 AI 深度诊断**
    *   基于 DeepSeek 大模型（Volcengine）进行多维度分析。
    *   **匹配打分**：直观展示匹配程度（0-100分）。
    *   **缺失关键词**：自动识别 JD 中提及但简历中缺失的关键技能。
    *   **优化建议**：提供针对性的修改建议，帮助完善简历内容。

4.  **💬 模拟面试生成**
    *   根据简历内容，自动生成定制化的面试问题。
    *   帮助求职者提前准备，应对技术面和行为面。

## 🛠 技术栈

### 前端 (Frontend)
*   **框架**: [Next.js](https://nextjs.org/) (React) - 提供高性能的服务端渲染和静态生成。
*   **样式**: [Tailwind CSS](https://tailwindcss.com/) - 快速构建现代化的响应式界面。
*   **语言**: TypeScript - 增强代码的健壮性和可维护性。

### 后端 (Backend)
*   **框架**: [Flask](https://flask.palletsprojects.com/) (Python) - 轻量级且灵活的 Web 框架。
*   **PDF 处理**: `pdfminer.six` - 高效的 PDF 文本提取工具。
*   **AI 集成**: DeepSeek LLM (via Volcengine API) - 强大的自然语言处理能力。

### 数据存储 (Database)
*   **数据库**: [MongoDB](https://www.mongodb.com/) - 灵活的 NoSQL 数据库，适合存储非结构化的简历和分析结果。

### 运维 (DevOps)
*   **容器化**: Docker & Docker Compose - 一键部署，环境一致性保证。

## 📂 目录结构

```
Resume_Matcher/
├── backend/                # 后端 Flask 应用
│   ├── app.py              # 主应用程序入口
│   ├── db.py               # MongoDB 数据库连接
│   ├── llm_service.py      # LLM 服务集成 (DeepSeek)
│   ├── utils.py            # 工具函数 (PDF 解析)
│   ├── requirements.txt    # Python 依赖
│   └── Dockerfile          # 后端 Docker 构建文件
├── frontend/               # 前端 Next.js 应用
│   ├── src/                # 源代码
│   ├── public/             # 静态资源
│   ├── package.json        # Node.js 依赖
│   └── Dockerfile          # 前端 Docker 构建文件
├── docker-compose.yml      # Docker Compose 编排文件
└── README.md               # 项目文档
```

## 🚀 快速开始

### 前置要求
*   [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
*   [Node.js](https://nodejs.org/) (v18+, 仅本地开发需要)
*   [Python](https://www.python.org/) (3.9+, 仅本地开发需要)
*   **DeepSeek API Key**: 需要从火山引擎 (Volcengine) 获取 API Key。

### 方式一：使用 Docker 运行 (推荐)

这是最简单的运行方式，无需配置本地开发环境。

1.  **克隆项目**
    ```bash
    git clone <repository_url>
    cd Resume_Matcher
    ```

2.  **配置环境变量**
    打开 `docker-compose.yml` 文件，找到 `backend` 服务下的 `environment` 部分，将 `ARK_API_KEY` 替换为你自己的 API Key。

    ```yaml
    environment:
      - MONGODB_URI=mongodb://mongo:27017/resumematcher
      - ARK_API_KEY=your_api_key_here  # <--- 替换这里
    ```

3.  **构建并启动**
    ```bash
    docker-compose up --build
    ```

4.  **访问应用**
    *   **前端页面**:打开浏览器访问 [http://localhost:3000](http://localhost:3000)
    *   **后端 API**: [http://localhost:5000](http://localhost:5000)

### 方式二：手动安装 (本地开发)

#### 1. 启动数据库
确保本地安装了 MongoDB 并正在运行，或者使用 Docker 启动一个 MongoDB 实例：
```bash
docker run -d -p 27017:27017 --name mongo mongo:latest
```

#### 2. 后端设置
```bash
cd backend
# 创建虚拟环境 (可选)
python -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate  # Windows

# 安装依赖
pip install -r requirements.txt

# 设置环境变量并启动
export ARK_API_KEY=your_api_key_here
python app.py
```

#### 3. 前端设置
```bash
cd frontend
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 🔌 API 文档

后端提供以下 RESTful API 接口：

| 方法 | 路径 | 描述 | 参数 |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | 健康检查 | 无 |
| `POST` | `/api/parse_resume` | 上传并解析简历 | `file`: PDF 文件 |
| `POST` | `/api/match` | 简历与 JD 匹配分析 | JSON: `{ "resume_text": "...", "job_description": "..." }` |
| `POST` | `/api/interview` | 生成模拟面试题 | JSON: `{ "resume_text": "..." }` |

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进本项目！

1.  Fork 本仓库
2.  创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3.  提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4.  推送到分支 (`git push origin feature/AmazingFeature`)
5.  开启一个 Pull Request

## 📄 许可证

本项目基于 [MIT 许可证](LICENSE) 开源。
