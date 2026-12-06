import Link from "next/link";
import { ModeGate } from "./components/ModeGate";

export default function NotFound() {
  return (
    <ModeGate view="not-found">
      <main className="notfound site-container">
        <p className="notfound__code num">404</p>
        <h1>this route doesn&rsquo;t exist.</h1>
        <p className="lead">Whatever was here either moved or never was.</p>
        <div className="actions">
          <Link href="/" className="btn btn--primary">
            back home
          </Link>
        </div>
      </main>
    </ModeGate>
  );
}
