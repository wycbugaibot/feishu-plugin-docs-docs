# 云文档工具

本文档详细介绍云文档相关的工具使用方法。

## 工具列表

| 工具 | 功能 |
|------|------|
| feishu_create_doc | 创建云文档 |
| feishu_fetch_doc | 获取文档内容 |
| feishu_update_doc | 更新文档 |
| feishu_doc_comments | 管理评论 |
| feishu_doc_media | 插入/下载媒体 |

## 创建文档

### 基本用法

```json
{
  "title": "文档标题",
  "markdown": "# 文档内容\n\n这是正文内容。"
}
```

### 指定文件夹

```json
{
  "title": "会议纪要",
  "folder_token": "fldcnxxxxx",
  "markdown": "# 周会纪要\n\n## 讨论议题\n\n1. 项目进度"
}
```

### 在知识库中创建

```json
{
  "title": "项目文档",
  "wiki_space": "space_id",
  "markdown": "# 项目介绍\n\n..."
}
```

## 飞书 Markdown 语法

### 支持的语法

- `# 标题` - 一级标题
- `## 标题` - 二级标题
- `**加粗**` - 加粗文本
- `*斜体*` - 斜体文本
- `[链接](url)` - 超链接
- `![图片](url)` - 图片
- `- 列表` - 无序列表
- `1. 列表` - 有序列表
- `> 引用` - 引用块
- ` ```代码``` ` - 代码块

### 飞书特有语法

```markdown
:::info
这是信息卡片
:::

:::warning
这是警告卡片
:::
```

## 更新文档

支持多种模式：

- `append` - 追加到末尾
- `overwrite` - 覆盖整个文档
- `insert_before` - 指定位置前插入
- `insert_after` - 指定位置后插入

## 获取文档内容

```json
{
  "doc_id": "doxcnxxxxx"
}
```

返回 Markdown 格式的文档内容。

## 常见问题

### Q: 如何获取 folder_token？

从飞书文件夹 URL 中获取：
`https://xxx.feishu.cn/drive/folder/fldcnXXXX` → `fldcnXXXX`

### Q: 图片如何插入？

使用 `<image url="..."/>` 语法：
```markdown
<image url="https://example.com/image.png"/>
```
