import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

const routes = [
  {
    path: '/about',
    title: 'About The CentreStage Company | Reputation, Story & Influence',
    description: 'Discover The CentreStage Company, an African strategy, reputation and storytelling company helping important work become seen, understood and influential.'
  },
  {
    path: '/our-work',
    title: 'Reputation, Executive Positioning & Storytelling | The CentreStage',
    description: "Explore The CentreStage Company's work across reputation, executive presence, storytelling, thought leadership and high impact experiences."
  },
  {
    path: '/ecosystem',
    title: 'The CentreStage Ecosystem | Company, Foundation & Programmes',
    description: 'Explore The CentreStage ecosystem spanning reputation, leadership, social impact, youth development, human distinction and convening.'
  },
  {
    path: '/contact',
    title: 'Contact The CentreStage Company | Start a Conversation',
    description: 'Talk to The CentreStage about reputation, positioning, storytelling, thought leadership, executive presence, partnerships and programmes.'
  },
  {
    path: '/toolkit',
    canonicalPath: '/toolkit',
    title: 'Make Your Work Impossible to Ignore | Naomi Osemedua',
    description: 'Recognise your contributions, document evidence and communicate your value. A practical PDF guide and workbook by Naomi Osemedua, with five bonus PDFs. Preorder ₦9,900. Access 5 December 2026.',
    ogTitle: 'Make Your Work Impossible to Ignore',
    ogDescription: 'Turn overlooked contributions into language and evidence you can use. PDF guide, workbook and five bonuses by Naomi Osemedua.',
    ogImage: 'https://thecentrestagehq.com/toolkit/toolkit-bundle-hero.jpg'
  },
  {
    path: '/make-your-work-impossible-to-ignore',
    canonicalPath: '/toolkit',
    title: 'Make Your Work Impossible to Ignore | Naomi Osemedua',
    description: 'Recognise your contributions, document evidence and communicate your value. A practical PDF guide and workbook by Naomi Osemedua, with five bonus PDFs. Preorder ₦9,900. Access 5 December 2026.',
    ogTitle: 'Make Your Work Impossible to Ignore',
    ogDescription: 'Turn overlooked contributions into language and evidence you can use. PDF guide, workbook and five bonuses by Naomi Osemedua.',
    ogImage: 'https://thecentrestagehq.com/toolkit/toolkit-bundle-hero.jpg'
  }
];

function generateRoutes() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('dist/index.html not found! Run vite build first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

  for (const route of routes) {
    const canonicalUrl = `https://thecentrestagehq.com${route.canonicalPath || route.path}`;
    const ogTitle = route.ogTitle || route.title;
    const ogDescription = route.ogDescription || route.description;
    
    let routeHtml = baseHtml;

    // 1. Title tag
    routeHtml = routeHtml.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`);

    // 2. Meta description
    routeHtml = routeHtml.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
      `<meta name="description" content="${route.description}" />`
    );

    // 3. Canonical link
    routeHtml = routeHtml.replace(
      /<link\s+rel="canonical"\s+(?:id="[^"]*"\s+)?href=".*?"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );

    // 4. OpenGraph tags
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:title" content="${ogTitle}" />`
    );
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:description" content="${ogDescription}" />`
    );
    if (route.ogImage) {
      routeHtml = routeHtml.replace(
        /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i,
        `<meta property="og:image" content="${route.ogImage}" />`
      );
    }

    // 5. Twitter tags
    routeHtml = routeHtml.replace(
      /<meta\s+name="twitter:url"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:url" content="${canonicalUrl}" />`
    );
    routeHtml = routeHtml.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${ogTitle}" />`
    );
    routeHtml = routeHtml.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${ogDescription}" />`
    );
    if (route.ogImage) {
      routeHtml = routeHtml.replace(
        /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i,
        `<meta name="twitter:image" content="${route.ogImage}" />`
      );
    }

    const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }

    fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
    console.log(`✓ Generated static pre-rendered route with self-canonical tag: ${route.path} -> ${canonicalUrl}`);
  }

  console.log('✓ All routes generated with self-referencing canonical URLs.');
}

generateRoutes();
