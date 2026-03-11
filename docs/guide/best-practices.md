# 最佳实践与案例

本文档提供飞书插件的最佳实践和典型使用案例。

## 场景一：CRM 客户管理系统

### 需求
管理客户信息，跟踪销售进度

### 实现方案

#### 1. 创建客户数据表

```json
{
  "action": "create",
  "app_token": "新创建的bitable_app_token",
  "name": "客户管理",
  "tables": [
    {
      "name": "客户",
      "fields": [
        {"field_name": "客户名称", "type": 1},
        {"field_name": "联系人", "type": 1},
        {"field_name": "电话", "type": 13},
        {"field_name": "邮箱", "type": 1},
        {"field_name": "客户等级", "type": 3, "property": {"options": ["A", "B", "C"]}},
        {"field_name": "跟进状态", "type": 3, "property": {"options": ["潜在", "意向", "成交", "流失"]}},
        {"field_name": "跟进人", "type": 11},
        {"field_name": "创建日期", "type": 5},
        {"field_name": "备注", "type": 1}
      ]
    },
    {
      "name": "跟进记录",
      "fields": [
        {"field_name": "关联客户", "type": 27, "property": {"table_id": "客户表ID"}},
        {"field_name": "跟进内容", "type": 1},
        {"field_name": "跟进时间", "type": 5},
        {"field_name": "跟进人", "type": 11},
        {"field_name": "下次跟进日期", "type": 5}
      ]
    }
  ]
}
```

#### 2. 添加客户记录

```json
{
  "action": "create",
  "app_token": "S404bxxxxx",
  "table_id": "tbl_customer",
  "fields": {
    "客户名称": "字节跳动",
    "联系人": "张经理",
    "电话": "13800138000",
    "客户等级": "A",
    "跟进状态": "意向",
    "跟进人": [{"id": "ou_xxx"}],
    "创建日期": 1674206443000
  }
}
```

### 完整工作流

1. 创建多维表格 → 2. 定义字段结构 → 3. 导入客户数据 → 4. 定期跟进记录

## 场景二：会议管理系统

### 需求
管理会议安排，自动提醒参会人

### 实现方案

#### 1. 创建会议数据表

```json
{
  "fields": [
    {"field_name": "会议主题", "type": 1},
    {"field_name": "会议时间", "type": 5},
    {"field_name": "会议地点", "type": 1},
    {"field_name": "参会人", "type": 34},
    {"field_name": "会议链接", "type": 15},
    {"field_name": "会议纪要", "type": 1},
    {"field_name": "状态", "type": 3, "property": {"options": ["待召开", "进行中", "已结束"]}}
  ]
}
```

#### 2. 创建会议

```json
{
  "action": "create",
  "summary": "项目周会",
  "description": "讨论本周项目进展",
  "start_time": "2026-03-15T14:00:00+08:00",
  "end_time": "2026-03-15T15:00:00+08:00",
  "user_open_id": "ou_organizer",
  "attendees": [
    {"type": "user", "id": "ou_member1"},
    {"type": "user", "id": "ou_member2"}
  ],
  "reminders": [{"minutes": 15}]
}
```

## 场景三：任务提醒系统

### 需求
创建任务并设置到期提醒

### 实现方案

```json
{
  "action": "create",
  "summary": "完成项目报告",
  "description": "需要包含 Q1 数据分析",
  "due": {
    "timestamp": "2026-03-20T17:00:00+08:00"
  },
  "current_user_id": "ou_xxx",
  "members": [
    {"id": "ou_assignee", "role": "assignee"},
    {"id": "ou_follower", "role": "follower"}
  ]
}
```

## 场景四：文档自动归类

### 需求
根据关键词自动搜索文档并汇总

### 实现方案

```json
{
  "action": "search",
  "query": "项目名称",
  "filter": {
    "doc_types": ["DOC", "DOCX"],
    "create_time": {
      "start": "2026-01-01T00:00:00+08:00"
    }
  }
}
```

## 最佳实践

### 1. 数据结构设计

- **先设计再开发**：先在飞书中手动创建表格结构，确认满足需求后再用 API 复制
- **字段命名规范**：统一命名风格，如 `客户名称`、`创建时间`
- **避免过度复杂**：单表字段控制在 20 个以内

### 2. 性能优化

- **批量操作**：使用 `batch_create` 而非循环单条创建
- **合理分页**：大数据量使用分页，避免一次获取过多
- **缓存策略**：频繁访问的数据考虑缓存

### 3. 错误处理

- **总是验证输入**：API 调用前验证字段类型
- **添加重试机制**：网络不稳定时自动重试
- **记录日志**：关键操作记录日志便于排查

### 4. 安全建议

- **最小权限**：只开通必需的 API 权限
- **定期审计**：定期检查授权状态
- **敏感数据**：不在日志中输出敏感信息

### 5. 用户体验

- **先预览再执行**：重要操作先展示预览
- **清晰反馈**：操作结果及时反馈给用户
- **帮助信息**：复杂操作提供使用说明
