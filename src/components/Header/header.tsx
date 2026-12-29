import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const pages: { to: string; label: string }[] = [
    { to: "/", label: "Home" },
    { to: "/case-studies", label: "Case Studies" },
    { to: "/video", label: "Portfolio Film" },
    { to: "/get-in-touch", label: "Get in Touch" },
  ];

  return (
    <header
      style={{
        backgroundColor: "var(--block)",
        marginInline: "10%",
        borderRadius: "0 0 1rem 1rem",
        fontFamily: "var(--font-plex-mono)",
      }}
    >
      <nav className="portfolio-nav" aria-label="Main navigation">
        {pages.map((page) => (
          <Link
            key={page.label}
            aria-current={pathname === page.to ? "page" : undefined}
            className={pathname === page.to ? "selected" : undefined}
            href={page.to}
          >
            {page.label}
          </Link>
        ))}
        <a
          href="https://github.com/TAMOTO24"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/icons/github.png"
            className="iconLight"
            alt="GitHub"
            width={50}
            height={50}
          />
        </a>
      </nav>
    </header>
  );
}
