import { readFile, writeFile, copyFile } from 'node:fs/promises';

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/brand-site.mjs <path-to-index.html>');
let html = await readFile(file, 'utf8');

const iconWebpBase64 = "UklGRtQGAABXRUJQVlA4WAoAAAAwAAAA2wAA2wAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIQgAAAAEPMP8REYJNG0mShsHwZzkMvLv3xh1F9H8CKjPpd3RYVA15QafCUPcDHRLDu+dEcH34Hg23w41rLLx1DY0/MyElAVZQOCCcBAAAsCsAnQEq3ADcAD4xFolCoiEhFszsUCADBLG3cLQXAH8W/ABiq/wA/TPxAPoAY4Bpa/n/I/xw8eLkvT/6r+rH7Tf5TsleOu8n7H+wBmHf1r8o/7d7s/7L+PnYAf6n+N/4f7IPr/6bPMB///T/6QD//+jv/ZN+r/t/+o/zv7//Nh61H/C/gGrc+Nv5F+ClN+j341wa4NcGuDIE7WVcTiO4Gspa9Fk5k1l5AeUaPgGtTM9K2mRExBkyFOwqDDe9tcGskP2V5uHRhjQ9So9uUYHstI9dd0gEJYqSzjVrw7bVY+gRzLxEQjcpsBAr1Fmni0owHWLotUoxxc4zmKYTwJqWkv9haoIK8wGCo0dTzXlj70QKOZ3tmfwGGVQY2wnd7e3w+LL1lFqZ3weKHRO2j7kxCgnBTHsL3KCTT0kct2Fcco0fdQcbRR54/Ihyn4pNy+UfEOC8tWW86+RMGB13I7kdyO5Hcjt+AAD+ag4AATv2mEkic8YGPTXEP3aDulOcHCzb4LFGKIRDvjSdH+5jsO4zNTGlOAXA5m7PiSJzxjJod4BxxlLEJeFGgbRz928WYijY8xF8TBjf/IdUOvj231Z+2nS7ors9gOVB8tNFn807k3LrHlvuwBhFicX0HImUKK1qD6abm69b/+5m4Z8kN/+ZMR6/wHR6Cc/7juAFRfa+F6Besb42d3ZvcBNwWIq6LybDBIE4TV7aKJf3GF3FoPNdABzhgPo0m+sbu1AnWLcHPMQp6DtXsGYZFM2yVOM/ENlW0g8iBJeKcXH2VJZgxxVi9xVjWwFjXfkMG/Utahq8dn12IEeO+KaWqEpicJCZMJkJQjA0YUEpuUfATGuqZ9SJ3VMQVrdaPR/90KUu2lKwhN3b0QS3fbVCe9kNcZ1+d9b8GmehHDlobdHzveq2d9kpSoKaC/qsS6KlWrGTctY/J9ITaDa6WhbuOktjvQrIz7j2s7L17RN/zzuLV1kHZ7llU2t4fcmAA2iVwXomeAqDxurudjCJaGKqzbN38m1AGmWvFrOkzlKe4ydlC43Tvs8UStFYbruVA0tCh9xwr6DVhhNF5QqqvF4zz0k35pE8gM63NI+BUmE6JNJ3wdmipIxxaW9WSC9JnCFPjfzdmHFw0c55f+URCBMQ9JVFKAFRqvTe96QT45IFVFZFStz8dWkUm9B31QYMjyOaNFZ38vgNFn3tNblDDHU+yrAa676vkxZvvoNQ44kOzRnBODc0zXpr+vDGpTbdXZiljSjU4TuN4V5kp2/k5ck6o2qOAli88nPbqCqAlTRSQow/3EbAP6KL0NhMmV7xgm2gyE+CH7RIFwUaqa+XuBWVeAng+e8cgHcjjeMJJhmjeEzcHg3r+1rFangTMpWfuBC5VLIW91Gtf7o1j5uStNwdFCHFch8+TvDcsZT8AFmof+t+6pGofDUjOc4+YMHbKEB1I45WL/9S63//qWKucs2o5SdoL0KEzlzYVFo09hji30fcqryV41QUaFypbed+Ymn+T217yH/02jjSGygeK0NT75OcAFkAwcAele+/iec3JYCqMR57TszY9DvpAkAMRmSn89AAAA==";

