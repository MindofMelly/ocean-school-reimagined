import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import logo from "@/assets/kilombo-logo.png";
import community from "@/assets/kilombo-community.jpg";

const enrollUrl = "https://app.tuiopay.com/registration/c82f988";
const donateUrl = "https://www.zeffy.com/en-US/fundraising/406b65c3-fdc9-4287-aaf3-a430bcd9ed28";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Our Sponsors | Kilombo School" },
      { name: "description", content: "Asante sana to the sponsors who Adopt a Scholar, give to our operational fund, and hold Kilombo up throughout the year." },
      { property: "og:title", content: "Our Sponsors | Kilombo School" },
      { property: "og:description", content: "Asante sana to the sponsors who Adopt a Scholar, give to our operational fund, and hold Kilombo up throughout the year." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SponsorsPage,
});

function ActionLink({ href, children, tone = "red" }: { href: string; children: React.ReactNode; tone?: "red" | "green" | "light" }) {
  const tones = {
    red: "bg-brand-red text-primary-foreground hover:bg-ink",
    green: "bg-brand-green text-secondary-foreground hover:bg-ink",
    light: "bg-paper text-ink hover:bg-brand-gold",
  };
  const className = `inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm font-bold uppercase transition-colors ${tones[tone]}`;
  if (href.startsWith("/")) return <Link to={href} className={className}>{children}<ArrowRight aria-hidden="true" className="size-4" /></Link>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}<ArrowRight aria-hidden="true" className="size-4" />
    </a>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-paper/20 bg-ink/90 text-paper backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 lg:px-10">
        <Link to="/" aria-label="Kilombo School home" className="bg-paper px-3 py-2"><img src={logo} alt="Kilombo Academic and Cultural Institute" className="h-10 w-auto" /></Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main navigation">
          <Link to="/about" className="text-sm font-semibold hover:text-brand-gold">Our School</Link>
          <Link to="/vision" className="text-sm font-semibold hover:text-brand-gold">Vision</Link>
          <Link to="/curriculum" className="text-sm font-semibold hover:text-brand-gold">Curriculum</Link>
          <Link to="/staff" className="text-sm font-semibold hover:text-brand-gold">Staff</Link>
          <Link to="/enroll" className="text-sm font-semibold hover:text-brand-gold">Admissions</Link>
          <Link to="/community" className="text-sm font-semibold hover:text-brand-gold">Community</Link>
          <Link to="/bulletin" className="text-sm font-semibold hover:text-brand-gold">Bulletin</Link>
          <Link to="/sponsors" className="text-sm font-semibold text-brand-gold">Sponsors</Link>
          <Link to="/contact" className="text-sm font-semibold hover:text-brand-gold">Contact</Link>
          <Link to="/enroll" className="bg-brand-green px-5 py-3 text-sm font-bold uppercase text-secondary-foreground hover:bg-paper hover:text-ink">Enroll</Link>
          <a href={donateUrl} target="_blank" rel="noreferrer" className="bg-brand-red px-5 py-3 text-sm font-bold uppercase text-primary-foreground hover:bg-paper hover:text-ink">Donate</a>
        </nav>
        <details className="group relative xl:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center border border-paper/30" aria-label="Open navigation"><Menu className="size-5 group-open:hidden" /><X className="hidden size-5 group-open:block" /></summary>
          <nav className="absolute right-0 top-14 flex w-64 flex-col border border-border bg-paper p-3 text-ink shadow-xl" aria-label="Mobile navigation">
            <Link to="/about" className="p-3 font-semibold">Our School</Link>
            <Link to="/vision" className="p-3 font-semibold">Vision</Link><Link to="/curriculum" className="p-3 font-semibold">Curriculum</Link>
            <Link to="/staff" className="p-3 font-semibold">Staff</Link>
            <Link to="/enroll" className="p-3 font-semibold">Admissions</Link>
            <Link to="/community" className="p-3 font-semibold">Community</Link>
            <Link to="/bulletin" className="p-3 font-semibold">Bulletin</Link>
            <Link to="/sponsors" className="p-3 font-semibold text-brand-red">Sponsors</Link><Link to="/contact" className="p-3 font-semibold">Contact</Link>
            <Link to="/enroll" className="mt-2 bg-brand-green p-3 text-center font-bold uppercase text-secondary-foreground">Enroll</Link>
            <a href={donateUrl} target="_blank" rel="noreferrer" className="mt-2 bg-brand-red p-3 text-center font-bold uppercase text-primary-foreground">Donate</a>
          </nav>
        </details>
      </div>
    </header>
  );
}


