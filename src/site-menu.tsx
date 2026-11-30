const items = [
  ["home", "/", "HOME"],
  ["about", "/about", "ABOUT"],
  ["write", "/write", "WRITE"],
] as const;

export function SiteMenu({ current }: { current: (typeof items)[number][0] }) {
  return (
    <nav className="page-menu" aria-label="ページメニュー">
      {items.map(([key, href, label]) => (
        <a href={href} aria-current={current === key ? "page" : undefined} key={key}>
          {label}
        </a>
      ))}
    </nav>
  );
}
