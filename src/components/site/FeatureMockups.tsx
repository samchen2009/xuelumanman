import {
  BookMarked,
  FileImage,
  FileText,
  QrCode,
  Smartphone,
  Upload,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { SampleTag } from "./SampleTag";
import { WindowFrame } from "./WindowFrame";

/* 局部界面示意：均用 HTML/CSS 绘制，便于后续替换为真实截图 */

export function PapersMockup() {
  const files = [
    { icon: FileText, name: "期末考试·数学.pdf", meta: "4 页" },
    { icon: FileImage, name: "英语周测-1.jpg", meta: "图片" },
    { icon: FileImage, name: "英语周测-2.jpg", meta: "图片" },
    { icon: FileText, name: "物理单元练习.pdf", meta: "2 页" },
  ];
  return (
    <WindowFrame title="试卷 — 导入">
      <div className="grid gap-4 p-4 text-[12px] sm:grid-cols-[1fr_170px] sm:p-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">最近导入</span>
            <SampleTag />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-dashed border-sage/60 bg-sage-soft/50 px-3 py-4 text-sage-deep">
            <Upload className="size-4" aria-hidden="true" />
            拖入 PDF 或图片
          </div>
          <ul className="mt-3 space-y-1.5">
            {files.map((f) => (
              <li key={f.name} className="flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-2">
                <f.icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                <span className="truncate text-foreground">{f.name}</span>
                <span className="ml-auto shrink-0 text-muted-foreground">{f.meta}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center rounded-xl border border-border bg-paper p-3.5 text-center">
          <span className="flex items-center gap-1 text-foreground">
            <Smartphone className="size-3.5" aria-hidden="true" />
            手机扫码传图
          </span>
          <div className="mt-3 rounded-lg border border-border bg-surface p-2">
            <QrCode className="size-20 text-foreground" strokeWidth={1.2} aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-[10.5px] leading-relaxed text-muted-foreground">
            手机与电脑需处于可互访的可信局域网
          </p>
        </div>
      </div>
    </WindowFrame>
  );
}

export function ReviewMockup() {
  const rows = [
    { exam: "9月月考", score: "108", rank: "86" },
    { exam: "10月月考", score: "116", rank: "64" },
    { exam: "期中", score: "111", rank: null },
    { exam: "11月月考", score: null, rank: null },
    { exam: "12月月考", score: "122", rank: "41" },
  ];
  return (
    <WindowFrame title="学情 — 历史记录">
      <div className="p-4 text-[12px] sm:p-5">
        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground">数学 · 按考试</span>
          <SampleTag />
        </div>
        <table className="mt-3 w-full overflow-hidden rounded-xl border border-border bg-surface text-left">
          <thead className="bg-paper text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2 font-normal">考试</th>
              <th scope="col" className="px-3 py-2 font-normal">成绩</th>
              <th scope="col" className="px-3 py-2 font-normal">年级排名</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.exam}>
                <td className="px-3 py-2 text-foreground">{r.exam}</td>
                <td className={cn("px-3 py-2 font-mono", r.score ? "text-foreground" : "text-muted-foreground")}>
                  {r.score ?? "未录入"}
                </td>
                <td className={cn("px-3 py-2 font-mono", r.rank ? "text-foreground" : "text-muted-foreground")}>
                  {r.rank ?? "未录入"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2.5 text-[10.5px] text-muted-foreground">缺失的记录保持留空，不做推算填充</p>
      </div>
    </WindowFrame>
  );
}

export function MistakesMockup() {
  const items = [
    { q: "期末·数学 第 18 题", tag: "导数的运算" },
    { q: "12月月考·数学 第 9 题", tag: "导数的运算" },
    { q: "期中·数学 第 15 题", tag: "函数单调性" },
  ];
  return (
    <WindowFrame title="错题 · 知识点">
      <div className="grid gap-3 p-4 text-[12px] sm:grid-cols-[150px_1fr] sm:p-5">
        <div className="rounded-xl border border-border bg-paper p-3">
          <span className="flex items-center gap-1.5 font-medium text-foreground">
            <BookMarked className="size-3.5 text-sage-deep" aria-hidden="true" />
            知识点
          </span>
          <ul className="mt-2.5 space-y-1">
            {["导数的运算", "函数单调性", "等比数列", "三角恒等变换"].map((k, i) => (
              <li
                key={k}
                className={cn(
                  "rounded-md px-2 py-1",
                  i === 0 ? "bg-surface font-medium text-sage-deep shadow-soft" : "text-muted-foreground",
                )}
              >
                {k}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">相关错题 · 3</span>
            <SampleTag />
          </div>
          <ul className="mt-2.5 space-y-2">
            {items.map((it) => (
              <li key={it.q} className="rounded-xl border border-border bg-surface p-3">
                <div className="text-foreground">{it.q}</div>
                <div className="mt-1.5 space-y-1">
                  <div className="h-1.5 w-11/12 rounded bg-border" />
                  <div className="h-1.5 w-7/12 rounded bg-border" />
                </div>
                <span className="mt-2 inline-block rounded-md bg-sage-soft px-1.5 py-0.5 text-[10px] text-sage-deep">
                  {it.tag}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </WindowFrame>
  );
}
