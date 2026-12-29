import type { Metadata } from "next";
import Image from "next/image";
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
    <div className="mx-auto max-w-2xl px-2 pt-10 pb-20 sm:pt-16">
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
                "https://www.youtube.com/@lukeshawket",
              ],
            },
          ],
        }}
      />

      <section className="space-y-4 text-lg leading-relaxed">
        <div className="flex items-center gap-5">
          <Image src="/wolf.png" alt="" width={80} height={80} unoptimized loading="eager" className="size-20 shrink-0 rounded-full" />
          <h1 className="text-3xl font-semibold tracking-tight">Luke Shawket</h1>
        </div>
        <p>Welcome to my website! This is where I write and share my projects.</p>
        <p>
          I&apos;m a data professional with an interest in data, machine learning and general
          programming, and I like making small video games. You can read more{" "}
          <TextLink href="/about">about me</TextLink>.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="text-xl font-semibold">Things you can use</h2>

        <ul className="mt-6 space-y-8">
          {products.map(({ name, icon, tagline, description, facts, primary }) => (
            <li key={name} className="flex items-start gap-5">
              <Image src={icon} alt="" width={64} height={64} className="size-16 shrink-0 rounded-[22%]" />
              <div className="min-w-0">
                <h3 className="font-medium">{name}</h3>
                <p className="text-ink/70">{tagline}</p>
                <p className="mt-3 leading-relaxed text-ink/80">{description}</p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  <TextLink href={primary.href} className={`font-medium ${LINK}`}>{primary.label}</TextLink>
                  <TextLink href="/products">More about {name}</TextLink>
                </p>
                <p className="mt-3 text-sm text-ink/70">{facts}</p>
              </div>
            </li>
          ))}
        </ul>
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
