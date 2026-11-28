import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { approach, caseStudies, profile, publicProfiles, resume, type CaseStudy } from "../src/content.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "dist");

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

function renderPage(title: string, description: string, body: string) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#f7f7f0">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header wrap">
    <a class="wordmark" href="/" aria-label="${profile.name} home"><span class="brand-mark" aria-hidden="true">ZN</span>${profile.name}</a>
    <nav aria-label="Main navigation">
      <a href="/#work">Work</a>
      <a href="/#approach">Approach</a>
      <a href="/resume/">Résumé</a>
      <a class="nav-contact" href="/#contact">Contact</a>
    </nav>
  </header>
  ${body}
  <footer class="site-footer wrap">
    <span>${profile.name} · ${profile.location}</span>
  </footer>
</body>
</html>
`;
}

function renderFlow(study: CaseStudy) {
  const steps = study.panel.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  return `<div class="work-visual work-visual--${study.slug}">
    <span class="visual-label">${escapeHtml(study.panel.label)}</span>
    <ol class="flow-steps">${steps}</ol>
  </div>`;
}

function renderHome() {
  const work = caseStudies.map((study) => `<article>
    <a class="work-card" href="/work/${study.slug}/">
      ${renderFlow(study)}
      <div class="work-copy">
        <p class="eyebrow">${escapeHtml(study.company)}</p>
        <h3>${escapeHtml(study.title)}</h3>
        <p>${escapeHtml(study.description)}</p>
        <span class="text-action">Read case study <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  </article>`).join("\n");
  const skills = profile.stack.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("");
  const profileLinks = publicProfiles.map(({ label, url }) => `<a class="button button-accent" href="${escapeHtml(url)}">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`).join("\n");
  const stages = approach.map((stage) => `<li>
    <h3>${escapeHtml(stage.name)}</h3>
    <p>${escapeHtml(stage.description)}</p>
  </li>`).join("\n");

  return renderPage(`${profile.name} | ${profile.title}`, profile.summary, `<main id="main">
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow hero-role">${profile.title}</p>
        <h1 id="hero-title">I build web products.<em>From scope to launch.</em></h1>
        <p class="hero-summary">${profile.summary}</p>
        <div class="actions">
          <a class="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          <a class="button button-secondary" href="/resume/">View résumé <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <aside class="hero-panel" aria-labelledby="stack-title">
        <div class="hero-art" aria-hidden="true">
          <div class="orb orb-one"></div>
          <div class="orb orb-two"></div>
          <div class="orb orb-three"></div>
          <div class="orb orb-four"></div>
          <div class="orbit-band"></div>
        </div>
        <div class="hero-stack">
          <h2 id="stack-title">Core stack</h2>
          <ul>${skills}</ul>
        </div>
      </aside>
    </section>

    <section class="work-section wrap" id="work" aria-labelledby="work-title">
      <div class="section-heading">
        <h2 id="work-title">Selected work</h2>
        <p>Production work across booking, integrations, and cloud delivery.</p>
      </div>
      <div class="work-grid">${work}</div>
    </section>

    <section class="approach-section wrap" id="approach" aria-labelledby="approach-title">
      <div class="section-heading approach-heading">
        <h2 id="approach-title">How I lead delivery</h2>
        <p>I work across the project lifecycle, from the first requirements to the handoff.</p>
      </div>
      <ol class="approach-list">${stages}</ol>
    </section>

    <section class="contact-section wrap" id="contact" aria-labelledby="contact-title">
      <div class="contact-panel">
        <h2 id="contact-title">Let’s talk about what you’re shipping.</h2>
        <p>I’m based in Pakistan and open to remote senior engineering and technical lead roles, as well as software delivery projects.</p>
        <div class="actions">
          ${profileLinks}
          <a class="button ${profileLinks ? "button-subtle" : "button-accent"}" href="/resume/">View résumé <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  </main>`);
}

function renderCaseStudy(study: CaseStudy) {
  const sections = study.sections.map((section) => `<section>
    <h2>${escapeHtml(section.heading)}</h2>
    <p>${escapeHtml(section.body)}</p>
  </section>`).join("\n");
  const stack = study.stack.map((tool) => `<li>${escapeHtml(tool)}</li>`).join("");
  const related = caseStudies.find((item) => item.slug !== study.slug);

  return renderPage(`${study.company} | ${profile.name}`, study.description, `<main class="article-page wrap" id="main">
    <a class="back-link" href="/#work"><span aria-hidden="true">←</span> Selected work</a>
    <header class="article-header">
      <p class="eyebrow">${escapeHtml(study.company)} · Case study</p>
      <h1>${escapeHtml(study.title)}</h1>
      <p>${escapeHtml(study.description)}</p>
    </header>
    <div class="case-layout">
      <div class="case-content prose">${sections}</div>
      <aside class="case-meta" aria-label="Case study details">
        ${renderFlow(study)}
        <dl>
          <dt>Role</dt>
          <dd>${escapeHtml(study.role)}</dd>
          <dt>Technologies</dt>
          <dd><ul class="tag-list">${stack}</ul></dd>
        </dl>
      </aside>
    </div>
    ${related ? `<a class="related-work" href="/work/${related.slug}/">
      <span class="eyebrow">Also in selected work</span>
      <span>${escapeHtml(related.company)} <span aria-hidden="true">↗</span></span>
    </a>` : ""}
  </main>`);
}

function renderResume() {
  const experience = resume.experience.map((job) => `<article class="resume-item">
    <h3>${escapeHtml(job.company)}</h3>
    <p class="resume-role">${escapeHtml(job.title)}</p>
    <ul>${job.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>
  </article>`).join("\n");
  const skills = resume.skills.map((item) => `<dt>${escapeHtml(item.group)}</dt><dd>${escapeHtml(item.tools)}</dd>`).join("");
  return renderPage(`Résumé | ${profile.name}`, profile.summary, `<main id="main" class="article-page resume-page wrap">
    <a class="back-link" href="/"><span aria-hidden="true">←</span> Portfolio</a>
    <header class="article-header resume-header">
      <div>
        <p class="eyebrow">Résumé</p>
        <h1>${profile.name}</h1>
        <p>${profile.title} · ${profile.location}</p>
      </div>
      <button class="button button-primary print-button" type="button" data-print hidden>Print or save PDF</button>
    </header>
    <p class="resume-summary">${profile.summary}</p>
    <div class="resume-layout">
      <section aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        ${experience}
      </section>
      <div class="resume-sidebar">
        <section aria-labelledby="skills-title">
          <h2 id="skills-title">Technical skills</h2>
          <dl>${skills}</dl>
        </section>
        <section aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <p><strong>${resume.education.degree}</strong><br>${resume.education.school}<br>${resume.education.years}</p>
        </section>
      </div>
    </div>
    <script src="/print.js" defer></script>
  </main>`);
}

async function writePage(route: string, html: string) {
  const file = join(output, route);
  const rootPrefix = "../".repeat(route.split("/").length - 1);
  // Use the exported files as link targets so the site also works when opened offline.
  const portableHtml = html.replace(/\b(href|src)="\/(?!\/)([^"]*)"/g, (_, attribute, link: string) => {
    const [path, fragment] = link.split("#", 2);
    const target = !path || path.endsWith("/") ? `${path}index.html` : path;
    return `${attribute}="${rootPrefix}${target}${fragment ? `#${fragment}` : ""}"`;
  });
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, portableHtml, "utf8");
}

await mkdir(output, { recursive: true });
await cp(join(root, "public"), output, { recursive: true });
await writePage("index.html", renderHome());
for (const study of caseStudies) {
  await writePage(`work/${study.slug}/index.html`, renderCaseStudy(study));
}
await writePage("resume/index.html", renderResume());
await writePage("404.html", renderPage(`Page unavailable | ${profile.name}`, "Return to the portfolio homepage.", `<main class="article-page wrap" id="main">
  <header class="article-header">
    <h1>Page unavailable</h1>
    <p><a class="text-action" href="/">Back to the portfolio</a></p>
  </header>
</main>`));
console.log("Built the portfolio in dist/.");
