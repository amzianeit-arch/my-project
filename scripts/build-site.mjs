import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPANY, AREAS_GROUPS, ALL_AREAS, SERVICES, PROJECTS, REVIEWS } from './company-data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

const esc = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const ICO_DIAG = `<span aria-hidden="true" class="btn__ico"><svg fill="none" viewBox="0 0 14 14"><path d="M2 12 12 2M5 2h7v7" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"></path></svg></span>`;
const ICO_RIGHT = `<svg aria-hidden="true" fill="none" viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"></path></svg>`;

function relPrefix(depth) {
  if (depth === 0) return './';
  return '../'.repeat(depth);
}

function carouselNav() {
  return `<div aria-label="Scroll the cards" class="cnav" role="group">
<button aria-label="Previous" class="cbtn" data-dir="prev" type="button"><svg aria-hidden="true" fill="none" viewBox="0 0 16 16"><path d="M10 2.5 4.5 8 10 13.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"></path></svg></button>
<button aria-label="Next" class="cbtn" data-dir="next" type="button"><svg aria-hidden="true" fill="none" viewBox="0 0 16 16"><path d="M6 2.5 11.5 8 6 13.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"></path></svg></button>
</div>`;
}

function renderBtn(label, href, variant = 'btn--primary', extraAttrs = '') {
  return `<a class="btn ${variant}" href="${href}"${extraAttrs ? ' ' + extraAttrs : ''}><span>${esc(label)}</span>${ICO_DIAG}</a>`;
}

function renderProjectCard(proj, R, includeDataTags = false) {
  const tagsAttr = includeDataTags ? ` data-tags="${esc(proj.tags.join(' '))}"` : '';
  const chips = proj.tagLabels.map((t) => `<span>${esc(t)}</span>`).join('');
  return `<a class="proj"${tagsAttr} href="${R}our-projects/${proj.slug}/">
<div class="proj__ba">
<figure><figcaption>Before</figcaption><img alt="${esc(proj.beforeAlt)}" decoding="async" height="1045" loading="lazy" src="${R}assets/img/${proj.beforeImg}" width="1400"/></figure>
<figure><figcaption>After</figcaption><img alt="${esc(proj.afterAlt)}" decoding="async" height="1045" loading="lazy" src="${R}assets/img/${proj.afterImg}" width="1400"/></figure>
</div>
<div class="proj__body">
<div class="proj__tags">${chips}</div>
<h3>${esc(proj.title)}</h3>
<p>${esc(proj.shortDesc)}</p>
<span class="tlink">See the build ${ICO_RIGHT}</span>
</div>
</a>`;
}

function renderReviewCard(rev) {
  const cls = rev.isLong ? 'rev rev--long' : 'rev';
  const paras = rev.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n');
  return `<article class="${cls}">
<h3>${esc(rev.title)}</h3>
<blockquote>
${paras}
</blockquote>
<cite>${esc(rev.author)}</cite>
</article>`;
}

function renderEnquiryForm(pageId, heading = 'Tell us about your project', preselectedService = '') {
  const options = [
    'Building construction',
    'Civil engineering',
    'Structural works & alterations',
    'Infrastructure, earthworks & VRD',
    'Building renovation & rehabilitation',
    'Turnkey project management',
    'Something else'
  ];
  const optsHtml = [
    `<option ${preselectedService ? '' : 'selected="" '}value="">Choose one</option>`,
    ...options.map((o) => `<option ${preselectedService === o ? 'selected="" ' : ''}value="${esc(o)}">${esc(o)}</option>`)
  ].join('\n');

  return `<section class="section" id="enquiry" style="padding-top:0">
<div class="wrap">
<div class="form-panel rv">
<p class="eyebrow">Send us a few details</p>
<h2 class="h-md" style="margin-bottom:28px">${esc(heading)}</h2>
<form action="#enquiry" class="form" data-dcc-form="" enctype="multipart/form-data" method="post" novalidate="">
<input type="hidden" name="action" value="btp_form"/>
<input type="hidden" name="dcc_page" value="${esc(pageId)}"/>
<div class="dcc-hp" aria-hidden="true"><label>Leave this empty<input name="dcc_hpv" tabindex="-1" autocomplete="off"/></label></div>
<div class="dcc-msg" role="status" aria-live="polite" hidden=""></div>
<div class="field">
<label for="f-name">Your name or company</label>
<input autocomplete="name" id="f-name" name="name" required="" type="text"/>
</div>
<div class="field">
<label for="f-phone">Phone number</label>
<input autocomplete="tel" id="f-phone" name="phone" required="" type="tel"/>
</div>
<div class="field">
<label for="f-email">Email</label>
<input autocomplete="email" id="f-email" name="email" required="" type="email"/>
</div>
<div class="field">
<label for="f-where">Where is the site? (city or postcode)</label>
<input autocomplete="postal-code" id="f-where" name="location" required="" type="text"/>
</div>
<div class="field">
<label for="f-project">What’s the project?</label>
<select id="f-project" name="project" required="">
${optsHtml}
</select>
</div>
<div class="field">
<label for="f-when">Target start window</label>
<select id="f-when" name="timing">
<option value="">Choose one</option>
<option>As soon as possible</option>
<option>In the next 3 months</option>
<option>In 3 to 6 months</option>
<option>Feasibility / budgeting stage</option>
</select>
</div>
<div class="field field--full">
<label for="f-about">Tell us a bit about the scope</label>
<textarea id="f-about" name="message"></textarea>
</div>
<div class="field field--full">
<label for="f-files">Got drawings, BOQs or site photos? Attach them here</label>
<input accept="image/*,.pdf" id="f-files" multiple="" name="files[]" type="file"/>
</div>
<div class="form__foot">
<button class="btn btn--primary" type="submit"><span>Send it over</span>${ICO_DIAG}</button>
<p class="form__note">We’ll get back to you within one working day. Prefer a direct discussion? Call <a href="${COMPANY.phoneHref}" style="color:inherit">${esc(COMPANY.phoneDisplay)}</a>.</p>
</div>
</form>
</div>
</div>
</section>`;
}

function renderReadyStrip(R) {
  return `<section class="ready">
<div class="wrap">
<div class="ready__panel rv">
<div>
<h2>Got a project in mind?</h2>
<p>Give us a ring to discuss your plans, or send over a few technical details and we’ll arrange a free site visit. Straightforward engineering advice and a clear written quotation.</p>
</div>
<div class="btn-row">
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--primary')}
${renderBtn('Get a free quote', `${R}contact/`, 'btn--ghost')}
${renderBtn('WhatsApp us', COMPANY.whatsappHref, 'btn--ghost', 'rel="noopener"')}
</div>
</div>
</div>
</section>`;
}

function renderPageHero({ R, img, imgAlt, crumbs, title, sub, showButtons = true }) {
  const crumbsHtml = crumbs
    .map((c, idx) =>
      idx === crumbs.length - 1
        ? `<li aria-current="page">${esc(c.label)}</li>`
        : `<li><a href="${c.href}">${esc(c.label)}</a></li>`
    )
    .join('\n');

  const btns = showButtons
    ? `<div class="btn-row" style="margin-top:28px">
${renderBtn('Book a free site visit', `${R}contact/`, 'btn--light')}
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--onDark')}
</div>`
    : '';

  return `<section class="phero">
<div class="wrap">
<div class="phero__panel">
<img alt="${esc(imgAlt)}" decoding="async" fetchpriority="high" height="900" src="${R}assets/img/${img}" width="2048"/>
<div class="phero__in">
<ol class="crumbs">
${crumbsHtml}
</ol>
<h1 class="h-xl">${esc(title)}</h1>
<p class="phero__sub">${esc(sub)}</p>
${btns}
</div>
</div>
</div>
</section>`;
}

