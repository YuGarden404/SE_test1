# Lingma67 AI Chat Backend

这是一个基于Node.js和Express的后端服务，用于与Qwen API通信。

## 安装

```bash
npm install
```

## 配置

1. 复制 `.env.example` 文件为 `.env`：
   ```bash
   cp .env.example .env
   ```

2. 在 `.env` 文件中设置你的DASHSCOPE_API_KEY：
   ```
   DASHSCOPE_API_KEY=your_actual_api_key_here
   ```

## 运行

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

## API端点

- `GET /api/chat/history` - 获取聊天历史
- `POST /api/chat/message` - 发送消息
- `DELETE /api/chat/history` - 清除聊天历史

## 依赖

- Express.js
- OpenAI SDK (用于与Qwen API通信)
- dotenv (环境变量管理)
- cors (跨域支持)