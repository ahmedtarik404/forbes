import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { ContrastIcon, SocialIcon } from "@/components/ui/icons";
import { siteName, socialLinks } from "@/data/navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <Container>
        <div className="border-line mx-4 border-t-4 pt-4 lg:mx-8">
          <Logo className="h-7 w-auto lg:h-11" />

          <div className="border-line mt-4 mb-8 flex flex-col gap-4 border-y py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center">
              <ContrastIcon className="mr-5 size-[22px] shrink-0" />
              <p className="lg:text-body-sm text-ink/70 text-[12px] font-medium">
                © {year} {siteName}. All Rights Reserved.
              </p>
            </div>
            <ul className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <li key={social.icon}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand flex size-9 items-center justify-center transition-colors"
                  >
                    <SocialIcon platform={social.icon} className="size-7" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
