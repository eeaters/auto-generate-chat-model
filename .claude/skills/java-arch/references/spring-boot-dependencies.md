# Spring Boot 依赖查询指南

## Spring Initializr API

使用 Spring Initializr 的元数据 API 获取最新的依赖信息：

**API 端点**: `https://start.spring.io/metadata/client`

## 使用查询脚本

skill 提供了 `scripts/query_spring_io.py` 脚本用于查询依赖：

```bash
# 查询所有可用的依赖
python3 scripts/query_spring_io.py

# 搜索特定依赖
python3 scripts/query_spring_io.py --search "validation"

# 获取特定依赖的详细信息
python3 scripts/query_spring_io.py --name "validation"
```

## 常用 Spring Boot Starter 依赖

### Web 开发
- `spring-boot-starter-web` - 构建 Web 应用，包含 RESTful 支持
- `spring-boot-starter-webflux` - 响应式 Web 应用
- `spring-boot-starter-thymeleaf` - Thymeleaf 模板引擎

### 数据访问
- `spring-boot-starter-data-jpa` - JPA 持久化（默认）
- `spring-boot-starter-data-jdbc` - JDBC 简化持久化
- `spring-boot-starter-data-mongodb` - MongoDB 支持
- `spring-boot-starter-data-redis` - Redis 支持

### 安全
- `spring-boot-starter-security` - Spring Security 安全框架

### 验证
- `spring-boot-starter-validation` - JSR-303 Bean 验证

### 测试
- `spring-boot-starter-test` - 测试框架（JUnit, Mockito）

### 监控
- `spring-boot-starter-actuator` - 应用监控和管理

### 工具类
- `spring-boot-starter-aop` - 面向切面编程
- `spring-boot-configuration-processor` - 配置文件处理器

## 依赖版本策略

### Spring Boot 4.0.1 支持的版本
- Java: 17-21+
- Spring Framework: 6.x
- Jakarta EE: 10+

### 版本兼容性
所有 Spring Boot Starter 的版本由 `spring-boot-starter-parent` 统一管理，无需在依赖中指定版本号。

## 添加新依赖的流程

1. **查询依赖**: 使用 `scripts/query_spring_io.py` 确认依赖的 groupId 和 artifactId
2. **添加到 pom.xml**: 在 `<dependencies>` 节点添加依赖
3. **验证版本**: 确保版本由 BOM 管理，不要手动指定版本
4. **测试**: 运行应用验证依赖加载正常

## 示例：添加 Validation 支持

1. 查询依赖：
```bash
python3 scripts/query_spring_io.py --search "validation"
```

2. 添加到 pom.xml：
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

3. 使用：
```java
import jakarta.validation.constraints.NotBlank;

public class User {
    @NotBlank(message = "Name is required")
    private String name;
}
```
