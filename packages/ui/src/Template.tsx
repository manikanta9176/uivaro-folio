"use client";
import { routeHref } from "./shared";
import { useState, useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import {
  Shell,
  Header,
  Footer,
  Photo,
  Reveal,
  PageTitle,
  ContactForm,
  Icon,
  useRoute,
  motion,
  useReducedMotion,
} from "./shared";
import "./styles.css";
const works = [
  {
    id: "stillwater",
    title: "Where the water rests",
    image: "lake",
    location: "The Dolomites",
    category: "Landscape",
    year: "2026",
  },
  {
    id: "higher",
    title: "A little closer to the sky",
    image: "mountain",
    location: "Alpine studies",
    category: "Landscape",
    year: "2026",
  },
  {
    id: "quiet",
    title: "The quiet between",
    image: "forest",
    location: "Woodland notes",
    category: "Nature",
    year: "2025",
  },
  {
    id: "elsewhere",
    title: "A place to begin again",
    image: "alpine",
    location: "Mountain journals",
    category: "Travel",
    year: "2025",
  },
];
const links = [
  { title: "Selected work", route: "work" },
  { title: "About", route: "about" },
  { title: "Journal", route: "journal" },
  { title: "Contact", route: "contact" },
];
function Film({ base }: { base: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.68, 1.12]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -30]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.75, 1],
    [0, 1, 1, 0],
  );
  return (
    <section className="fo-film" ref={ref}>
      <div className="fo-film-pin">
        <motion.div
          className="fo-film-image"
          style={reduced ? {} : { scale, y }}
        >
          <Photo
            src={`${base}/forest.jpg`}
            alt="Sunlight moving through a deep green forest"
          />
        </motion.div>
        <motion.h2 style={reduced ? {} : { opacity }}>
          Look a little longer.
        </motion.h2>
      </div>
    </section>
  );
}
export default function Folio({
  assetBase = "/uivaro/folio",
}: {
  assetBase?: string;
}) {
  const route = useRoute();
  const [filter, setFilter] = useState("All");
  const project = works.find((w) => route === `work/${w.id}`);
  return (
    <Shell theme="folio">
      <Header brand="Alex Rivers" links={links} />
      <main id="main">
        {route === "home" && (
          <>
            <section className="fo-hero">
              <div className="fo-hero-title">
                <h1>
                  Somewhere
                  <br />
                  worth slowing down.
                </h1>
                <div>
                  <p>
                    Photography & visual stories.
                    <br />
                    Finding the extraordinary
                    <br />
                    in the quietly ordinary.
                  </p>
                  <a href={routeHref("work")}>
                    Explore selected work <Icon name="plus" size={16} />
                  </a>
                </div>
              </div>
              <div className="fo-hero-photo">
                <Photo
                  src={`${assetBase}/lake.jpg`}
                  alt="An alpine lake reflecting mountains and the evening sky"
                  priority
                />
                <div>
                  <span>Stillwater / An alpine study</span>
                  <span>Scroll to wander</span>
                </div>
              </div>
            </section>
            <section className="fo-selected uv-section">
              <div className="uv-section-head">
                <h2>
                  A few places
                  <br />
                  I’ve been looking.
                </h2>
                <p>
                  A collection of imagined journeys,
                  <br />
                  told through light, space, and stillness.
                </p>
              </div>
              <div className="fo-work-grid">
                {works.slice(0, 2).map((w, i) => (
                  <Reveal key={w.id} className={i ? "fo-offset" : ""}>
                    <a href={routeHref(`work/${w.id}`)}>
                      <Photo
                        src={`${assetBase}/${w.image}.jpg`}
                        alt={w.title}
                      />
                      <div>
                        <h3>{w.title}</h3>
                        <span>
                          {w.location} / {w.year}
                        </span>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </section>
            <Film base={assetBase} />
            <section className="fo-intro">
              <p>A note from Alex</p>
              <h2>
                I’m drawn to the moments
                <br />
                that don’t ask for attention.
              </h2>
              <div>
                <p>
                  A quiet shoreline. The way a forest holds the light. The
                  feeling of being very small in a very big landscape. That’s
                  where my work begins.
                </p>
                <a className="uv-btn uv-outline" href={routeHref("about")}>
                  A little about me
                </a>
              </div>
            </section>
          </>
        )}
        {route === "work" && (
          <>
            <PageTitle
              title="Collected moments."
              text="Landscape, nature, and the paths between. An illustrative portfolio using credited Unsplash imagery."
            />
            <section className="fo-work-index">
              <div className="uv-pill-row">
                {["All", "Landscape", "Nature", "Travel"].map((c) => (
                  <button
                    key={c}
                    className={`uv-pill ${filter === c ? "active" : ""}`}
                    onClick={() => setFilter(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="fo-work-grid">
                {works
                  .filter((w) => filter === "All" || w.category === filter)
                  .map((w) => (
                    <Reveal key={w.id}>
                      <a href={routeHref(`work/${w.id}`)}>
                        <Photo
                          src={`${assetBase}/${w.image}.jpg`}
                          alt={w.title}
                        />
                        <div>
                          <h2>{w.title}</h2>
                          <span>
                            {w.category} / {w.year}
                          </span>
                        </div>
                      </a>
                    </Reveal>
                  ))}
              </div>
            </section>
          </>
        )}
        {project && (
          <>
            <section className="fo-project-head">
              <a className="uv-back" href={routeHref("work")}>
                <Icon />
                All stories
              </a>
              <h1>{project.title}</h1>
              <div>
                <span>{project.location}</span>
                <span>
                  {project.year} / {project.category}
                </span>
              </div>
            </section>
            <Photo
              className="fo-project-image"
              src={`${assetBase}/${project.image}.jpg`}
              alt={project.title}
              priority
            />
            <section className="fo-project-copy">
              <p>Field notes</p>
              <h2>A study in being present.</h2>
              <p>
                There are places that change the way you pay attention. You
                arrive with a picture in mind, then spend the rest of the day
                learning to see what is actually there.
              </p>
              <p>
                This concept series explores the relationship between landscape
                and the person looking at it. The photographs are licensed demo
                assets, not original work by the fictional photographer.
              </p>
            </section>
            <div className="fo-project-pair">
              {works
                .filter((w) => w.id !== project.id)
                .slice(0, 2)
                .map((w) => (
                  <Photo
                    key={w.id}
                    src={`${assetBase}/${w.image}.jpg`}
                    alt={w.title}
                  />
                ))}
            </div>
            <a
              className="fo-next"
              href={routeHref(
                `work/${works[(works.indexOf(project) + 1) % works.length].id}`,
              )}
            >
              Keep wandering:{" "}
              {works[(works.indexOf(project) + 1) % works.length].title}
            </a>
          </>
        )}
        {route === "about" && (
          <>
            <PageTitle
              title="Curiosity, with a camera."
              text="Alex Rivers is a fictional photographer. This space is designed for your own story, your own perspective, and the work you want to share."
            />
            <section className="fo-about">
              <Photo
                src={`${assetBase}/forest.jpg`}
                alt="A sunlit path through a forest"
              />
              <div>
                <h2>
                  Taking the
                  <br />
                  long way around.
                </h2>
                <p>
                  I believe the best photographs begin before the camera comes
                  out. With listening, walking, waiting. With being open to what
                  a place has to say.
                </p>
                <p>
                  My practice moves between personal landscape projects and
                  thoughtful collaborations. If you’re making something with
                  care, I’d love to hear about it.
                </p>
                <a className="uv-btn" href={routeHref("contact")}>
                  Let’s talk
                </a>
              </div>
            </section>
          </>
        )}
        {route === "journal" && (
          <>
            <PageTitle
              title="From the field."
              text="Notes on seeing, wandering, and making space for the unexpected."
            />
            <section className="fo-journal">
              {[
                [
                  "On learning to wait",
                  "lake",
                  "The light you came for may not arrive. Sometimes, what arrives instead is more interesting. Waiting is not a pause in the work. It is the work.",
                ],
                [
                  "A different kind of map",
                  "forest",
                  "The familiar path changes every time you walk it. Follow a sound, a shadow, a new opening in the trees. Leave a little room for getting lost.",
                ],
                [
                  "Less equipment, more attention",
                  "mountain",
                  "A simpler bag can make room for a better way of looking. Take what you need. Spend the rest of your energy on being there.",
                ],
              ].map(([title, img, copy]) => (
                <article key={title}>
                  <Photo src={`${assetBase}/${img}.jpg`} alt={title} />
                  <span>Field notes / 3 min read</span>
                  <h2>{title}</h2>
                  <p>{copy}</p>
                </article>
              ))}
            </section>
          </>
        )}
        {route === "contact" && (
          <section className="fo-contact">
            <PageTitle
              title="A good story starts here."
              text="For collaborations, print enquiries, or a simple hello."
            />
            <ContactForm />
          </section>
        )}
        {!["home", "work", "about", "journal", "contact"].includes(route) &&
          !project && (
            <PageTitle
              title="A little off the path."
              text="Return to selected work to keep exploring."
            />
          )}
        {route !== "contact" && (
          <section className="fo-contact-cta">
            <p>Something in mind?</p>
            <a href={routeHref("contact")}>Let’s see where it goes.</a>
          </section>
        )}
      </main>
      <Footer brand="Alex Rivers" links={links} />
    </Shell>
  );
}