type Sponsor = { name: string; message?: string; image?: string; url?: string; internal?: string };

// Black slides: full section each, with a link to their site.
const blackSponsors: Sponsor[] = [
  { name: "Doug Gaither & the Renee Gaither Foundation", image: "/sponsors/slide-9.jpg", internal: "/renee-gaither-foundation", message: "Asante sana, thank you, to Doug Gaither and the Renee Gaither Foundation for your Black Level Plus investment. Your summer investment carried us through and moved us into our new building. You have always been with us!!!" },
  { name: "Black Voters Matter", image: "/sponsors/slide-2.jpg", url: "https://blackvotersmatterfund.org", message: "Asante sana, thank you, Black Voters Matter! You have truly partnered with us! The children, families and staff of Kilombo appreciate you. E2L is grateful for your consistency!" },
  { name: "Black Lives Matter Grassroots", image: "/sponsors/slide-7.jpg", url: "https://blmgrassroots.org", message: "Asante sana, thank you, Black Lives Matter Grassroots for having our backs! The money for operational expenses sustains us!" },
  { name: "The New Georgia Project", image: "/sponsors/slide-10.jpg", url: "https://newgeorgiaproject.org", message: "Asante sana, thank you, to the New Georgia Project! We are grateful for your consistent support over the years for operational expenses and voter education!!!" },
  { name: "Ibiyemi & Osunbemi Hylton", image: "/sponsors/slide-8.jpg", message: "Asante sana, thank you, to Ibiyemi and Osunbemi Hylton for Adopt a Scholar and your ongoing generosity! We so appreciate you!" },
];

// Green slides: half section each, with a link.
const greenSponsors: Sponsor[] = [
  { name: "American Educational Scholarship Fund · Belinda & Daryl Edler", image: "/sponsors/slide-11.jpg", url: "https://aesfcollege.org", message: "Asante sana, thank you, to the American Education Scholarship Fund and Belinda and Daryl Edler for participating in the Adopt a Scholar Program. We so appreciate your generosity!" },
  { name: "Malcolm X Grassroots Movement", image: "/sponsors/slide-12.jpg", url: "https://mxgm.org", message: "Asante sana, thank you, Malcolm X Grassroots Movement for your consistent support!! We are one!!!" },
  { name: "Unconditional Love for Children", image: "/sponsors/slide-13.jpg", message: "Asante sana, thank you, to Unconditional Love for Children for Adopting a Scholar! We are grateful to you and our new partnership!" },
  { name: "Vanguard Charitable", image: "/sponsors/slide-14.jpg", url: "https://www.vanguardcharitable.org", message: "Thank you, Vanguard! We are grateful for your generosity!" },
];

// Red slides: half section each, link when applicable.
const redSponsors: Sponsor[] = [
  { name: "DBJ Law" },
  { name: "Fairfield Baptist Church" },
  { name: "Sylvia & Paul Carey-Butler" },
  { name: "Tupac Amaru Shakur Foundation · GHA", url: "https://www.tupacshakurfoundation.org" },
  { name: "Barbara Boone" },
  { name: "Bass Reeves Club · Colin Mapp" },
  { name: "Cassie Lewis Varela" },
  { name: "Lewis-Sebring Foundation" },
  { name: "Drs. Charles & Kim Jones" },
  { name: "Dr. Omavi Bailey" },
  { name: "Eloise Kissane & Akida Long" },
  { name: "Jamal Bryant · New Birth", url: "https://www.newbirth.org" },
  { name: "Kokayi Issa" },
  { name: "Oyabi Susan Mitchell" },
  { name: "Umoja Education & Cultural Services" },
];

