/**
 * Single source for homepage SEO copy, FAQ, and prerender HTML.
 * Imported by scripts/prerender.mjs and re-exported for React via src/content/homeSeoData.ts
 */

export const HOME_H1 =
  'Free HEIC to JPG Converter — Batch Convert iPhone Photos, No Upload'

export const HOME_HERO_LEAD =
  'Turn iPhone HEIC and HEIF photos into JPG or PNG in your browser. Batch convert, adjust quality, and download a ZIP archive—your files never leave your device.'

export const HOME_META_DESCRIPTION =
  'Free HEIC to JPG converter in your browser. Bulk convert iPhone HEIC files on Windows 10/11, set JPG quality, ZIP download. No upload, no sign-up.'

export const HOME_FAQ = [
  {
    q: 'Are my HEIC files uploaded to a server?',
    a: 'No. This tool decodes HEIC and HEIF with the heic2any library and encodes JPG or PNG through the browser Canvas API. Your photos stay on your computer or phone; they are not sent to our servers for conversion.',
  },
  {
    q: 'What is the default output format?',
    a: 'JPG is the default because it opens everywhere—Windows Photos, Android galleries, email attachments, and most web upload forms. You can switch the batch format or individual files to PNG when you need a lossless image without JPEG compression.',
  },
  {
    q: 'Can I convert multiple HEIC files at once?',
    a: 'Yes. Add several .heic or .heif files to the queue, set a global quality level and output format, run Convert all, then download each JPG or PNG separately or grab one ZIP file that contains every converted image.',
  },
  {
    q: 'Does this HEIC to JPG converter work on Windows without installing codecs?',
    a: 'Yes. Windows 10 and Windows 11 often cannot preview HEIC until you install extra codecs or use a store app. This page runs entirely in Chrome, Edge, or Firefox, so you can convert iPhone photos to JPG without installing a HEIC viewer or using a cloud upload service.',
  },
  {
    q: 'What quality setting should I use for JPG?',
    a: 'The default quality is 85, which balances file size and visual detail for sharing and printing. Lower the slider for smaller files; raise it toward 95 when you want maximum detail. PNG ignores the quality slider because it is lossless.',
  },
]

const INTERNAL_LINKS = [
  { href: '/how-to-convert-heic-to-jpg-in-the-browser', label: 'How to convert HEIC to JPG in the browser' },
  { href: '/how-to-convert-heic-to-jpg-on-windows', label: 'How to convert HEIC to JPG on Windows' },
  { href: '/how-to-stop-iphone-saving-photos-as-heic', label: 'Stop iPhone saving photos as HEIC' },
  { href: '/convert-heic-to-jpg-on-windows-11', label: 'Convert HEIC to JPG on Windows 11' },
  { href: '/bulk-convert-heic-to-jpg', label: 'Bulk convert HEIC to JPG' },
  { href: '/heic-to-png', label: 'HEIC to PNG converter' },
  { href: '/about', label: 'About this converter' },
  { href: '/privacy', label: 'Privacy policy' },
]

