---
sidebar_position: 2
title: Markdown 语法速查
---

# Markdown 语法速查

在 Wiki 中编写文档时常用的 Markdown 语法参考。

## 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
```

## 文本格式

```markdown
**粗体文本**
*斜体文本*
~~删除线~~
`行内代码`
```

## 列表

```markdown
- 无序列表项
- 无序列表项

1. 有序列表项
2. 有序列表项
```

## 链接和图片

```markdown
[链接文本](https://example.com)
![图片描述](image.png)
```

## 表格

```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| A   | B   | C   |
```

## 代码块

````markdown
```python
def hello():
    print("Hello, World!")
```
````

## 引用

```markdown
> 这是一段引用文字
```

## Docusaurus 扩展语法

### 提示框（Admonitions）

```markdown
:::tip 提示
这是一个提示信息
:::

:::warning 警告
这是一个警告信息
:::

:::info 信息
这是一个普通信息
:::

:::danger 危险
这是一个危险提示
:::
```

### 代码块标题

````markdown
```python title="example.py"
print("带标题的代码块")
```
````
