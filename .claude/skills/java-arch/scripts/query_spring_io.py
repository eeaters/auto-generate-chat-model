#!/usr/bin/env python3
"""
查询 Spring Initializr API 获取 Spring Boot 依赖信息

使用示例:
    python3 query_spring_io.py
    python3 query_spring_io.py --search "validation"
    python3 query_spring_io.py --name "validation"
"""

import sys
import json
import argparse
import urllib.request
from typing import Dict, List, Any


SPRING_IO_METADATA_URL = "https://start.spring.io/metadata/client"


def fetch_metadata() -> Dict[str, Any]:
    """从 Spring Initializr 获取元数据"""
    try:
        with urllib.request.urlopen(SPRING_IO_METADATA_URL, timeout=10) as response:
            return json.loads(response.read().decode('utf-8'))
    except Exception as e:
        print(f"Error fetching metadata: {e}", file=sys.stderr)
        sys.exit(1)


def flatten_dependencies(deps: List[Dict], category: str = "") -> List[Dict]:
    """递归展平分层的依赖结构"""
    result = []
    for dep in deps:
        if 'values' in dep:
            # 这是一个类别，递归处理其子项
            sub_category = f"{category} > {dep.get('name', '')}" if category else dep.get('name', '')
            result.extend(flatten_dependencies(dep.get('values', []), sub_category))
        else:
            # 这是一个具体的依赖
            dep['_category'] = category
            result.append(dep)
    return result


def list_all_dependencies(metadata: Dict[str, Any]) -> None:
    """列出所有可用的依赖"""
    deps_raw = metadata.get('dependencies', {}).get('values', [])
    deps = flatten_dependencies(deps_raw)
    print(f"Found {len(deps)} dependencies:\n")

    for dep in sorted(deps, key=lambda x: x.get('name', '')):
        name = dep.get('name', 'Unknown')
        description = dep.get('description', 'No description')
        category = dep.get('_category', 'N/A')

        print(f"Name: {name}")
        print(f"  Category: {category}")
        print(f"  Description: {description}")
        print()


def search_dependencies(metadata: Dict[str, Any], keyword: str) -> None:
    """搜索依赖"""
    keyword_lower = keyword.lower()
    deps_raw = metadata.get('dependencies', {}).get('values', [])
    deps = flatten_dependencies(deps_raw)

    matched = []
    for dep in deps:
        name = dep.get('name', '').lower()
        description = dep.get('description', '').lower()

        if keyword_lower in name or keyword_lower in description:
            matched.append(dep)

    if not matched:
        print(f"No dependencies found matching '{keyword}'")
        return

    print(f"Found {len(matched)} dependencies matching '{keyword}':\n")

    for dep in sorted(matched, key=lambda x: x.get('name', '')):
        name = dep.get('name', 'Unknown')
        description = dep.get('description', 'No description')
        category = dep.get('_category', 'N/A')

        print(f"Name: {name}")
        print(f"  Category: {category}")
        print(f"  Description: {description}")
        print()


def get_dependency_detail(metadata: Dict[str, Any], name: str) -> None:
    """获取特定依赖的详细信息"""
    deps_raw = metadata.get('dependencies', {}).get('values', [])
    deps = flatten_dependencies(deps_raw)

    for dep in deps:
        if dep.get('name', '').lower() == name.lower():
            print("Dependency Details:\n")
            print(f"Name: {dep.get('name', 'Unknown')}")
            print(f"Category: {dep.get('_category', 'N/A')}")
            print(f"Description: {dep.get('description', 'No description')}")

            # 生成 XML 依赖片段
            print(f"\nMaven Dependency:")
            print(f"<!-- {dep.get('name')} -->")
            print(f"<dependency>")
            print(f"    <groupId>org.springframework.boot</groupId>")
            print(f"    <artifactId>spring-boot-starter-{dep.get('id', '').lower()}</artifactId>")
            print(f"</dependency>")

            return

    print(f"Dependency '{name}' not found")


def main():
    parser = argparse.ArgumentParser(
        description='查询 Spring Initializr API 获取 Spring Boot 依赖信息'
    )
    parser.add_argument(
        '--search', '-s',
        help='搜索包含关键字的依赖'
    )
    parser.add_argument(
        '--name', '-n',
        help='获取特定依赖的详细信息'
    )

    args = parser.parse_args()

    print("Fetching Spring Initializr metadata...")
    metadata = fetch_metadata()

    if args.name:
        get_dependency_detail(metadata, args.name)
    elif args.search:
        search_dependencies(metadata, args.search)
    else:
        list_all_dependencies(metadata)


if __name__ == '__main__':
    main()
