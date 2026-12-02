import type { ComponentType } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { MistakesMockup, PapersMockup, ReviewMockup } from "./FeatureMockups";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const features: {
  title: string;
  body: string;
  points: string[];
  Mockup: ComponentType;
}[] = [
  {
    title: "试卷整理",
    body: "导入 PDF 或图片，也可在可信局域网内用手机扫码传图到电脑。",
    points: ["保留原始试卷文件", "按考试与学科归档"],
    Mockup: PapersMockup,
  },
  {
    title: "AI 辅助批改与问答",
    body: "连接你自行配置的 AI Agent，辅助查看作答、理解题目；有疑问的结果保留人工核对入口。",
    points: ["AI 结果仅作参考", "随时转为人工核对"],
    Mockup: AgentPreview,
  },
  {
    title: "学情回顾",
    body: "按学科与考试查看历史记录，成绩和排名可分别展示，缺失数据明确留空。",
    points: ["成绩、排名分开查看", "不对缺失记录做推算"],
    Mockup: ReviewMockup,
  },
  {
    title: "错题与知识点管理",
    body: "集中查看错题和相关知识内容，为后续复盘保留资料。",
    points: ["错题关联到知识点", "随时回到原卷"],
    Mockup: MistakesMockup,
  },
];

function AgentPreview() {
  return (
    <figure>
      <img
        className="h-auto w-full rounded-xl border border-border shadow-window"
        src="/agent.png"
        width="1440"
        height="960"
        loading="lazy"
        alt="试卷解析工作区与右侧 Agent 问答面板"
      />
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        Agent 工作区示意，对话为示例内容。
      </figcaption>
    </figure>
  );
}

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="功能介绍"
          title={<span id="features-title">把整理、查看与复盘连起来</span>}
        />

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
            >
              <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                <h3 className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-[1.75rem]">
                  {f.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-muted-foreground">{f.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[15px] text-foreground">
                      <span className="flex size-5 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120} className={cn(i % 2 === 1 && "lg:order-1")}>
                <f.Mockup />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
