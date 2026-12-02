import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="top" className="relative scroll-mt-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-ruled opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-widest text-sage-deep">学鹿漫漫 · 桌面学习工作台</p>
          <h1 className="text-balance-cjk mt-5 font-display text-[2.4rem] font-semibold leading-tight tracking-tight text-foreground sm:text-6xl">
            学过的，都能找回来
          </h1>
          <p className="mx-auto mt-6 max-w-[36rem] text-base leading-8 text-muted-foreground sm:text-lg">
            把试卷、成绩和错题归到同一份学习档案。想复盘时，能从一道错题找到原卷，也能回看几次考试之间的变化。
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button asChild variant="hero" size="xl">
              <a href="#download"><Download aria-hidden="true" />获取桌面版</a>
            </Button>
            <Button asChild variant="quiet" size="xl">
              <a href="#how">了解使用方式</a>
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">资料默认保存在电脑上，AI 功能可按需设置。</p>
        </div>
        <figure className="mx-auto mt-12 max-w-5xl sm:mt-16">
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-window sm:rounded-2xl">
            <img
              className="block h-auto w-full"
              src="/workspace.png"
              width="1440"
              height="960"
              fetchPriority="high"
              alt="桌面工作台示意，左侧是已归档试卷，右侧展示题目、作答、参考答案与人工核对入口"
            />
          </div>
          <figcaption className="mt-4 text-center text-sm text-muted-foreground">
            桌面界面设计示意，成绩、作答与解析为示例数据。
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
