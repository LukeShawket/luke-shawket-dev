import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLatestPosts } from "@/app/lib/posts";
import { getLatestProjects } from "@/app/lib/projects";
import { getProducts } from "@/app/lib/products";
import { LINK, TextLink } from "@/app/ui/text-link";
import { JsonLd } from "@/app/ui/json-ld";
import { SITE_URL } from "@/app/lib/site";
import Subscribe from "@/app/ui/subscribe";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const dynamic = "force-dynamic";

/** A quiet list row: a title with a small note beside it, and a line of text below. */
function Row({ href, title, note, text }: { href: string; title: string; note: string; text: string }) {
  return (
    <li>
      <TextLink href={href} className="group block py-3">
        <span className="flex items-baseline justify-between gap-6">
          <span className="font-medium underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink/40">
            {title}
          </span>
          <span className="shrink-0 text-sm text-ink/70">{note}</span>
        </span>
        {text && <span className="mt-0.5 line-clamp-2 block text-ink/70">{text}</span>}
      </TextLink>
    </li>
  );
}

export default async function Home() {
  const [posts, projects, products] = await Promise.all([
    getLatestPosts(3),
    getLatestProjects(10),
    getProducts(),
  ]);
  // Repositories of products are already shown above
  const repos = projects.filter((project) => !products.some((product) => product.name === project.title)).slice(0, 3);

  return (
    <div className="mx-auto max-w-2xl px-2 pt-10 pb-20 sm:pt-16 xl:pt-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Luke Shawket",
              alternateName: "lukeshawket.com",
              url: `${SITE_URL}/`,
              publisher: { "@id": `${SITE_URL}/#luke` },
            },
            {
              "@type": "Person",
              "@id": `${SITE_URL}/#luke`,
              name: "Luke Shawket",
              url: `${SITE_URL}/`,
              jobTitle: "Business Systems Analyst",
              sameAs: [
                "https://github.com/LukeShawket",
                "https://www.linkedin.com/in/lukeshawket",
                "https://pixelluke.itch.io/",
              ],
            },
          ],
        }}
      />

      <section className="space-y-4 text-lg leading-relaxed">
        <h1 className="text-3xl font-semibold tracking-tight">Luke Shawket</h1>
        <p>Welcome to my website! This is where I write and share my projects.</p>
        <p>
          I&apos;m a data professional with an interest in data, machine learning and general
          programming, and I like making small video games. You can read more{" "}
          <TextLink href="/about">about me</TextLink>.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="text-xl font-semibold">Things you can use</h2>

        <ul className="mt-5 space-y-8">
          {products.map(({ name, description, primary, links, image }) => (
            <li key={name} className={`flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8 ${image ? "lg:-mr-32" : ""}`}>
              <div className="min-w-0 flex-1">
                <h3 className="font-medium">{name}</h3>
                <p className="mt-0.5 leading-relaxed text-ink/70">{description}</p>
                <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                  <TextLink href={primary.href} className={`font-medium ${LINK}`}>{primary.label}</TextLink>
                  <TextLink href={links[0].href}>{links[0].label}</TextLink>
                </p>
              </div>
              {/* Zoomed in on the query and its results, because the whole window is too small to read here */}
              {image && (
                <Link
                  href="/products"
                  aria-label={`See more of ${name}`}
                  className="relative block aspect-[4/3] shrink-0 overflow-hidden rounded-lg ring-1 ring-ink/10 sm:mt-1.5 sm:w-72 lg:w-96"
                >
                  {(["light", "dark"] as const).map((theme) => (
                    <Image
                      key={theme}
                      src={image[theme]}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="683px"
                      className={`absolute top-[-20.2%] left-[-42.4%] h-auto w-[177.8%] max-w-none ${theme === "light" ? "dark:hidden" : "hidden dark:block"}`}
                    />
                  ))}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6"><TextLink href="/products">All products</TextLink></p>
      </section>

      <section className="mt-20">
        <h2 className="text-xl font-semibold">Recent posts</h2>
        {posts.length === 0 && <p className="mt-3 text-ink/70">No articles to show right now.</p>}
        <ul className="mt-3">
          {posts.map((post) => (
            <Row key={post.slug} href={`/blogs/${post.slug}`} title={post.title} note={post.date} text={post.snippet} />
          ))}
        </ul>
        <p className="mt-3"><TextLink href="/blogs">All posts</TextLink></p>
      </section>

      <section className="mt-20">
        <h2 className="text-xl font-semibold">Code</h2>
        {repos.length === 0 && <p className="mt-3 text-ink/70">No repositories to show right now.</p>}
        <ul className="mt-3">
          {repos.map((repo) => (
            <Row key={repo.slug} href={repo.url} title={repo.title} note={repo.language} text={repo.description} />
          ))}
        </ul>
        <p className="mt-3"><TextLink href="https://github.com/LukeShawket">More on GitHub</TextLink></p>
      </section>

      <div className="mt-16">
        <Subscribe />
      </div>
    </div>
  );
}
