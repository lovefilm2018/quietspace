/* Quiet Space — Home Organising page (client design, Page 3). */
import { SiteShell } from "@/components/SiteShell";
import { ConsultationButton, ServiceTabs, Wordmark } from "@/components/ServiceParts";
import { SplitHero } from "@/components/SplitHero";
import { assetUrl } from "@/lib/assets";

const photoUrl = assetUrl("images/redesign/hero-folding-laundry.webp");

const moments = [
  { img: "ill-moving-boxes", alt: "Stacked moving boxes beside a vase of leaves", title: "Moving to a new home?", text: "I can help you sort and organise your belongings before the move, then unpack and find the right place for everything in your new home." },
  { img: "ill-renovation-plan", alt: "A floor plan with colour swatches and a pencil", title: "Planning a renovation?", text: "A new space needs a new approach. Together, we can plan practical storage and a layout that works for you." },
  { img: "ill-children-toys", alt: "A woven basket with soft toys, books and a wooden car", title: "Is your family growing or changing?", text: "Whether you’re welcoming a new partner or a baby, or your children have outgrown their rooms, clothes and toys, I can help you rethink your space for your next chapter." },
  { img: "ill-downsizing", alt: "A speckled ceramic storage box with folded knitwear, stacked books and a trailing green plant", title: "Downsizing", text: "Makes moving to a smaller home easier—calmly deciding room by room what to keep and what to pass on." },
  { img: "ill-pantry-jars", alt: "Glass storage jars on a shelf beside a trailing plant", title: "Is your current organisation no longer working?", text: "I can help you create simple, practical systems that make everyday life easier." },
];

export default function Organising() {
  return (
    <SiteShell>
      <div className="qs-redesign">
        <ServiceTabs />
        <SplitHero image="hero-kitchen-shelves" imageAlt="A bright kitchen with open oak shelves, ceramics and olive sprigs" imagePosition="center top" labelledBy="org-title">
          <h1 id="org-title">Home Organising &amp; Decluttering</h1>
          <p className="lede">The space you live in affects how you feel.</p>
          <p>Without the right systems, things can easily get out of control. A cluttered home is often the result of a lack of organisation.</p>
          <p>I help you let go of unwanted items, create practical organising systems and make the most of your space.</p>
          <p>I always aim to use what you already have at home. The goal is to let go of what you no longer need and avoid buying more.</p>
          <p>Beautiful organisation goes beyond pretty storage boxes. I focus on creating a space that looks good, works well and is easy to maintain.</p>
        </SplitHero>
        <section className="qs-rows">
          {moments.map((m) => (
            <article className="qs-row" key={m.title}>
              <img src={assetUrl(`images/redesign/${m.img}.webp`)} alt={m.alt} width={1536} height={1024} loading="lazy" />
              <div>
                <h2>{m.title}</h2>
                <p>{m.text}</p>
              </div>
            </article>
          ))}
        </section>
        <div className="qs-photo-fade">
          <img src={photoUrl} alt="Magda folding soft linen into a woven basket in a bright bedroom" width={1536} height={1024} loading="lazy" />
        </div>
        <section className="qs-closing"><Wordmark /></section>
        <ConsultationButton />
      </div>
    </SiteShell>
  );
}
