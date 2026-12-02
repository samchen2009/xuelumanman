import { BookOpenCheck, FileUp, Sparkles } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    icon: FileUp,
    title: "上传试卷",
    body: "导入 PDF、照片，或用手机扫码传图。试卷原件会保存在学习资料库中。",
  },
  {
    icon: Sparkles,
    title: "开始 AI 解析与批改",
    body: "打开试卷启动 AI 处理。应用识别题目和作答，给出参考得分。拿不准的分数留待人工核对。",
    tag: "需连接可用的 AI 服务",
  },
  {
    icon: BookOpenCheck,
    title: "打开错题本，回看逐题详解",
    body: "批改后的失分题会归入错题本。对照原卷看解题步骤和失分原因，之后可以再做一遍。",
  },
];

export function Steps() {
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="scroll-mt-16 border-y border-border bg-paper"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="使用方式"
          title={<span id="how-title">从第一张试卷开始</span>}
          description="从上传、批改到复盘，一张试卷里的题目、作答和解析都能找回来。"
        />
        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-[54px] hidden border-t border-dashed border-sage/50 md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 120}
                className="relative"
              >
                <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-surface p-7 text-center shadow-soft">
                  <span className="relative flex size-[52px] items-center justify-center rounded-full border border-border bg-background text-sage-deep">
                    <s.icon className="size-5" aria-hidden="true" />
                    <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-7 text-muted-foreground">
                    {s.body}
                  </p>
                  {s.tag && (
                    <span className="mt-5 rounded-full bg-amber-soft px-3 py-1 text-xs text-amber-ink">
                      {s.tag}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
