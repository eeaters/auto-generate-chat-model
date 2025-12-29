# AI Chat - Spring AI 聊天应用

基于 Spring AI + DeepSeek 的智能对话系统，仿 ChatGPT 界面设计。

## 技术栈

- **JDK 25**
- **Spring Boot 4.0.1**
- **Spring AI 2.0.0-M1**
- **Thymeleaf**
- **Maven**

## 项目结构

```
auto-generate-chat-model/
├── src/
│   ├── main/
│   │   ├── java/com/example/chat/
│   │   │   ├── ChatApplication.java          # 主启动类
│   │   │   ├── controller/
│   │   │   │   └── ChatController.java       # 聊天控制器
│   │   │   └── service/
│   │   │       └── ChatService.java          # AI 服务
│   │   └── resources/
│   │       ├── templates/
│   │       │   └── chat.html                 # 聊天页面模板
│   │       ├── static/
│   │       │   ├── css/
│   │       │   │   └── chat.css              # 样式文件
│   │       │   └── js/
│   │       │       └── chat.js               # 前端交互脚本
│   │       └── application.yml               # 配置文件
└── pom.xml                                    # Maven 配置
```

## 快速开始

### 1. 配置 API Key

在 `src/main/resources/application.yml` 中配置 DeepSeek API Key：

```yaml
spring:
  ai:
    deepseek:
      api-key: your-deepseek-api-key-here
```

或通过环境变量配置：

```bash
export DEEPSEEK_API_KEY=your-deepseek-api-key-here
```

### 2. 构建项目

```bash
mvn clean package
```

### 3. 运行应用

```bash
mvn spring-boot:run
```

或直接运行 JAR 文件：

```bash
java -jar target/auto-generate-chat-model-0.0.1-SNAPSHOT.jar
```

### 4. 访问应用

打开浏览器访问：`http://localhost:8080`

## 功能特性

- 仿 ChatGPT 界面设计
- 支持 DeepSeek V3 模型
- 实时流式对话
- 消息历史记录
- 响应式设计，支持移动端
- 简单的 Markdown 格式支持
- 代码块语法高亮显示

## API 接口

### 聊天接口

**请求**
- Method: `POST`
- URL: `/api/chat`
- Content-Type: `application/json`

```json
{
  "message": "你好"
}
```

**响应**
```json
{
  "response": "你好！有什么我可以帮助你的吗？"
}
```

### 健康检查

**请求**
- Method: `GET`
- URL: `/health`

**响应**
```json
{
  "status": "ok",
  "message": "服务运行正常"
}
```

## 配置说明

### application.yml 配置项

```yaml
server:
  port: 8080                    # 服务端口

spring:
  ai:
    deepseek:
      api-key: ${DEEPSEEK_API_KEY:}           # DeepSeek API Key
      base-url: https://api.deepseek.com      # API 地址
      chat:
        options:
          model: deepseek-chat                # 模型名称
          temperature: 0.7                    # 温度参数 (0-1)
```

## 常见问题

### 1. API Key 如何获取？

访问 [DeepSeek 官网](https://www.deepseek.com/) 注册账号并获取 API Key。

### 2. 如何切换到 OpenAI 模型？

在 `application.yml` 中取消注释 OpenAI 配置，并配置相应的 API Key：

```yaml
spring:
  ai:
    openai:
      api-key: ${OPENAI_API_KEY:}
      chat:
        options:
          model: gpt-4
          temperature: 0.7
```

然后修改 `ChatService.java`，将 `ChatModel` 注入改为使用 OpenAI 的配置。

### 3. 编译时提示 JDK 版本不匹配？

确保已安装 JDK 25，并设置 `JAVA_HOME` 环境变量：

```bash
java -version  # 验证 Java 版本
```

## 开发说明

### 添加新功能

1. **添加新的 AI 模型支持**：在 `ChatService` 中添加新的方法
2. **自定义界面样式**：修改 `chat.css`
3. **扩展前端交互**：修改 `chat.js`

### 数据持久化

当前版本不包含数据库持久化功能。如需保存聊天记录，可以：

1. 添加 Spring Data JPA 依赖
2. 创建聊天记录实体类
3. 实现 Repository 和 Service 层

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
