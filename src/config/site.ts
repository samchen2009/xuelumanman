import type { DesktopDownloadTarget } from "./desktopDownloads";

export interface DownloadTarget {
  id: DesktopDownloadTarget;
  name: string;
  requirements: string;
  url: string | null;
  version: string | undefined;
}

function installerUrl(value: string | undefined, extension: RegExp): string | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password && extension.test(url.pathname)) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

const env = import.meta.env;

export const siteConfig = {
  name: "学鹿漫漫",
  shortIntro: "面向学生与家长的本地学习工作台。用一份资料库归档试卷、学习记录与错题。",
  downloadPreview: env.VITE_DOWNLOAD_PREVIEW === "true",
  downloads: [
    {
      id: "macos-arm64",
      name: "macOS · Apple 芯片",
      requirements: "macOS 12 或更新版本",
      url: installerUrl(env.VITE_DOWNLOAD_MACOS_ARM64_URL, /\.dmg$/i),
      version: env.VITE_DOWNLOAD_MACOS_ARM64_VERSION?.trim(),
    },
    {
      id: "macos-x64",
      name: "macOS · Intel 芯片",
      requirements: "macOS 12 或更新版本",
      url: installerUrl(env.VITE_DOWNLOAD_MACOS_X64_URL, /\.dmg$/i),
      version: env.VITE_DOWNLOAD_MACOS_X64_VERSION?.trim(),
    },
    {
      id: "windows-x64",
      name: "Windows · x64",
      requirements: "64 位 Windows",
      url: installerUrl(env.VITE_DOWNLOAD_WINDOWS_X64_URL, /\.(msi|exe)$/i),
      version: env.VITE_DOWNLOAD_WINDOWS_X64_VERSION?.trim(),
    },
  ] satisfies DownloadTarget[],
  footerLinks: [
    { label: "使用帮助", href: "#how" },
    { label: "资料与隐私", href: "#privacy" },
    { label: "常见问题", href: "#faq" },
  ],
};
