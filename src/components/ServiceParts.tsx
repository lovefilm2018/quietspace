/* Quiet Space — shared building blocks for the service pages (tabs, page heading, closing wordmark, consultation button). */
import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { assetUrl } from "@/lib/assets";
import "@/redesign.css";

export const leafBulletUrl = assetUrl("images/redesign/leaf-bullet.webp");

const tabs = [
  { href: "/services/", label: "Pricing" },
  { href: "/services/organising/", label: "Home Organising" },
  { href: "/services/decluttering/", label: "Decluttering" },
  { href: "/services/staging/", label: "Home Staging" },
  { href: "/services/move-in-unpacking/", label: "Move-In Unpacking" },
];

export function ServiceTabs() {
  const [location] = useLocation();
  const normLoc = location.endsWith("/") ? location : `${location}/`;
  return (
    <nav className="qs-tabs" aria-label="Services">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`qs-tab ${normLoc === t.href ? "qs-tab-active" : ""}`}
          aria-current={normLoc === t.href ? "page" : undefined}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}

export function PageHead({ title, tagline }: { title: string; tagline: string }) {
  return (
    <header className="qs-page-head">
      <h1>{title}</h1>
      <p className="qs-tagline">{tagline}</p>
    </header>
  );
}

export function Wordmark() {
  return <div className="qs-wordmark" aria-hidden="true">Quiet Space</div>;
}

export function ConsultationButton() {
  return (
    <div className="qs-cta-row">
      <Link href="/contact/" className="qs-button">
        Book a consultation <ArrowRight size={18} />
      </Link>
    </div>
  );
}