function renderShell({ depth, activeNav, title, description, bodyClass = 'cc-page', mainHtml, ogImage = 'hero-main.jpg' }) {
  const R = relPrefix(depth);
  const cur = (key) => (activeNav === key ? ' aria-current="page"' : '');

  const svcLinksDesktop = [
    `<a${cur('services-all')} href="${R}our-services/">All services</a>`,
    ...SERVICES.map((s) => `<a${cur('svc-' + s.slug)} href="${R}our-services/${s.slug}/">${esc(s.navLabel)}</a>`)
  ].join('\n');

  const svcLinksMobile = SERVICES.map(
    (s) => `<a${cur('svc-' + s.slug)} href="${R}our-services/${s.slug}/">${esc(s.navLabel)}</a>`
  ).join('\n');

  const ftrServices = SERVICES.map(
    (s) => `<li><a href="${R}our-services/${s.slug}/">${esc(s.navLabel)}</a></li>`
  ).join('\n');

  const ftrAreas = [
    ...ALL_AREAS.slice(0, 7).map((a) => `<li><a href="${R}areas-we-cover/">${esc(a)}</a></li>`),
    `<li><a href="${R}areas-we-cover/">All areas →</a></li>`
  ].join('\n');

  const schemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: COMPANY.legalName,
    description: `${COMPANY.name} — Construction, civil engineering, structural works, infrastructure (VRD), building rehabilitation and turnkey project management.`,
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.addressLine,
      addressRegion: COMPANY.regionName
    }
  });

  return `<!doctype html>
<html lang="en" class="js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="${R}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${R}assets/fonts/satoshi-900.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${R}assets/fonts/satoshi-400.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:site_name" content="${esc(COMPANY.legalName)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${R}assets/img/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<script type="application/ld+json">${schemaJson}</script>
<link rel="stylesheet" href="${R}assets/css/site.css">
<link rel="stylesheet" href="${R}assets/css/dcc.css">
</head>
<body class="${bodyClass}">
<header class="hdr">
<div class="wrap hdr__in">
<a class="mark"${cur('home')} href="${R}">
<img alt="${esc(COMPANY.legalName)}" class="mark__full" height="209" src="${R}assets/img/logo.svg" width="1055"/>
<img alt="${esc(COMPANY.legalName)}" class="mark__icon" height="193" src="${R}assets/img/logo-mark.svg" width="280"/>
</a>
<nav aria-label="Main" class="nav">
<a${cur('home')} href="${R}">Home</a>
<a${cur('about')} href="${R}about-us/">About</a>
<div class="nav__drop">
<button aria-expanded="false" type="button">Services
  <svg aria-hidden="true" fill="none" viewBox="0 0 12 8"><path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" stroke-linecap="square" stroke-width="2"></path></svg>
</button>
<div class="nav__menu">
${svcLinksDesktop}
</div>
</div>
<a${cur('projects')} href="${R}our-projects/">Projects</a>
<a${cur('reviews')} href="${R}reviews/">Reviews</a>
<a${cur('areas')} href="${R}areas-we-cover/">Areas</a>
<a${cur('contact')} href="${R}contact/">Contact</a>
</nav>
<div class="hdr__cta">
<a class="hdr__tel" href="${COMPANY.phoneHref}">${esc(COMPANY.phoneDisplay)}</a>
${renderBtn('Free quote', `${R}contact/`, 'btn--primary', activeNav === 'contact' ? 'aria-current="page"' : '')}
<button aria-controls="mnav" aria-expanded="false" aria-label="Menu" class="burger" type="button"><span></span></button>
</div>
</div>
</header>
<nav aria-label="Mobile" class="mnav" id="mnav">
<a${cur('home')} href="${R}">Home</a>
<a${cur('about')} href="${R}about-us/">About</a>
<a${cur('services-all')} href="${R}our-services/">Services</a>
<div class="mnav__sub">
${svcLinksMobile}
</div>
<a${cur('projects')} href="${R}our-projects/">Projects</a>
<a${cur('reviews')} href="${R}reviews/">Reviews</a>
<a${cur('areas')} href="${R}areas-we-cover/">Areas</a>
<a${cur('contact')} href="${R}contact/">Contact</a>
<div class="mnav__foot">
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--ghost')}
${renderBtn('Get a free quote', `${R}contact/`, 'btn--primary', activeNav === 'contact' ? 'aria-current="page"' : '')}
</div>
</nav>

<main>
${mainHtml}
</main>

<footer class="ftr">
<div class="wrap">
<div class="ftr__grid">
<div>
<a class="mark" href="${R}">
<img alt="${esc(COMPANY.legalName)}" class="mark__full" height="209" src="${R}assets/img/logo-onbrand.svg" width="1055"/>
<img alt="${esc(COMPANY.legalName)}" class="mark__icon" height="193" src="${R}assets/img/logo-mark.svg" width="280"/>
</a>
<p>${esc(COMPANY.name)} is a full-service BTP construction and civil engineering company. Building construction, reinforced concrete civil structures, structural alterations, earthworks &amp; VRD infrastructure, and complete building rehabilitations managed by one team from site survey to handover.</p>
<div class="ftr__social">
<a aria-label="${esc(COMPANY.name)} on Facebook" href="${COMPANY.socials.facebook}" rel="noopener"><svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z"></path></svg></a>
<a aria-label="${esc(COMPANY.name)} on Instagram" href="${COMPANY.socials.instagram}" rel="noopener"><svg aria-hidden="true" fill="none" viewBox="0 0 24 24"><rect height="18" rx="5" stroke="currentColor" stroke-width="2" width="18" x="3" y="3"></rect><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"></circle><circle cx="17.3" cy="6.7" fill="currentColor" r="1.3"></circle></svg></a>
<a aria-label="WhatsApp ${esc(COMPANY.name)}" href="${COMPANY.whatsappHref}" rel="noopener"><svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5a11.4 11.4 0 0 1-4.4-3.9c-.3-.5-.8-1.3-.8-2.4s.6-1.7.8-1.9c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.3.4-.3.4c-.1.1-.3.3-.1.6a8.3 8.3 0 0 0 3.8 3.3c.3.1.5.1.6 0l.8-1c.2-.2.3-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.6-.1 1.1Z"></path></svg></a>
</div>
</div>
<div>
<h4>Services</h4>
<ul>
${ftrServices}
</ul>
</div>
<div>
<h4>Areas</h4>
<ul>
${ftrAreas}
</ul>
</div>
<div>
<h4>Contact</h4>
<address>
  ${esc(COMPANY.addressLine)}<br/>
  <a href="${COMPANY.phoneHref}">${esc(COMPANY.phoneDisplay)}</a><br/>
  <a href="${COMPANY.emailHref}">${esc(COMPANY.email)}</a><br/>
  ${esc(COMPANY.hours)}
</address>
</div>
</div>
<div class="ftr__bar">
<span>© ${esc(COMPANY.year)} ${esc(COMPANY.legalName)}</span>
<a href="${R}privacy/">Privacy and cookies</a>
<a data-ck-open="" href="${R}privacy/#cookies">Cookie settings</a>
</div>
</div>
</footer>

<div class="ck-bar" id="ck-bar" role="dialog" aria-modal="false" aria-labelledby="ck-h" hidden="">
  <div class="ck-inner">
    <div class="ck-txt">
      <p class="ck-h" id="ck-h">Cookies on this site</p>
      <p>We use one essential preference record to remember your choice. Optional analytics cookies are only activated if you explicitly accept them.</p>
    </div>
    <div class="ck-acts">
      <button type="button" class="ck-btn ck-yes" data-ck="all">Accept analytics</button>
      <button type="button" class="ck-btn ck-no" data-ck="essential">Essential only</button>
      <a class="ck-link" href="${R}privacy/#cookies">Privacy and cookies</a>
    </div>
  </div>
</div>

<script src="${R}assets/js/site.js" defer></script>
<script src="${R}assets/js/dcc-forms.js" defer></script>
</body>
</html>
`;
}

function renderServicesBento(R) {
  const sBuild = SERVICES[0];
  const sCivil = SERVICES[1];
  const sStruct = SERVICES[2];
  const sInfra = SERVICES[3];
  const sReno = SERVICES[4];
  const sPm = SERVICES[5];

  const tile = (svc, spanClass = '', customImg = null, customTitle = null, customDesc = null, customBullets = null) => {
    const bullets = (customBullets || svc.bullets).map((b) => `<li>${esc(b)}</li>`).join('\n');
    return `<a class="tile${spanClass ? ' ' + spanClass : ''}" href="${R}our-services/${svc.slug}/">
<div class="tile__img"><img alt="${esc(svc.imgAlt)}" decoding="async" height="1050" loading="lazy" src="${R}assets/img/${customImg || svc.img}" width="1400"/></div>
<div class="tile__body">
<h3>${esc(customTitle || svc.shortTitle)}</h3>
<p>${esc(customDesc || svc.cardDesc)}</p>
<ul class="tile__list">
${bullets}
</ul>
<span class="tile__more">Find out more ${ICO_RIGHT}</span>
</div>
</a>`;
  };

  // Exact 4-column bento grid geometry matching dcspaces.co.uk:
  // Row 1: span 2 + span 1 + span 1 = 4
  // Row 2: span 1 + span 1 + span 2 = 4
  // Row 3: span 2 + span 2 (stat card) = 4
  return `<div class="bento rv" data-carousel="">
${tile(sBuild, 'tile--2')}
${tile(sCivil)}
${tile(sInfra)}
${tile(sStruct)}
${tile(
  sInfra,
  '',
  'svc-vrd.jpg',
  'Site Platforms & VRD',
  'Construct heavy-duty concrete slabs, underground retention structures, service yards, and paved site accessways.',
  ['Underground concrete slabs & basements', 'HGV yards, kerbing & access roads', 'Multi-utility service connections']
)}
${tile(sReno, 'tile--2')}
${tile(sPm, 'tile--2')}
<div class="tile tile--stat tile--2">
<b>Free site visit</b>
<span>We visit your site, inspect ground and structural conditions, review your drawings or brief, and issue a detailed no-obligation written quotation. Core works are executed by our own BTP crews alongside specialist trades managed under one roof.</span>
<div class="btn-row" style="margin-top:26px">
${renderBtn('Book a site visit', `${R}contact/`, 'btn--light')}
</div>
</div>
</div>
${carouselNav()}`;
}

/* ==========================================================================
   1. HOMEPAGE (index.html)
   ========================================================================== */
