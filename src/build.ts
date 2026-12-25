import css from './site.css' with { type: 'text' };
import { projects } from './projects';

const home = 'https://rcanoff.dev/';
const author = 'Roberto Canoff';
const github = 'https://github.com/rcanoff';
const linkedin = 'https://www.linkedin.com/in/rcanoff/';
const title = `Open-source projects by ${author} | rcanoff.dev`;
const description = 'Explore ABridge, a local MCP server for Apple apps, and tailcat-rust, encrypted peer-to-peer networking libraries for Rust, Swift, Node.js and Bun.';
const escape = Bun.escapeHTML;

function link(url: string, label: string) {
  return `<a href="${escape(url)}" target="_blank" rel="noopener">${escape(label)}</a>`;
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: title,
  url: home,
  author: { '@type': 'Person', name: author, sameAs: [github, linkedin] },
  hasPart: projects.map(project => ({
    '@type': 'SoftwareSourceCode',
    name: project.name,
    description: project.description,
    url: project.site,
    codeRepository: project.repository,
  })),
};

const cards = projects.map(project => `
    <article style="--ink: ${project.accent}">
      <figure aria-hidden="true">
        <svg class="diagram" viewBox="0 0 400 180">${project.diagram}</svg>
      </figure>
      <small>${escape(project.stack.join(' / '))}</small>
      <h2>${escape(project.name)}</h2>
      <p>${escape(project.description)}</p>
      <nav aria-label="${escape(project.name)}">
        ${link(project.site, project.linkLabel)}
        ${link(project.repository, 'GitHub')}
      </nav>
    </article>`).join('');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="author" content="${author}">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#101517">
  <link rel="canonical" href="${home}">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${home}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${home}social.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>
  <style>${css}</style>
</head>
<body>
<main>
  <header>
    <h1>rcanoff<span>.dev</span></h1>
    <div class="summary">
      <small>OPEN SOURCE / ${String(projects.length).padStart(2, '0')} PROJECTS</small>
      <input id="pause" type="checkbox" aria-label="Pause animations" title="Pause or resume animations">
    </div>
  </header>
  <section aria-label="Open source projects">${cards}
  </section>
  <footer>
    <strong>${author}</strong>
    <nav aria-label="Profiles and source">
      ${link(github, 'GitHub')}
      ${link(linkedin, 'LinkedIn')}
      ${link(`${github}/rcanoff.dev`, 'View source')}
    </nav>
  </footer>
</main>
</body>
</html>`;

const llms = `# rcanoff.dev

> Open-source software by [${author}](${github}).

${projects.map(project => `## ${project.name}

- [${project.linkLabel}](${project.site}): ${project.description}
- [Source](${project.repository}): ${project.stack.join(', ')}`).join('\n\n')}
`;

const files = {
  'index.html': html,
  '404.html': '<!doctype html><html lang="en"><title>Not found | rcanoff.dev</title><meta name="viewport" content="width=device-width"><h1>Page not found</h1><a href="/">Back to projects</a></html>',
  'llms.txt': llms,
  'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${home}sitemap.xml\n`,
  'sitemap.xml': `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${home}</loc></url></urlset>\n`,
  'icon.svg': Bun.file('src/icon.svg'),
  'social.png': Bun.file('src/social.png'),
};

await Promise.all(Object.entries(files).map(([name, data]) => Bun.write(`dist/${name}`, data)));

if (Bun.argv.includes('--serve')) {
  const server = Bun.serve({
    hostname: '127.0.0.1',
    port: Number(Bun.env.PORT ?? 3000),
    fetch(request) {
      const path = new URL(request.url).pathname;
      const file = path === '/' ? 'index.html' : path.slice(1);
      if (!Object.hasOwn(files, file)) return new Response(Bun.file('dist/404.html'), { status: 404 });
      return new Response(Bun.file(`dist/${file}`));
    },
  });
  console.log(`Preview: ${server.url}`);
}
