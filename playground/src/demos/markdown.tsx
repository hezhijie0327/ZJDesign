import { Button } from "@hezhijie0327/zjdesign";
import { TipTapEditor } from "@hezhijie0327/zjdesign/editor";
import { Reader, TableOfContents } from "@hezhijie0327/zjdesign/layout";
import { extractToc, Markdown, Streamdown } from "@hezhijie0327/zjdesign/markdown";
import { useEffect, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { markdownDocData, markdownTableDocData, streamdownDocData, tocDocData } from "./docs/docsDMarkdownDocData.ts";
import {
  markdownDocExamples,
  markdownTableDocExamples,
  streamdownDocExamples,
  tocDocExamples,
} from "./docs/docsDMarkdownExamples.tsx";
import DEMO_MD_RAW from "./markdown-demo.md?raw";
import { DemoCard, DemoRow } from "./shared.tsx";

/** the sample without its frontmatter — the document starts at the intro */
const DEMO_BODY = DEMO_MD_RAW.replace(/^---[\s\S]*?---\n/, "");

/** The renderer itself: a short mixed document — the syntax families each
 *  get their own page (inline / headings / lists / tables / code / callout
 *  / details / math / mermaid / images / reader). */
const SAMPLE = `## 渲染器本体

一段**加粗**、一段 \`行内代码\`、一个 [链接](https://commonmark.org)，加一行公式 $E=mc^2$。

> 引用块也会出现在混合文档里。

\`\`\`ts
const design = "zjdesign";
\`\`\``;

export function MarkdownDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {SAMPLE}
      </Markdown>
      <p className="mt-4 text-xs text-ink-3">{t("demo.markdown.markdownNote")}</p>
    </DemoCard>
  );

  return <DemoDoc data={markdownDocData} examples={markdownDocExamples} playground={playground} />;
}

const STREAM_SAMPLE = [
  "## Streaming answer",
  "",
  "The **family streamdown** renders markdown as it arrives —",
  "a half link like [docs](https://… stays hidden, an unclosed",
  "```",
  "js",
  "console.log('fence');",
  "```",
  "",
  "- citations: [1](#x) [2](#y)",
  "- math: $$E = mc^2$$ (lazy katex)",
  "",
  "> holdBackTail keeps the tail honest.",
].join("\n");