function buildHome() {
  const R = relPrefix(0);
  const homeProjects = PROJECTS.slice(0, 3).map((p) => renderProjectCard(p, R)).join('\n');
  const homeReviews = REVIEWS.filter((r) => r.featuredHome).map(renderReviewCard).join('\n');
  const areasList = ALL_AREAS.map((a) => `<li><a href="${R}areas-we-cover/">${esc(a)}</a></li>`).join('\n');

  const mainHtml = `<!-- ============================ HERO ============================ -->
<section class="hero">
<div class="wrap">
<div class="hero__panel">
<img alt="Contemporary architectural concrete, masonry and timber building illuminated at dusk" decoding="async" fetchpriority="high" height="1230" src="${R}assets/img/hero-main.jpg" width="2200"/>
<div class="hero__in">
<div>
<p class="hero__tag hero__step">Engineering durable structures</p>
<h1 class="hero__step">Construction &amp; Civil Engineering Specialists</h1>
<p class="hero__sub hero__step">Whether you are planning a new building, reinforced concrete civil works, structural alterations, VRD site infrastructure, or a full building rehabilitation, ${esc(COMPANY.name)} delivers complete turnkey execution from technical survey to handover.</p>
<div class="btn-row hero__step">
${renderBtn('View our services', `${R}our-services/`, 'btn--light')}
${renderBtn('Get a free quote', `${R}contact/`, 'btn--onDark')}
</div>
</div>
</div>
</div>
<div class="hero__card">
<div>
<strong>Concept to handover</strong>
<a class="tlink" href="${R}about-us/">How we work ${ICO_RIGHT}</a>
</div>
<div>
<p>We combine disciplined BTP site engineering with dedicated turnkey project management, ensuring every stage of your build—from earthworks and foundations to structural frames and finishes—is handled by one accountable team.</p>
<p>From engineering calculations and regulatory approvals through to final commissioning, we coordinate every technical interface so your project runs safely, cleanly, and on schedule.</p>
</div>
</div>
</div>
</section>
<!-- Opening block: ONE paragraph, ONE text node. -->
<section class="opening">
<div class="wrap">
<p>${esc(COMPANY.name)} is a construction and civil engineering (BTP) contractor delivering new buildings, reinforced concrete structures, load-bearing alterations, earthworks and VRD infrastructure, and full building rehabilitations for private, commercial, and public clients. Free technical site visit and itemised quotation. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>
<!-- ============================ SERVICES BENTO ============================ -->
<section class="section" id="services" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">What we do</p>
<h2 class="h-lg">Every BTP discipline your project needs, from one team</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Building construction, civil engineering, structural works, VRD infrastructure, and rehabilitation. One accountable point of contact throughout.</p>
</div>
</div>
${renderServicesBento(R)}
</div>
</section>
<!-- ============================ FEATURE PANEL ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="space on-dark rv">
<div class="space__grid">
<div>
<p class="eyebrow">Integrated BTP execution</p>
<h2 class="h-lg">Need structural capacity without contractor friction?</h2>
<div style="margin-top:28px">
<p>Most delays and cost overruns in construction happen in the gaps between disconnected contractors—where the earthworks crew hands over to the concrete frame team, or where structural openings meet mechanical and finishing trades.</p>
<p>Splitting a project across multiple uncoordinated subcontractors leaves the client carrying interface risk, programme slippage, and conflicting technical responsibility.</p>
<p>Bringing groundworks, primary civil and structural engineering, building envelope, and finishing trades under one main contractor keeps accountability clear from the first excavation trench to handover.</p>
<p>Your budget goes directly into engineered structure and durable materials—backed by clear milestones and transparent written pricing.</p>
</div>
</div>
<div>
<h3 class="h-sm" style="margin-bottom:20px">Built around clear commitments</h3>
<p style="margin-bottom:22px">Every contract we undertake—from a single structural steel opening to a multi-storey commercial or residential build—follows the same operational discipline:</p>
<ul class="stats">
<li class="stat"><b>100%</b><span>itemised written bill of quantities issued before works commence, so scope and pricing are transparent from day one</span></li>
<li class="stat"><b>1</b><span>dedicated project lead managing engineering interfaces, site supervision, safety, and weekly client reporting</span></li>
<li class="stat"><b>6</b><span>core BTP capabilities—construction, civil concrete, structural works, VRD earthworks, rehabilitation, and project management—under one roof</span></li>
</ul>
<p class="space__src">Every site and ground profile is different. Our engineers assess buildability directly on site before proposing a structural solution.</p>
<h3 class="h-sm" style="margin-top:40px">Evaluating feasibility on a plot or building?</h3>
<p style="margin-top:12px">That is what our free site visit is for. We inspect access, existing structure, and ground constraints with you, and give straightforward technical advice on the most effective way to build.</p>
<div class="btn-row" style="margin-top:26px">
${renderBtn('Book a free site visit', `${R}contact/`, 'btn--light')}
</div>
</div>
</div>
</div>
</div>
</section>
<!-- ============================ PROJECTS ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Projects &amp; realisations</p>
<h2 class="h-lg">See the whole build, not just the finish</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Finished architectural photography only tells half the story. We show the excavations, the rebar cages, the cranes, and the structural steel too—because that is the engineering you are trusting us with. Tap any project to inspect the build stage by stage.</p>
</div>
</div>
<div class="proj-grid rv" data-carousel="">
${homeProjects}
</div>
${carouselNav()}
<div class="btn-row rv" style="margin-top:36px">
${renderBtn('See all our projects', `${R}our-projects/`, 'btn--ghost')}
</div>
</div>
</section>
<!-- ============================ WHY CHOOSE US ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Why choose us</p>
<h2 class="h-lg">Why Choose Us?</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Choosing the right BTP contractor protects your structure, schedule, and budget. ${esc(COMPANY.name)} delivers disciplined engineering, clear communication, and turnkey site management.</p>
</div>
</div>
<div class="bento rv" data-carousel="">
<div class="tile tile--plain"><h3>In-house BTP engineering crews</h3></div>
<div class="tile tile--plain"><h3>Turnkey project management</h3></div>
<div class="tile tile--plain"><h3>Committed schedules &amp; milestones</h3></div>
<div class="tile tile--plain"><h3>Strict structural &amp; HSE standards</h3></div>
<a class="tile tile--photo tile--2" href="${R}why-choose-us/">
<img alt="On-site structural framing and precision internal construction work" decoding="async" height="900" loading="lazy" src="${R}assets/img/feature-craft.jpg" width="1800"/>
<div class="tile__body">
<h3>Detailed itemised quotations</h3>
<p>Clear scope breakdown, in writing, with no obligation.</p>
<span class="tile__more">Why clients choose us ${ICO_RIGHT}</span>
</div>
</a>
<div class="tile tile--stat tile--2">
<b>One</b>
<span>point of contact. You always know who is directing your site, who to call, and which milestone comes next.</span>
</div>
</div>
${carouselNav()}
</div>
</section>
<!-- ============================ REVIEWS ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Testimonials</p>
<h2 class="h-lg">What our clients say</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Feedback from property owners, developers, and facility managers we have built for.</p>
</div>
</div>
<div class="rev-grid rv" data-carousel="">
${homeReviews}
</div>
${carouselNav()}
<div class="btn-row rv" style="margin-top:36px">
${renderBtn('Read our reviews', `${R}reviews/`, 'btn--ghost')}
</div>
</div>
</section>
<!-- ============================ AREAS ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Areas we cover</p>
<h2 class="h-lg">Construction &amp; civil works across our operating regions</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Our mobile site teams execute building construction, civil concrete, structural works, and VRD infrastructure across key metropolitan, industrial, and regional growth zones. Not sure if your site falls within our perimeter? Just ask.</p>
</div>
</div>
<ul class="areas__list rv">
${areasList}
</ul>
<div class="btn-row rv">
${renderBtn('See every area we cover', `${R}areas-we-cover/`, 'btn--ghost')}
</div>
</div>
</section>
<!-- ============================ FAQ ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Questions</p>
<h2 class="h-lg">Questions clients ask us</h2>
</div>
</div>
<div class="faq rv">
<details>
<summary>Do you provide free site visits and quotations?</summary>
<div class="faq__a"><p>Yes. Our engineering lead visits your plot or building free of charge to inspect access, ground conditions, and structural constraints, review your plans, and prepare an itemised, no-obligation written quotation.</p></div>
</details>
<details>
<summary>Can you handle both earthworks/civil works and the building superstructure?</summary>
<div class="faq__a"><p>Yes. Delivering VRD earthworks, deep foundations, reinforced concrete or steel framing, envelope, and internal fit-out under one main contractor removes interface delays and keeps accountability clear.</p></div>
</details>
<details>
<summary>Do you coordinate structural engineers, drawings and technical control?</summary>
<div class="faq__a"><p>Yes. We either build from your existing architectural and structural engineering packages or coordinate design drawings, soil studies, structural calculations, and regulatory inspections as a turnkey service.</p></div>
</details>
<details>
<summary>What types and sizes of projects do you undertake?</summary>
<div class="faq__a"><p>We execute projects ranging from load-bearing structural alterations, retaining walls, and heavy concrete yards through to full building rehabilitations and multi-storey residential, commercial, and industrial constructions.</p></div>
</details>
<details>
<summary>Can I inspect examples of your construction stages?</summary>
<div class="faq__a"><p>Yes. Our projects hub documents realisations from initial excavation, rebar, and structural steel through to the finished building, stage by stage.</p></div>
</details>
</div>
<p class="faq__more rv">If your question isn’t listed here, call our office on <a href="${COMPANY.phoneHref}">${esc(COMPANY.phoneDisplay)}</a>.</p>
</div>
</section>
<!-- ============================ ABOUT TEASER ============================ -->
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head sec-head--center rv">
<div>
<p class="eyebrow">About us</p>
<h2 class="h-lg measure" style="margin-inline:auto">Discover who we are, how we engineer every build, and why project owners trust us on site.</h2>
<div class="btn-row" style="margin-top:32px;justify-content:center">
${renderBtn('About us', `${R}about-us/`, 'btn--primary')}
</div>
</div>
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 0,
    activeNav: 'home',
    title: `${COMPANY.name} | Construction, Civil Engineering & Structural Works`,
    description: `${COMPANY.name}: Building construction, civil engineering, structural works, earthworks & VRD infrastructure, building rehabilitation, and turnkey project management. Free site visit.`,
    bodyClass: 'cc-page cc-page-home',
    mainHtml,
    ogImage: 'hero-main.jpg'
  });
}

/* ==========================================================================
   2. OUR SERVICES HUB (our-services/index.html)
   ========================================================================== */
function buildServicesHub() {
  const R = relPrefix(1);
  const photoTiles = SERVICES.slice(0, 4)
    .map(
      (s) => `<a class="tile tile--photo tile--2" href="${R}our-services/${s.slug}/">
<img alt="${esc(s.imgAlt)}" decoding="async" height="1050" loading="lazy" src="${R}assets/img/${s.img}" width="1400"/>
<div class="tile__body">
<h3>${esc(s.shortTitle)}</h3>
<p>${esc(s.hubShortDesc)}</p>
<span class="tile__more">${esc(s.navLabel)} ${ICO_RIGHT}</span>
</div>
</a>`
    )
    .join('\n');

  const renoProjects = PROJECTS.slice(0, 3).map((p) => renderProjectCard(p, R)).join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: 'phero-services.jpg',
    imgAlt: 'Active reinforced concrete slab construction site with engineering crew',
    crumbs: [{ label: 'Home', href: R }, { label: 'Our services' }],
    title: 'Construction, civil engineering & structural services',
    sub: 'One accountable BTP contractor from groundworks and primary structure to turnkey handover'
  })}
<section class="opening">
<div class="wrap">
<p>${esc(COMPANY.name)} delivers complete BTP construction and civil engineering services: new residential, commercial and industrial buildings, reinforced concrete civil works, structural steel and load-bearing alterations, VRD earthworks and utilities, and full building rehabilitations. Free site visit. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>
<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Core technical pillars</p>
<h2 class="h-lg">Our primary BTP disciplines</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Each discipline has its own dedicated specification page detailing scope, construction stages, FAQs, and completed site work.</p>
</div>
</div>
<div class="bento rv" data-carousel="">
${photoTiles}
</div>
${carouselNav()}
</div>
</section>

<section class="section" id="everything" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">What we do</p>
<h2 class="h-lg">Every BTP discipline your project needs, from one team</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Construction, civil concrete, structural framing, earthworks, renovation, and turnkey project management.</p>
</div>
</div>
${renderServicesBento(R)}
</div>
</section>

<section class="section" id="turnkey" style="padding-top:0">
<div class="wrap">
<div class="space on-dark rv">
<div class="space__grid">
<div>
<p class="eyebrow">Integrated delivery</p>
<h2 class="h-lg">Rehabilitation &amp; turnkey project management</h2>
<div style="margin-top:28px">
<p>Complex sites rarely fit into a single trade box. Rehabilitating an existing asset or delivering a fast-track commercial build requires structural works, VRD utilities, thermal facades, and MEP installations to move in lockstep. Our project management team coordinates every stage under one contract.</p>
</div>
<div class="btn-row" style="margin-top:28px">
${renderBtn('Explore project management', `${R}our-services/project-management/`, 'btn--light')}
</div>
</div>
<div>
<h3 class="h-sm" style="margin-bottom:20px">Two high-impact capabilities</h3>
<ul class="stats">
<li class="stat"><b>Rehab</b><span>Structural strip-out, load-bearing strengthening, external thermal insulation, roofing, and complete interior renewal for ageing buildings.</span></li>
<li class="stat"><b>Turnkey</b><span>Single-point leadership handling engineering liaison, critical-path trade sequencing, HSE supervision, and budget control.</span></li>
</ul>
<p class="space__src">We inspect your building or plot directly on site and advise honestly on the safest, most cost-effective technical route.</p>
</div>
</div>
</div>
</div>
</section>

<section class="section" id="realisations" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">On site</p>
<h2 class="h-lg">Recent construction &amp; rehabilitation builds</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">From deep foundations and structural steelwork to finished architectural envelopes, documented stage by stage.</p>
</div>
</div>
<div class="proj-grid rv" data-carousel="">
${renoProjects}
</div>
${carouselNav()}
<div class="btn-row rv" style="margin-top:36px">
${renderBtn('See all our projects', `${R}our-projects/`, 'btn--primary')}
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Questions</p>
<h2 class="h-lg">Questions about our BTP services</h2>
</div>
</div>
<div class="faq rv">
<details>
<summary>Do you execute both standalone structural packages and complete turnkey buildings?</summary>
<div class="faq__a"><p>Yes. You can appoint us for a targeted civil, earthworks, or structural steel package, or as main contractor managing the entire build from bare ground to handover.</p></div>
</details>
<details>
<summary>Do you deploy your own site crews?</summary>
<div class="faq__a"><p>Yes. Primary groundworks, concrete, masonry, and structural works are carried out by our own experienced teams, supplemented by vetted specialist trades under our direct site supervision.</p></div>
</details>
<details>
<summary>Can you manage the whole process so we aren’t coordinating multiple contractors?</summary>
<div class="faq__a"><p>That is exactly how we work: one leadership team, one master schedule, and one point of contact from initial site survey to final commissioning.</p></div>
</details>
</div>
<p class="faq__more rv">If your question isn’t here, call us on <a href="${COMPANY.phoneHref}">${esc(COMPANY.phoneDisplay)}</a>.</p>
<div class="btn-row rv" style="margin-top:40px">
${renderBtn('Our projects', `${R}our-projects/`, 'btn--ghost')}
${renderBtn('Why choose us', `${R}why-choose-us/`, 'btn--ghost')}
${renderBtn('About us', `${R}about-us/`, 'btn--ghost')}
${renderBtn('Areas we cover', `${R}areas-we-cover/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 1,
    activeNav: 'services-all',
    title: `Our Services | Building, Civil Engineering & Structural Works | ${COMPANY.name}`,
    description: `Explore ${COMPANY.name} BTP services: building construction, civil engineering, structural works, earthworks & VRD infrastructure, building rehabilitation, and project management.`,
    mainHtml,
    ogImage: 'phero-services.jpg'
  });
}

