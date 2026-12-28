---
title: "简码：图片与视频"
weight: 63
draft: false
description: "轮播、画册、图片和视频播放器。"
featureimage: "images/v3/shortcodes-media.jpg"
slug: "shortcodes-media"
tags: ["简码", "mermaid", "图标", "lead", "docs"]
---

## 滑动画册

`carousel` 用于生成可交互且具有视觉吸引力的方式展示多个图像的画廊。这允许用户滑动浏览多个图像，同时仅占用单个图像的垂直空间。 所有图像均使用父组件的完整宽度并使用您设置的宽高比显示，默认为 `16:9`。

<!-- prettier-ignore-start -->
| 参数          | 功能                                                                  |
| ------------- | --------------------------------------------------------------------- |
| `images`      | **必填** 用于匹配图像名称的正则表达式或 URL。                         |
| `captions` | **可选。** `键:说明` 对的列表。键可以是图片文件名（本地图片）或完整的 URL（远程图片）。支持 Markdown。 |
| `aspectRatio` | **可选** 画廊的宽高比。默认设置为 `16-9`。 |
| `interval` | **可选。** 幻灯片之间的间隔，单位为毫秒。默认为 `2000`（2 秒）。设为 `0` 可关闭自动播放。读者手动选择幻灯片或偏好减少动态效果时，自动播放也会停止。 |
<!-- prettier-ignore-end -->

图片说明通过键进行匹配。本地图片使用文件名（例如 `01.jpg`），远程图片使用完整的 URL。

**例1:** 16:9 宽高比和 URL 图像列表

```md
{{</* carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" */>}}
```

