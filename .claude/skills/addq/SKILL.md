---
name: addq
description: 交互式添加新题目到题库
---

# 添加新题目

请帮我添加一道新题目到 `data/questions.json` 题库中。

## 题目数据结构

```json
{
  "id": "分类前缀_序号",
  "category": "分类",
  "subcategory": "子分类",
  "difficulty": "easy|medium|hard",
  "question": "题目内容",
  "options": ["选项A", "选项B", "选项C", "选项D"],
  "answer": 0,
  "explanation": "详细解析",
  "tags": ["标签1", "标签2"]
}
```

## 执行步骤

1. 阅读当前的 `data/questions.json` 获取现有题目信息
2. 询问用户题目信息（分类、难度、题目内容等）
3. 自动生成合适的 ID（格式：分类前缀_序号）
4. 更新 questions.json 文件
5. 更新 categories 统计信息
6. 更新 lastUpdated 日期

## 当前题目分类

- 营养学基础
  - 宏量营养素
  - 微量营养素
  - 基础代谢
  - 热量平衡
  - 水分补充
  - 补剂知识

## 注意事项

- 确保 ID 唯一
- answer 是正确选项的索引（0-3）
- explanation 要详细且准确
- tags 要有助于搜索和分类