/* ==========================================================================
   3. INDIVIDUAL SERVICE DETAIL PAGES (our-services/<slug>/index.html)
   ========================================================================== */
function buildServiceDetail(svc) {
  const R = relPrefix(2);
  const matchingProjects = PROJECTS.filter((p) => p.tags.includes(svc.projectFilterTag));
  const relProjects = (matchingProjects.length >= 3 ? matchingProjects : PROJECTS).slice(0, 3);
  const projCards = relProjects.map((p) => renderProjectCard(p, R)).join('\n');

  const scopeList = svc.scopeBullets.map((b) => `<li>${esc(b)}</li>`).join('\n');
  const subTypesHtml = svc.subTypes.map((st) => `<h3>${esc(st.title)}</h3>\n<p>${esc(st.desc)}</p>`).join('\n');
  const stageList = svc.stagesBullets.map((b) => `<li>${esc(b)}</li>`).join('\n');
  const faqHtml = svc.faqs
    .map(
      (f) => `<details>
<summary>${esc(f.q)}</summary>
<div class="faq__a"><p>${esc(f.a)}</p></div>
</details>`
    )
    .join('\n');

  const siblingButtons = SERVICES.filter((s) => s.slug !== svc.slug)
    .slice(0, 3)
    .map((s) => renderBtn(s.navLabel, `${R}our-services/${s.slug}/`, 'btn--ghost'))
    .join('\n');

  const review = REVIEWS[0];

  const mainHtml = `<section class="phero">
<div class="wrap">
<div class="phero__panel">
<img alt="${esc(svc.imgAlt)}" decoding="async" fetchpriority="high" height="1050" src="${R}assets/img/${svc.img}" width="1400"/>
<div class="phero__in">
<ol class="crumbs">
<li><a href="${R}">Home</a></li>
<li><a href="${R}our-services/">Our services</a></li>
<li aria-current="page">${esc(svc.shortTitle)}</li>
</ol>
<h1 class="h-xl">${esc(svc.heroTitle)}</h1>
<p class="phero__sub">${esc(svc.heroSub)}</p>
<div class="btn-row" style="margin-top:28px">
${renderBtn('Arrange a free site visit', '#enquiry', 'btn--light')}
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--onDark')}
</div>
</div>
</div>
</div>
</section>

<section class="section--tight">
<div class="wrap">
<div class="prose rv" style="max-width:76ch">
<p class="lede">${esc(svc.lede)}</p>
<p>${esc(svc.introP1)}</p>
<p>${esc(svc.introP2)}</p>
</div>
</div>
</section>

<section class="opening" style="padding-top:0">
<div class="wrap">
<p>${esc(svc.openingText)} Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose-split rv">
<div class="prose">
<h2>Complete Engineering &amp; Site Execution</h2>
<p>We remove interface headaches by managing every technical step on your behalf—from setting-out and temporary works through to final structural sign-off and handover.</p>
<p>Our ${esc(svc.shortTitle.toLowerCase())} scope includes:</p>
<ul>
${scopeList}
</ul>
<p>With one dedicated engineering team overseeing your site, every hold-point is inspected and documented. Where you already have an appointed architect or structural engineer, we integrate directly with your project team.</p>

<h2>Solutions Tailored To Your Site</h2>
<p>Every plot, ground profile, and building structure carries its own operational requirements. We regularly undertake:</p>
${subTypesHtml}

<h2>From Ground Preparation To Handover</h2>
<p>Every phase is sequenced carefully to maintain structural integrity, workplace safety, and programme certainty:</p>
<ul>
${stageList}
</ul>
<p>Throughout execution, you receive clear weekly updates so progress and upcoming milestones remain transparent.</p>

<h2>Why Appoint ${esc(COMPANY.name)}?</h2>
<h3>Single-Point Accountability</h3>
<p>You deal directly with our project engineering leadership from initial site walkover through to final commissioning.</p>
<h3>Verified Structural Quality</h3>
<p>Materials, concrete pours, steel bearings, and technical installations are checked systematically at each construction stage.</p>
<h3>Itemised Written Quotations</h3>
<p>Detailed bills of quantities and honest buildability advice let you commit with clarity before work begins.</p>
<div class="btn-row" style="margin-top:28px">
${renderBtn('Arrange a free site visit', '#enquiry', 'btn--primary')}
</div>
</div>

<aside class="aside-card">
<h3>Discuss your drawings first</h3>
<p>Speak directly with our engineering team about your site or plans. Straightforward technical feedback with no pressure and no obligation.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('WhatsApp us', COMPANY.whatsappHref, 'btn--onDark', 'rel="noopener" style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Our projects</p>
<h2 class="h-lg">Related builds &amp; site stages</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Every project card shows the active construction phase alongside the completed result. Tap to inspect the build stage by stage.</p>
</div>
</div>
<div class="proj-grid rv" data-carousel="">
${projCards}
</div>
${carouselNav()}
<div class="btn-row rv" style="margin-top:36px">
${renderBtn('See all our projects', `${R}our-projects/`, 'btn--ghost')}
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<article class="rev rv" style="max-width:820px">
<h3>${esc(review.title)}</h3>
<blockquote>
${review.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n')}
</blockquote>
<cite>${esc(review.author)}</cite>
</article>
</div>
</section>

${renderEnquiryForm(`our-services/${svc.slug}`, `Tell us about your ${svc.shortTitle.toLowerCase()} project`, svc.shortTitle)}

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Questions</p>
<h2 class="h-lg">${esc(svc.shortTitle)} questions</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Engineering, approvals, pricing, and site logistics answered clearly.</p>
</div>
</div>
<div class="faq rv">
${faqHtml}
</div>
<div class="btn-row rv" style="margin-top:40px">
${siblingButtons}
${renderBtn('Our projects', `${R}our-projects/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 2,
    activeNav: 'svc-' + svc.slug,
    title: `${svc.shortTitle} | ${COMPANY.name}`,
    description: `${svc.shortTitle} by ${COMPANY.name}: ${svc.heroSub}. Free technical site visit and itemised written quotation.`,
    mainHtml,
    ogImage: svc.img
  });
}

