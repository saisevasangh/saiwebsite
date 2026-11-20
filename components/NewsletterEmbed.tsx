/**
 * Interactive newsletter (Heyzine flipbook) embedded in the page.
 * Lazy-loaded so it never slows the first paint; "Open full screen" is a fallback link.
 */
const CSS = `
.nlz{width:100%;margin-top:6px;display:flex;flex-direction:column;gap:12px}
.nlz__frame{position:relative;width:100%;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#fff;border:1px solid var(--peach-line);box-shadow:0 10px 26px rgba(90,20,20,.12)}
.nlz__frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.nlz__open{align-self:center;display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:.9rem;color:var(--maroon-800);text-decoration:none;border-bottom:1px solid transparent}
.nlz__open:hover,.nlz__open:focus-visible{color:var(--maroon);border-bottom-color:currentColor}
@media (max-width:640px){.nlz__frame{aspect-ratio:4/3}}
`;

export default function NewsletterEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="nlz">
      <style>{CSS}</style>
      <div className="nlz__frame">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allowFullScreen
          allow="clipboard-write; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <a className="nlz__open" href={src} target="_blank" rel="noopener noreferrer">
        Open full screen ↗
      </a>
    </div>
  );
}
