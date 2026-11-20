import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { withFourS } from "@/components/FourS";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Programs", href: "/programs" },
  { label: "The 4S Project", href: "/project" },
  { label: "News & Events", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];

/* Self-contained styles, in the site's colours */
const CSS = `
.nf{position:relative;overflow:hidden;background:linear-gradient(180deg,var(--peach) 0%,var(--bg) 100%);padding-block:clamp(56px,9vw,120px)}
.nf__inner{max-width:720px;margin-inline:auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:18px}
.nf__code{margin:0;font-family:var(--font-serif);font-weight:700;font-size:clamp(5.5rem,22vw,11rem);line-height:.9;letter-spacing:-.02em;color:var(--maroon);position:relative}
.nf__code span{color:var(--orange)}
.nf__title{margin:0;color:var(--maroon-800)}
.nf__text{margin:0;max-width:52ch;color:var(--text);line-height:1.7}
.nf__actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:6px}
.nf__links{margin-top:clamp(20px,4vw,36px);padding-top:clamp(20px,4vw,32px);border-top:1px solid var(--line);width:100%}
.nf__links p{margin:0 0 14px;color:var(--muted);font-size:.85rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.nf__chips{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.nf__chips a{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:999px;background:#fff;border:1px solid var(--peach-line);color:var(--maroon-800);font-weight:600;font-size:.9rem;text-decoration:none;transition:background .2s,border-color .2s,transform .2s}
.nf__chips a:hover,.nf__chips a:focus-visible{background:var(--maroon);border-color:var(--maroon);color:#fff;transform:translateY(-2px)}
@media (prefers-reduced-motion:reduce){.nf__chips a{transition:none}.nf__chips a:hover{transform:none}}
`;

export default function NotFound() {
  return (
    <section className="nf" aria-labelledby="nf-title">
      <style>{CSS}</style>
      <div className="container nf__inner">
        <p className="nf__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1 id="nf-title" className="nf__title serif h2">
          Page not found
        </h1>
        <p className="nf__text">
          Sorry, we couldn&apos;t find the page you were looking for. It may have been moved or removed, or the
          address may have been typed incorrectly.
        </p>
        <div className="nf__actions">
          <Link href="/" className="btn btn--maroon">
            <ArrowLeft size={15} aria-hidden="true" /> Back to Home
          </Link>
          <Link href="/contact-us" className="btn btn--gold">
            Contact Us <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <nav className="nf__links" aria-label="Helpful links">
          <p>Or try one of these</p>
          <ul className="nf__chips">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{withFourS(l.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
