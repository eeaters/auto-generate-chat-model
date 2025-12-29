---
name: java-arch
description: Java 项目架构依赖统一管理。用于创建和管理基于 Spring AI、LangGraph4j 等技术栈的 Java 项目依赖配置。当需要：(1) 创建新项目的 pom.xml，(2) 添加 Spring AI、LangGraph4j 等框架依赖到现有项目，(3) 进行依赖版本升级和兼容性检查，(4) 生成完整的 Spring Boot 项目脚手架时使用此技能。
---

# Java 项目架构管理

## 概述

管理 Java 项目的依赖配置，统一技术栈版本。默认使用 **Spring AI + DeepSeek + LangGraph4j + MySQL** 技术栈。

## 默认技术栈

除非用户明确要求，否则使用以下默认配置：

- **AI 模型框架**: Spring AI
- **Agentic 框架**: LangGraph4j
- **AI 模型**: DeepSeek
- **持久化**: Spring Data JPA + MySQL
- **Java 版本**: 21
- **Spring Boot**: 4.0.1

## 核心依赖版本

所有项目使用统一的 BOM 管理：

```xml
<properties>
    <java.version>21</java.version>
    <spring-boot.version>4.0.1</spring-boot.version>
    <spring-ai.version>2.0.0-M1</spring-ai.version>
    <langgraph4j.version>1.7.8</langgraph4j.version>
    <langchain4j.version>1.10.0</langchain4j.version>
</properties>
```

## 工作流程

### 创建新项目 pom.xml

1. **确定技术栈**：根据用户需求确认是否使用默认技术栈
   - 默认: Spring AI + LangGraph4j + DeepSeek + MySQL
   - 替代: LangChain4j (仅当用户明确要求)

2. **选择模板**：从 `assets/pom-templates/` 选择合适的模板
   - `spring-ai-basic.xml` - 基础 Spring AI 项目
   - `spring-ai-langgraph4j-complete.xml` - 完整技术栈（推荐）
   - `langchain4j.xml` - LangChain4j 项目

3. **自定义配置**：根据用户需求调整
   - groupId, artifactId, version
   - 移除不需要的依赖
   - 添加额外的 Spring Boot Starter

4. **生成配置文件**：从 `assets/config-templates/` 提供
   - `application.yml` 或 `application.properties`

### 添加依赖到现有项目

1. **确认框架**：检查现有项目使用的框架（Spring AI 或 LangChain4j）
2. **查询依赖**：使用 `scripts/query_spring_io.py` 查询 Spring Boot 依赖
3. **添加依赖**：在 pom.xml 中添加依赖，确保版本由 BOM 管理
4. **验证兼容性**：检查版本兼容性（参见 references/dependencies.md）

### 依赖版本升级

1. **查看当前版本**：检查 references/dependencies.md 了解当前版本
2. **检查兼容性**：参考版本兼容性说明
3. **更新 BOM**：更新 properties 中的版本号
4. **测试验证**：建议用户运行测试验证升级

## 常见场景

### 场景 1：创建 Spring AI + DeepSeek 项目

```
用户: "创建一个基于 Spring AI 的项目，使用 DeepSeek"

动作:
1. 使用 assets/pom-templates/spring-ai-basic.xml
2. 使用 assets/config-templates/application.yml
3. 提醒用户设置 DEEPSEEK_API_KEY 环境变量
```

### 场景 2：创建完整技术栈项目

```
用户: "创建一个 Spring Boot + Spring AI + LangGraph4j 项目"

动作:
1. 使用 assets/pom-templates/spring-ai-langgraph4j-complete.xml
2. 使用 assets/config-templates/application.yml
3. 包含 MySQL Saver 配置
```

### 场景 3：添加 LangChain4j

```
用户: "我想使用 LangChain4j 而不是 Spring AI"

动作:
1. 使用 assets/pom-templates/langchain4j.xml
2. 调整配置文件适配 LangChain4j
3. 提供配置示例
```

### 场景 4：查询 Spring Boot 依赖

```
用户: "添加 Validation 支持"

动作:
1. 运行: python3 scripts/query_spring_io.py --search "validation"
2. 确认依赖为: spring-boot-starter-validation
3. 提供正确的 Maven 坐标
```

## 框架选择指南

详细的框架选择决策树和对比，请查看：

- **[references/framework-selection.md](references/framework-selection.md)** - 何时使用 Spring AI vs LangChain4j，何时使用 LangGraph4j
- **[references/dependencies.md](references/dependencies.md)** - 完整的 BOM 配置和依赖列表
- **[references/spring-boot-dependencies.md](references/spring-boot-dependencies.md)** - Spring Boot 依赖查询指南

## 技术栈组合

### 组合 1：基础（最简单）
```
Spring Boot + Spring AI (DeepSeek) + JPA + MySQL
```

### 组合 2：完整技术栈（默认推荐）
```
Spring Boot + Spring AI (DeepSeek) + LangGraph4j + JPA + MySQL + LangGraph4j MySQL Saver
```

### 组合 3：LangChain4j
```
Spring Boot + LangChain4j + JPA + MySQL
```

## 使用脚本

### 查询 Spring Boot 依赖

```bash
# 列出所有依赖
python3 scripts/query_spring_io.py

# 搜索依赖
python3 scripts/query_spring_io.py --search "validation"

# 查看依赖详情
python3 scripts/query_spring_io.py --name "validation"
```

## 重要注意事项

1. **版本统一管理**：所有依赖版本由 BOM 管理，不要在 dependency 中指定版本
2. **框架默认选择**：使用 Spring AI 和 LangGraph4j，除非用户明确要求 LangChain4j
3. **API Key 配置**：提醒用户配置 DEEPSEEK_API_KEY 或 OPENAI_API_KEY
4. **数据库配置**：默认 MySQL，如需其他数据库请参考 framework-selection.md
5. **Java 版本**：默认 Java 21，确保用户环境兼容

## 快速参考

### 核心依赖坐标

**Spring AI - DeepSeek**:
```xml
<groupId>org.springframework.ai</groupId>
<artifactId>spring-ai-starter-model-deepseek</artifactId>
```

**LangGraph4j Core**:
```xml
<groupId>org.bsc.langgraph4j</groupId>
<artifactId>langgraph4j-core</artifactId>
```

**LangGraph4j MySQL Saver**:
```xml
<groupId>org.bsc.langgraph4j</groupId>
<artifactId>langgraph4j-mysql-saver</artifactId>
```

**Spring Data JPA**:
```xml
<groupId>org.springframework.boot</groupId>
<artifactId>spring-boot-starter-data-jpa</artifactId>
```

**MySQL Connector**:
```xml
<groupId>com.mysql</groupId>
<artifactId>mysql-connector-j</artifactId>
```
