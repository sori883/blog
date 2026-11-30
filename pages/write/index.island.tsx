import entries from "virtual:writes";

import { formatUpdated } from "../../src/date";
import { SiteMenu } from "../../src/site-menu";

export default function WriteIndex() {
  return (
    <div className="write-page">
      <h1 className="page-title">
        Write<span className="coral-dot">.</span>
      </h1>
      <SiteMenu current="write" />
      {entries.length ? (
        <ul className="write-list">
          {entries.map((entry) => (
            <li key={entry.slug}>
              <a href={`/write/${entry.slug}`}>
                <time dateTime={entry.updated}>{formatUpdated(entry.updated)}</time>
                <h2>{entry.title}</h2>
                {entry.description ? <p>{entry.description}</p> : null}
                <span className="write-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="write-empty">まだ文章はありません。</p>
      )}
    </div>
  );
}
