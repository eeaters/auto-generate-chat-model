# 技术栈选择指南

## 默认技术栈

除非用户显式要求，否则使用以下默认技术栈：

- **AI 模型框架**: Spring AI
- **Agentic 框架**: LangGraph4j
- **AI 模型**: DeepSeek
- **持久化**: Spring Data JPA + MySQL
- **Agentic 持久化**: LangGraph4j MySQL Saver

## 框架选择决策树

### AI 模型框架选择

**使用 Spring AI (默认)**
- ✅ 标准 Spring Boot 项目
- ✅ 需要与 Spring 生态系统集成
- ✅ 使用 Spring 自动配置
- ✅ 团队熟悉 Spring 技术栈

**使用 LangChain4j (显式要求时)**
- 用户明确要求使用 LangChain4j
- 需要 LangChain4j 特有的功能
- 非 Spring Boot 项目

### Agentic 框架选择

**使用 LangGraph4j (默认)**
- ✅ 需要状态图（State Graph）模式
- ✅ 复杂的多步骤 AI 工作流
- ✅ 需要检查点（Checkpoint）和恢复
- ✅ 需要 MySQL 持久化支持

**使用 LangChain4j (显式要求时)**
- 用户明确要求使用 LangChain4j 的 Agent 框架
- 简单的 ReAct 模式即可满足需求
- 不需要复杂的状态管理

### 数据库选择

**使用 MySQL (默认)**
- ✅ 关系型数据需求
- ✅ 需要 ACID 事务
- ✅ 标准业务应用

**其他数据库**
- PostgreSQL: 用户明确要求
- H2 (内存数据库): 开发/测试环境
- MongoDB: 文档型数据需求

### AI 模型选择

**使用 DeepSeek (默认)**
- ✅ 性价比高
- ✅ 中文支持优秀
- ✅ API 访问稳定

**使用 OpenAI (备选)**
- 用户明确要求
- 需要 GPT-4 特定功能
- 需要最先进的模型能力

## 常见技术栈组合

### 组合 1: 基础 Spring AI 应用
```
Spring Boot + Spring AI (DeepSeek) + Spring Data JPA + MySQL
```

### 组合 2: Spring AI + LangGraph4j 完整技术栈
```
Spring Boot + Spring AI (DeepSeek) + LangGraph4j + Spring Data JPA + MySQL + LangGraph4j MySQL Saver
```

### 组合 3: LangChain4j 技术栈
```
Spring Boot + LangChain4j + Spring Data JPA + MySQL
```

## 升级路径

### 从 Spring AI 迁移到 LangChain4j
如果需要从 Spring AI 切换到 LangChain4j：
1. 移除 Spring AI 依赖
2. 添加 LangChain4j 依赖
3. 重写 ChatClient 和 Prompt 模板
4. 调整配置文件

### 从简单 Agent 升级到 State Graph
如果需要从 LangChain4j Agent 升级到 LangGraph4j：
1. 添加 LangGraph4j 依赖
2. 将 Agent 逻辑转换为 Node 和 Edge
3. 定义 State 数据结构
4. 添加 MySQL Saver（可选）
