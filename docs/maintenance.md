---
title: 更新指南
---

# 更新指南（给未来的你）

这个网站的全部内容都是 `docs/` 目录下的 Markdown 文件。更新内容 = 改 Markdown + 推送 GitHub，剩下的自动完成。

## 日常更新三步

1. 用任意文本编辑器（VS Code、记事本都行）打开 `docs/` 下对应的 `.md` 文件，修改文字。
2. 打开 Git Bash 或终端，进入网站目录（即含 `package.json` 的文件夹），执行：

```bash
git add .
git commit -m "更新：写清改了什么"
git push
```

3. 等 1-2 分钟，GitHub Actions 会自动构建并发布，刷新网页即可看到更新。

## 本地预览（强烈建议）

推送前先在电脑上预览效果：

```bash
pnpm install   # 第一次需要
pnpm run dev
```

浏览器打开终端里显示的本地预览地址（通常是 `localhost:5173`），边改边看。

## 新增一个页面

1. 在对应板块目录下新建 `.md` 文件，例如 `docs/plan/my-notes.md`。
2. 打开 `docs/.vitepress/config.mjs`，在对应板块的 `sidebar` 列表里加一行：

```js
{ text: '我的笔记', link: '/plan/my-notes' }
```

3. 按上面的“日常更新三步”推送即可。

## 修改站点标题 / 导航

打开 `docs/.vitepress/config.mjs`，修改 `title`、`nav` 等字段。

## 首次部署到 GitHub Pages（只做一次）

1. 在 GitHub 上新建公开仓库，名字必须是 `hfut-xuancheng-guide`（与网站配置的 base 一致）。
2. 把本目录推送到仓库 `main` 分支。
3. 进入仓库 **Settings → Pages**，把 Source 选为 **GitHub Actions**。
4. 等 Actions 跑完，网站地址为：`https://cswread.github.io/hfut-xuancheng-guide/`

## 常见问题

- **改了没生效？** 确认推送到了 `main` 分支，并等 Actions 跑完（Actions 页面可以看到进度）。
- **想换域名？** 把仓库和 `base` 一起改名，或在 GitHub Pages 设置里绑定自定义域名。
- **不想用 GitHub？** 本地执行 `pnpm run build`，把 `docs/.vitepress/dist` 整个文件夹上传到任意静态托管（Gitee Pages、Vercel 等）。
