import { Fragment, type ReactNode } from "react";

/** The "4S" brand mark: high-contrast serif in the surrounding text colour (Playfair Display), with the "4" and "S" at equal size. */
export default function FourS({ className = "" }: { className?: string }) {
  return (
    <span className={`fours${className ? ` ${className}` : ""}`}>
      <span className="fours__4">4</span>
      <span className="fours__s">S</span>
    </span>
  );
}

/**
 * Wraps every standalone "4S" inside a string with the brand mark.
 *   <p>{withFourS("Welcome to the 4S School of Excellence")}</p>
 * Use it wherever a string that may contain "4S" is rendered as visible text.
 * (HTML attributes such as alt/title/aria-label and <title> metadata can only hold plain text.)
 */
export function withFourS(text: string): ReactNode {
  if (!text.includes("4S")) return text;
  return text.split(/\b(4S)\b/).map((part, i) =>
    part === "4S" ? <FourS key={i} /> : <Fragment key={i}>{part}</Fragment>,
  );
}
