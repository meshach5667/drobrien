import { listDigest, listPublications } from "@/lib/db";
import MoleculeField from "@/components/MoleculeField";
import Molecule3D from "@/components/Molecule3D";
import Nav from "@/components/Nav";
import Publications from "@/components/Publications";
import Digest from "@/components/Digest";
import { Counter, CopyButton, PageEffects, Typewriter } from "@/components/Effects";

export const dynamic = "force-dynamic";

const EMAIL = "obrien-zakumi.obed@binghamuni.edu.ng";

const RESEARCH = [
  { title: "Natural product chemistry", text: "Isolation, characterisation and chemical modification of biomass-derived compounds.", icon: "M12 3c4 3 6 6 6 9a6 6 0 0 1-12 0c0-3 2-6 6-9Zm0 6v9" },
  { title: "Biomass valorisation", text: "Lignin extraction and conversion into functional materials.", icon: "M12 2 20.5 7v10L12 22 3.5 17V7Zm0 6.5 3 1.75v3.5L12 15.5l-3-1.75v-3.5Z" },
  { title: "Sustainable polymer chemistry", text: "Bio-based photopolymers and waste-derived glycerol, including applications in 3D printing.", icon: "M4 7h4v4H4zM10 7h4v4h-4zM16 7h4v4h-4zM8 9h2M14 9h2M6 11v6h12v-6" },
  { title: "Circular bioresources", text: "Resource recovery from waste cooking oil and locally sourced biomass.", icon: "M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4" },
  { title: "Plastic biodegradation", text: "Microbial degradation of polystyrene and polypropylene.", icon: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M8 15h8" },
  { title: "Environmental remediation", text: "Adsorption and electrocoagulation for pollutant removal.", icon: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Zm-3 11a3 3 0 0 0 3 3" },
];

const WASTE = ["waste", "plastic waste", "waste cooking oil", "agricultural waste", "wastewater", "industrial waste"];

const EDUCATION = [
  { when: "2026", what: "PhD, Industrial Chemistry", where: "Nile University of Nigeria" },
  { when: "2023", what: "MSc, Environmental Chemistry", where: "Bingham University" },
  { when: "2020", what: "BSc, Industrial Chemistry", where: "Bingham University" },
];

const AFFILIATIONS = [
  { name: "NatuRes Innovate Research Group", role: "Research fellow · Bingham University" },
  { name: "Innovate Natural Products Research Group", role: "Research fellow · Nile University of Nigeria" },
  { name: "American Chemical Society", role: "Member since 2022" },
  { name: "Biospherea", role: "Member and BE-Lab community manager" },
  { name: "Society for Circular Bioresources", role: "Member · 2027 conference sub-committee" },
];

export default async function Home() {
  const [publications, digest] = await Promise.all([listPublications(), listDigest()]);

  return (
    <>
      <PageEffects />
      <Nav />

      <section className="hero" id="home">
        <div className="aurora" aria-hidden="true"><i /><i /><i /><i /></div>
        <MoleculeField tone="light" density={0.7} />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow hero-in" style={{ ["--i" as string]: 0 }}>
              <span className="dot" /> Natural product chemistry · Sustainable environmental chemistry
            </span>
            <h1 className="hero-in" style={{ ["--i" as string]: 1 }}>
              Exploring nature.<br />
              <em>Advancing sustainability.</em>
            </h1>
            {/* <p className="hero-name hero-in" style={{ ["--i" as string]: 2 }}>
              Dr. O’Brien Zakumi Obed <span>Lecturer, Bingham University</span>
            </p> */}
            {/* <p className="hero-lead hero-in" style={{ ["--i" as string]: 3 }}>
              Turning <Typewriter words={WASTE} /> into chemistry for a sustainable future.
            </p> */}
            <div className="hero-cta hero-in" style={{ ["--i" as string]: 4 }}>
              <a className="btn magnetic" href="#publications">Explore publications <span aria-hidden="true">→</span></a>
              <a className="btn ghost magnetic" href="#about">About me</a>
            </div>
          </div>
          <div className="hero-visual hero-in" style={{ ["--i" as string]: 2 }}>
            <Molecule3D />
          </div>
        </div>
        {/* <a href="#about" className="scroll-cue" aria-label="Scroll to about"><span /></a> */}
      </section>

      <main>
        <section id="about" className="about">
          <div data-reveal>
            <span className="kicker">About me</span>
            <h2>Chemistry that gives waste a second life</h2>
          </div>
          <div className="about-body">
            <div className="about-copy" data-reveal>
              {/* <p className="lead">
                I’m a Lecturer at Bingham University, Nigeria, and a chemist focused on turning waste and locally
                sourced biomass into useful, sustainable materials.
              </p> */}
              <p>
                My doctoral research in Industrial Chemistry at Nile University of Nigeria developed photopolymerisable
                resins from waste cooking oil and lignocellulosic biomass for 3D printing. Earlier work covers the
                microbial biodegradation of polystyrene and polypropylene waste, and the removal of pollutants from
                wastewater by adsorption using cellulose acetate recovered from cigarette waste.
              </p>
              <p>
                Alongside research and teaching, I have worked as a materials science consultant on sustainable
                materials and additive manufacturing, led ESG and sustainability projects with government, industry and
                community partners, and co-supervised student research.
              </p>
              <div className="stats" data-stagger>
                <div className="stat" data-reveal><strong><Counter to={publications.length} /></strong><span>Publications</span></div>
                <div className="stat" data-reveal><strong><Counter to={RESEARCH.length} /></strong><span>Research areas</span></div>
                <div className="stat" data-reveal><strong><Counter to={digest.length} /></strong><span>Digest readings</span></div>
              </div>
            </div>

            <aside className="profile" data-stagger>
              {/* <div className="role-card spot" data-reveal>
                <span className="live"><span className="dot" /> Current position</span>
                <h3>Lecturer</h3>
                <p>Bingham University, Karu, Nigeria</p>
              </div> */}

              <div className="panel spot" data-reveal>
                <h4>Education</h4>
                <ol className="edu">
                  {EDUCATION.map((e) => (
                    <li key={e.what}>
                      <span className="when">{e.when}</span>
                      <div><strong>{e.what}</strong><span>{e.where}</span></div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="panel spot" data-reveal>
                <h4>Affiliations</h4>
                <ul className="aff">
                  {AFFILIATIONS.map((a) => (
                    <li key={a.name}><strong>{a.name}</strong><span>{a.role}</span></li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section id="research">
          <div className="section-head" data-reveal>
            <div>
              <span className="kicker">Research</span>
              <h2>Research interests</h2>
            </div>
            <p className="muted">
              How natural resources, biomass and waste-derived materials can answer today’s environmental challenges,
              with an emphasis on resource efficiency and responsible chemical processes.
            </p>
          </div>
          <div className="grid" data-stagger>
            {RESEARCH.map((r, i) => (
              <article className="tile spot tilt" key={r.title} data-reveal>
                <div className="tile-top">
                  <span className="icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={r.icon} /></svg>
                  </span>
                  <span className="index">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="publications">
          <div className="section-head" data-reveal>
            <div>
              <span className="kicker">Scholarship</span>
              <h2>Publications</h2>
            </div>
            <p className="muted">Published journal articles and conference proceedings.</p>
          </div>
          <Publications items={publications} />
        </section>

        <section id="digest">
          <div className="section-head" data-reveal>
            <div>
              <span className="kicker">Student learning hub</span>
              <h2>Research digest</h2>
            </div>
            <p className="muted">
              A reading space for students and early-career researchers: research papers, practical insights and
              questions for further exploration.
            </p>
          </div>
          <Digest items={digest} />
        </section>

        <section id="contact" className="contact" data-reveal>
          <MoleculeField density={0.45} />
          <div className="contact-inner">
            <span className="kicker">Connect</span>
            <h2>Let’s collaborate on greener chemistry</h2>
            <p>
              Get in touch to discuss natural product chemistry, sustainable environmental chemistry, circular
              bioresources and collaborative research.
            </p>
            <div className="email-row">
              <a className="btn magnetic" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <CopyButton text={EMAIL} label="Copy email" className="light" />
            </div>
            <div className="links">
              <a href="https://orcid.org/0000-0002-9474-4371" target="_blank" rel="noopener noreferrer">ORCID ↗</a>
              <a href="https://sciprofiles.com/profile/4396664" target="_blank" rel="noopener noreferrer">SciProfiles ↗</a>
              <a href="https://www.linkedin.com/in/o%E2%80%99brien-obed-ph-d-509b90191/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} O’Brien Zakumi Obed</span>
        <span>Personal research website</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
