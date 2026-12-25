import { Monogram } from "@/components/Monogram";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ContactButton, Sequence } from "@/components/Sequence";
import { Reel } from "@/components/Reel";
import { projects } from "@/content/portfolio";
const services = [
  ["Front", "end", 4, "React / Next.js / TypeScript"],
  ["Back", "end", 1, "Node.js / PHP / PostgreSQL"],
  ["Mo", "bile", 2, "React Native / Android / PWA"],
] as const;
export default function Home() {
  return (
    <Sequence>
      <Hero />
      <section data-scroll className="bio">
        <div data-enter>
          <h2>Vivek Kumar</h2>
          <p>
            I build the interfaces people use at work and the APIs behind them.
            On Mark Day, that meant taking a photo at check-in and turning two
            timestamps into a record a team can review.
          </p>
          <Link className="lineLink" href="/about">
            More about me ↗
          </Link>
        </div>
        <Monogram />
        <div className="inset">
          <Reel index={2} />
        </div>
      </section>
      <section className="skills">
        <h2 className="label">What I build</h2>
        {services.map(([a, b, id, stack]) => (
          <div className="skill" data-scroll data-enter key={a}>
            <h3 aria-label={a + b}>
              {a}
              <span
                style={{ backgroundImage: "url(/media/scene" + id + ".webp)" }}
              />
              {b}
            </h3>
            <small>{stack}</small>
          </div>
        ))}
        <div className="notes" data-enter>
          <ContactButton />
          <p>
            I connect interfaces to the systems behind them. For Inner Harmony
            Wellness, that meant bringing scheduling, payments and customer
            records into one booking flow.
          </p>
        </div>
      </section>
      <section className="feature" data-enter>
        <div>
          <span className="label">Inside the build　 /　 Mark Day</span>
          <h2>Where did my hours go?</h2>
          <p>
            A photograph captures a moment. A monthly calendar tells the rest of
            the story. Here’s how I connected a mobile check-in to the record a
            manager reviews.
          </p>
          <Link className="lineLink" href="/work/mark-day">
            Read the case study ↗
          </Link>
        </div>
        <Link data-preview href="/work/mark-day">
          <Reel index={0} />
        </Link>
      </section>
      <section className="spotlight">
        <div data-enter>
          <h2>MoreTasks</h2>
          <span className="label">Frontend Developer　 /　 2024–25</span>
        </div>
        {[5, 7].map((i) => (
          <article key={i} data-enter>
            <Link
              data-preview
              href={"/work/" + projects[i].slug}
              aria-label={"Explore " + projects[i].name}
            >
              <Reel index={i} />
            </Link>
            <div>
              <span className="label">{projects[i].type}</span>
              <h3>{projects[i].name}</h3>
              <p>{projects[i].detail}</p>
              <Link href={"/work/" + projects[i].slug} className="lineLink">
                Read case study ↗
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="fold" data-scroll>
        <h2>Selected</h2>
        <div className="accordion">
          {[2, 6, 4, 0].map((id, i) => (
            <Link
              key={id}
              data-preview
              aria-label={projects[id].name}
              href={"/work/" + projects[id].slug}
              style={{
                backgroundImage: "url(/media/scene" + id + ".webp)",
                transform:
                  "rotateY(calc((1 - var(--progress,0)) * " +
                  (i % 2 ? 75 : -75) +
                  "deg))",
              }}
            />
          ))}
        </div>
        <div>
          <Link className="lineLink" href="/work">
            View all work ↗
          </Link>
          <h2>Work</h2>
        </div>
      </section>
    </Sequence>
  );
}
