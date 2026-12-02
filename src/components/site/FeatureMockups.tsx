import type { ReactNode } from "react";
import { BookOpen, Check, FileText, History } from "lucide-react";

import { SampleTag } from "./SampleTag";
import { sampleExams, ScoreTrend } from "./ScoreTrend";
import { WindowFrame } from "./WindowFrame";
import deerTeacher from "./deer-teacher.png";

function Preview({
  title,
  heading,
  children,
}: {
  title: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <WindowFrame title={title}>
      <div className="p-4 text-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="font-semibold text-foreground sm:text-base">
            {heading}
          </p>
          <SampleTag />
        </div>
        {children}
      </div>
    </WindowFrame>
  );
}

const dailyTasks = [
  {
    title: "回顾二次函数的顶点",
    subject: "数学 · 知识点复习",
    status: "已完成",
  },
  {
    title: "重做上次漏掉分类讨论的题",
    subject: "数学 · 错题订正",
    status: "5 分钟",
  },
  { title: "练习画受力分析图", subject: "物理 · 做题练习", status: "8 分钟" },
];

export function TodayMockup() {
  return (
    <Preview title="今天 · 今日学习计划" heading="今天的练习">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground">已完成 1 / 3 项</span>
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-md bg-sage-soft px-2 py-1 font-medium text-sage-deep">
            15 分钟
          </span>
          <span className="rounded-md bg-paper px-2 py-1 text-muted-foreground">
            30 分钟
          </span>
          <span className="rounded-md bg-paper px-2 py-1 text-muted-foreground">
            45 分钟
          </span>
        </div>
      </div>
      <div className="mb-4 h-1.5 rounded-full bg-border" aria-hidden="true">
        <div className="h-full w-1/3 rounded-full bg-sage" />
      </div>
      <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
        {dailyTasks.map(({ title, subject, status }) => (
          <li
            key={title}
            className="flex items-center justify-between gap-2 px-3 py-3"
          >
            <div>
              <p className="font-medium text-foreground">{title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{subject}</p>
            </div>
            <span className="shrink-0 text-xs text-sage-deep">{status}</span>
          </li>
        ))}
      </ul>
    </Preview>
  );
}

export function AiMockup() {
  return (
    <Preview title="小鹿 AI · 题目问答" heading="围绕当前题目继续追问">
      <div className="rounded-xl border border-border bg-paper p-4">
        <div className="flex items-center gap-3">
          <img
            src={deerTeacher}
            alt=""
            width={64}
            height={64}
            className="size-16 shrink-0 rounded-xl bg-sage-soft object-contain"
          />
          <div>
            <p className="font-semibold text-foreground">小鹿 AI</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              正在看 · 期中数学第 8 题
            </p>
          </div>
        </div>
        <div className="mt-4 ml-auto w-fit max-w-full rounded-xl rounded-tr-sm bg-sage-soft px-3 py-2 text-foreground">
          为什么二次函数求最小值要用配方法？
        </div>
        <div className="mt-3 rounded-xl rounded-tl-sm border border-border bg-surface px-3 py-2 leading-relaxed text-foreground">
          配成 <strong>(x − 2)² + 1</strong> 后，你就能看出平方项一定 ≥
          0。想一想，什么时候平方项正好等于 0？
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        示例对话 · 使用时需连接可用的 AI 服务
      </p>
    </Preview>
  );
}

export function ReviewMockup() {
  return (
    <Preview title="学情 · 考试记录" heading="数学 · 成绩趋势">
      <div className="rounded-xl border border-border bg-surface p-3 sm:p-4">
        <p className="text-xs text-muted-foreground">满分 150 · 未录入处留空</p>
        <ScoreTrend />
        <div className="border-t border-dashed border-border pt-3">
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            年级排名
          </p>
          <dl className="grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
            {sampleExams.map(({ label, rank }) => (
              <div key={label} className="rounded-md bg-paper p-1.5">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 font-mono text-foreground">
                  {rank ?? "—"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Preview>
  );
}

const bankPapers = [
  {
    title: "数学期末练习卷",
    details: "2025 · PDF 原卷",
    action: "整卷阅读",
    icon: FileText,
  },
  {
    title: "数学综合练习卷",
    details: "2025 · 结构化试卷",
    action: "逐题练习",
    icon: BookOpen,
  },
];

export function BankMockup() {
  return (
    <Preview title="题库 · 试卷目录" heading="数学题库">
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-md bg-sage-soft px-3 py-1 text-sage-deep">
          数学
        </span>
        <span className="rounded-md border border-border bg-surface px-3 py-1 text-muted-foreground">
          2025 年
        </span>
      </div>
      <ul className="space-y-2">
        {bankPapers.map(({ title, details, action, icon: Icon }) => (
          <li
            key={title}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3"
          >
            <Icon
              className="size-5 shrink-0 text-sage-deep"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium">{title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{details}</p>
            </div>
            <span className="shrink-0 text-xs font-medium text-sage-deep">
              {action}
            </span>
          </li>
        ))}
      </ul>
    </Preview>
  );
}

export function PapersMockup() {
  return (
    <Preview title="试卷 · 批改与解析" heading="期中考试 · 数学">
      <div className="rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-medium">第 8 题 · 填空</p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-amber-soft px-2 py-1 font-medium text-amber-ink">
              参考得分 0 / 5
            </span>
            <span className="rounded-md bg-sage-soft px-2 py-1 font-medium text-sage-deep">
              已归入错题本
            </span>
          </div>
        </div>
        <p className="mt-3 rounded-lg bg-paper p-3 leading-relaxed">
          求 y = x² − 4x + 5 的最小值。
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <dt className="text-xs text-muted-foreground">试卷作答</dt>
            <dd className="font-medium">2</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">参考答案</dt>
            <dd className="font-medium">1</dd>
          </div>
        </dl>
        <div className="mt-3 border-t border-border pt-3">
          <p className="font-semibold">详细解析</p>
          <ol className="mt-1.5 list-decimal space-y-1 pl-5 leading-relaxed text-foreground">
            <li>配方得 y = (x − 2)² + 1。</li>
            <li>平方项最小为 0，在 x = 2 时取到。</li>
            <li>代入得 y = 1，所以最小值是 1。</li>
          </ol>
          <p className="mt-2 text-muted-foreground">
            失分原因：把取到最小值时的 x 当成了最小值 y。
          </p>
        </div>
      </div>
    </Preview>
  );
}

export function MistakesMockup() {
  return (
    <Preview title="错题 · 订正" heading="二次函数的最小值">
      <div className="rounded-xl border border-border bg-surface p-4">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <History
            className="size-4 shrink-0 text-sage-deep"
            aria-hidden="true"
          />{" "}
          来源 · 期中数学 · 第 8 题
        </p>
        <p className="mt-3 rounded-lg bg-paper p-3 leading-relaxed">
          求 y = x² − 4x + 5 的最小值。
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sage-soft px-2 py-1 text-xs font-medium text-sage-deep">
            二次函数
          </span>
          <span className="rounded-md bg-sage-soft px-2 py-1 text-xs font-medium text-sage-deep">
            配方法
          </span>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-muted-foreground">
        <Check className="size-4 shrink-0 text-sage-deep" aria-hidden="true" />{" "}
        先独立重做，再看答案与解析
      </p>
    </Preview>
  );
}
