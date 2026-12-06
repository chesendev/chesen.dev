import { now, nowUpdated } from "../../content/site";

export function Now() {
  return (
    <aside className="nowcard" id="now" aria-labelledby="now-title">
      <div className="nowcard__head">
        <h2 id="now-title">now</h2>
        <p className="nowcard__updated">{nowUpdated}</p>
      </div>
      <ol className="nowcard__list">
        {now.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </aside>
  );
}
