import { CloudCog, HardDrive, PackageOpen } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const items = [
  {
    icon: HardDrive,
    title: "默认保存在你的电脑",
    body: "试卷、成绩、错题等学习资料默认存放在本机，由你自己管理。",
  },
  {
    icon: PackageOpen,
    title: "可导出学习资料包",
    body: "一键导出完整资料包，用于备份，或在另一台电脑上导入继续使用。",
  },
  {
    icon: CloudCog,
    title: "远程 AI 由你选择",
    body: "使用远程 AI 服务时，相关材料会交由你所配置的服务处理，具体以服务商规则为准。",
  },
];

export function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="资料与隐私"
            title={<span id="privacy-title">你的学习资料，留在你手里。</span>}
            description="你可以管理本机资料、导出备份，并自行选择是否接入 AI 服务。"
          />
        </div>
        <ul className="space-y-4">
          {items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 100}>
              <div className="flex gap-5 rounded-2xl border border-border bg-surface p-6 shadow-soft">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-sage-deep">
                  <it.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{it.title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{it.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
