import { projects } from "@/content/portfolio";
import { studies } from "@/content/studies";
import { notFound } from "next/navigation";
import Link from "next/link";
import Viewer from "@/components/Viewer";
import { ContactButton, Sequence } from "@/components/Sequence";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name, description: p?.summary };
}
export default async function Project({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index],
    next = projects[(index + 1) % projects.length],
    s = studies[slug];
  return (
    <Sequence>
      <article className="case">
        <div className="folio">
          <Link href="/work">← All work</Link>
          <span>Case study　0{index + 1} / 09</span>
        </div>
        <h1>{p.name}</h1>
        <div className="scope">
          <p>{s.title}</p>
          <div>
            <span className="label">My role</span>
            <p>{s.role}</p>
          </div>
          <div>
            <span className="label">Project</span>
            <p>
              {p.type} · {p.tools}
            </p>
          </div>
        </div>
        <Viewer key={slug} id={index} name={p.name} />
        <section className="chapter" data-enter>
          <h2 className="label">01　/　The brief</h2>
          <div>
            <p className="big">{p.summary}</p>
            <p>{s.brief}</p>
          </div>
        </section>
        <section className="chapter" data-enter>
          <h2 className="label">02　/　My contribution</h2>
          <div>
            <p>{p.detail}</p>
            <p>{s.decision}</p>
          </div>
        </section>
        <section className="journey">
          <h2>Inside the flow</h2>
          <div className="walk">
            <div className="screen">
              <img
                loading="lazy"
                src={
                  "/screens/" +
                  index +
                  ([0, 2, 6].includes(index) ? "-1" : "-0") +
                  ".png"
                }
                alt={p.name + " illustrative screen, enlarged"}
              />
              <span className="label">Interface concept</span>
            </div>
            <div>
              {s.steps.map(([step, description], i) => (
                <section key={step} data-enter>
                  <span className="label">0{i + 1}</span>
                  <h3>{step}</h3>
                  <p>{description}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
        <section className="chapter" data-enter>
          <h2 className="label">03　/　What I learned</h2>
          <div>
            <p className="big">{s.lesson}</p>
            {p.url && (
              <a
                className="lineLink"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website ↗
              </a>
            )}
            {s.source && (
              <a
                className="lineLink"
                href={s.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.context} ↗
              </a>
            )}
          </div>
        </section>
        <div className="folio">
          <Link href="/work">All projects</Link>
          <ContactButton />
        </div>
        <Link className="next" href={"/work/" + next.slug}>
          Next / {next.name} ↗
        </Link>
      </article>
    </Sequence>
  );
}
