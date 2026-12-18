import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import logo from "@/assets/kilombo-logo.png";
import community from "@/assets/kilombo-community.jpg";

const enrollUrl = "https://app.tuiopay.com/registration/c82f988";
const donateUrl = "https://www.zeffy.com/en-US/fundraising/406b65c3-fdc9-4287-aaf3-a430bcd9ed28";

export const Route = createFileRoute("/renee-gaither-foundation")({
  head: () => ({
    meta: [
      { title: "The Renee Gaither Foundation | Kilombo School" },
      { name: "description", content: "The Renee Gaither Foundation and Doug and Renee Gaither's support of Kilombo Academic and Cultural Institute." },
      { property: "og:title", content: "The Renee Gaither Foundation | Kilombo School" },
      { property: "og:description", content: "The Renee Gaither Foundation and Doug and Renee Gaither's support of Kilombo Academic and Cultural Institute." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GaitherPage,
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


function GaitherPage() {
  return (
    <main className="bg-paper">
      <SiteHeader />

      <section className="relative min-h-[50svh] overflow-hidden bg-ink pt-20 text-paper">
        <img src={community} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        <div className="relative mx-auto flex min-h-[calc(50svh-5rem)] max-w-[1500px] flex-col justify-end px-5 pb-12 lg:px-10 lg:pb-16">
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase text-brand-gold"><span className="h-px w-10 bg-brand-gold" />Sponsor spotlight</p>
          <h1 className="font-display max-w-4xl text-[2.75rem] uppercase leading-[0.95] sm:text-6xl lg:text-7xl">The Renee Gaither<br /><span className="text-brand-gold">Foundation.</span></h1>
        </div>
      </section>

      <section className="bg-paper px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-sm font-bold uppercase text-brand-red">Doug &amp; Renee Gaither</p><Link to="/sponsors" className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase hover:text-brand-red">All sponsors<ArrowRight aria-hidden="true" className="size-4" /></Link></div>
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground">Doug and Renee Gaither are among Kilombo's leading supporters, including our STEAM program and our move into our new building.</p>
            <img src="/sponsors/slide-9.jpg" alt="Doug and Renee Gaither" className="w-full max-w-md border border-ink/10" />
            <p className="text-lg italic leading-relaxed text-muted-foreground">“Asante sana, thank you, to Doug Gaither and the Renee Gaither Foundation for your Black Level Plus investment. Your summer investment carried us through and moved us into our new building. You have always been with us!!!”</p>
          </div>
        </div>
      </section>
      <footer className="bg-ink px-5 py-12 text-paper lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 border-b border-paper/20 pb-10 md:grid-cols-3 md:items-end"><Link to="/" aria-label="Kilombo School home"><img src={logo} alt="Kilombo Academic and Cultural Institute" className="h-20 w-auto" /></Link><address className="not-italic text-sm leading-7 text-paper/65"><span className="font-semibold">Physical:</span> 2575 Snapfinger Rd.<br />Decatur, GA 30034<br /><span className="font-semibold">Mailing:</span> 3130 Frost Lane<br />Lithonia, GA 30038<br /><a href="tel:+14049928021" className="hover:text-brand-gold">404.992.8021</a></address><div className="md:text-right"><a href="mailto:admin@kilomboinstitute.com" className="text-sm font-semibold hover:text-brand-gold">admin@kilomboinstitute.com</a><div className="mt-3 flex gap-5 md:justify-end"><a href="https://www.facebook.com/kilomboinstitute/" target="_blank" rel="noreferrer" className="text-sm hover:text-brand-gold">Facebook</a><a href="https://www.instagram.com/kilomboschool/" target="_blank" rel="noreferrer" className="text-sm hover:text-brand-gold">Instagram</a></div></div></div>
        <div className="mx-auto mt-6 flex max-w-[1400px] flex-wrap justify-between gap-3 text-xs text-paper/45"><p>© {new Date().getFullYear()} Kilombo Academic & Cultural Institute</p><p>Educate to liberate.</p></div>
      </footer>
    </main>
  );
}