const replacements = [
  ['<html lang="en">', '<html lang="he" dir="rtl">'],
  ['src="./logo.png" alt=""', 'src="./seedmaster-icon.png" alt="Minecraft Wheat Seeds item"'],
  ['<link rel="icon" href="./logo.png" type="image/webp" />', '<link rel="icon" href="./seedmaster-icon.png" type="image/webp" />'],
  ['<link rel="icon" href="./logo.png" type="image/png" />', '<link rel="icon" href="./seedmaster-icon.png" type="image/webp" />'],
  ['<link rel="apple-touch-icon" href="./logo.png" />', '<link rel="apple-touch-icon" href="./seedmaster-icon.png" />'],
  ['<title>SeedForge - by fwsoapy</title>', '<title>זרעים במיינקראפט | SeedMaster</title>'],
  ['content="Find Minecraft seeds with the structures and biomes you want near spawn, for Java and Bedrock. Runs entirely in your browser, powered by Cubiomes compiled to WebAssembly."', 'content="סידים במיינקראפט: מצאו סידים לפי כפרים, מבנים, ביומות ומרחקים. חיפוש חינמי ל-Java ול-Bedrock, ישירות בדפדפן."'],
  ['<link rel="canonical" href="https://fwsoapy.github.io/seedforge/" />', '<link rel="canonical" href="https://asafovichov.github.io/SeedMaster/" />'],
  ['<meta property="og:url" content="https://fwsoapy.github.io/seedforge/" />', '<meta property="og:url" content="https://asafovichov.github.io/SeedMaster/" />'],
  ['<meta property="og:image" content="https://fwsoapy.github.io/seedforge/og.png" />', '<meta property="og:image" content="https://asafovichov.github.io/SeedMaster/seedmaster-social.svg" />'],
  ['<meta name="twitter:image" content="https://fwsoapy.github.io/seedforge/og.png" />', '<meta name="twitter:image" content="https://asafovichov.github.io/SeedMaster/seedmaster-social.svg" />'],
  ['"screenshot": "https://fwsoapy.github.io/seedforge/og.png",', '"screenshot": "https://asafovichov.github.io/SeedMaster/seedmaster-social.svg",'],
  ['<h1>SeedForge</h1>', '<h1>SeedMaster</h1>'],
  ['Minecraft seeds with the structures and biomes you want, near spawn.', 'Find Minecraft seeds with the structures and biomes you want.'],
  ['https://fwsoapy.github.io/seedforge/', 'https://asafovichov.github.io/SeedMaster/'],
  ['SeedForge', 'SeedMaster'],
  ['<meta name="author" content="fwsoapy" />', '<meta name="author" content="SeedMaster contributors" />'],
  ['<meta property="og:site_name" content="SeedForge" />', '<meta property="og:site_name" content="SeedMaster" />'],
  ['<meta property="og:title" content="SeedForge - Minecraft Seed Finder for Java and Bedrock" />', '<meta property="og:title" content="SeedMaster - Minecraft Seed Finder for Java and Bedrock" />'],
  ['<meta name="twitter:title" content="SeedForge - Minecraft Seed Finder for Java and Bedrock" />', '<meta name="twitter:title" content="SeedMaster - Minecraft Seed Finder for Java and Bedrock" />'],
  ['"name": "SeedForge"', '"name": "SeedMaster"'],
  ['"alternateName": "SeedForge Minecraft Seed Finder"', '"alternateName": "SeedMaster Minecraft Seed Finder"'],
];
for (const [from, to] of replacements) html = html.replaceAll(from, to);
html = html.replaceAll('src="./seedmaster-icon.png"', `src="./seedmaster-icon.webp"`);
html = html.replaceAll('href="./seedmaster-icon.png"', `href="./seedmaster-icon.webp"`);
html = html.replace('<a class="ghost-link" href="https://github.com/fwsoapy/seedforge" target="_blank" rel="noreferrer noopener">GitHub</a>', '');
const themeButtonStart = html.indexOf('<button id="theme"');
if (themeButtonStart >= 0 && !html.includes('href="#about"')) {
  const themeButtonEnd = html.indexOf('</button>', themeButtonStart);
  if (themeButtonEnd >= 0) {
    const insertAt = themeButtonEnd + '</button>'.length;
    html = html.slice(0, insertAt) + '\n        <a class="ghost-link" href="#about">About</a>' + html.slice(insertAt);
  }
}
html = html.replace('"codeRepository": "https://github.com/fwsoapy/seedforge",', '');
html = html.replace('"author": { "@type": "Person", "name": "fwsoapy", "url": "https://github.com/fwsoapy" },', '"author": { "@type": "Organization", "name": "SeedMaster" },');
const disclaimerStart = html.indexOf('Unofficial fan tool.');
if (disclaimerStart >= 0) {
  const paragraphStart = html.lastIndexOf('<p>', disclaimerStart);
  const paragraphEnd = html.indexOf('</p>', disclaimerStart);
  if (paragraphStart < 0 || paragraphEnd < 0) throw new Error('Could not safely locate the footer disclaimer.');
  html = html.slice(0, paragraphStart) + '<p class="seedmaster-legal">© 2026 SeedMaster. All rights reserved for original design, branding and site content. Third-party components retain their own licenses. <a href="./SEEDFORGE_LICENSE.txt">Engine license</a> · <a href="./THIRD_PARTY_LICENSES.md">Third-party license notices</a>.</p>' + html.slice(paragraphEnd + 4);
}