export function StreamdownDemo() {
  const { t } = useT();
  const [streamed, setStreamed] = useState("");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const full = STREAM_SAMPLE;
    let i = 0;
    const timer = window.setInterval(() => {
      i += 3;
      setStreamed(full.slice(0, i));
      if (i >= full.length) {
        window.clearInterval(timer);
        setPlaying(false);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [playing]);

  const playground = (
    <DemoCard>
      <Button
        className="mb-4"
        onClick={() => {
          setStreamed("");
          setPlaying(true);
        }}
        size="sm"
        variant="outline"
      >
        {playing ? "…" : t("demo.markdown.streamButton")}
      </Button>
      <div className="rounded-xl border border-line bg-surface-2/40 p-4">
        <Streamdown content={streamed} settled={!playing} />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={streamdownDocData} examples={streamdownDocExamples} playground={playground} />;
}

const INLINE_SAMPLE = `## 强调与行内元素

**粗体（双星号）**、_斜体（单星号）_、**_粗斜体（三星号）_**、~~删除线~~、==高亮==，还有少量 HTML：<u>下划线</u>、<mark>mark 标签</mark>、H<sub>2</sub>O、x<sup>2</sup>、<kbd>Ctrl</kbd>+<kbd>K</kbd>。

中文紧贴写法也成立：**提示：**后直接接正文照样成粗体——CommonMark 的侧翼规则本会拒判，解析层按 CJK 规则重判。

行内代码 \`const payload = extractPageData()\`；要显示反引号本身，用双反引号：\`\` \`code\` \`\`。`;

export function InlineDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {INLINE_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

const HEADINGS_SAMPLE = `## 标题层级与锚点

正文从 \`##\` 起步——\`#\` 留给页头文章标题；目录只收 \`##\` 与 \`###\`，标题 id 由 github-slugger 规则生成，正文锚点与目录同源。

### 三级标题：进目录

#### 四级标题：进正文，不进目录

##### 五级标题：同上

###### 六级标题：同上

### 换行与转义

段内强制换行：行尾反斜杠、行尾两个空格、HTML 的 \`<br>\`\\
就像这样，排诗歌或地址时有用。

转义输出字面量：\\*这样不变斜体\\*、\\# 不成标题、\\[链接\\] 不可点。`;

export function HeadingsDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {HEADINGS_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

const LISTS_SAMPLE = `## 引用、列表与链接

> 一层引用。适合摘录与转述。
>
> > 二层嵌套引用。正文里两层封顶。

- 无序列表
  - 嵌套一层
    - 嵌套两层
- 同级第二项

1. 有序列表
2. 自动编号
3. 第三项

任务清单：

- [x] 本地 lint 全绿
- [ ] 部署后在手机上过一遍

行内链接：[CommonMark 规范](https://commonmark.org/)；带悬停提示：[GFM 规范](https://github.github.com/gfm/ "GitHub Flavored Markdown Spec")。裸地址自动成链：https://commonmark.org ，外链统一 \`target=_blank\`。`;

export function ListsDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {LISTS_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

const TABLES_SAMPLE = `## 表格

对齐用冒号声明（\`:---\` 左、\`:---:\` 中、\`---:\` 右），单元格内可用行内格式，竖线要转义：

| 语法         |   示例   |           用途 |
| :----------- | :------: | -------------: |
| \`**粗体**\`   | **粗体** |           强调 |
| \\\` \\\`code\\\` \\\` |  \`code\`  |     术语与代码 |
| \`\\|\` 转义    |  a \\| b  | 单元格内画竖线 |

GFM 写不了的合并单元格直接写 raw HTML 表格（块内不做 Markdown 编译，前后留空行）：

<table>
  <tr><td colspan="2">手冲咖啡参数速查</td></tr>
  <tr><td>豆子</td><td>埃塞俄比亚 · 耶加雪菲 G1</td></tr>
  <tr><td>粉水比</td><td><strong>1:15</strong></td></tr>
</table>

分隔线、emoji 与定义列表：

---

:smile: :+1: :rocket:

SSR
: 构建期整页渲染成 HTML，首屏直出。

CSR
: 水合后由 React 接管，站内导航不整页刷新。`;

export function TablesDemo() {
  const playground = (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {TABLES_SAMPLE}
      </Markdown>
    </DemoCard>
  );

  return <DemoDoc data={markdownTableDocData} examples={markdownTableDocExamples} playground={playground} />;
}

const CODE_SAMPLE = `## 代码块

带语言标注的围栏渲染成代码卡：shiki 双主题高亮、语言标签、右上角复制按钮。

\`\`\`ts
export function requireKeys(frontmatter: Record<string, unknown>, keys: string[]): void {
  for (const key of keys) {
    if (frontmatter[key] === undefined) {
      throw new Error(\`frontmatter missing required key: \${key}\`);
    }
  }
}
\`\`\`

\`\`\`python
def seal(secret: str) -> str:
    """白名单语言演示：python 在列。"""
    import hashlib
    return hashlib.sha256(secret.encode()).hexdigest()
\`\`\`

无语言的围栏退化为纯代码块：

\`\`\`
plain fenced block, no language tag
\`\`\`

要展示三反引号本身，外层用四反引号围栏：

\`\`\`\`
\`\`\`
内层的三反引号原样显示。
\`\`\`
\`\`\`\``;

export function CodeDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {CODE_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

const CALLOUT_SAMPLE = `## Callout 提示块

\`> [!类型]\` 起头，标题可省略或自定义（支持行内格式），正文跟在后续 \`>\` 行；类型标记后加 \`-\` 即默认折叠。

> [!note] 自定义标题支持行内格式
> \`代码\`、**粗体**、$a^2+b^2=c^2$ 都能进 Callout。

> [!tip] 每节一到两个为宜
> Callout 服务于扫读——通篇铺满就等于没有。

> [!warning]- 默认折叠的告警
> 长尾细节折进去，正文只留主线。

Callout 可以嵌套，每层各用各的配色：

> [!question] Callout 能嵌套吗？
>
> > [!success] 能，常用组合是外层提问、内层作答。

十个配色类别：

> [!note] note

> [!info] info

> [!todo] todo

> [!tip] tip

> [!success] success

> [!question] question

> [!warning] warning

> [!danger] danger

> [!example] example

> [!quote] quote`;

export function CalloutDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {CALLOUT_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

const DETAILS_SAMPLE = `## 折叠与脚注

折叠用原生 \`<details>\`，summary 与内容之间**必须留空行**，里面的 Markdown 才会渲染：

<details>
<summary>点开看折叠区里的 Markdown</summary>

**粗体**、\`行内代码\`、列表照常渲染：

- 折叠区适合放备选方案
- 来源列表与长尾细节

</details>

脚注引用后自动聚到文末、按顺序编号[^1]，也支持命名脚注[^named]。

[^1]: 普通脚注。编号与排序全自动。

[^named]: 命名脚注。正文里写 \`[^named]\`，渲染后仍是数字编号。`;

export function DetailsDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {DETAILS_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

const MATH_SAMPLE = `## 数学公式

数学走 KaTeX，样式按需注入本页。行内公式：勾股定理 $a^2+b^2=c^2$，质能方程 $E=mc^2$。

块级公式（高斯积分）：

$$
\\int_{-\\infty}^{+\\infty} e^{-x^2}\\,\\mathrm{d}x = \\sqrt{\\pi}
$$

\`\`\`math
e^{i\\pi} + 1 = 0
\`\`\``;

export function MathDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {MATH_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

/** The mermaid gallery IS the fixtures' own chart section, verbatim — every
 *  diagram type the v12 renderer registers, one page, always in sync with
 *  the family contract document. */
const MERMAID_SECTION = DEMO_BODY.slice(DEMO_BODY.indexOf("## 图表"), DEMO_BODY.indexOf("## 地图与 3D"));

export function MermaidDemo() {
  return (
    <DemoCard>
      <Markdown htmlMode="allow" normalize>
        {MERMAID_SECTION}
      </Markdown>
    </DemoCard>
  );
}

/** Fences whose runners live app-side (the ZJBlog build pipeline): they
 *  render as plain code fences here — the payload semantics belong to the
 *  consuming app. */
const APP_FENCES_SECTION = DEMO_BODY.slice(DEMO_BODY.indexOf("## 地图与 3D"), DEMO_BODY.indexOf("## 图片与折叠"));

export function AppFencesDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <p className="mb-4 text-xs text-ink-3">{t("demo.markdown.appFencesNote")}</p>
      <Markdown htmlMode="allow" normalize>
        {APP_FENCES_SECTION}
      </Markdown>
    </DemoCard>
  );
}

const IMAGES_SAMPLE = `## 图片与 Lightbox

图片走本站 \`/media/\` 路径；包的 LightboxRoot 把点击代理到缩放查看器——Markdown 渲染的图片自动受益（缩放/滚轮/double-click）。

![纸面照片](/media/paper-photo.webp)

固定尺寸用 \`<img>\` 标签：

<img src="/media/paper-photo.webp" alt="固定高度头像" width="128" height="72">`;

export function ImagesDemo() {
  const { t } = useT();
  return (
    <DemoCard className="max-w-none">
      <Markdown htmlMode="allow" lightboxLabels={{ close: t("brand.lightbox") }} lightbox normalize>
        {IMAGES_SAMPLE}
      </Markdown>
    </DemoCard>
  );
}

/** The full-syntax document (tests/fixtures/markdown-demo.md) through the
 *  Reader: the whole pipeline, TOC beside the prose — the family reading
 *  view, full width. Kept WITHOUT DemoDoc wrapper on purpose: Reader returns a
 *  Fragment whose PageFrame (.max-w-7xl) must stay a direct child of App's
 *  .zj-page-frame-body for layout-skeleton-geometry's real-browser rail checks,
 *  and the route is already a complete production-scale reading scene. */
export function ReaderDemo() {
  const { t } = useT();
  return (
    <Reader toc={extractToc(DEMO_BODY)} tocLabel={t("markdown.toc")}>
      <Markdown htmlMode="allow" className="text-sm" normalize>
        {DEMO_BODY}
      </Markdown>
    </Reader>
  );
}

const TOC_PREVIEW_MD = DEMO_BODY.slice(0, DEMO_BODY.indexOf("## 数学公式"));

export function TocDemo() {
  const { t } = useT();
  const toc = extractToc(TOC_PREVIEW_MD, 2);
  const playground = (
    <DemoCard>
      <p className="mb-4 text-xs text-ink-3">{t("demo.markdown.tocNote")}</p>
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[11rem_minmax(0,1fr)]">
        <div className="sm:sticky sm:top-32">
          <TableOfContents items={toc} />
        </div>
        <article className="min-w-0 rounded-field border border-line bg-bg px-5 py-4 text-sm leading-relaxed text-ink-2">
          <Markdown htmlMode="allow" normalize>
            {TOC_PREVIEW_MD}
          </Markdown>
        </article>
      </div>
      <p className="mb-4 mt-8 text-xs text-ink-3">{t("demo.markdown.tocCollapseNote")}</p>
      <TableOfContents className="max-w-md" items={toc} variant="collapse" />
    </DemoCard>
  );

  return <DemoDoc data={tocDocData} examples={tocDocExamples} playground={playground} />;
}

export function EditorDemo() {
  const { t } = useT();
  const [draft, setDraft] = useState("## Draft\n\n**Hello** family.");
  const [ask, setAsk] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const submit = () => {
    if (ask.trim()) {
      setSent((v) => [...v, ask]);
      setAsk("");
    }
  };
  return (
    <DemoCard>
      <div className="space-y-6">
        <TipTapEditor
          label={t("demo.markdown.editorLabel")}
          minHeight="10rem"
          onChange={setDraft}
          placeholder={t("demo.markdown.editorPlaceholder")}
          value={draft}
        />
        <DemoRow label={t("demo.markdown.composerRow")}>
          <form
            className="overflow-hidden rounded-2xl border bg-surface shadow-card transition-colors focus-within:border-accent"
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            <TipTapEditor
              className="border-0 focus-within:border-transparent"
              editableProps={{
                onKeyDown: (event) => {
                  if (event.nativeEvent.isComposing || event.key !== "Enter" || event.shiftKey) {
                    return;
                  }
                  event.preventDefault();
                  submit();
                },
              }}
              label={t("demo.markdown.askLabel")}
              maxHeight="12rem"
              onChange={setAsk}
              placeholder={t("demo.markdown.askPlaceholder")}
              toolbar={false}
              value={ask}
            />
            <div className="px-5 pb-3 text-end">
              <Button size="sm" type="submit" variant="ghost">
                {t("demo.markdown.send")}
              </Button>
            </div>
          </form>
          {sent.length > 0 && (
            <ul className="mt-2 space-y-1 font-mono text-xs text-ink-3">
              {sent.map((line) => (
                <li key={line}>› {line}</li>
              ))}
            </ul>
          )}
        </DemoRow>
      </div>
    </DemoCard>
  );
}
