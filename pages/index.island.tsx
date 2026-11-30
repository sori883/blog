import { SiteMenu } from "../src/site-menu";

export default function Home() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title">
        sori883.dev
      </h1>
      <div className="hero-scene">
        <div className="hero-stage">
          <img
            className="hero-artwork"
            src="/fox-chibi.png"
            alt="大きなしっぽを抱えて目を閉じた、丸いオレンジ色のキツネのイラスト"
            width="1254"
            height="1254"
            fetchPriority="high"
          />
        </div>
      </div>
      <SiteMenu current="home" />
    </section>
  );
}
