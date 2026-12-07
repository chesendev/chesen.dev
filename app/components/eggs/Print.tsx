import { eggs, profile, socials } from "../../../content/site";
import { About } from "../About";
import { Now } from "../Now";
import { Work } from "../Work";

const bare = (url: string) => url.replace(/^https?:\/\//, "");

/** CV head, shown only on paper. */
export function PrintHeader() {
  return (
    <header className="print-only print-head">
      <p className="print-head__name">{profile.name}</p>
      <p>
        {profile.title}, {profile.education}
      </p>
      <ul className="print-head__contact">
        <li>{profile.email}</li>
        <li>{profile.domain}</li>
        <li>{bare(socials.github.url)}</li>
        <li>{bare(socials.linkedin.url)}</li>
      </ul>
    </header>
  );
}

export function PrintFooter() {
  return <p className="print-only print-foot">{eggs.print.footer}</p>;
}

/** The whole CV on its own, for when the page shows another layer. */
export function PrintSheet() {
  return (
    <>
      <PrintHeader />
      <Now />
      <Work />
      <About />
      <PrintFooter />
    </>
  );
}