/* ==========================================================================
   4. OUR PROJECTS HUB (our-projects/index.html)
   ========================================================================== */
function buildProjectsHub() {
  const R = relPrefix(1);
  const allCards = PROJECTS.map((p) => renderProjectCard(p, R, true)).join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: 'phero-projects.jpg',
    imgAlt: 'Engineering team inspecting concrete foundations on an active construction site',
    crumbs: [{ label: 'Home', href: R }, { label: 'Our projects' }],
    title: 'Projects & realisations',
    sub: 'The whole build, start to finish, not just the completed handover photo'
  })}
<section class="opening">
<div class="wrap">
<p>Every project featured here demonstrates how ${esc(COMPANY.name)} executes construction and civil engineering works on site. Each case study pairs active construction works with the completed structure, then breaks down the build stage by stage: earthworks, foundations, steel and concrete framing, technical installations, and final handover. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose-split rv">
<div class="prose">
<h2>The whole build, not just the finish</h2>
<p>Finished architectural photographs look great, but they tell you very little about how a contractor actually engineers a site.</p>
<p>What reveals a contractor’s true standard is what happened before the cladding and plaster went on: the trench formations, the rebar density, the temporary propping, and how the structural frame was erected safely on programme. That is the part you trust us with, so that is what we document.</p>
<p>Select any realisation below—or filter by BTP discipline—to inspect the build stage by stage.</p>
</div>
<aside class="aside-card">
<h3>Planning a similar build?</h3>
<p>Call our engineering desk and tell us what you are planning. We will visit the site, inspect conditions properly, and outline realistic options before you commit a penny.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('Send a few details', `${R}contact/`, 'btn--onDark', 'style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="section" id="projects" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Six documented realisations</p>
<h2 class="h-lg">Every job, from the first day on site</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Building construction, civil concrete, structural steel, VRD earthworks, and full rehabilitations.</p>
</div>
</div>
<div aria-label="Filter projects by type" class="filters btn-row rv" hidden="" id="filters" role="group">
<button aria-pressed="true" class="btn btn--primary" data-filter="all" type="button"><span>All</span></button>
<button aria-pressed="false" class="btn btn--ghost" data-filter="construction" type="button"><span>Building construction</span></button>
<button aria-pressed="false" class="btn btn--ghost" data-filter="civil" type="button"><span>Civil engineering</span></button>
<button aria-pressed="false" class="btn btn--ghost" data-filter="structural" type="button"><span>Structural works</span></button>
<button aria-pressed="false" class="btn btn--ghost" data-filter="infrastructure" type="button"><span>Infrastructure &amp; VRD</span></button>
<button aria-pressed="false" class="btn btn--ghost" data-filter="renovation" type="button"><span>Renovation</span></button>
<button aria-pressed="false" class="btn btn--ghost" data-filter="large" type="button"><span>Large projects</span></button>
</div>
<div class="proj-grid rv" data-carousel="" id="proj-grid">
${allCards}
</div>
${carouselNav()}
<p class="muted rv" hidden="" id="proj-none" style="margin-top:28px">No projects with that tag yet. Choose another discipline, or view all builds.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="space on-dark rv">
<div class="space__grid">
<div>
<p class="eyebrow">Your project</p>
<h2 class="h-lg">Have a site or tender like one of these?</h2>
<div style="margin-top:28px">
<p>Speak with our engineering team on ${esc(COMPANY.phoneDisplay)}, or send over your drawings or brief and we will arrange a free site inspection.</p>
</div>
<div class="btn-row" style="margin-top:28px">
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--light')}
${renderBtn('Send a few details', `${R}contact/`, 'btn--onDark')}
</div>
</div>
<div>
<h3 class="h-sm" style="margin-bottom:20px">What working with us looks like</h3>
<ul class="stats">
<li class="stat"><b>One</b><span>dedicated point of contact directing project management and on-site engineering from first survey to commissioning.</span></li>
<li class="stat"><b>Free</b><span>technical site visit and itemised written quotation, with zero obligation either way.</span></li>
</ul>
<p class="space__src">We coordinate technical drawings, structural calculations, regulatory inspections, and specialist trades under one schedule.</p>
</div>
</div>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="btn-row rv">
${renderBtn('Our services', `${R}our-services/`, 'btn--ghost')}
${renderBtn('Building construction', `${R}our-services/building-construction/`, 'btn--ghost')}
${renderBtn('Reviews', `${R}reviews/`, 'btn--ghost')}
${renderBtn('Areas we cover', `${R}areas-we-cover/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 1,
    activeNav: 'projects',
    title: `Projects & Realisations | ${COMPANY.name}`,
    description: `Explore stage-by-stage construction, civil engineering, structural steel, VRD infrastructure, and building rehabilitation projects by ${COMPANY.name}.`,
    mainHtml,
    ogImage: 'phero-projects.jpg'
  });
}

/* ==========================================================================
   5. INDIVIDUAL PROJECT DETAIL PAGES (our-projects/<slug>/index.html)
   ========================================================================== */
function buildProjectDetail(proj, idx) {
  const R = relPrefix(2);
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];
  const totalPhotos = proj.stages.reduce((acc, s) => acc + s.photos.length, 0);

  const factsRows = proj.facts
    .map(([th, td]) => `<tr><th scope="row">${esc(th)}</th><td>${esc(td)}</td></tr>`)
    .join('\n');

  const storyHtml = proj.story.map((p) => `<p>${esc(p)}</p>`).join('\n');

  const stagesHtml = proj.stages
    .map((st, sIdx) => {
      const countLabel = `${st.photos.length} ${st.photos.length === 1 ? 'photo' : 'photos'}`;
      const imgs = st.photos
        .map(
          ([src, alt]) =>
            `<img alt="${esc(proj.title + ': ' + alt)}" decoding="async" height="1045" loading="lazy" src="${R}assets/img/${src}" width="1400"/>`
        )
        .join('\n');
      return `<details class="stage"${sIdx === 0 ? ' open=""' : ''}>
<summary>
<span class="stage__no">${esc(st.no)}</span>
<span><span class="stage__t">${esc(st.title)}</span></span>
<span class="stage__n">${esc(countLabel)}</span>
</summary>
<div class="stage__gal">
${imgs}
</div>
</details>`;
    })
    .join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: proj.heroImg,
    imgAlt: proj.afterAlt,
    crumbs: [
      { label: 'Home', href: R },
      { label: 'Our projects', href: `${R}our-projects/` },
      { label: proj.title }
    ],
    title: proj.title,
    sub: proj.heroSub,
    showButtons: false
  })}

<section class="section--tight">
<div class="wrap">
<div class="ba rv">
<figure>
<figcaption>Before / Site phase</figcaption>
<img alt="${esc(proj.beforeAlt)}" decoding="async" height="1045" loading="lazy" src="${R}assets/img/${proj.beforeImg}" width="1400"/>
</figure>
<figure>
<figcaption>After / Completed</figcaption>
<img alt="${esc(proj.afterAlt)}" decoding="async" height="1045" loading="lazy" src="${R}assets/img/${proj.afterImg}" width="1400"/>
</figure>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose-split rv">
<div>
<table class="facts">
<caption>The project in short</caption>
<tbody>
${factsRows}
</tbody>
</table>
</div>
<aside class="aside-card">
<h3>Planning something similar?</h3>
<p>Large or targeted, every contract begins with a technical discussion and a free site inspection.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('Send a few details', `${R}contact/`, 'btn--onDark', 'style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose rv">
${storyHtml}
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">${totalPhotos} site photos, in sequence</p>
<h2 class="h-lg">The build, stage by stage</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Open any phase below to inspect its site photography. Images lazy-load on demand so the page stays fast on mobile networks.</p>
</div>
</div>
<div class="stages rv">
${stagesHtml}
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Next</p>
<h2 class="h-lg">${esc(proj.nextTitle)}</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">${esc(proj.nextText)} Call us on <a href="${COMPANY.phoneHref}" style="color:inherit">${esc(COMPANY.phoneDisplay)}</a> to arrange a walkover.</p>
</div>
</div>
<div class="btn-row rv">
${renderBtn('All projects', `${R}our-projects/`, 'btn--ghost')}
${renderBtn('Our services', `${R}our-services/`, 'btn--ghost')}
${renderBtn(nextProj.title, `${R}our-projects/${nextProj.slug}/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 2,
    activeNav: 'projects',
    title: `${proj.title} | ${COMPANY.name}`,
    description: proj.shortDesc,
    mainHtml,
    ogImage: proj.afterImg
  });
}

