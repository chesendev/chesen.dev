import { about } from "../../content/site";

export function Stack() {
  return (
    <div className="kit__stackcol">
      <h2>stack</h2>
      <table className="kit__stack">
        <tbody>
          {about.stack.map((row) => (
            <tr key={row.group}>
              <th scope="row">{row.group}</th>
              <td>
                <span className="kit__what">{row.items}</span>
                {"note" in row && row.note && (
                  <span className="kit__note">{row.note}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Sits under the log, so the two short lists share the left column. */
export function Languages() {
  return (
    <div className="kit__langs">
      <h3>Languages</h3>
      {about.languages.map((lang) => (
        <p key={lang.name}>
          <span>{lang.name}</span>{" "}
          <em
            className={`kit__level${lang.level === "native" ? " is-native" : ""}`}
          >
            {lang.level}
          </em>
        </p>
      ))}
    </div>
  );
}
