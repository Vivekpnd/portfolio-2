import { Headline } from "@/components/Work";
import { experience, profile } from "@/content/portfolio";
import { Sequence, ContactButton } from "@/components/Sequence";
import { Reel } from "@/components/Reel";
import Link from "next/link";
export const metadata = {
  title: "About Vivek Kumar",
  description:
    "From freelance websites to mobile attendance, browser testing and business software. Explore Vivek Kumar’s experience and development practice.",
};
const practice = [
  [
    "The person using it",
    "On FastResponse, a customer waiting for a technician needs a map. The team managing that visit needs a dashboard. I start by working out what each person needs to see.",
    "fastresponse",
  ],
  [
    "The record behind it",
    "On Mark Day, the action on a phone becomes part of a monthly attendance record. I follow data from the interface through the API to the place where someone needs it later.",
    "mark-day",
  ],
  [
    "The next release",
    "At Athratech, publishing an article touches routes, metadata and production settings. I build for the editor who will still be using the site after launch.",
    "athratech",
  ],
];
export default function About() {
  return (
    <Sequence>
      <Headline text="About me" />
      <section className="feature biography">
        <div data-enter>
          <span className="label">Vivek Kumar　 /　 Full stack developer</span>
          <h2>From the screen to the server.</h2>
          <p>
            I started by building websites for small businesses. Then I started
            building what happens after someone signs in, books a service or
            clocks out of a shift.
          </p>
          <p>
            Today I work across React, Next.js, React Native and Node.js, with
            WordPress and PHP for projects that need custom publishing or
            booking tools.
          </p>
          <ContactButton />
        </div>
        <Link href="/work/fastresponse" data-preview>
          <Reel index={2} />
        </Link>
      </section>
      <div className="about">
        <h2>How I work</h2>
        {practice.map(([title, copy, slug], i) => (
          <section className="chapter" key={slug} data-enter>
            <h3>
              0{i + 1}　{title}
            </h3>
            <div>
              <p>{copy}</p>
              <Link className="lineLink" href={"/work/" + slug}>
                Read case study ↗
              </Link>
            </div>
          </section>
        ))}
        <h2>Experience</h2>
        {experience.map(([date, org, role, desc], i) => (
          <section className="chapter" key={org} data-enter>
            <span className="label">{date}</span>
            <div>
              <h3>{org}</h3>
              <h4>{role}</h4>
              <p>{desc}</p>
              {i < 2 && (
                <Link
                  className="lineLink"
                  href={i ? "/work/testtube" : "/work/athratech"}
                >
                  {i ? "TestTube" : "Athratech"} ↗
                </Link>
              )}
            </div>
          </section>
        ))}
        <section className="chapter">
          <h3>Elsewhere</h3>
          <div>
            <p>
              I also worked on the SankalpSetu Foundation website and built a
              corporate portfolio for Merxenta Global covering its businesses,
              news and careers.
            </p>
            <a className="lineLink" href={profile.linkedin}>
              Connect on LinkedIn ↗
            </a>
          </div>
        </section>
      </div>
    </Sequence>
  );
}