const design = `
<style id="seedmaster-redesign">
  body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0}
  .topbar{position:sticky;top:0;z-index:20;backdrop-filter:blur(16px);background:color-mix(in srgb,var(--panel) 88%,transparent);border-bottom:1px solid var(--line);box-shadow:0 5px 24px rgba(0,0,0,.06)}
  .brand-mark{border-radius:15px;box-shadow:0 5px 18px rgba(0,0,0,.14)}
  .topbar h1{font-size:clamp(21px,3vw,28px);letter-spacing:-.7px}
  .tagline{max-width:55ch;line-height:1.5}
  main{max-width:1280px;width:100%;margin:0 auto;gap:18px}
  .panel{border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.045);padding:clamp(16px,2.3vw,26px)}
  .section{padding-top:21px;margin-top:21px;border-top:1px solid var(--line)}
  .section-head h2,#results-panel>h2{font-size:18px;letter-spacing:-.25px}
  .field>span:first-child{font-weight:650}
  input,select{min-height:42px;border-radius:10px}
  button{min-height:40px;border-radius:11px;transition:transform .15s ease,filter .15s ease,box-shadow .15s ease}
  button:hover:not(:disabled){filter:brightness(1.04);transform:translateY(-1px)}
  .primary{box-shadow:0 5px 14px color-mix(in srgb,var(--accent) 25%,transparent);padding-inline:22px}
  .chip-grid{gap:9px}.chip{border-radius:12px;min-height:42px}
  .result{border-radius:15px;padding:16px}
  .stats{gap:10px}.stats>div{padding:13px;border:1px solid var(--line);border-radius:13px;background:var(--bg-input)}
  .stats strong{font-size:clamp(19px,2.5vw,26px)}
  .language-control{display:inline-flex;align-items:center;gap:7px;padding:3px 8px;border:1px solid var(--line);border-radius:11px;background:var(--bg-input);color:var(--text)}
  .language-control select{border:0;background:transparent;min-height:34px;padding:3px 24px 3px 6px;font:inherit;color:inherit;max-width:132px}
  .language-globe{font-size:19px;opacity:.8}
  #seedmaster-notice{direction:inherit;box-sizing:border-box;max-width:1280px;margin:16px auto 0;padding:13px 17px;border:1px solid color-mix(in srgb,var(--accent) 35%,var(--line));border-radius:15px;background:color-mix(in srgb,var(--accent) 7%,var(--panel));display:flex;align-items:center;gap:12px;color:var(--text);font:14px/1.55 system-ui,sans-serif}
  #seedmaster-notice .notice-mark{font-size:22px}#seedmaster-notice strong{font-size:15px}#seedmaster-notice span{opacity:.86}
  .about-panel{display:flex;align-items:flex-start;gap:16px;margin:18px auto 0;max-width:1280px}
  .about-mark{width:48px;height:48px;flex:0 0 48px;display:grid;place-items:center;border-radius:14px;background:color-mix(in srgb,var(--accent) 12%,var(--panel));font-size:25px}
  .about-panel h2{margin:0 0 8px;font-size:19px}
  .about-panel p{margin:0;max-width:72ch;line-height:1.8;color:var(--muted)}
  .site-footer{max-width:1280px;margin:0 auto;padding:24px 20px 34px;color:var(--muted);font-size:13px;line-height:1.7}
  .site-footer .seedmaster-legal{margin:16px 0 0;padding-top:15px;border-top:1px solid var(--line);text-align:center}
  .site-footer .seedmaster-legal a{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
  .topbar-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .language-control{gap:8px;padding:5px 9px}
  .language-control .language-label{font-size:13px;font-weight:600}
  .language-control select{max-width:145px;cursor:pointer}
  #app{padding-bottom:18px}
  .panel{transition:box-shadow .2s ease,border-color .2s ease}
  .panel:focus-within{border-color:color-mix(in srgb,var(--accent) 40%,var(--line))}
  .stats>div{transition:transform .18s ease}
  .stats>div:hover{transform:translateY(-2px)}
  html[dir=rtl] .topbar-actions,html[dir=rtl] .actions,html[dir=rtl] .check-input{direction:rtl}
  html[dir=rtl] .hits .coords{text-align:left}
  html[dir=rtl] .topbar-actions .ghost-link{margin-inline-start:auto}
  html[data-language=ar]{font-family:"Noto Sans Arabic",Tahoma,Arial,sans-serif}
  html[data-language=zh]{font-family:"Noto Sans SC","Microsoft YaHei",sans-serif}
  html[dir=rtl] .actions{justify-content:flex-start}
  html[dir=rtl] .row{direction:rtl}
  html[dir=rtl] .site-footer{text-align:right}
  html[dir=ltr] .site-footer{text-align:left}
  @media(max-width:620px){.topbar{position:relative;padding:13px 15px}.topbar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.topbar-actions .ghost-link{margin-inline-start:auto}#seedmaster-notice{margin:10px 12px 0;padding:11px 13px;align-items:flex-start}.panel{border-radius:15px}.language-control{margin-inline-end:auto}}
  @media(prefers-reduced-motion:reduce){button{transition:none}button:hover:not(:disabled){transform:none}}
</style>`;
if (!html.includes('id="seedmaster-redesign"')) html = html.replace('</head>', design + '\n</head>');