const silverSponsors = ["Beverly Coleman", "Charles and Kim Jones", "Clarissa Myrick and Michael Simanga", "Doug Gaither", "Drs. Haiba and Chionesu Soyinka", "Ebony Suns-GHA", "Ibiyemi Hylton", "Itihari Toure", "Jim Alexander", "Kedrick Bellamy", "Kokayi Issa", "Mawuli Davis", "Nobantu Ankoanda", "Rita and John Bailey", "Sandra Barnhill", "Wheels and Heels, Dr. Javan Bass"];
const bronzeSponsors = ["Adjoa Aiyetoro", "Charelene Caruthers", "Dr. Ahmed Jingo", "Dr. Akida Long", "Dr. Charles Alexander", "Dr. Nobantu Ankoanda", "Flames and Cones Pizzeria", "Jon and Margie Saphier", "Morehouse College Alumni Association", "Project South", "Sandra and Don Phoenix"];

function SponsorLink({ s, light }: { s: Sponsor; light?: boolean }) {
  const cls = `mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase ${light ? "text-brand-gold hover:text-paper" : "text-brand-red hover:text-ink"}`;
  if (s.internal) return <Link to={s.internal} className={cls}>Learn more<ArrowRight aria-hidden="true" className="size-4" /></Link>;
  if (!s.url) return null;
  return <a href={s.url} target="_blank" rel="noreferrer" className={cls}>Visit website<ArrowRight aria-hidden="true" className="size-4" /></a>;
}

