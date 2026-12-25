import Link from "next/link";
import { Headline } from "@/components/Work";
export default function Missing() {
  return (
    <section>
      <Headline text="404" />
      <div className="split">
        <h2>That page is missing.</h2>
        <div>
          <p>Explore the case studies or return to the homepage.</p>
          <Link className="lineLink" href="/work">
            All work ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
