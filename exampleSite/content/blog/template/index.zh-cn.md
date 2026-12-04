---
title: "为 Blowfish 博客撰稿"
aliases: ["/guides/template/"]
description: "如何为 Blowfish 博客投稿，并附带一个可以直接复制的起始文件夹。"
date: 2026-12-04
showDate: false
build:
  list: never
---

Blowfish 博客欢迎社区投稿：教程、案例分析、使用技巧，以及您用本主题构建的作品背后的故事。本页面既是说明，也是模板。复制它所在的文件夹，替换内容，然后提交 pull request 即可。

## 什么样的文章合适

- 讲解与 Blowfish 或 Hugo 相关的实用内容。
- 是您本人的作品，并且愿意在此发布。
- 使用英文撰写。欢迎翻译成本站的其他语言，但不是必需的。

## 准备您的文章

1. Fork 并克隆仓库：

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. 复制 `exampleSite/content/blog/template` 文件夹，并将副本命名为 `YYYYMM-short-title`，使用小写字母和连字符，不要包含空格。
3. 保留 `index.md`，如果不打算翻译，请删除其他语言的文件。

## 填写 front matter

将 `index.md` 中的 front matter 替换为您自己的内容：

```yaml
---
title: "文章标题"
description: "用一句话说明读者将学到什么"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

本页面通过 `build` 设置在博客列表中隐藏。请不要复制该配置块，否则您的文章将不会显示。

文章已经发布在您自己的网站上？添加 `externalUrl` 并填写地址，博客会直接链接到该页面。

## 添加图片

将 `featured.jpg` 替换为您的封面图。它会用作博客列表中的缩略图，并显示在文章顶部。

其他图片请放入 `img` 文件夹，并按如下方式引用：

```markdown
![示例](img/example.jpg "图片说明")
```

![示例](img/example.jpg "图片说明")

## 预览

运行示例站点，并在 `http://localhost:1313/blog/` 查看您的文章：

```bash
npm install
npm run example
```

## 提交 pull request

每篇文章提交一个 pull request。感谢您为 Blowfish 做出贡献。