const aboutSection = `
    <section class="panel about-panel" id="about" aria-labelledby="about-title">
      <div class="about-mark" aria-hidden="true">👋</div>
      <div>
        <h2 id="about-title">About</h2>
        <p>Hi, I’m Asaf. I’m 11 years old, and I created this website to find Minecraft seeds easily and efficiently. Thank you for everything! I hope you enjoy the website and find it useful.</p>
      </div>
    </section>
`;

const notice = `
<div id="seedmaster-notice" role="note">
  <span class="notice-mark" aria-hidden="true">🧭</span>
  <div><strong>Welcome to SeedMaster</strong><br><span>Build Minecraft seed searches across structures and biomes. Choose your edition, version, distance rules and search target.</span></div>
</div>`;
if (!html.includes('id="about"')) html = html.replace('<footer class="site-footer">', aboutSection + '<footer class="site-footer">');
if (!html.includes('id="seedmaster-notice"')) {
  if (!html.includes('<body>')) throw new Error('Expected body element was not found; refusing to brand an unknown page.');
  html = html.replace('<body>', '<body>' + notice);
}
if (!html.includes('src="./i18n.js"')) html = html.replace('</body>', '  <script type="module" src="./i18n.js"></script>\n</body>');
else html = html.replace('<script src="./i18n.js"></script>', '<script type="module" src="./i18n.js"></script>');
if (!html.includes('https://asafovichov.github.io/SeedMaster/')) throw new Error('SeedMaster canonical URL replacement failed.');

