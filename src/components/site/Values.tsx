import { FolderOpen, Route, Waypoints } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const values = [
  {
    icon: FolderOpen,
    title: "试卷有归处",
    body: "集中整理 PDF 和图片，保留原始材料，回看更方便。",
  },
  {
    icon: Route,
    title: "学习有记录",
    body: "按考试和学科查看成绩与排名趋势，让变化有迹可循。",
  },
  {
    icon: Waypoints,
    title: "复盘有线索",
    body: "把试卷、错题和知识点联系起来，减少翻找资料的时间。",
  },
];

export function Values() {
  return (
    <section aria-labelledby="values-title" className="border-y border-border bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="学习资料库"
          title={<span id="values-title">一份资料库，串起每次复盘</span>}
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <article className="h-full rounded-2xl border border-border bg-surface p-7 shadow-soft">
                <span className="flex size-11 items-center justify-center rounded-xl bg-sage-soft text-sage-deep">
                  <v.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{v.title}</h3>
                <p className="mt-3 leading-8 text-muted-foreground">{v.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
