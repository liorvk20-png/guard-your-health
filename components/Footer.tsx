import Link from "next/link";
import Image from "next/image";
import { site, footerAbout, medicalDisclaimer, libraryItems } from "@/lib/content";
import { getLogoSrc } from "@/lib/logo";

export default function Footer() {
  const logoSrc = getLogoSrc();

  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        {/* About */}
        <div>
          {logoSrc ? (
            <Image
              src={logoSrc}
              alt={site.name}
              width={339}
              height={214}
              className="h-20 w-auto"
            />
          ) : (
            <p className="font-serif text-lg font-semibold text-ink">Guard Your Health</p>
          )}
          <p className="mt-3 text-sm text-accent">A healthy body. A better life.</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{footerAbout}</p>
        </div>

        {/* Recent guides */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-ink">
            Recent Guides
          </p>
          <ul className="mt-4 space-y-2">
            {libraryItems.slice(0, 4).map((item) => (
              <li key={item.slug}>
                <Link href={`/library/${item.slug}`} className="text-sm text-muted transition-colors hover:text-accent">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-ink">
            Quick Links
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="text-muted transition-colors hover:text-accent">Home</Link></li>
            <li><Link href="/#process" className="text-muted transition-colors hover:text-accent">How It Works</Link></li>
            <li><Link href="/library" className="text-muted transition-colors hover:text-accent">Library</Link></li>
            <li><Link href="/about" className="text-muted transition-colors hover:text-accent">About</Link></li>
            <li><Link href="/privacy" className="text-muted transition-colors hover:text-accent">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-ink">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-accent">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsappHref} className="transition-colors hover:text-accent">
                Join the WhatsApp Community
              </a>
            </li>
            <li>New Jersey, USA · Coached from Israel</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 md:px-6 md:pb-6">
          <p className="text-xs leading-relaxed text-muted">{medicalDisclaimer}</p>
          <p className="mt-2 text-xs text-muted">
            © {new Date().getFullYear()} Guard Your Health. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
