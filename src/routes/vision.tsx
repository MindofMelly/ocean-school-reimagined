import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import logo from "@/assets/kilombo-logo.png";
import community from "@/assets/kilombo-community.jpg";

const enrollUrl = "https://app.tuiopay.com/registration/c82f988";
const donateUrl = "https://www.zeffy.com/en-US/fundraising/406b65c3-fdc9-4287-aaf3-a430bcd9ed28";

export const Route = createFileRoute("/vision")({
  head: () => ({
    meta: [
      { title: "Our Vision | Kilombo School" },
      { name: "description", content: "Kilombo's mission and vision, educational philosophy, Principles of Unity, and our daily prayer, libation, and affirmation." },
      { property: "og:title", content: "Our Vision | Kilombo School" },
      { property: "og:description", content: "Kilombo's mission and vision, educational philosophy, Principles of Unity, and our daily prayer, libation, and affirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisionPage,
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
          <Link to="/vision" className="text-sm font-semibold text-brand-gold">Vision</Link>
          <Link to="/curriculum" className="text-sm font-semibold hover:text-brand-gold">Curriculum</Link>
          <Link to="/staff" className="text-sm font-semibold hover:text-brand-gold">Staff</Link>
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
            <Link to="/vision" className="p-3 font-semibold text-brand-red">Vision</Link><Link to="/curriculum" className="p-3 font-semibold">Curriculum</Link>
            <Link to="/staff" className="p-3 font-semibold">Staff</Link>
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


const visionDimensions = [
  { title: "Physical", text: "Education is a physical endeavor. Kilombo Academic and Cultural Institute will empower students to develop strong, healthy bodies by teaching them to eat properly and get adequate sleep, recreation, and exercise." },
  { title: "Spiritual", text: "Education is a spiritual process. Our students will develop a spiritual identity that connects to their ancestral legacy. Educational experiences will introduce and cultivate an appreciation for the indigenous Afrikan spiritualities. At no time, however, will our students participate in the promotion or teaching of any one religion or faith practice by anyone associated with the Institute." },
  { title: "Intellectual", text: "Education is an intellectual process. Its purpose is to draw out of the student the inherent genius while simultaneously empowering the student to develop a world-view consistent with her or his spiritual, cultural, and historical identity. The outcome is a group of learners equipped to utilize knowledge and understanding for the benefit and refining of existing Afrikan philosophies, ideologies, technologies and communities, as well as to advance innovative and constructive convictions and technologies born of dynamic social engagements, spiritual revelation, critical thought and reflection, hard-headed research, analysis and consistent praxis." },
  { title: "Relational", text: "Education is relational. Seen and unseen, human and divine forces are, have been and will be at work in the learning enterprise. Strategies for identifying, utilizing, and cooperating with these sources will therefore be taught and affirmed." },
  { title: "Communal", text: "Education is communal. Cooperation is better than competition, and collaboration develops excellence among the many. Our students will work cooperatively and collaboratively to achieve academic goals and to develop intellectually. They will learn to create strong, healthy, life-sustaining relationships with and among Afrikan descended peoples." },
];

const philosophy = [
  "We, the Education Council of the Kilombo Academic and Cultural Institute, assert that education is a spiritual and communal task. We understand education is a lifelong process that occurs in many ways and extends beyond the walls of any one educational institution.",
  "We recognize ourselves as part of a global Afrikan community and commit to serve the interests of Afrikan people wherever we are in the world.",
  "We will educate children and adults using an Afrikan centered methodology. It will provide an education undergirded with, permeated and guided by, our rich Afrikan heritage. We will be intentional about providing and developing Imani, a faith-based, moral, spiritual and ethical climate that cultivates a decision making process grounded in Afrikan values.",
  "We will model the tools of the ethical and moral life using principles of Maat (truth, justice, righteousness, order, reciprocity, harmony and balance). We will provide students with the spiritual, intellectual, physical and emotional skills and discipline needed to make a positive impact on the world community.",
  "We will nurture the Kujichagulia (the self-defining, self-determining essence and talents of each student) through Kuumba (Creativity), while maintaining a commitment to Umoja (Unity), Ujima (Collective Work and Responsibility), and Ujamaa (Cooperative Economics and Familyhood).",
  "We, the Education Council of the Kilombo Academic and Cultural Institute, shall work in concert with other freedom loving organizations to eliminate all the forces designed to dehumanize and subjugate Afrikan peoples. Using scholarly research, writing and teaching we will elevate, liberate and evoke the best in Afrikans wherever we are in the world.",
];

const definitions = [
  { title: "I. Afrikan Centered Education", text: ["An Afrikan-centered educational philosophy is founded on the following premises: Afrika and Afrikan peoples are the mother and parents, respectively, of the human family; Afrika and Afrikan peoples have a vital role to play in the moral, spiritual, intellectual, economic, political and technological advancement of the human family; the development of the continent of Afrika and people of Afrikan descent are of primary importance and concern to the students of Kilombo Academic and Cultural Institute; Afrikan family values extend beyond the so-called nuclear family to all people of Afrikan descent; cooperation is better than competition; life permeates every aspect of existence; spiritual, intellectual, emotional and psychological health are goals worthy of achieving; and attainment of good, strong, healthy relationships between and among Afrikan descended peoples must remain a constant objective."] },
  { title: "II. Afrikan Centered Epistemology", text: ["The framework for this education is connected to Afrikan ways of knowing. Kindred realities according to the teachings of Maat (the spheres of life) are connected by their origins. The spheres of life are the spiritual, the universe, the family and humankind."] },
  { title: "III. Afrikan Identity", text: ["Afrikan identity is connected to a historical legacy that predates the Maafa (the terroristic attack on Afrikan civilization in an attempt to completely destroy it). It is a legacy that assumes our ability to reclaim control of our total environment and transform it into a reality that mirrors who we are.", "Identity is rooted in beliefs, values and behaviors which must be deliberately shaped and managed to realize the end results we seek. It is this notion of an Afrikan identity that has been deliberately attacked, suppressed, demonized and driven underground. At this juncture of our history, with both continental and Diaspora Afrikans in search of answers to a global system of destruction, such an identity must have cross-continental appeal. It must be a notion that captures the imagination of Afrikans at every level of society and have sufficient potency to transcend nation-state ideologies and narrow chauvinistic definitions of Afrikanity."] },
  { title: "IV. Curriculum", text: ["Our curriculum will include the state and national standards of mastery for science, mathematics, reading, social studies, language arts, technology, art, music, and physical education as well as content for a global community, i.e., world languages, economics, negotiations, etc. The curriculum reflects Afrikan ways of knowing and approaches to learning and socialization from the traditions of Ancient Afrikan institutions. Teachers will provide ongoing opportunities for deliberate and conscious interactions with Afrikans from other parts of the world. Ongoing assessment and evaluation will inform our pedagogy and monitor our success. We will create standards that include state and national standards, but go beyond what the system requires according to our perceptions of what intellectual excellence, service and work look like at different ages."] },
  { title: "V. Teachers", text: ["Teachers will be selected and maintained based on their love for Afrikan children, their mastery of content and their pedagogical skill. Teachers will commit to ongoing professional development. The entire school will be a community of learners. Teachers are facilitators, creating environments that foster inquiry and critical thinking. The instruction and evaluation of every learner will reflect the inclusion of existing research on effective teaching and learning. Teachers will respect and build on the current knowledge base of all students. Teachers will develop as leaders and designers of instruction. Teachers will have consistent input into all aspects of school governance."] },
  { title: "VI. Students", text: ["Students will be encouraged to work collaboratively. They will be taught how to take responsibility for their learning, and the learning of their classmates. It is critical to us that our students know how to think, research, analyze, communicate, compute and problem solve. Our students will be aware of local, national and international events. The entire school community will be actively engaged in the ongoing initiative to liberate Afrikan peoples. Students will be nurtured, challenged, and loved.", "Students will be encouraged to envision and establish a more harmonious and balanced world where all of humanity is honored. The Kilombo Academic and Cultural Institute family will reflect the global community of Afrikan people. The student population will strive to represent Afrikans from the continent of Afrika, the Diaspora, Europe and the Americas: a true Pan-Afrikan community."] },
  { title: "VII. Governance: Mbongi", text: ["An integral part of Kilombo Academic and Cultural Institute's vision is the empowerment of women, men, youth, and children. Therefore, we do not advocate a traditional hierarchy. Leadership and decision-making is collective. Kilombo's vision, mission, and principles of unity guide all that we do. We are led by three circles of leadership: Viongozi (the leadership team), the board, and Kauli Moja (a group of elders). At the core of Viongozi are the founding director and the two co-directors.", "The Board: Fiscal planning, policy development, and program development are the responsibility of the board and administrative staff, as well as the development of fiscal and human resources. Our board serves as ambassadors of Kilombo.", "Viongozi: Day to day operations and instructional decisions occur at another sphere of the Mbongi, the leadership team called Viongozi. Directors, teachers, parents, supportive community members and older students sit on this decision making council, where everyone has a role, responsibility and input.", "Kauli Moja: Kauli Moja members (One Voice) are elders in our community selected for their love for Afrikan people as demonstrated by their work, their consistency with principled behavior, and their commitment to Kilombo and institution building. Kauli Moja members are the vision keepers."] },
  { title: "VIII. Staffing", text: ["The staff of Kilombo Academic and Cultural Institute is a community of professional educators committed to the liberation of African people through the unleashing of the academic excellence and spiritual wholeness of African children, youth and families. Our staff is highly trained. Embedded into the school culture is professional development for all personnel. Teachers study together, observe each other, provide feedback, analyze student work together, and demonstrate a commitment to tangible results and constant improvement. The staff sees themselves not only as educators, but also as leaders. Through their daily behavior, they exemplify a spirit of self-determination, communal concern, scholarly commitment and ancestral reference. Our teachers understand that the role of the African teacher is to practice SBA (teaching, wisdom, study) in order to develop SIA (insight).", "The staff treats each individual child as the unique and divine creation he or she is, as exemplified in addressing individual needs through differentiating instruction and honoring differences. The staff of Kilombo Academic and Cultural Institute loves children, loves learning and loves African people."] },
];

const principles = [
  { title: "Aid Your Brother and Sister", text: "A commitment to serving our Creator, honoring our Ancestors and working for the liberation of our people guides all that we do." },
  { title: "Be Positive", text: "We make the choice to find the good in situations and people. We study, think critically, but speak with patience and humility. Our ideology is based on a deep love for Afrikan people. We reserve judgment for the Creator and seek to understand. We struggle for principled unity based on these principles and our mission and vision." },
  { title: "Be Patient", text: "We know that the Creator is in control. The wisdom of our Ancestors will guide what we do. We also know that we are all victims of Maafa (the great disaster). We are patient with one another as adults and with our children." },
  { title: "Be Honest", text: "We practice the principles of Maat (truth, justice, righteousness, order, reciprocity, balance, harmony). We are honest with ourselves, each other and our community. The respect, trust and confidence of our people is precious and our behavior honors the gift of that trust. As a result, we are punctual, work in the spirit of excellence and give all that is humanly possible." },
  { title: "Show Courage", text: "Our people respect us when we are not afraid to act. Our Ancestors teach us that history and the laws of the universe are on our side." },
  { title: "All Knowledge Is Beneficial", text: "As Afrikan people, we have acquired all types of knowledge: technical knowledge gained from our work and training, relational knowledge acquired from our experiences and community organizing work, and intuitive knowledge that comes from our ancestral and divine connection. All of the ways we know are necessary and are respected. Therefore we expect each member of the Institute to apply all knowledge to the mission of the Institute." },
  { title: "Listen as Much as You Talk", text: "We know that each member of our community has something to offer. We listen to each other with an open mind and a humble spirit. We regularly quiet ourselves so that we can listen to the voice of the Creator and the Ancestors. We come to decisions through a process of listening to our Creator and the Ancestors, reflecting on and honoring our own experience, listening to one another, and listening to those who have studied and practiced. We pray, listen, study and research in order to find answers and best practices. We practice SBA (teaching, wisdom, study)." },
  { title: "Be Programmatic", text: "We never criticize a brother or sister unless we have a valid alternative to offer as a result of prayer, reflection, study and experience. When we are uncomfortable with another's ideas or decisions, we voice our discomfort in a humble way, ask questions for clarity and ask the collective for additional time to pray, study and reflect so we can come up with an alternative. When time will not allow, the collective will make the decision to move ahead with the understanding that the decision is pending because we do not have complete consensus." },
  { title: "Be Accountable", text: "We are accountable to each other and the entire Kilombo Community. We understand that if we break a principle of unity, Viongozi or Kauli Moja has the responsibility to hold us accountable." },
];

const rituals = [
  { title: "Kilombo Prayer", lines: ["To the Creator of all things", "Both Mother and Father", "Known by many, many names", "Asante Sana, thank you for this day", "Asante Sana, thank you for creating us in your image", "Asante Sana, thank you for giving us minds to think,", "Bodies to move", "And", "Spirits to rejoice", "Help each of us contribute to the unity of this place", "Help us to be kind in word and deed", "As we move closer", "To the liberation", "Of our people", "Upenda na Uhuru", "Love and Freedom", "Ashe"] },
  { title: "Kilombo Libation", lines: ["Oh Ancestors!", "Blacker than the skies at midnight", "Brighter than the noon day sun", "and all the beautiful shades of Africa in between", "Field hands, house servants, factory workers", "Preachers, teachers, freedom fighters", "Those who resisted in silence", "Those who resisted out loud", "Those whose bones are on the bottom of the Atlantic Ocean", "Those who chose to survive", "Great ancient priests, warriors, and mystic scientists", "Give us the inspiration to fight a thousand lions", "Give us the enlightenment to unravel the mysteries of the universe", "Give us the sustenance to travel through the trackless swamps of disharmony", "Praise be your Black African Names", "Help us in our time of need", "Ashe!"] },
  { title: "Kilombo Affirmation", lines: ["We are Afrikan children.", "We are divine.", "We are capable of doing all things.", "We belong to the family of Afrikans worldwide.", "We follow in the footsteps of our Ancestors.", "We are on the wings of their greatness.", "Individually we are strong,", "But,", "Collectively we are mighty.", "We are committed to excellence.", "We are committed to community.", "We are committed to liberation.", "We are empowered by the Creator and the Spirit of our Ancestors.", "Oh! Nothing can stop us!", "Freedom is ours!", "Uhuru Sasa! Uhuru Sasa!"] },
];

function VisionPage() {
  return (
    <main className="bg-paper">
      <SiteHeader />

      <section className="relative min-h-[50svh] overflow-hidden bg-ink pt-20 text-paper">
        <img src={community} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        <div className="relative mx-auto flex min-h-[calc(50svh-5rem)] max-w-[1500px] flex-col justify-end px-5 pb-12 lg:px-10 lg:pb-16">
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase text-brand-gold"><span className="h-px w-10 bg-brand-gold" />Mission & vision</p>
          <h1 className="font-display max-w-4xl text-[2.75rem] uppercase leading-[0.95] sm:text-6xl lg:text-7xl">Who we are.<br /><span className="text-brand-gold">Where we're going.</span></h1>
        </div>
      </section>

      <nav aria-label="On this page" className="sticky top-20 z-40 border-b border-ink/10 bg-paper/95 px-5 backdrop-blur lg:px-10">
        <div className="mx-auto flex max-w-[1400px] gap-6 overflow-x-auto py-4 text-sm font-bold uppercase whitespace-nowrap">
          <a href="#mission" className="hover:text-brand-red">Mission</a>
          <a href="#vision" className="hover:text-brand-red">Vision</a>
          <a href="#philosophy" className="hover:text-brand-red">Philosophy</a>
          <a href="#principles" className="hover:text-brand-red">Principles of Unity</a>
          <a href="#rituals" className="hover:text-brand-red">Prayer, Libation &amp; Affirmation</a>
        </div>
      </nav>

      <section id="mission" className="scroll-mt-36 bg-brand-red px-5 py-20 text-primary-foreground lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="text-sm font-bold uppercase text-brand-gold">The mission</p>
          <blockquote className="font-display text-3xl leading-tight uppercase sm:text-5xl">Kilombo fosters an academically excellent and culturally relevant education that produces students who are equipped to succeed globally and are committed to <span className="text-brand-gold">social justice.</span></blockquote>
        </div>
      </section>

      <section id="vision" className="scroll-mt-36 bg-paper px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <p className="text-sm font-bold uppercase text-brand-red">The vision</p>
            <h2 className="font-display text-3xl uppercase leading-tight sm:text-5xl">The Afrikan centered educational process is holistic. It permeates every dimension of human existence and is a lifelong process.</h2>
          </div>
          <div className="mt-14 gap-6 md:columns-2 lg:columns-3">
            {visionDimensions.map((d) => (
              <article key={d.title} className="mb-6 break-inside-avoid border-t-4 border-brand-green bg-brand-green/5 p-7">
                <h3 className="font-display text-2xl uppercase text-brand-green">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">{d.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <p className="text-sm font-bold uppercase text-brand-red">Outcomes</p>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>The students of the Kilombo Academic and Cultural Institute will be competent and critical thinkers in intellectual, economic, political, social and technological contexts and Afrikan religious traditions and practices. Our students will be strong in content and technological proficiencies. They will have a clear understanding of the nature of oppression and the history of resistance around the world. They will understand their educational process as an opportunity to live freely in the world community, thinking and behaving in ways that exemplify the highly moral, deeply spiritual, profoundly intellectual, and unique cultural genius of Afrikan peoples. Finally, students will learn basic life skills like cooking, cleaning, sewing and ironing; vocational skills like wood and iron working, gardening and canning; and business and entrepreneurial skills.</p>
              <p>Ultimately, Kilombo Academic and Cultural Institute will develop students who are academically sound, culturally conscious and ready to make significant contributions to the Afrikan and world community, with a commitment to the lifelong educational enterprise.</p>
              <p><strong className="text-ink">Evaluation.</strong> The lessons and strategies learned from this Institution will benefit other institutions. Kilombo intends to develop meaningful partnerships with other Afrikan centered institutions and organizations, and will conduct ongoing evaluation of the Institute's progress through a structured and systematic process utilizing both internal and external data.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="philosophy" className="scroll-mt-36 bg-ink px-5 py-20 text-paper lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase text-brand-gold">Our educational philosophy</p>
          <h2 className="font-display mt-5 max-w-4xl text-4xl uppercase leading-tight sm:text-5xl">Education is a spiritual and communal task.</h2>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-paper/75 lg:grid-cols-2">
            {philosophy.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <h3 className="font-display mt-16 text-2xl uppercase text-brand-gold">Definitions, descriptions &amp; explanations</h3>
          <div className="mt-6 divide-y divide-paper/15 border-y border-paper/15">
            {definitions.map((d) => (
              <details key={d.title} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl uppercase">{d.title}<span aria-hidden="true" className="text-brand-gold transition-transform group-open:rotate-45">+</span></summary>
                <div className="mt-4 max-w-4xl space-y-4 leading-relaxed text-paper/75">{d.text.map((t, i) => <p key={i}>{t}</p>)}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="principles" className="scroll-mt-36 bg-brand-gold px-5 py-20 text-ink lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase">How we stand together</p>
          <h2 className="font-display mt-5 text-4xl uppercase leading-tight sm:text-6xl">The Principles of Unity</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">All parents, staff members and leadership circles adhere to the principles of unity.</p>
          <ol className="mt-12 gap-6 md:columns-2 lg:columns-3">
            {principles.map((p, i) => (
              <li key={p.title} className="mb-6 break-inside-avoid border border-ink/15 bg-paper/40 p-7">
                <p className="font-display text-sm text-brand-red">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-2 text-xl uppercase">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80 text-pretty">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="rituals" className="scroll-mt-36 bg-paper px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-bold uppercase text-brand-red">Umoja Circle · recited each morning</p>
          <h2 className="font-display mt-5 text-4xl uppercase leading-tight sm:text-6xl">Prayer, libation &amp; affirmation</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Kilombo opens daily with a morning ceremony. The prayer is general and does not subscribe to the tenets of any one religion. Kilombo prides itself on being a safe place for a variety of spiritual beliefs.</p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {rituals.map((r) => (
              <article key={r.title} className="border-t-8 border-brand-green bg-ink/[0.03] p-8">
                <h3 className="font-display text-2xl uppercase">{r.title}</h3>
                <div className="mt-6 space-y-1.5 font-medium leading-relaxed">{r.lines.map((l, i) => <p key={i}>{l}</p>)}</div>
              </article>
            ))}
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
