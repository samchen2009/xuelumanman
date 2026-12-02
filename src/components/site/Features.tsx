import type { ComponentType } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  AiMockup,
  BankMockup,
  MistakesMockup,
  PapersMockup,
  ReviewMockup,
  TodayMockup,
} from "./FeatureMockups";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const features: {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  Mockup: ComponentType;
}[] = [
  {
    id: "ai",
    label: "小鹿 AI",
    title: "卡在哪一步，就从哪一步讲起。",
    body: "把正在看的题或试卷带进对话。让小鹿帮你拆开解题过程，或者直接问「我为什么在这里丢分？」听懂后，再找一道相似题自己试试。",
    points: [
      "选中题目，带着上下文问答",
      "试卷辅助批改，存疑结果由你核对",
      "查找相似题，检验自己是否学会",
    ],
    Mockup: AiMockup,
  },
  {
    id: "today",
    label: "今日",
    title: "今天怎么学，打开就有头绪。",
    body: "只有一刻钟，也能做一点有用的事。按今天能用的时间，从已有资料里安排知识点回顾、错题订正和练习。做完一项，就留下今天的一笔记录。",
    points: ["可选 15、30 或 45 分钟", "查看完成进度，也可以手动选题"],
    Mockup: TodayMockup,
  },
  {
    id: "progress",
    label: "学情",
    title: "把几次考试放在一起，看见自己的变化。",
    body: "一张成绩单只能告诉你这一次考得怎样。按学科回看历次考试，顺着成绩和排名的变化找到原卷，看看进步来自哪里、哪一块还值得补一补。",
    points: ["按学科与考试回看历史", "成绩和排名可分别查看，缺失项保持空白"],
    Mockup: ReviewMockup,
  },
  {
    id: "bank",
    label: "题库",
    title: "想练一整套，也能只挑一道。",
    body: "按学科和年份找题库试卷。可以打开 PDF 原卷阅读或打印，也可以选有逐题练习的试卷，先做题，再看答案和解析。",
    points: ["按学科与年份浏览题库", "支持整卷阅读和结构化试卷逐题练习"],
    Mockup: BankMockup,
  },
  {
    id: "papers",
    label: "试卷",
    title: "上传一张试卷，就能开始解析与批改。",
    body: "导入 PDF、照片，或在可信局域网内用手机扫码传图。打开试卷启动 AI 处理，识别题目与作答，逐题核对并给出参考得分。批改后，失分题会归入错题本。",
    points: [
      "保留原卷，逐题看作答、参考答案和得分",
      "查看解题步骤、失分原因和相关知识点",
      "分数拿不准时留空，可对照原卷人工核对",
    ],
    Mockup: PapersMockup,
  },
  {
    id: "mistakes",
    label: "错题",
    title: "那次做错的题，下次可以自己做对。",
    body: "回到那道题，看看当时怎么想、是哪里走偏了。先独立重做，做完再看解析。想集中练一类题，也可以把几道错题选成一张练习卷。",
    points: ["按学科回看错题、知识点和原卷", "支持独立订正、选题组卷"],
    Mockup: MistakesMockup,
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="功能介绍"
          title={<span id="features-title">把整理、查看与复盘连起来</span>}
          description="安排今天的练习，回看一路的变化。遇到绕不过去的题，也有小鹿陪你一起想。"
        />

        <nav aria-label="功能目录" className="mt-8 flex flex-wrap justify-center gap-2">
          {features.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-sage-deep transition-colors hover:bg-sage-soft"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {features.map((feature, index) => (
            <article
              id={feature.id}
              key={feature.id}
              aria-labelledby={`title-${feature.id}`}
              className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
            >
              <Reveal className={cn(index % 2 === 1 && "lg:order-2")}>
                <span className="text-sm font-medium text-sage-deep">{feature.label}</span>
                <h3
                  id={`title-${feature.id}`}
                  className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-[1.75rem]"
                >
                  {feature.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-muted-foreground">{feature.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[15px] text-foreground"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120} className={cn(index % 2 === 1 && "lg:order-1")}>
                <feature.Mockup />
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