function SponsorsPage() {
  return (
    <main className="bg-paper">
      <SiteHeader />

      <section className="relative min-h-[50svh] overflow-hidden bg-ink pt-20 text-paper">
        <img src={community} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        <div className="relative mx-auto flex min-h-[calc(50svh-5rem)] max-w-[1500px] flex-col justify-end px-5 pb-12 lg:px-10 lg:pb-16">
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase text-brand-gold"><span className="h-px w-10 bg-brand-gold" />Our sponsors</p>
          <h1 className="font-display max-w-4xl text-[2.75rem] uppercase leading-[0.95] sm:text-6xl lg:text-7xl">Asante sana.<br /><span className="text-brand-gold">Thank you for building with us.</span></h1>
        </div>
      </section>

      <section className="bg-brand-red px-5 py-16 text-primary-foreground lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1400px]">
          <p className="font-display max-w-4xl text-3xl uppercase leading-tight sm:text-4xl">Kilombo would like to thank all those sponsors who Adopt a Scholar, give to our operational fund and hold us up throughout the year.</p>
          <nav aria-label="Sponsor levels" className="mt-8 flex flex-wrap gap-3 text-xs font-bold uppercase">
            <a href="#black" className="bg-ink px-4 py-2 text-paper hover:bg-paper hover:text-ink">Black level</a>
            <a href="#green" className="bg-brand-green px-4 py-2 text-secondary-foreground hover:bg-paper hover:text-ink">Green level</a>
            <a href="#red" className="bg-paper px-4 py-2 text-ink hover:bg-brand-gold">Red level</a>
            <a href="#silver-bronze" className="bg-paper/20 px-4 py-2 hover:bg-paper hover:text-ink">Silver &amp; bronze</a>
          </nav>
        </div>
      </section>

      <div id="black" className="scroll-mt-20">
        {blackSponsors.map((s, i) => (
          <section key={s.name} className={`flex min-h-[calc(100svh-5rem)] items-center bg-ink px-5 py-20 text-paper lg:px-10 ${i > 0 ? "border-t border-paper/10" : ""}`}>
            <div className={`mx-auto grid w-full max-w-[1400px] gap-10 lg:grid-cols-2 lg:items-center`}>
              <img src={s.image} alt={s.name} className={`w-full max-w-xl border border-paper/10 ${i % 2 ? "lg:order-2 lg:justify-self-end" : ""}`} loading="lazy" />
              <div>
                <p className="text-sm font-bold uppercase text-brand-gold">Black level sponsor</p>
                <h2 className="font-display mt-4 text-4xl uppercase leading-tight sm:text-6xl">{s.name}</h2>
                <p className="mt-6 max-w-2xl text-lg italic leading-relaxed text-paper/80">{s.message}</p>
                <SponsorLink s={s} light />
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="green" className="scroll-mt-20 bg-paper px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase text-brand-green">Green level sponsors</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {greenSponsors.map((s) => (
              <article key={s.name} className="grid items-center gap-6 border-t-8 border-brand-green bg-brand-green/5 p-6 sm:grid-cols-[0.8fr_1fr]">
                <img src={s.image} alt={`${s.name}: ${s.message}`} className="w-full border border-ink/10" loading="lazy" />
                <div>
                  <h3 className="font-display text-2xl uppercase leading-tight text-balance">{s.name}</h3>
                  <SponsorLink s={s} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="red" className="scroll-mt-20 bg-brand-red/5 px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase text-brand-red">Red level sponsors</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {redSponsors.map((s) => (
              <article key={s.name} className="flex flex-col justify-center border-l-8 border-brand-red bg-paper px-6 py-5">
                <h3 className="font-display text-xl uppercase leading-tight text-balance">{s.name}</h3>
                <SponsorLink s={s} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="silver-bronze" className="scroll-mt-20 grid md:grid-cols-2">
        <div className="bg-gradient-to-br from-zinc-200 via-zinc-50 to-zinc-300 px-6 py-20 text-ink sm:px-12 lg:p-20">
          <p className="text-sm font-bold uppercase">Silver level sponsors</p>
          <ul className="mt-6 space-y-3 font-display text-lg uppercase">{silverSponsors.map((n) => <li key={n} className="border-b border-ink/15 pb-3">{n}</li>)}</ul>
        </div>
        <div className="bg-gradient-to-br from-orange-300 via-orange-200 to-amber-700/60 px-6 py-20 text-ink sm:px-12 lg:p-20">
          <p className="text-sm font-bold uppercase">Bronze level sponsors</p>
          <ul className="mt-6 space-y-3 font-display text-lg uppercase">{bronzeSponsors.map((n) => <li key={n} className="border-b border-ink/15 pb-3">{n}</li>)}</ul>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-paper lg:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="font-display text-4xl uppercase leading-tight sm:text-5xl">Become a sponsor.</h2>
          <ActionLink href={donateUrl} tone="light">Support Kilombo</ActionLink>
        </div>
      </section>
      <footer className="bg-ink px-5 py-12 text-paper lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 border-b border-paper/20 pb-10 md:grid-cols-3 md:items-end"><Link to="/" aria-label="Kilombo School home"><img src={logo} alt="Kilombo Academic and Cultural Institute" className="h-20 w-auto" /></Link><address className="not-italic text-sm leading-7 text-paper/65"><span className="font-semibold">Physical:</span> 2575 Snapfinger Rd.<br />Decatur, GA 30034<br /><span className="font-semibold">Mailing:</span> 3130 Frost Lane<br />Lithonia, GA 30038<br /><a href="tel:+14049928021" className="hover:text-brand-gold">404.992.8021</a></address><div className="md:text-right"><a href="mailto:admin@kilomboinstitute.com" className="text-sm font-semibold hover:text-brand-gold">admin@kilomboinstitute.com</a><div className="mt-3 flex gap-5 md:justify-end"><a href="https://www.facebook.com/kilomboinstitute/" target="_blank" rel="noreferrer" className="text-sm hover:text-brand-gold">Facebook</a><a href="https://www.instagram.com/kilomboschool/" target="_blank" rel="noreferrer" className="text-sm hover:text-brand-gold">Instagram</a></div></div></div>
        <div className="mx-auto mt-6 flex max-w-[1400px] flex-wrap justify-between gap-3 text-xs text-paper/45"><p>© {new Date().getFullYear()} Kilombo Academic & Cultural Institute</p><p>Educate to liberate.</p></div>
      </footer>
    </main>
  );
}