const HUB_URL = 'https://web-free.site/'

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Visible homepage markup for dist/index.html inside #root (one h1). */
export function buildHomePrerenderHtml() {
  const faqHtml = HOME_FAQ.map(
    (f) =>
      `<div class="home-faq-item"><h3 class="home-faq-q">${escapeHtml(f.q)}</h3><p class="home-faq-a">${escapeHtml(f.a)}</p></div>`,
  ).join('\n')

  const linksHtml = INTERNAL_LINKS.map(
    (l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`,
  ).join('\n')

  return `<div class="home-prerender-shell">
<section class="home-prerender-hero">
<h1>${escapeHtml(HOME_H1)}</h1>
<p class="home-prerender-lead">${escapeHtml(HOME_HERO_LEAD)}</p>
</section>
<section class="home-prerender-converter" aria-label="HEIC to JPG converter">
<p class="home-prerender-note">Add .heic or .heif files using the drop zone and batch controls (loaded with JavaScript). Output is JPG by default or PNG if you change the format; use the quality slider and Download ZIP for batches.</p>
</section>
<article id="home-seo-content" class="home-seo-article">
<h2>What are HEIC and HEIF?</h2>
<p>HEIC (High Efficiency Image Container) and HEIF (High Efficiency Image Format) are the default photo formats on modern iPhones and many iPads. Apple adopted them because they store high-quality images at roughly half the file size of older JPEG files. That efficiency helps your camera roll stay smaller, but the format is not universal outside the Apple ecosystem.</p>
<p>A .heic file is really a container: it can hold one image or a short burst sequence, and it often uses HEVC-based compression. When you AirDrop photos to a Windows PC, attach them to a web form, or open them in an older app, you may see a generic icon instead of a preview. That is compatibility, not corruption—the file is valid, but the program simply does not understand HEIC.</p>

<h2>Why Windows, Android, and web forms struggle with HEIC</h2>
<p>Microsoft Windows 10 and Windows 11 do not ship with full HEIC support in every viewer. Photos may ask you to install a paid extension from the Microsoft Store, and File Explorer thumbnails can stay blank until you do. Android devices and Chromebooks show similar gaps unless the gallery app explicitly supports HEIC. Many employment portals, insurance sites, and listing services still accept only JPG or PNG uploads.</p>
<p>Converting HEIC to JPG before you share or archive photos removes that friction. JPG is the de facto standard for email, social posts, printing kiosks, and legacy desktop software. Keeping a JPG copy alongside your originals is a practical workflow when you work across Windows, Mac, iPhone, and the web.</p>

<h2>How to use this HEIC to JPG converter</h2>
<ol>
<li>Open this page in a modern browser such as Chrome, Microsoft Edge, Firefox, or Safari.</li>
<li>Drag and drop one or more .heic or .heif files onto the converter, or click to browse your folder.</li>
<li>Leave JPG selected for everyday sharing, or choose PNG if you need a lossless image for design work.</li>
<li>Adjust the quality slider (default 85) to balance file size and sharpness for JPG output.</li>
<li>Click Convert on a single file or use Convert all to process the entire batch in your browser tab.</li>
<li>Download individual converted files or use Download ZIP to save every finished JPG or PNG in one archive.</li>
</ol>
<p>Decoding uses the open-source <strong>heic2any</strong> library in JavaScript; encoding to JPG or PNG uses the HTML5 Canvas API. Batch packaging uses JSZip when you download a ZIP. None of these steps upload your source photos.</p>

<h2>JPG versus PNG output</h2>
<p><strong>JPG</strong> is the right default for most iPhone photo exports. It produces smaller files that look great on screens, in slideshows, and in documents. The quality slider controls JPEG compression—higher values keep more detail; lower values shrink files for quick sharing.</p>
<p><strong>PNG</strong> avoids JPEG artifacts and is useful when you need pixels preserved for cropping, overlays, or further editing. PNG files are larger than JPG at the same resolution. Select PNG from the batch format dropdown or per file before you convert. This tool does not add transparency that was not already present; it simply exports a raster PNG from your decoded photo.</p>

<h2>Tips for iPhone, Windows, and large batches</h2>
<ul>
<li>On iPhone, you can shoot in <strong>Most Compatible</strong> (Settings → Camera → Formats) so new photos save as JPG automatically. Existing HEIC shots still benefit from this converter.</li>
<li>On Windows 10 or 11, copy HEIC files from your phone via USB, iCloud for Windows, or cloud storage, then convert here in Edge or Chrome—no HEIC codec install required.</li>
<li>For large batches, add every file from a vacation or event, set one global quality, run Convert all, and download a single ZIP instead of saving dozens of files one by one.</li>
<li>If a file fails, confirm the extension is .heic or .heif and that the browser tab has enough memory for very large panoramas.</li>
</ul>

<h2>Privacy: local conversion, no account</h2>
<p>This HEIC to JPG converter is designed for privacy-conscious users. Processing happens entirely in your browser session. We do not require an account, and your image bytes are not transmitted to our servers for decoding. Standard site analytics may record page views, but your photo content is not part of that data. For details, read our <a href="/privacy">privacy policy</a>.</p>

<h2>More guides and tools on this site</h2>
<p>Explore step-by-step write-ups and related converters without leaving the web-free.site family:</p>
<ul class="home-seo-links">
${linksHtml}
<li><a href="${HUB_URL}">More free tools on web-free.site</a></li>
</ul>
<p>Terms and contact: <a href="/terms">terms of use</a> and <a href="/contact">contact</a>.</p>

<h2>Frequently asked questions</h2>
${faqHtml}
</article>
</div>`
}

export function buildHomeFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}