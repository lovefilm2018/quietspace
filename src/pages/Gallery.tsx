/* Quiet Space — Gallery: Japandi grid automatically synced from @quietspace.organising on Instagram. */
import { ArrowRight, Instagram, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { InstagramGrid, type InstagramPost } from "@/components/InstagramGrid";
import { PageHead, Wordmark } from "@/components/ServiceParts";
import { SiteShell } from "@/components/SiteShell";
import instagramFeed from "@/content/instagram.json";
import { WHATSAPP_URL } from "@/seo/routes";

const INSTAGRAM_URL = "https://www.instagram.com/quietspace.organising/";

export default function Gallery() {
  const posts = (instagramFeed.posts ?? []) as InstagramPost[];
  const username = instagramFeed.username || "quietspace.organising";

  return (
    <SiteShell>
      <div className="qs-redesign">
        <PageHead title="Gallery" tagline="Recent work, straight from Instagram" />

        <div className="qs-ig-intro">
          <p>
            Real kitchens, wardrobes, and staged rooms across West Sussex and Hampshire — updated
            automatically from my Instagram feed so you can browse without an account.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="qs-button qs-button-outline"
          >
            <Instagram size={17} /> Follow @{username}
          </a>
        </div>

        <InstagramGrid posts={posts} username={username} />

        <div className="qs-ig-more">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="qs-button qs-button-outline"
          >
            See more on Instagram <ArrowRight size={17} />
          </a>
        </div>

        <section className="qs-closing qs-ig-closing">
          <p className="small">Every home is unique.</p>
          <p className="serif">Every transformation begins with one conversation.</p>
          <div className="qs-home-actions qs-ig-closing-actions">
            <a
              className="qs-button"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Free WhatsApp Photo Review
            </a>
            <Link href="/contact/" className="qs-button qs-button-outline">
              Book a consultation <ArrowRight size={18} />
            </Link>
          </div>
          <div className="qs-ig-wordmark-wrap">
            <Wordmark />
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
