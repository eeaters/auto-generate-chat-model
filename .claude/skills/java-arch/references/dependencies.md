# Java 项目依赖管理参考

## BOM (Bill of Materials)

所有项目必须使用以下 BOM 进行依赖版本管理：

```xml
<properties>
    <java.version>21</java.version>
    <spring-boot.version>4.0.1</spring-boot.version>
    <spring-ai.version>2.0.0-M1</spring-ai.version>
    <langgraph4j.version>1.7.8</langgraph4j.version>
    <langchain4j.version>1.10.0</langchain4j.version>
</properties>

<dependencyManagement>
    <dependencies>
        <!-- Spring Boot BOM -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-parent</artifactId>
            <version>${spring-boot.version}</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>

        <!-- Spring AI BOM -->
        <dependency>
            <groupId>org.springframework.ai</groupId>
            <artifactId>spring-ai-bom</artifactId>
            <version>${spring-ai.version}</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>

        <!-- LangGraph4j BOM -->
        <dependency>
            <groupId>org.bsc.langgraph4j</groupId>
            <artifactId>langgraph4j-parent</artifactId>
            <version>${langgraph4j.version}</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>

        <!-- LangChain4j BOM (可选) -->
        <dependency>
            <groupId>dev.langchain4j</groupId>
            <artifactId>langchain4j-parent</artifactId>
            <version>${langchain4j.version}</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>
```

## 核心依赖

### 持久化层

**默认使用 Spring Data JPA + MySQL**

```xml
<!-- Spring Data JPA -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<!-- MySQL Connector -->
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
</dependency>
```

### AI 模型框架

**默认使用 Spring AI，除非显式说明需要 LangChain4j**

#### Spring AI - DeepSeek (默认)

```xml
<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-deepseek</artifactId>
</dependency>
```

#### Spring AI - OpenAI (备选)

```xml
<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-openai</artifactId>
</dependency>
```

### Agentic 框架

**默认使用 LangGraph4j，除非显式说明需要 LangChain4j**

```xml
<!-- LangGraph4j 核心 -->
<dependency>
    <groupId>org.bsc.langgraph4j</groupId>
    <artifactId>langgraph4j-core</artifactId>
</dependency>

<!-- LangGraph4j MySQL 持久化 -->
<dependency>
    <groupId>org.bsc.langgraph4j</groupId>
    <artifactId>langgraph4j-mysql-saver</artifactId>
</dependency>
```

## Spring Boot Starter 依赖

常用 Spring Boot Starter 依赖（需要最新版本信息请查询 Spring Initializr API）：

- `spring-boot-starter-web` - Web 应用
- `spring-boot-starter-data-jpa` - JPA 持久化
- `spring-boot-starter-data-jdbc` - JDBC 简化持久化
- `spring-boot-starter-validation` - JSR-303 验证
- `spring-boot-starter-security` - 安全框架
- `spring-boot-starter-test` - 测试框架
- `spring-boot-starter-actuator` - 监控和管理

使用 `scripts/query_spring_io.py` 脚本可以查询完整的依赖列表和版本信息。