/* ==========================================================================
   6. ABOUT US (about-us/index.html)
   ========================================================================== */
function buildAbout() {
  const R = relPrefix(1);
  const twoReviews = REVIEWS.slice(0, 2).map(renderReviewCard).join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: 'phero-about.jpg',
    imgAlt: 'Lead construction engineer reviewing technical blueprints on site',
    crumbs: [{ label: 'Home', href: R }, { label: 'About us' }],
    title: 'Engineering-Led Builders Delivering Durable Works',
    sub: 'Dedicated technical leadership, skilled site crews, and one accountable team from survey to handover'
  })}

<section class="section--tight">
<div class="wrap">
<div class="prose rv" style="max-width:76ch">
<p class="lede">${esc(COMPANY.name)} is built on a straightforward principle: combine rigorous structural and civil engineering execution with honest advice and dependable site management.</p>
<p>Operating across residential, commercial, industrial, and public-sector environments, we specialise in new building construction, reinforced concrete civil works, structural steel and load-bearing alterations, VRD earthworks and utilities, and complete building rehabilitations.</p>
</div>
</div>
</section>

<section class="opening" style="padding-top:0">
<div class="wrap">
<p>${esc(COMPANY.name)} unites experienced site engineers, structural trades, and turnkey project managers under one roof. From your first telephone call and free site inspection through to structural sign-off and handover, you deal with one accountable leadership team. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose-split rv">
<div class="prose">
<h2>A complete turnkey BTP solution</h2>
<p>We manage every stage of construction under a single coordinated framework—from initial feasibility, technical drawings, and structural engineering calculations through groundworks, primary structure, building envelope, MEP installations, and final commissioning.</p>
<p>Unlike fragmented contracting models where separate firms dispute responsibility at every trade boundary, we execute core structural and civil packages with our own crews and supervise specialist trades under one master schedule.</p>
<p>We believe enduring buildings are built on clear technical communication, disciplined safety standards, and pride in the hidden structural details behind the finished surface.</p>
<p>Whether you are opening up a load-bearing floorplate, preparing a serviced industrial platform, or constructing a multi-storey development, we bring the same methodical care to every site.</p>
</div>
<aside class="aside-card">
<h3>Who directs your build</h3>
<p>Every project is assigned a dedicated project manager paired directly with a senior site lead—giving you one direct line of communication from day one to handover.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('WhatsApp us', COMPANY.whatsappHref, 'btn--onDark', 'rel="noopener" style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="space on-dark rv">
<div class="space__grid">
<div>
<p class="eyebrow">Turnkey project management</p>
<h2 class="h-lg">Construction &amp; civil services from concept to completion</h2>
<div style="margin-top:28px">
<p>We provide a complete turnkey BTP delivery model, coordinating technical studies, regulatory compliance, and physical construction under one roof.</p>
</div>
<div class="btn-row" style="margin-top:28px">
${renderBtn('Contact us', `${R}contact/`, 'btn--light')}
</div>
</div>
<div>
<p>From preliminary feasibility, soil and structural coordination, and regulatory approvals through to bulk earthworks, concrete and steel framing, weatherproofing, and interior fit-out, we keep every discipline aligned.</p>
<p style="margin-top:22px">Executing primary BTP trades with our own skilled personnel maintains consistent quality control across foundations, structure, and finishes—while giving you one trusted team and one transparent programme throughout the build.</p>
</div>
</div>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">How it goes</p>
<h2 class="h-lg">What working with us looks like, step by step</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Clear stages from first conversation to signed-off handover.</p>
</div>
</div>
<div class="bento rv" data-carousel="">
<div class="tile tile--plain tile--2">
<h3>1. Initial technical chat</h3>
<p>Call us or send your drawings/brief. We discuss your objectives, constraints, and target timeline without jargon or sales pressure.</p>
</div>
<div class="tile tile--plain tile--2">
<h3>2. Free on-site inspection</h3>
<p>We visit the plot or building to assess access, ground conditions, load-bearing structures, and service connections first-hand.</p>
</div>
<div class="tile tile--plain tile--2">
<h3>3. Itemised written quotation</h3>
<p>You receive a clear, structured bill of quantities and scope breakdown in writing, with no obligation.</p>
</div>
<div class="tile tile--plain tile--2">
<h3>4. Engineering &amp; approvals</h3>
<p>We coordinate structural calculations, execution drawings, technical control, and site safety plans so pre-start paperwork doesn’t stall mobilisation.</p>
</div>
<div class="tile tile--plain tile--2">
<h3>5. Supervised site execution</h3>
<p>Our BTP crews and site lead execute groundworks, structure, envelope, and finishes with weekly client milestone updates.</p>
</div>
<div class="tile tile--stat tile--2">
<b>Handover</b>
<span>Tested, inspected, and signed off—with complete technical records and a clean, ready-to-use building or civil asset.</span>
<div class="btn-row" style="margin-top:26px">
${renderBtn('Start with a site visit', `${R}contact/`, 'btn--light')}
</div>
</div>
</div>
${carouselNav()}
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Testimonials</p>
<h2 class="h-lg">What our clients say</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Direct feedback from project owners and operations leaders.</p>
</div>
</div>
<div class="rev-grid rv">
${twoReviews}
</div>
<div class="btn-row rv" style="margin-top:36px">
${renderBtn('Read all our reviews', `${R}reviews/`, 'btn--primary')}
</div>
<div class="btn-row rv" style="margin-top:40px">
${renderBtn('Our services', `${R}our-services/`, 'btn--ghost')}
${renderBtn('Our projects', `${R}our-projects/`, 'btn--ghost')}
${renderBtn('Why choose us', `${R}why-choose-us/`, 'btn--ghost')}
${renderBtn('Areas we cover', `${R}areas-we-cover/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 1,
    activeNav: 'about',
    title: `About Us | ${COMPANY.name}`,
    description: `Learn about ${COMPANY.name}: our engineering capabilities, turnkey BTP site management, values, and step-by-step construction process.`,
    mainHtml,
    ogImage: 'phero-about.jpg'
  });
}

/* ==========================================================================
   7. WHY CHOOSE US (why-choose-us/index.html)
   ========================================================================== */
function buildWhyChooseUs() {
  const R = relPrefix(1);
  const fourReviews = REVIEWS.slice(0, 4).map(renderReviewCard).join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: 'phero-why.jpg',
    imgAlt: 'Tower cranes and structural scaffolding rising over an active multi-storey construction site',
    crumbs: [{ label: 'Home', href: R }, { label: 'Why choose us' }],
    title: `Why Choose ${COMPANY.name}?`,
    sub: 'One accountable engineering team, transparent pricing, and structural work we are proud to put our name on'
  })}

<section class="section" style="padding-top:clamp(56px,6vw,92px)">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">In short</p>
<h2 class="h-lg">What you get with us</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Ten operational commitments that define every site we run.</p>
</div>
</div>
<div class="listing rv" style="margin-bottom:16px">
<ul>
<li>Disciplined structural &amp; civil workmanship built to engineering tolerances</li>
<li>Dedicated single-point project leadership from survey to handover</li>
<li>In-house BTP crews across groundworks, concrete, masonry and framing</li>
<li>Full turnkey coordination of drawings, structural calculations &amp; approvals</li>
<li>Specialists in both new-build structures and heavy building rehabilitations</li>
<li>Clear weekly milestone reporting and proactive communication</li>
<li>Itemised written quotations with transparent scope breakdown</li>
<li>Strict on-site health, safety &amp; environmental (HSE) enforcement</li>
<li>Clean, well-organised construction sites respectful of neighbours &amp; live operations</li>
<li>Practical value-engineering advice tailored to your plot, structure and budget</li>
</ul>
</div>
<div class="bento rv">
<div class="tile tile--stat tile--2">
<b>One</b>
<span>point of contact. You always know who is managing your site, who to reach directly, and what happens next on the programme.</span>
<div class="btn-row" style="margin-top:26px">
${renderBtn('Book a site visit', `${R}contact/`, 'btn--light')}
</div>
</div>
<a class="tile tile--photo tile--2" href="${R}our-projects/">
<img alt="On-site structural framing and internal refurbishment construction" decoding="async" height="900" loading="lazy" src="${R}assets/img/feature-craft.jpg" width="1800"/>
<div class="tile__body">
<h3>See it for yourself</h3>
<p>Inspect our projects from excavation and primary framing through to completion.</p>
<span class="tile__more">Our projects ${ICO_RIGHT}</span>
</div>
</a>
</div>
</div>
</section>

<section class="opening" style="padding-top:0">
<div class="wrap">
<p>${esc(COMPANY.name)} delivers turnkey construction, civil engineering, structural works, VRD infrastructure, and building rehabilitation under one accountable team—from free technical site visit and engineering coordination to signed-off handover. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose-split rv">
<div class="prose">
<p class="lede">Appointing a BTP contractor is one of the highest-stakes decisions on any property or infrastructure investment. At ${esc(COMPANY.name)}, we combine technical engineering rigour, hands-on trade quality, and disciplined project management from concept to handover.</p>
<p>Construction projects only feel stressful when responsibilities are blurred, schedules slip unannounced, or pricing lacks detail. We eliminate those pain points by preparing itemised written quotations upfront, agreeing clear stage programmes, and assigning dedicated site supervision throughout.</p>
<p>Because we deliver earthworks, reinforced concrete, structural steel, masonry, building envelopes, and interior refurbishments across one integrated structure, we control quality directly at every critical hold-point rather than relying on disconnected casual labour.</p>
<p>Whether installing heavy structural steel inside an occupied building, pouring retaining walls and industrial slabs, or delivering a complete multi-unit development, every task is executed safely, accurately, and in full alignment with structural calculations and regulatory standards.</p>
<div class="btn-row" style="margin-top:28px">
${renderBtn('Arrange a free site visit', `${R}contact/`, 'btn--primary')}
</div>
</div>
<aside class="aside-card">
<h3>Talk it through first</h3>
<p>Call our engineering desk to discuss your project plans. Straightforward advice—and if a simpler structural option makes better sense for your site, we will tell you honestly.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('WhatsApp us', COMPANY.whatsappHref, 'btn--onDark', 'rel="noopener" style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Testimonials</p>
<h2 class="h-lg">What our clients say</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">In the words of clients across commercial, industrial, and residential builds.</p>
</div>
</div>
<div class="rev-grid rv" data-carousel="">
${fourReviews}
</div>
${carouselNav()}
<div class="btn-row rv" style="margin-top:40px">
${renderBtn('About us', `${R}about-us/`, 'btn--ghost')}
${renderBtn('Our services', `${R}our-services/`, 'btn--ghost')}
${renderBtn('Our projects', `${R}our-projects/`, 'btn--ghost')}
${renderBtn('Reviews', `${R}reviews/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 1,
    activeNav: 'about',
    title: `Why Choose Us | ${COMPANY.name}`,
    description: `Discover why private, commercial, and public clients appoint ${COMPANY.name} for turnkey construction, civil engineering, and structural works.`,
    mainHtml,
    ogImage: 'phero-why.jpg'
  });
}

