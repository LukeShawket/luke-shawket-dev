import { Metadata } from "next";
import { LINK, TextLink } from "@/app/ui/text-link";
import { getAboutWebsitePost } from "@/app/lib/posts";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: "Learn more about Luke Shawket, background, technical skills, and experience.",
};

export default async function About() {
  const aboutPost = await getAboutWebsitePost();

  const experience = [
    {
      role: "Business Systems Analyst",
      period: "Current",
      description: "Analyzing business workflows, building data processing tools, and optimizing enterprise system architectures.",
      tags: ["Systems Analysis", "Python", "Data Automation"],
    },
    {
      role: "Data Analyst",
      period: "Prior",
      description: "Cleaned, transformed, and visualized large dataset pipelines to support business decision-making and operational insight.",
      tags: ["SQL", "Pandas", "ETL"],
    },
    {
      role: "Game Developer",
      period: "Prior",
      description: "Contributed to indie mobile game projects, implementing gameplay features and resolving bug backlogs in C#.",
      tags: ["Unity 3D", "C#", "Mobile Dev"],
    },
  ];

  const facts = [
    { label: "Location", value: "Grand Rapids, MI" },
    { label: "Education", value: "B.S. Public Administration" },
    { label: "OS / Environment", value: "Linux / Windows Dual-Boot" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-2 pt-10 pb-20 sm:px-6 sm:pt-16 xl:pt-24">
      <h1 className="text-3xl font-semibold tracking-tight">About me</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        Hi! I&apos;m Luke Shawket, a Uyghur based in the US. By day, I work as a Business Systems Analyst,
        spending most of my time working with data, ERP systems, and user workflows.
        Outside of my day job, I&apos;m still usually surrounded by code, building personal programming projects,
        tinkering with data and coding for fun.
      </p>

      <section className="mt-16 grid gap-10 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <h2 className="text-xl font-semibold">Work</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-ink/80">
            <p>
              I specialize in enterprise system support and optimization, primarily working with ERP platforms to resolve user issues, querying messy databases, building reports, streamlining business workflows, and training teams on best practices.
            </p>
            <p>
              Outside of work, I love experimenting with new tools and tech, building software and games, and exploring machine learning and web development.
            </p>
          </div>
        </div>
        <dl className="space-y-5 sm:pt-1">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-ink/70">{fact.label}</dt>
              <dd className="mt-0.5">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16">
        <h2 className="text-xl font-semibold">Experience</h2>
        <div className="mt-6 space-y-8">
          {experience.map((item) => (
            <div key={item.role}>
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="text-lg font-medium">{item.role}</h3>
                <span className="shrink-0 text-sm text-ink/70">{item.period}</span>
              </div>
              <p className="mt-1 leading-relaxed text-ink/80">{item.description}</p>
              <p className="mt-1.5 text-sm text-ink/70">{item.tags.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 sm:grid-cols-2">
        {aboutPost && (
          <div>
            <h2 className="text-lg font-medium">
              <TextLink href={`/blogs/${aboutPost.slug}`}>{aboutPost.title}</TextLink>
            </h2>
            <p className="mt-2 leading-relaxed text-ink/80">
              {aboutPost.snippet || "Read the write-up on how, why, and when this site was built."}
            </p>
          </div>
        )}
        <div>
          <h2 className="text-lg font-medium">
            <TextLink href="/Luke%20Shawket.pdf">Resume (PDF)</TextLink>
          </h2>
          <p className="mt-2 leading-relaxed text-ink/80">
            My full professional background, skill set, and work experience.
          </p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-xl font-semibold">Let&apos;s connect</h2>
        <p className="mt-4 leading-relaxed text-ink/80">
          Interested in discussing systems, data automation, or game development projects?{" "}
          <a href="mailto:lukeshawket@outlook.com" className={LINK}>Send me an email</a>.
        </p>
      </section>
    </div>
  );
}
