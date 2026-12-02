import { Download, Laptop, Monitor } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { fetchDesktopDownloads, type DesktopDownloads } from "@/config/desktopDownloads";
import { siteConfig, type DownloadTarget } from "@/config/site";

function PlatformCard({ target, loading }: { target: DownloadTarget; loading: boolean }) {
  const Icon = target.id === "windows-x64" ? Monitor : Laptop;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft">
      <span className="flex size-11 items-center justify-center rounded-xl bg-sage-soft text-sage-deep">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{target.name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{target.requirements}</p>
      {target.url && target.version && (
        <p className="mt-1 text-sm text-muted-foreground">版本 {target.version}</p>
      )}
      <div className="mt-auto pt-6">
        {target.url ? (
          <Button asChild variant="hero" size="xl" className="w-full">
            <a href={target.url} aria-label={`下载 ${target.name} 安装包`}>
              <Download aria-hidden="true" />下载安装包
            </a>
          </Button>
        ) : (
          <p className="rounded-xl border border-border bg-paper px-4 py-3 text-center text-sm text-muted-foreground">
            {loading ? "正在读取安装包…" : "安装包尚未发布"}
          </p>
        )}
      </div>
    </article>
  );
}

export function DownloadSection() {
  const [release, setRelease] = useState<DesktopDownloads | null>();
  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    void fetchDesktopDownloads(controller.signal)
      .then((result) => { if (mounted) setRelease(result); })
      .catch(() => { if (mounted) setRelease(null); })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      mounted = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const loading = release === undefined;
  const downloads = siteConfig.downloads.map((target) => release
    ? { ...target, url: release.urls.get(target.id) ?? null, version: release.version }
    : loading ? { ...target, url: null, version: undefined } : target);
  const preview = Boolean(release) || siteConfig.downloadPreview;

  return (
    <section id="download" aria-labelledby="download-title" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-paper px-5 py-12 sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-ruled opacity-50" aria-hidden="true" />
          <div className="relative mx-auto max-w-xl text-center">
            <h2 id="download-title" className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
              获取学鹿漫漫桌面版
            </h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              按电脑的系统和处理器选择安装包。
            </p>
            {preview && downloads.some((target) => target.url) && (
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                公开测试版。安装包未经正式签名，系统可能显示安全提示。
              </p>
            )}
          </div>
          <div className="relative mx-auto mt-9 grid max-w-5xl gap-4 md:grid-cols-3">
            {downloads.map((target) => (
              <PlatformCard key={target.id} target={target} loading={loading} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
