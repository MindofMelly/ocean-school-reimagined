import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import logo from "@/assets/kilombo-logo.png";
import community from "@/assets/kilombo-community.jpg";

const enrollUrl = "https://app.tuiopay.com/registration/c82f988";
const donateUrl = "https://www.zeffy.com/en-US/fundraising/406b65c3-fdc9-4287-aaf3-a430bcd9ed28";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Faculty & Staff | Kilombo School" },
      { name: "description", content: "Meet the educators, administrators, and cultural instructors who make up the Kilombo village." },
      { property: "og:title", content: "Faculty & Staff | Kilombo School" },
      { property: "og:description", content: "Meet the team behind Kilombo's African-centered education." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StaffPage,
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
          <Link to="/staff" className="text-sm font-semibold text-brand-gold">Staff</Link>
          <Link to="/enroll" className="text-sm font-semibold hover:text-brand-gold">Admissions</Link>
          <Link to="/community" className="text-sm font-semibold hover:text-brand-gold">Community</Link>
          <Link to="/bulletin" className="text-sm font-semibold hover:text-brand-gold">Bulletin</Link>
          <Link to="/sponsors" className="text-sm font-semibold hover:text-brand-gold">Sponsors</Link>
          <Link to="/contact" className="text-sm font-semibold hover:text-brand-gold">Contact</Link>
          <Link to="/enroll" className="bg-brand-green px-5 py-3 text-sm font-bold uppercase text-secondary-foreground hover:bg-paper hover:text-ink">Enroll</Link>
          <a href={donateUrl} target="_blank" rel="noreferrer" className="bg-brand-red px-5 py-3 text-sm font-bold uppercase text-primary-foreground hover:bg-paper hover:text-ink">Donate</a>
        </nav>
        <details className="group relative xl:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center border border-paper/30" aria-label="Open navigation"><Menu className="size-5 group-open:hidden" /><X className="hidden size-5 group-open:block" /></summary>
          <nav className="absolute right-0 top-14 flex w-64 flex-col border border-border bg-paper p-3 text-ink shadow-xl" aria-label="Mobile navigation">
            <Link to="/about" className="p-3 font-semibold">Our School</Link>
            <Link to="/vision" className="p-3 font-semibold">Vision</Link><Link to="/curriculum" className="p-3 font-semibold">Curriculum</Link>
            <Link to="/staff" className="p-3 font-semibold text-brand-red">Staff</Link>
            <Link to="/enroll" className="p-3 font-semibold">Admissions</Link>
            <Link to="/community" className="p-3 font-semibold">Community</Link>
            <Link to="/bulletin" className="p-3 font-semibold">Bulletin</Link>
            <Link to="/sponsors" className="p-3 font-semibold">Sponsors</Link><Link to="/contact" className="p-3 font-semibold">Contact</Link>
            <Link to="/enroll" className="mt-2 bg-brand-green p-3 text-center font-bold uppercase text-secondary-foreground">Enroll</Link>
            <a href={donateUrl} target="_blank" rel="noreferrer" className="mt-2 bg-brand-red p-3 text-center font-bold uppercase text-primary-foreground">Donate</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

const staff = [
  { name: "Aminata Umoja", role: "Founder / CEO", bio: "Aminata Umoja is the founder of Kilombo Academic and Cultural Institute, with over 46 years in education. She served as a national consultant with Research for Better Teaching (RBT) until retiring in 2024, and is a lead consultant of Umoja Education and Cultural Services. She specializes in reading, equity, culturally relevant pedagogy, differentiated instruction, data team development, and transforming schools into professional learning communities. She has served as a classroom teacher, professional developer, and Model Teacher Leader for Atlanta Public Schools, played a key role in founding the New Afrikan Scouts in Atlanta, and directed the curriculum for Camp Pumziko. A native of Los Angeles, Aminata earned her BA and MA in education from Loyola Marymount University and holds leadership credentials from Lincoln Memorial University. She has lived in Atlanta for over 40 years with her husband, Akinyele Umoja, and enjoys time with their two adult children, son-in-law, and five grandchildren. She is a member of First African Church and Community Aid and Development in Lithonia, Georgia." },
  { name: "Tashiya Umoja M'kanga", role: "Director", bio: "Tashiya Umoja M'kanga was born to teach. A 3rd-generation teacher with 16 years of experience, she taught middle school mathematics and has taught every grade level at Kilombo. She is an accomplished teacher coach, and a wife, mother, singer, actress, and activist. Her work with the New Afrikan Scouts, the Malcolm X Grassroots Movement, and the African American Studies department at Georgia State University inspired her to work toward closing the achievement gap among children of African descent. She is clear that all children can learn if given what they need in a holistic way, and is committed to differentiation, hands-on math, and inquiry- and project-based science and social studies taught through a culturally relevant lens. Tashiya also serves as an educational consultant for Umoja Education and Cultural Services. She holds a Bachelor's in African American Studies from Georgia State University and a Master's in Elementary Education from the University of Phoenix." },
  { name: "RaVonya Knight", role: "Mframadan & Nkonsonkonson: Grades 4-5 and 6-8", bio: "RaVonya is a passionate educator committed to student-centered teaching and learning, with over 20 years of experience educating, mentoring, and coaching youth, teachers, administrators, and parents. She is an expert in her content area and a master at building personal relationships with her students, able to inspire struggling learners and challenge students above grade level alike. She holds a Bachelor's degree in English and Secondary Education from Governors State University and a Master's degree in Educational Leadership from National Louis University. Most importantly, she truly has a heart for young people." },
  { name: "Ndahye Aziz", role: "Sankofa: Grades 2-3", bio: "Ndahye Yenmoakebe Aziz had the blessing of being one of the first students to fully matriculate through Kilombo from K-8th grade. She graduated from Bennett College with a degree in History and Sociology, and is a certified ABA therapist experienced in supporting students with special needs as they develop foundational skills. As a Kilombo alumna, Ndahye is extremely excited to return and contribute to the rich culture and community that helped shape her." },
  { name: "Ayana DeLaCruz", role: "Mate Masie: PK-1", bio: "Ayana DeLaCruz graduated with her BA in Africana Studies from Georgia State University, where she is now working on her Master's in Elementary Education. She fell in love with teaching, and hopes to create a safe space for little leaders to learn community and to excel in every aspect of life. Ayana is beyond excited to be at Kilombo and to create memories with such a wonderful school." },
  { name: "Wakirisana Ehehosi", role: "Support Teacher: PK-1", bio: "Wakirisana Ehehosi earned her undergraduate degree in African American Studies from Georgia State University and her Master's in Literacy and General Childhood Education from Bank Street College of Education in New York. A Georgia-certified educator with over 11 years of experience teaching grades K-12 in public and private schools, she believes the education of our children is a holistic process that includes their physical, spiritual, and cognitive development in a warm, loving, collaborative environment. She helps students develop their skills and interests to become critical thinkers who create positive solutions to our collective condition as African people throughout the Diaspora." },
  { name: "Destiny Johnson", role: "Mframadan: Grades 6-8 Math · Science 4-5 and 6-8", bio: "Destiny Johnson is an educator and graduate student at Missouri Valley College with experience teaching and supporting middle school students in math, science, and academic enrichment. Through her roles as a classroom teacher, after-school tutor, and graduate assistant, she helps students understand math in meaningful, relatable ways. She is passionate about meeting students where they are, building confidence, and creating a supportive environment that encourages academic and personal growth. BS and MA, Missouri Valley College." },
  { name: "Bro. Ṣẹ́gun (Manasseh Oluwaṣẹ́gun Ọ̀ṣọ́)", role: "Nkonsonkonson: Grades 4-5 ELA & Social Studies · Grades 6-8 Social Studies", bio: "Brother Ṣẹ́gun is a revolutionary educator and Pan-Africanist organizer dedicated to the liberation and empowerment of oppressed peoples everywhere. He has spent the past decade serving Black youth, from teaching high school history and global politics to coordinating local and international political education programs. He has a heartfelt ear for the collective genius of African children, and is passionate about raising his consciousness alongside theirs." },
  { name: "Ire Mkanga", role: "Role to come", bio: "Bio coming soon." },
  { name: "Syng Summers", role: "Teaching Assistant", bio: "Focused on creating an inclusive and engaging learning environment, assisting with grading, facilitating discussions, and providing personalized support to help students succeed." },
  { name: "Amen Kai", role: "Office Assistant", bio: "Dedicated School Office Assistant committed to supporting students, staff, and families, ensuring the smooth operation of daily school activities and creating a welcoming environment for all." },
  { name: "Omelika Kuumba", role: "African Dance", bio: "Known as Sister Omelika, a Spelman alumna and African dance educator with 25 years at Spelman College. Specializes in African Dance Forms, created the West African Rhythms course, and co-founded the award-winning ensemble GIWAYEN MATA. Career highlights include the 1996 Olympics." },
  { name: "Lindiwe Famodou", role: "Mindfulness & Swimming", bio: "A skilled swimming instructor and mindfulness coach who empowers students to build confidence, resilience, and focus both in and out of the water, with a patient and encouraging teaching style." },
];

function initials(name: string) {
  return name.replace(/Bro\.\s*/, "").replace(/\s*\(.*\)/, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
}

const leaders = staff.slice(0, 2);
const team = staff.slice(2);

// Cards flow in masonry columns, so a short bio never leaves a tall empty box.
// Long bios start trimmed with a "Read full bio" toggle.
function StaffCard({ person }: { person: (typeof staff)[number] }) {
  const [open, setOpen] = useState(false);
  const long = person.bio.length > 320;
  return (
    <article className="mb-6 break-inside-avoid border border-ink/10 bg-paper p-6">
      <div className="flex items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center bg-brand-gold font-display text-base uppercase text-ink">{initials(person.name)}</div>
        <div>
          <h3 className="font-display text-lg uppercase leading-tight text-balance">{person.name}</h3>
          <p className="mt-1 text-xs font-bold uppercase leading-snug text-brand-red">{person.role}</p>
        </div>
      </div>
      <p className={`mt-4 text-sm leading-relaxed text-muted-foreground text-pretty ${long && !open ? "line-clamp-5" : ""}`}>{person.bio}</p>
      {long && (
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-3 min-h-10 text-xs font-bold uppercase text-brand-red transition-colors hover:text-ink">
          {open ? "Show less" : "Read full bio"}
        </button>
      )}
    </article>
  );
}

function StaffPage() {
  return (
    <main className="bg-paper">
      <SiteHeader />

      <section className="relative min-h-[56svh] overflow-hidden bg-ink pt-20 text-paper">
        <img src={community} alt="Kilombo educators and students together" className="absolute inset-0 size-full object-cover object-center opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/25" />
        <div className="relative mx-auto flex min-h-[calc(56svh-5rem)] max-w-[1500px] flex-col justify-end px-5 pb-12 lg:px-10 lg:pb-16">
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase text-brand-gold"><span className="h-px w-10 bg-brand-gold" />Faculty & staff</p>
          <h1 className="font-display max-w-4xl text-[2.75rem] uppercase leading-[0.95] sm:text-6xl lg:text-7xl">The village<br /><span className="text-brand-gold">that teaches.</span></h1>
        </div>
      </section>

      <section className="bg-paper px-5 pt-20 lg:px-10 lg:pt-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase text-brand-red">Leadership</p>
          <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {leaders.map((person) => (
              <article key={person.name} className="grid gap-6 py-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
                <div className="flex items-start gap-5">
                  <div className="flex size-20 shrink-0 items-center justify-center bg-brand-gold font-display text-2xl uppercase text-ink">{initials(person.name)}</div>
                  <div>
                    <h2 className="font-display text-2xl uppercase leading-tight text-balance sm:text-3xl">{person.name}</h2>
                    <p className="mt-2 text-sm font-bold uppercase text-brand-red">{person.role}</p>
                  </div>
                </div>
                <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">{person.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase text-brand-red">Teachers & staff</p>
          <div className="mt-8 gap-6 sm:columns-2 lg:columns-3">
            {team.map((person) => <StaffCard key={person.name} person={person} />)}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <article className="bg-brand-gold px-6 py-20 text-ink sm:px-12 lg:p-20"><p className="text-sm font-bold uppercase">Join our school</p><h2 className="font-display mt-5 text-4xl uppercase sm:text-5xl">Meet the team in person.</h2><p className="mt-5 max-w-xl leading-relaxed">Begin enrollment and get to know the educators who will guide your child's journey.</p><div className="mt-8"><ActionLink href="/enroll" tone="green">Enroll at Kilombo</ActionLink></div></article>
        <article className="bg-brand-red px-6 py-20 text-primary-foreground sm:px-12 lg:p-20"><Heart aria-hidden="true" className="size-9" /><p className="mt-6 text-sm font-bold uppercase">Sustain the vision</p><h2 className="font-display mt-5 text-4xl uppercase sm:text-5xl">Support our educators.</h2><p className="mt-5 max-w-xl leading-relaxed text-primary-foreground/80">Your gift supports professional growth for the teachers shaping our students.</p><div className="mt-8"><ActionLink href={donateUrl} tone="light">Donate now</ActionLink></div></article>
      </section>

      <footer className="bg-ink px-5 py-12 text-paper lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 border-b border-paper/20 pb-10 md:grid-cols-3 md:items-end"><Link to="/" aria-label="Kilombo School home"><img src={logo} alt="Kilombo Academic and Cultural Institute" className="h-20 w-auto" /></Link><address className="not-italic text-sm leading-7 text-paper/65"><span className="font-semibold">Physical:</span> 2575 Snapfinger Rd.<br />Decatur, GA 30034<br /><span className="font-semibold">Mailing:</span> 3130 Frost Lane<br />Lithonia, GA 30038<br /><a href="tel:+14049928021" className="hover:text-brand-gold">404.992.8021</a></address><div className="md:text-right"><a href="mailto:admin@kilomboinstitute.com" className="text-sm font-semibold hover:text-brand-gold">admin@kilomboinstitute.com</a><div className="mt-3 flex gap-5 md:justify-end"><a href="https://www.facebook.com/kilomboinstitute/" target="_blank" rel="noreferrer" className="text-sm hover:text-brand-gold">Facebook</a><a href="https://www.instagram.com/kilomboschool/" target="_blank" rel="noreferrer" className="text-sm hover:text-brand-gold">Instagram</a></div></div></div>
        <div className="mx-auto mt-6 flex max-w-[1400px] flex-wrap justify-between gap-3 text-xs text-paper/45"><p>© {new Date().getFullYear()} Kilombo Academic & Cultural Institute</p><p>Educate to liberate.</p></div>
      </footer>
    </main>
  );
}