const seoHead = `\n    <meta name="google-site-verification" content="A5QBI5BecoC1Ee4frapF65ZR1uf_6GjfTjwefKEZ34I" />
    <meta name="description" content="סידים במיינקראפט: מצאו סידים אמיתיים לפי כפרים, מבנים, ביומות ומרחקים. חיפוש חינמי למיינקראפט Java ו‑Bedrock, ישירות בדפדפן." />
    <meta name="keywords" content="סידים במיינקראפט, Minecraft Seeds, Minecraft seed finder, סיד מיינקראפט, Java, Bedrock" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <link rel="canonical" href="https://asafovichov.github.io/SeedMaster/" />
    <meta property="og:locale" content="he_IL" />
    <meta property="og:url" content="https://asafovichov.github.io/SeedMaster/" />
    <meta property="og:title" content="זרעים במיינקראפט | SeedMaster" />
    <meta property="og:description" content="מצאו סידים למיינקראפט לפי כפרים, מבנים וביומות. חיפוש חינמי ל‑Java ול‑Bedrock." />
    <meta property="og:image" content="https://asafovichov.github.io/SeedMaster/seedmaster-social.svg" />
    <meta property="og:image:alt" content="זרעים במיינקראפט - SeedMaster" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="זרעים במיינקראפט | SeedMaster" />
    <meta name="twitter:description" content="מצאו סידים למיינקראפט לפי מבנים וביומות." />
    <meta name="twitter:image" content="https://asafovichov.github.io/SeedMaster/seedmaster-social.svg" />
`;
html = html.replace('</head>', seoHead + '\n</head>');
html = html.replace(/<title>[^<]*<\/title>/, '<title>זרעים במיינקראפט | SeedMaster</title>');


// The generated SeedMaster image icon is written below as PNG.

const socialCard = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10251b"/><stop offset="1" stop-color="#244d35"/></linearGradient><pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#9ac49b" stroke-opacity=".12" stroke-width="2"/></pattern></defs>
<rect width="1200" height="630" fill="url(#bg)"/><rect width="1200" height="630" fill="url(#grid)"/>
<g transform="translate(130 155) scale(15)" shape-rendering="crispEdges">
<path fill="#879b3b" d="M5 1h2v2H5zM10 2h2v2h-2zM2 4h2v2H2zM7 4h2v2H7zM12 5h2v2h-2zM4 7h2v2H4zM9 8h2v2H9zM1 10h2v2H1zM6 11h2v2H6zM11 12h2v2h-2z"/>
<path fill="#b3c95a" d="M5 1h1v1H5zM10 2h1v1h-1zM2 4h1v1H2zM7 4h1v1H7zM12 5h1v1h-1zM4 7h1v1H4zM9 8h1v1H9zM1 10h1v1H1zM6 11h1v1H6zM11 12h1v1h-1z"/>
<path fill="#5c702d" d="M7 2h1v1H7zM3 6h1v1H3zM11 4h1v1h-1zM6 9h1v1H6zM13 8h1v1h-1zM3 12h1v1H3zM9 13h1v1H9z"/>
<path fill="#d1bd70" d="M4 2h1v1H4zM9 5h1v1H9zM2 8h1v1H2zM8 10h1v1H8zM13 11h1v1h-1z"/>
</g>
<text x="470" y="255" fill="#fff" font-family="Arial,sans-serif" font-size="74" font-weight="700">זרעים במיינקראפט</text>
<text x="475" y="335" fill="#c8e5c4" font-family="Arial,sans-serif" font-size="43" font-weight="600">Minecraft Seeds · SeedMaster</text>
<text x="475" y="415" fill="#e8f3e5" font-family="Arial,sans-serif" font-size="29">חיפוש סידים לפי כפרים, מבנים וביומות</text>
<text x="475" y="465" fill="#e8f3e5" font-family="Arial,sans-serif" font-size="26">Java ו‑Bedrock · חינמי · ישירות בדפדפן</text>
</svg>`;
await writeFile(file.replace(/index\.html$/, 'seedmaster-social.svg'), socialCard);

await writeFile(file, html);
await writeFile(file.replace(/index\\.html$/, "seedmaster-icon.webp"), Buffer.from(iconWebpBase64, "base64"));
await copyFile(new URL('./i18n.js', import.meta.url), file.replace(/index\.html$/, 'i18n.js'));
console.log('SeedMaster branding, about section, legal footer, responsive redesign, and stable five-language switching applied.');