import "../src/style.css";

const gaId = "G-6M0STNVBYY";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        本文へ移動
      </a>
      <main id="main-content" className="site-main">
        {children}
      </main>
      {import.meta.env.PROD ? (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${gaId}");`,
            }}
          />
        </>
      ) : null}
    </div>
  );
}
