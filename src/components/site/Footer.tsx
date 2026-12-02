import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-7 text-muted-foreground">{siteConfig.shortIntro}</p>
        </div>
        <nav aria-label="页脚链接">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {siteConfig.footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-foreground underline-offset-4 hover:text-sage-deep hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
