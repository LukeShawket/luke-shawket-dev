export interface ProductLink {
  label: string;
  href: string;
}

export interface Product {
  name: string;
  icon: string; // square, at least 128px
  tagline: string;
  description: string;
  facts: string; // what someone needs to know before getting it
  primary: ProductLink;
  links: ProductLink[];
  image?: { light: string; dark: string; alt: string; width: number; height: number };
}

const RETLIK_REPO = "https://github.com/LukeShawket/retlik";

/** The installer of the newest Retlik release, or its download page if GitHub doesn't answer. */
async function getRetlikDownload(): Promise<{ href: string; version: string }> {
  const fallback = { href: `${RETLIK_REPO}/releases/latest`, version: "" };
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github.v3+json" };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch("https://api.github.com/repos/LukeShawket/retlik/releases/latest", {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return fallback;
    const release = await res.json();
    const installer = release.assets?.find((asset: { name: string }) => asset.name.endsWith(".exe"));
    if (!installer) return fallback;
    return {
      href: installer.browser_download_url,
      version: String(release.tag_name).replace(/^v/, ""),
    };
  } catch (error) {
    console.error("Error fetching the Retlik release:", error);
    return fallback;
  }
}

/** Finished things that people can use, the most important one first. */
export async function getProducts(): Promise<Product[]> {
  const retlik = await getRetlikDownload();

  return [
    {
      name: "Retlik",
      icon: "/products/retlik-icon.png",
      tagline: "Query your files like a database.",
      description:
        "A free desktop app for working with data. Open CSV, Excel, JSON and Parquet files as tables, clean them with 14 built-in tools, query them with SQL and connect to your live databases. No coding needed, and you can add your own tools as plugins.",
      facts: `${retlik.version ? `Version ${retlik.version} for` : "For"} 64-bit Windows 10 and 11. Free and open source.`,
      primary: { label: "Download for Windows", href: retlik.href },
      links: [
        { label: "Retlik website", href: "https://lukeshawket.github.io/retlik-site/" },
        { label: "Source code", href: RETLIK_REPO },
        { label: "Why I built it", href: "/blogs/easy-prep-python-data-automation" },
        { label: "Release post", href: "/blogs/retlik-first-release" },
      ],
      image: {
        light: "/products/retlik-light.png",
        dark: "/products/retlik-dark.png",
        alt: "The SQL editor of Retlik, joining two tables",
        width: 1280,
        height: 800,
      },
    },
    {
      name: "Leap Lad",
      icon: "/products/leap-lad-icon.png",
      tagline: "A game you can play right in your browser.",
      description: "One of the games I made, playable on itch.io. Nothing to install.",
      facts: "Runs in the browser. Free.",
      primary: { label: "Play Leap Lad", href: "https://pixelluke.itch.io/leap-lad-html" },
      links: [{ label: "More of my games", href: "https://pixelluke.itch.io/" }],
    },
  ];
}
