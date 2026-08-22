# HFUT 宣城校区 · 软件工程新生导航

一个面向合肥工业大学宣城校区软件工程新生的导航网站：宣城介绍、宣城校区生活、合肥工业大学、软件工程四年规划（保研攻略）、大一新生清单。

## 本地预览

```bash
pnpm install
pnpm run dev
```

打开 http://localhost:5173 即可预览。

## 构建与发布

```bash
pnpm run build
```

发布使用 GitHub Actions：推送 `main` 分支后自动构建并部署到 GitHub Pages。首次部署需在仓库 Settings → Pages 中把 Source 设为 **GitHub Actions**。

## 内容更新（日常维护）

所有内容都是 `docs/` 下的 Markdown 文件：

- 修改已有内容：直接编辑对应 `.md` 文件后 `git add` + `git commit` + `git push`。
- 新增页面：在对应板块目录新建 `.md` 文件，并到 `docs/.vitepress/config.mjs` 的 `sidebar` 中加一条链接。
- 图片等静态资源放在 `docs/public/`。

详见站内「更新指南」页面（`docs/maintenance.md`）。

## 目录结构

```text
docs/
  .vitepress/        # 站点配置
  public/            # 静态资源（图片、图标）
  xuancheng/         # 项目一：宣城
  campus/            # 项目二：宣城校区/大学生活
  hfut/              # 项目三：合肥工业大学
  plan/              # 项目四：软件工程四年规划 + 保研攻略
  checklist/         # 项目五：大一新生清单
  maintenance.md     # 更新指南
```

## 说明

- 动态信息（报到安排、宿舍、食堂价格等）以合肥工业大学官方通知为准，页面中均已标注。
- 校史、学科等静态信息整理自学校官网、阳光高考等公开渠道，发布于 2026 年 8 月。