{{< carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" >}}

**例2:** 21:9 宽高比和正则表达式图像列表

```md
{{</* carousel images="gallery/*" aspectRatio="21-9" interval="2500" */>}}
```

{{< carousel images="gallery/*" aspectRatio="21-9" interval="2500" >}}

**例3:** 添加图片说明

```md
{{</* carousel images="gallery/*" captions="{01.jpg:第一张图片，带有*格式*,02.jpg:第二张图片，带有[链接](https://example.com)}" */>}}
```

{{< carousel images="gallery/*" captions="{01.jpg:第一张图片，带有*格式*,02.jpg:第二张图片，带有[链接](https://example.com)}" >}}

## Figure

Blowfish 包含一个 `figure` 简码，用于将图像添加到内容中。该简码取代了基本的 Hugo 功能，且性能更好。

当提供的图像是页面资源时，将使用 Hugo Pipes 对其进行优化并缩放，以提供适合不同设备分辨率的图像。如果提供了静态资产或外部图像的 URL，它将按原样包含在内，而无需 Hugo 进行任何图像处理。

`figure` 简码接受以下参数：

<!-- prettier-ignore-start -->
| 参数 | 功能 |
| --- | --- |
| `src` | **必填** 图像的本地路径/文件名或 URL。当提供路径和文件名时，主题将尝试使用以下查找顺序来查找图像：首先，作为与页面绑定的[页面资源](https://gohugo.io/content-management/page-resources/)；然后是 `assets/` 目录中的文件；最后是，`static/`目录中的文件。 |
| `alt` | 图像的[替代文本描述](https://moz.com/learn/seo/alt-text)。 |
| `caption` | Markdown 格式的图像标题，将显示在图像下方。 |
| `class` | 应用于图像的其他 CSS 类。 |
| `figureClass` | 应用于外层 `<figure>` 元素的其他 CSS 类，适合在图库中使用。 |
| `href` | 图像应链接到的 URL。 |
| `target` | `href` URL 的目标属性。 |
| `nozoom` | `nozoom=true` 会禁用图像`缩放`功能。与 `href` 结合使用十分有用。 |
| `default` | 用于恢复默认 Hugo `figure` 行为的特殊参数。只需提供`default=true`，然后使用正常的 [Hugo 简码语法](https://gohugo.io/content-management/shortcodes/#figure)。 |
<!-- prettier-ignore-end -->

Blowfish 还支持使用标准 Markdown 语法自动转换图像。只需使用以下格式，主题将自动处理：

```md
![替代文本](image.jpg "图片说明")
```

**例如：**

```md
{{</* figure
    src="abstract.jpg"
    alt="紫色抽象艺术作品"
    caption="照片由 [Jr Korpa](https://unsplash.com/@jrkorpa) 拍摄，来自 [Unsplash](https://unsplash.com/)"
    */>}}

<!-- OR -->

![紫色抽象艺术作品](abstract.jpg "照片由 [Jr Korpa](https://unsplash.com/@jrkorpa) 拍摄，来自 [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="紫色抽象艺术作品" caption="照片由 [Jr Korpa](https://unsplash.com/@jrkorpa) 拍摄，来自 [Unsplash](https://unsplash.com/)" >}}

## 排布画册

`gallery` 允许您以响应式一次展示多个图像，并具有更加多样化和有趣的布局的图库。

为了将图像添加到图库中，请为每个图像使用`img`标签并添加`class ="grid-wXX"`，以便图库能够识别每个图像的列宽。默认情况下可用的宽度从 10% 开始，以 5% 的增量一直达到 100%。例如，要将宽度设置为 65%，请将类设置为`grid-w65`。此外，还可以使用 33% 和 66% 的宽度来构建 3 列的画廊。您还可以利用 Tailwind 的响应指示器来构建响应网格。

如果需要图片说明，可以在图库中使用 `figure` 简码。此时请通过 `figureClass` 为 `figure` 设置网格宽度，并使用 `caption` 填写说明文字。

要展示整个文件夹的图片，可使用 `images` 代替 `img` 标签。图片说明取自[页面资源](https://gohugo.io/content-management/page-resources/#metadata)中图片的 `title`，替代文本取自 `params.alt`。

<!-- prettier-ignore-start -->
| 参数 | 描述 |
| --- | --- |
| `images` | 匹配页面包中图片的模式，例如 `gallery/*`。 |
| `columns` | 列数，`1` 到 `5`，默认为 `3`。小屏幕最多显示两列。 |
<!-- prettier-ignore-end -->

```md
{{</* gallery images="gallery/*" columns="4" /*/>}}
```

{{< gallery images="gallery/*" columns="4" />}}

**例1: 普通图库**

```md
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
  <img src="gallery/04.jpg" class="grid-w33" />
  <img src="gallery/05.jpg" class="grid-w33" />
  <img src="gallery/06.jpg" class="grid-w33" />
  <img src="gallery/07.jpg" class="grid-w33" />
{{</* /gallery */>}}
```

{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
  <img alt="" src="gallery/04.jpg" class="grid-w33" />
  <img alt="" src="gallery/05.jpg" class="grid-w33" />
  <img alt="" src="gallery/06.jpg" class="grid-w33" />
  <img alt="" src="gallery/07.jpg" class="grid-w33" />
{{< /gallery >}}

<br/><br/><br/>

**例2: 响应式图库**

```md
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/02.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/03.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/04.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/05.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/06.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/07.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
{{</* /gallery */>}}
```

{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/02.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/03.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/04.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/05.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/06.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/07.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
{{< /gallery >}}

<br/><br/><br/>

**例3: 带说明的图库（使用 `figure`）**

```md
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" alt="图库图片 1" caption="第一条说明" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/02.jpg" alt="图库图片 2" caption="第二条说明" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/03.jpg" alt="图库图片 3" caption="第三条说明" figureClass="grid-w33" */>}}
{{</* /gallery */>}}
```

{{< gallery >}}
  {{< figure src="gallery/01.jpg" alt="图库图片 1" caption="第一条说明" figureClass="grid-w33" >}}
  {{< figure src="gallery/02.jpg" alt="图库图片 2" caption="第二条说明" figureClass="grid-w33" >}}
  {{< figure src="gallery/03.jpg" alt="图库图片 3" caption="第三条说明" figureClass="grid-w33" >}}
{{< /gallery >}}

## Video

Blowfish 提供 `video` 简码，用于在内容中嵌入本地或外部视频。该简码会渲染一个 `<figure>` 容器，包含自适应的视频播放器和可选说明。

`video` 简码支持以下参数：

<!-- prettier-ignore-start -->
| 参数 | 说明 |
| --- | --- |
| `src` | **必填。** 视频 URL 或本地路径。本地查找顺序：页面资源 → `assets/` → `static/`。 |
| `poster` | 可选的封面图 URL 或本地路径。未提供时，会尝试在页面 bundle 中寻找同名图片。 |
| `caption` | 可选的 Markdown 说明文字，显示在视频下方。 |
| `autoplay` | `true`/`false`。为 `true` 时自动播放。默认：`false`。 |
| `loop` | `true`/`false`。为 `true` 时循环播放。默认：`false`。 |
| `muted` | `true`/`false`。为 `true` 时静音。默认：`false`。 |
| `controls` | `true`/`false`。为 `true` 时显示浏览器默认播放控制条。默认：`true`。 |
| `playsinline` | `true`/`false`。为 `true` 时在移动端内联播放。默认：`true`。 |
| `preload` | `metadata`（仅加载信息）、`none`（节省带宽）或 `auto`（预加载更多）。默认：`metadata`。 |
| `start` | 可选的开始时间（秒）。 |
| `end` | 可选的结束时间（秒）。 |
| `ratio` | 为播放器预留的宽高比。支持 `16/9`、`4/3`、`1/1` 或自定义 `W/H`。默认：`16/9`。 |
| `fit` | 视频在比例中的适配方式：`contain`（不裁切）、`cover`（裁切填满）、`fill`（拉伸）。默认：`contain`。 |
<!-- prettier-ignore-end -->

如果浏览器无法播放视频，播放器会显示一段简短的英文提示并提供下载链接。

**示例：**

```md
{{</* video
    src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
    poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
    caption="**公有领域演示** — CC0 视频与封面。"
    loop=true
    muted=true
*/>}}
```

{{< video
  src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
  poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
  caption="**公有领域演示** — CC0 视频与封面。"
  loop=true
  muted=true
>}}

## Youtube 嵌入播放器

使用 [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed) 库嵌入 YouTube 视频的简码。该库是 YouTube 嵌入播放器的轻量级替代品，其设计速度更快、更高效。

<!-- prettier-ignore-start -->
| 参数    | 功能                                |
| ------- | ----------------------------------- |
| `id`    | [String] 要嵌入的 YouTube 视频 ID。 |
| `label` | [String] 视频的标签                 |
| `params` | [String] 视频播放的额外参数 |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" >}}

**例2:**

`params` 变量可以使用 YouTube 的所有[播放器参数](https://developers.google.com/youtube/player_parameters#Parameters)，如下所示：

> 此视频将从第 130 秒（2 分 10 秒）开始播放

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130" */>}}
```

> 此视频不显示界面控件，从第 130 秒开始播放，并在 10 秒后停止。

要像下面这样组合多个选项，需要在它们之间添加 `&` 字符。

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130&end=140&controls=0" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130&end=140&controls=0" >}}

更多信息请参阅 [youtubeLite 的 GitHub 仓库](https://github.com/paulirish/lite-youtube-embed/blob/master/readme.md#custom-player-parameters)和 YouTube 的[播放器参数](https://developers.google.com/youtube/player_parameters#Parameters)页面。
