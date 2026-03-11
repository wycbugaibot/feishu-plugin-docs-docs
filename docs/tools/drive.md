# 云盘工具

本文档详细介绍云盘（Drive）相关的工具使用方法。

## 工具列表

| 工具 | 功能 |
|------|------|
| feishu_drive_file | 管理云盘文件 |

## 功能说明

| 操作 | 说明 |
|------|------|
| list | 列出文件夹内容 |
| get_meta | 获取文件元数据 |
| copy | 复制文件 |
| move | 移动文件 |
| delete | 删除文件 |
| upload | 上传文件 |
| download | 下载文件 |

## 使用示例

### 列出根目录文件

```json
{
  "action": "list"
}
```

### 列出指定文件夹

```json
{
  "action": "list",
  "folder_token": "fldcnxxxxx"
}
```

### 获取文件信息

```json
{
  "action": "get_meta",
  "request_docs": [
    {"doc_token": "doxcnxxxxx", "doc_type": "doc"}
  ]
}
```

### 上传文件

```json
{
  "action": "upload",
  "file_path": "/local/file.pdf",
  "folder_token": "fldcnxxxxx"
}
```

### 下载文件

```json
{
  "action": "download",
  "file_token": "doxcnxxxxx",
  "output_path": "/local/save/file.pdf"
}
```

## 注意事项

1. 上传文件优先使用 `file_path`，会自动提取文件名和大小
2. 下载文件提供 `output_path` 时保存到本地，否则返回 Base64
3. 移动/复制/删除需要 `file_token` 和 `type` 参数
