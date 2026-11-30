import { formatUpdated } from "../../src/date";
import { SiteMenu } from "../../src/site-menu";
import type { Props } from "./[slug].server";

export default function WritePage({ entry }: Props) {
  return (
    <div className="write-page">
      <SiteMenu current="write" />
      <article className="write-document">
        <h1>{entry.title}</h1>
        <p className="write-updated">
          <time dateTime={entry.updated}>{formatUpdated(entry.updated)}</time>
        </p>
        <div className="write-prose" dangerouslySetInnerHTML={{ __html: entry.html }} />
      </article>
      <a className="write-back" href="/write">
        ← WRITEの一覧へ
      </a>
    </div>
  );
}
