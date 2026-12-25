import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/host-grotesk";
import "lenis/dist/lenis.css";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/cinema.css";
import { ContactButton } from "@/components/Sequence";
import "@/styles/editorial.css";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { profile } from "@/content/portfolio";
export const metadata = {
  title: {
    default: "Vivek Kumar | Full Stack Developer",
    template: "%s | Vivek Kumar",
  },
  description:
    "Web, mobile and backend projects by Vivek Kumar, a full stack developer working with React, Next.js, Node.js and React Native.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <Header />
        <Motion />
        <main>{children}</main>
        <footer>
          <div className="follow">
            <a href="#top">↑ Back to top</a>
            <a href={profile.linkedin}>Follow on LinkedIn ↗</a>
          </div>
          <div className="contacts">
            <div>
              <h2 className="label">Contact</h2>
              <a href={"mailto:" + profile.email}>{profile.email}</a>
            </div>
            <div>
              <h2 className="label">Have a brief?</h2>
              <ContactButton />
            </div>
          </div>
          <div className="wordmark">{profile.name}</div>
          <div className="follow">
            <span>© {new Date().getFullYear()} Vivek Kumar</span>
            <span>{profile.role}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
