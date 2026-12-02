import { FileUp, LineChart, UserRoundPlus } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    icon: UserRoundPlus,
    title: "创建学习档案",
    body: "填写年级与学科，为自己或孩子建立一份本地学习档案。",
    tag: "无需配置 AI",
  },
  {
    icon: FileUp,
    title: "导入试卷与学习记录",
    body: "导入 PDF、图片，或用手机扫码传图；录入各次考试的成绩与排名。",
    tag: "无需配置 AI",
  },
  {
    icon: LineChart,
    title: "查看学情并结合 AI 辅助复盘",
    body: "按学科与考试回看变化；如需 AI 批改与问答，可另行配置你的 Agent。",
    tag: "AI 功能需单独设置",
  },
];

export function Steps() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-16 border-y border-border bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="使用方式"
          title={<span id="how-title">从第一张试卷开始</span>}
          description="基础资料管理和查看可直接使用。需要 AI 辅助时，可在应用内按需设置。"
        />
        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-[54px] hidden border-t border-dashed border-sage/50 md:block"
            aria-hidden="true"
          />
        <ol className="relative grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="relative">
              <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-surface p-7 text-center shadow-soft">
                <span className="relative flex size-[52px] items-center justify-center rounded-full border border-border bg-background text-sage-deep">
                  <s.icon className="size-5" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-3 flex-1 leading-7 text-muted-foreground">{s.body}</p>
                <span
                  className={
                    i === 2
                      ? "mt-5 rounded-full bg-amber-soft px-3 py-1 text-xs text-amber-ink"
                      : "mt-5 rounded-full bg-sage-soft px-3 py-1 text-xs text-sage-deep"
                  }
                >
                  {s.tag}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
