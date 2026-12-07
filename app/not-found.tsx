import Link from "next/link";
import { eggs } from "../content/site";
import { ModeGate } from "./components/ModeGate";
import { DotnetError } from "./components/eggs/DotnetError";

export default function NotFound() {
  return (
    <ModeGate view="not-found">
      <main className="notfound site-container">
        <DotnetError />
        <h1>{eggs.notFound.human}</h1>
        <div className="actions">
          <Link href="/" className="btn btn--primary">
            back home
          </Link>
        </div>
      </main>
    </ModeGate>
  );
}
