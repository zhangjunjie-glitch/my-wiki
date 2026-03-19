---
sidebar_position: 2
title: Git 常用命令速查
---

# Git 常用命令速查

## 基础操作

```bash
# 克隆仓库
git clone <url>

# 查看状态
git status

# 添加到暂存区
git add .
git add <file>

# 提交
git commit -m "提交信息"

# 推送
git push origin <branch>

# 拉取
git pull origin <branch>
```

## 分支管理

```bash
# 查看分支
git branch -a

# 创建并切换分支
git checkout -b <branch-name>

# 合并分支
git merge <branch-name>

# 删除分支
git branch -d <branch-name>
```

## 常用技巧

```bash
# 暂存当前修改
git stash
git stash pop

# 查看提交日志
git log --oneline --graph

# 撤销上次提交（保留修改）
git reset --soft HEAD~1

# 查看某个文件的修改历史
git log -p <file>
```

## 配置

```bash
# 设置用户信息
git config --global user.name "你的名字"
git config --global user.email "your@email.com"

# 设置代理
git config --global http.proxy http://proxy:port
```
