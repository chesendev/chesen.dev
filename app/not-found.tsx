import Link from "next/link";
import { eggs } from "../content/site";
import { ModeGate } from "./components/ModeGate";
import { JavaError } from "./components/eggs/JavaError";

export default function NotFound() {
  return (
    <ModeGate view="not-found">
      <main className="notfound site-container">
        <JavaError />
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
