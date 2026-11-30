import { SiteMenu } from "../src/site-menu";

export default function NotFound() {
  return (
    <div className="write-page">
      <h1 className="page-title">
        404<span className="coral-dot">.</span>
      </h1>
      <SiteMenu current="home" />
      <p className="write-empty">ページが見つかりません。</p>
    </div>
  );
}
