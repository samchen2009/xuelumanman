import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export const faqs = [
  { q: "需要注册账号吗？", a: "本地资料管理可以直接开始使用。云端功能的登录要求以应用内提示为准。" },
  {
    q: "必须使用 AI 才能用吗？",
    a: "不需要。试卷归档、成绩记录和错题查看都可以直接使用。需要 AI 辅助批改或问答时，可以按应用内指引配置 Agent。",
  },
  { q: "AI 使用是否收费？", a: "相关费用由你所选的 AI 服务商按其规则收取。" },
  {
    q: "可以从手机上传试卷吗？",
    a: "可以。在手机与电脑网络可互访的可信局域网内，扫码即可把图片上传到电脑。",
  },
  { q: "换电脑后资料怎么办？", a: "可以先导出学习资料包，再在另一台电脑上导入。" },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-border bg-paper">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading title={<span id="faq-title">常见问题</span>} />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="rounded-2xl border border-border bg-surface px-5 shadow-soft sm:px-7">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="last:border-b-0">
                <AccordionTrigger className="py-5 text-base font-medium text-foreground hover:no-underline focus-visible:rounded-md">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-8 text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