/* ==========================================================================
   8. REVIEWS (reviews/index.html)
   ========================================================================== */
function buildReviews() {
  const R = relPrefix(1);
  const allReviews = REVIEWS.map(renderReviewCard).join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: 'phero-reviews.jpg',
    imgAlt: 'Completed architectural dark cladding and warm timber building facade illuminated at dusk',
    crumbs: [{ label: 'Home', href: R }, { label: 'Reviews' }],
    title: 'What our clients say',
    sub: 'Project owners, developers, and facility managers, in their own words'
  })}

<section class="opening">
<div class="wrap">
<p>${esc(COMPANY.name)} delivers construction, civil engineering, structural alterations, VRD earthworks, and full building rehabilitations. Below is direct client feedback on our site management, structural workmanship, and adherence to timelines and budgets. Free site visit. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Testimonials</p>
<h2 class="h-lg">In their own words</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">We would always rather let completed sites and client experiences speak for us.</p>
</div>
</div>
<div class="rev-grid rev-grid--natural rv" data-carousel="">
${allReviews}
</div>
${carouselNav()}
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="space on-dark rv">
<div class="space__grid">
<div>
<p class="eyebrow">Worked with us?</p>
<h2 class="h-lg">Completed a project with our team?</h2>
<div style="margin-top:28px">
<p>We always value direct feedback from clients and project partners. Your review helps property owners and project directors choose a BTP contractor with confidence.</p>
</div>
<div class="btn-row" style="margin-top:28px">
${renderBtn('Send us your feedback', `${R}contact/`, 'btn--light')}
</div>
</div>
<div>
<h3 class="h-sm" style="margin-bottom:20px">Planning your next build?</h3>
<p>Call us on ${esc(COMPANY.phoneDisplay)}, or send over your project brief and we will arrange a free on-site technical inspection.</p>
<div class="btn-row" style="margin-top:28px">
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--light')}
${renderBtn('Send a few details', `${R}contact/`, 'btn--onDark')}
</div>
</div>
</div>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="btn-row rv">
${renderBtn('Our projects', `${R}our-projects/`, 'btn--ghost')}
${renderBtn('About us', `${R}about-us/`, 'btn--ghost')}
${renderBtn('Why choose us', `${R}why-choose-us/`, 'btn--ghost')}
${renderBtn('Our services', `${R}our-services/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 1,
    activeNav: 'reviews',
    title: `Client Reviews & Testimonials | ${COMPANY.name}`,
    description: `Read client testimonials on building construction, civil engineering, structural works, VRD earthworks, and turnkey rehabilitations delivered by ${COMPANY.name}.`,
    mainHtml,
    ogImage: 'phero-reviews.jpg'
  });
}

/* ==========================================================================
   9. AREAS WE COVER (areas-we-cover/index.html)
   ========================================================================== */
function buildAreas() {
  const R = relPrefix(1);
  const groupsHtml = AREAS_GROUPS.map(
    (g, idx) => `<div class="rv"${idx < AREAS_GROUPS.length - 1 ? ' style="margin-bottom:44px"' : ''}>
<h3 class="h-sm" style="margin-bottom:18px">${esc(g.heading)}</h3>
<ul class="areas__list">
${g.places.map((p) => `<li><a href="${R}contact/">${esc(p)}</a></li>`).join('\n')}
</ul>
</div>`
  ).join('\n');

  const svcTiles = SERVICES.map(
    (s) => `<a class="tile tile--plain tile--2" href="${R}our-services/${s.slug}/">
<h3>${esc(s.shortTitle)}</h3>
<p>${esc(s.hubShortDesc)}</p>
<span class="tile__more" style="margin-top:auto">${esc(s.navLabel)} ${ICO_RIGHT}</span>
</a>`
  ).join('\n');

  const threeProjects = PROJECTS.slice(0, 3).map((p) => renderProjectCard(p, R)).join('\n');

  const mainHtml = `${renderPageHero({
    R,
    img: 'phero-areas.jpg',
    imgAlt: 'Wide regional urban skyline and civil infrastructure panorama',
    crumbs: [{ label: 'Home', href: R }, { label: 'Areas we cover' }],
    title: 'Areas we cover',
    sub: 'Mobile BTP crews deploying across metropolitan, industrial, and regional hubs'
  })}

<section class="opening">
<div class="wrap">
<p>${esc(COMPANY.name)} deploys dedicated building, civil engineering, structural, and VRD earthworks teams across our primary metropolitan and regional corridors. Every zone receives the same in-house site supervision, free technical walkover, and itemised written quotation. Call ${esc(COMPANY.phoneDisplay)}.</p>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="prose-split rv">
<div class="prose">
<h2>Regional coverage &amp; site mobilisation</h2>
<p>Our operational base allows rapid deployment of plant, structural crews, and site management across key urban districts, logistics corridors, and surrounding municipalities.</p>
<p>For larger civil, commercial, or multi-unit structural contracts outside the immediate zones listed below, contact our engineering office—we regularly mobilise dedicated site setups for the right project.</p>
</div>
<aside class="aside-card">
<h3>Checking coverage for your site?</h3>
<p>Call us with your site town or postcode and project scope. We will confirm availability and book a free site visit right away.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('Send a few details', `${R}contact/`, 'btn--onDark', 'style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Operating sectors</p>
<h2 class="h-lg">Where we work</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Grouped by regional and industrial corridor.</p>
</div>
</div>
${groupsHtml}
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Wherever your site is located</p>
<h2 class="h-lg">What we deliver across every zone</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">The same engineering team and turnkey standard across every municipality we serve.</p>
</div>
</div>
<div class="bento rv" data-carousel="">
${svcTiles}
</div>
${carouselNav()}
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Our projects</p>
<h2 class="h-lg">Recent builds across our regions</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Each project documented from initial groundworks to completed structure.</p>
</div>
</div>
<div class="proj-grid rv" data-carousel="">
${threeProjects}
</div>
${carouselNav()}
<div class="btn-row rv" style="margin-top:36px">
${renderBtn('See all our projects', `${R}our-projects/`, 'btn--ghost')}
</div>
</div>
</section>
${renderReadyStrip(R)}`;

  return renderShell({
    depth: 1,
    activeNav: 'areas',
    title: `Areas We Cover | ${COMPANY.name}`,
    description: `Operating regions and site mobilisation zones served by ${COMPANY.name} for building construction, civil engineering, structural works, and VRD infrastructure.`,
    mainHtml,
    ogImage: 'phero-areas.jpg'
  });
}

/* ==========================================================================
   10. CONTACT (contact/index.html)
   ========================================================================== */
function buildContact() {
  const R = relPrefix(1);

  const mainHtml = `<section class="phero">
<div class="wrap">
<div class="phero__panel">
<img alt="Contemporary architectural commercial building facade" decoding="async" fetchpriority="high" height="900" src="${R}assets/img/phero-contact.jpg" width="2048"/>
<div class="phero__in">
<ol class="crumbs">
<li><a href="${R}">Home</a></li>
<li aria-current="page">Contact</li>
</ol>
<h1 class="h-xl">Contact us</h1>
<p class="phero__sub">A free technical site visit and a detailed, no-obligation quotation</p>
<div class="btn-row" style="margin-top:28px">
${renderBtn(`Call ${COMPANY.phoneDisplay}`, COMPANY.phoneHref, 'btn--light')}
${renderBtn('WhatsApp us', COMPANY.whatsappHref, 'btn--onDark', 'rel="noopener"')}
</div>
</div>
</div>
</div>
</section>

<section class="section--tight">
<div class="wrap">
<div class="prose-split rv">
<div class="prose">
<p class="lede">Get in touch with ${esc(COMPANY.name)} to discuss your construction, civil engineering, structural, or rehabilitation project and request a free site inspection and quotation.</p>
<h2>How to reach us</h2>
<p>Office Hours: ${esc(COMPANY.hours)}</p>
<p><a href="${COMPANY.phoneHref}">${esc(COMPANY.phoneDisplay)}</a></p>
<p>${esc(COMPANY.addressLine)}</p>
<p><a href="${COMPANY.emailHref}">${esc(COMPANY.email)}</a></p>
<p><a href="${COMPANY.socials.facebook}" rel="noopener">Facebook</a> · <a href="${COMPANY.socials.instagram}" rel="noopener">Instagram</a> · <a href="${COMPANY.whatsappHref}" rel="noopener">WhatsApp</a></p>
</div>
<aside class="aside-card">
<h3>Prefer to speak directly?</h3>
<p>Call our engineering desk to talk through your site, drawings, or schedule and book a free on-site walkover at a time that suits you.</p>
${renderBtn(COMPANY.phoneDisplay, COMPANY.phoneHref, 'btn--light')}
${renderBtn('Email us', COMPANY.emailHref, 'btn--onDark', 'style="margin-top:10px"')}
</aside>
</div>
</div>
</section>

<section class="opening" style="padding-top:0">
<div class="wrap">
<p>${esc(COMPANY.name)} is located at ${esc(COMPANY.addressLine)}. Call ${esc(COMPANY.phoneDisplay)}, WhatsApp ${esc(COMPANY.whatsappDisplay)}, or email ${esc(COMPANY.email)}, ${esc(COMPANY.hours)}. We provide free technical site visits and detailed no-obligation written quotations across all our operating regions.</p>
</div>
</section>

${renderEnquiryForm('contact', 'Tell us about your project')}

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">After you get in touch</p>
<h2 class="h-lg">What happens next</h2>
</div>
<div class="sec-head__aside">
<p class="lede measure-sm">Three clear steps, zero sales pressure at any of them.</p>
</div>
</div>
<div class="bento rv" data-carousel="">
<div class="tile tile--plain tile--2">
<h3>1. We review &amp; call you back</h3>
<p>Our project lead reviews your message or drawings and rings you within one working day to discuss your requirements.</p>
</div>
<div class="tile tile--plain tile--2">
<h3>2. We inspect the site</h3>
<p>A free on-site technical visit at a convenient time to assess ground conditions, access, structure, and practical options.</p>
</div>
<div class="tile tile--plain tile--2">
<h3>3. You receive a written quotation</h3>
<p>Itemised, transparent, and in writing with no obligation—so you can review scope and figures properly.</p>
</div>
<div class="tile tile--stat tile--2">
<b>Free</b>
<span>Both the technical site visit and the written quotation carry zero cost and zero obligation.</span>
<div class="btn-row" style="margin-top:26px">
${renderBtn('Send us your details', '#enquiry', 'btn--light')}
</div>
</div>
</div>
${carouselNav()}
</div>
</section>

<section class="section" style="padding-top:0">
<div class="wrap">
<div class="sec-head rv">
<div>
<p class="eyebrow">Questions</p>
<h2 class="h-lg">Quick questions</h2>
</div>
</div>
<div class="faq rv">
<details>
<summary>Do you charge for a site visit or tender quotation?</summary>
<div class="faq__a"><p>No. Both the on-site inspection and our written quotation are completely free and carry no obligation.</p></div>
</details>
<details>
<summary>What should I prepare before the visit?</summary>
<div class="faq__a"><p>If you already have architectural plans, structural drawings, or a bill of quantities, feel free to upload them in the form above. If you only have an outline brief so far, that is completely fine—defining the technical scope is part of our visit.</p></div>
</details>
<details>
<summary>Can I send drawings or site photos first?</summary>
<div class="faq__a"><p>Yes, please do. Attach PDFs or photos in the enquiry form above, or send them via WhatsApp or email so our engineers can review them beforehand.</p></div>
</details>
<details>
<summary>When can site visits take place?</summary>
<div class="faq__a"><p>Our office operates ${esc(COMPANY.hours)}. If an active facility requires an early-morning or out-of-hours walkover, let us know and we will accommodate it.</p></div>
</details>
</div>
<p class="faq__more rv">Need an immediate answer? Call us on <a href="${COMPANY.phoneHref}">${esc(COMPANY.phoneDisplay)}</a>.</p>
<div class="btn-row rv" style="margin-top:40px">
${renderBtn('Our services', `${R}our-services/`, 'btn--ghost')}
${renderBtn('Our projects', `${R}our-projects/`, 'btn--ghost')}
${renderBtn('Areas we cover', `${R}areas-we-cover/`, 'btn--ghost')}
${renderBtn('Reviews', `${R}reviews/`, 'btn--ghost')}
</div>
</div>
</section>`;

  return renderShell({
    depth: 1,
    activeNav: 'contact',
    title: `Contact Us & Request a Quote | ${COMPANY.name}`,
    description: `Contact ${COMPANY.name} to arrange a free technical site visit and no-obligation quotation for construction, civil engineering, structural works, or renovation.`,
    mainHtml,
    ogImage: 'phero-contact.jpg'
  });
}

/* ==========================================================================
   11. PRIVACY & COOKIES (privacy/index.html)
   ========================================================================== */
function buildPrivacy() {
  const R = relPrefix(1);
  const mainHtml = `<section class="section--tight">
<div class="wrap">
<ol class="crumbs crumbs--ink">
<li><a href="${R}">Home</a></li>
<li aria-current="page">Privacy and cookies</li>
</ol>
<div class="prose">
<h1 class="h-lg" style="margin-bottom:24px">Privacy and cookies</h1>
<p class="lede">How ${esc(COMPANY.legalName)} handles contact enquiries and site preferences.</p>
<h2>Enquiry information</h2>
<p>When you contact us by telephone, email, WhatsApp, or through our project enquiry form, we use your name, contact details, site location, and any attached drawings solely to review your project, arrange a site visit, and prepare your quotation.</p>
<p>We never sell or share your details with third-party marketers. For data requests or removal, email <a href="${COMPANY.emailHref}">${esc(COMPANY.email)}</a>.</p>
<h2 id="cookies">Cookies on this site</h2>
<p>This website uses a single essential preference entry (<code>btp_consent</code>) to remember your cookie banner choice so you are not prompted on every page load. Optional analytics tracking is disabled by default unless you choose "Accept analytics".</p>
<p>You can update your preference at any time using the "Cookie settings" link in the footer.</p>
</div>
</div>
</section>`;

  return renderShell({
    depth: 1,
    activeNav: '',
    title: `Privacy & Cookies | ${COMPANY.name}`,
    description: `Privacy notice and cookie policy for ${COMPANY.legalName}.`,
    mainHtml
  });
}

function writeOut(relPath, html) {
  const full = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, 'utf8');
  return relPath;
}

const written = [];
written.push(writeOut('index.html', buildHome()));
written.push(writeOut('our-services/index.html', buildServicesHub()));
for (const svc of SERVICES) {
  written.push(writeOut(`our-services/${svc.slug}/index.html`, buildServiceDetail(svc)));
}
written.push(writeOut('our-projects/index.html', buildProjectsHub()));
PROJECTS.forEach((proj, idx) => {
  written.push(writeOut(`our-projects/${proj.slug}/index.html`, buildProjectDetail(proj, idx)));
});
written.push(writeOut('about-us/index.html', buildAbout()));
written.push(writeOut('why-choose-us/index.html', buildWhyChooseUs()));
written.push(writeOut('reviews/index.html', buildReviews()));
written.push(writeOut('areas-we-cover/index.html', buildAreas()));
written.push(writeOut('contact/index.html', buildContact()));
written.push(writeOut('privacy/index.html', buildPrivacy()));

console.log(`Generated ${written.length} static HTML pages:`);
for (const w of written) console.log(' -', w);
