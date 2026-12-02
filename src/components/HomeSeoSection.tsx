import React from 'react'
import { HOME_FAQ, HOME_INTERNAL_LINKS, HUB_URL } from '../content/homeSeoData'

export const HomeSeoSection: React.FC = () => {
  return (
    <article
      id="home-seo-content"
      className="home-seo-article max-w-3xl mx-auto text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-6 pt-4 border-t border-zinc-200/80 dark:border-white/10"
    >
      <h2 className="text-xl font-bold text-zinc-950 dark:text-white">What are HEIC and HEIF?</h2>
      <p>
        HEIC (High Efficiency Image Container) and HEIF (High Efficiency Image Format) are the default photo formats on
        modern iPhones and many iPads. Apple adopted them because they store high-quality images at roughly half the
        file size of older JPEG files. That efficiency helps your camera roll stay smaller, but the format is not
        universal outside the Apple ecosystem.
      </p>
      <p>
        A .heic file is really a container: it can hold one image or a short burst sequence, and it often uses
        HEVC-based compression. When you AirDrop photos to a Windows PC, attach them to a web form, or open them in an
        older app, you may see a generic icon instead of a preview. That is compatibility, not corruption—the file is
        valid, but the program simply does not understand HEIC.
      </p>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">
        Why Windows, Android, and web forms struggle with HEIC
      </h2>
      <p>
        Microsoft Windows 10 and Windows 11 do not ship with full HEIC support in every viewer. Photos may ask you to
        install a paid extension from the Microsoft Store, and File Explorer thumbnails can stay blank until you do.
        Android devices and Chromebooks show similar gaps unless the gallery app explicitly supports HEIC. Many
        employment portals, insurance sites, and listing services still accept only JPG or PNG uploads.
      </p>
      <p>
        Converting HEIC to JPG before you share or archive photos removes that friction. JPG is the de facto standard
        for email, social posts, printing kiosks, and legacy desktop software. Keeping a JPG copy alongside your
        originals is a practical workflow when you work across Windows, Mac, iPhone, and the web.
      </p>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">How to use this HEIC to JPG converter</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Open this page in a modern browser such as Chrome, Microsoft Edge, Firefox, or Safari.</li>
        <li>Drag and drop one or more .heic or .heif files onto the converter, or click to browse your folder.</li>
        <li>Leave JPG selected for everyday sharing, or choose PNG if you need a lossless image for design work.</li>
        <li>Adjust the quality slider (default 85) to balance file size and sharpness for JPG output.</li>
        <li>Click Convert on a single file or use Convert all to process the entire batch in your browser tab.</li>
        <li>Download individual converted files or use Download ZIP to save every finished JPG or PNG in one archive.</li>
      </ol>
      <p>
        Decoding uses the open-source <strong className="font-semibold text-zinc-900 dark:text-zinc-100">heic2any</strong>{' '}
        library in JavaScript; encoding to JPG or PNG uses the HTML5 Canvas API. Batch packaging uses JSZip when you
        download a ZIP. None of these steps upload your source photos.
      </p>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">JPG versus PNG output</h2>
      <p>
        <strong className="font-semibold text-zinc-900 dark:text-zinc-100">JPG</strong> is the right default for most
        iPhone photo exports. It produces smaller files that look great on screens, in slideshows, and in documents. The
        quality slider controls JPEG compression—higher values keep more detail; lower values shrink files for quick
        sharing.
      </p>
      <p>
        <strong className="font-semibold text-zinc-900 dark:text-zinc-100">PNG</strong> avoids JPEG artifacts and is
        useful when you need pixels preserved for cropping, overlays, or further editing. PNG files are larger than JPG
        at the same resolution. Select PNG from the batch format dropdown or per file before you convert. This tool does
        not add transparency that was not already present; it simply exports a raster PNG from your decoded photo.
      </p>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">Tips for iPhone, Windows, and large batches</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          On iPhone, you can shoot in <strong className="font-semibold">Most Compatible</strong> (Settings → Camera →
          Formats) so new photos save as JPG automatically. Existing HEIC shots still benefit from this converter.
        </li>
        <li>
          On Windows 10 or 11, copy HEIC files from your phone via USB, iCloud for Windows, or cloud storage, then
          convert here in Edge or Chrome—no HEIC codec install required.
        </li>
        <li>
          For large batches, add every file from a vacation or event, set one global quality, run Convert all, and
          download a single ZIP instead of saving dozens of files one by one.
        </li>
        <li>
          If a file fails, confirm the extension is .heic or .heif and that the browser tab has enough memory for very
          large panoramas.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">Privacy: local conversion, no account</h2>
      <p>
        This HEIC to JPG converter is designed for privacy-conscious users. Processing happens entirely in your browser
        session. We do not require an account, and your image bytes are not transmitted to our servers for decoding.
        Standard site analytics may record page views, but your photo content is not part of that data. For details, read
        our{' '}
        <a href="/privacy" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
          privacy policy
        </a>
        .
      </p>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">More guides and tools on this site</h2>
      <p>Explore step-by-step write-ups and related converters without leaving the web-free.site family:</p>
      <ul className="home-seo-links list-disc pl-5 space-y-1.5">
        {HOME_INTERNAL_LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <a href={HUB_URL} className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
            More free tools on web-free.site
          </a>
        </li>
      </ul>
      <p>
        Terms and contact:{' '}
        <a href="/terms" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
          terms of use
        </a>{' '}
        and{' '}
        <a href="/contact" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
          contact
        </a>
        .
      </p>

      <h2 className="text-xl font-bold text-zinc-950 dark:text-white pt-2">Frequently asked questions</h2>
      <div className="space-y-5">
        {HOME_FAQ.map((f) => (
          <div key={f.q} className="home-faq-item rounded-xl border border-zinc-200/80 dark:border-white/10 p-4 bg-white/70 dark:bg-[#0A0A0C]/70">
            <h3 className="home-faq-q font-bold text-zinc-950 dark:text-white text-base mb-2">{f.q}</h3>
            <p className="home-faq-a text-zinc-600 dark:text-zinc-400">{f.a}</p>
          </div>
        ))}
      </div>
    </article>
  )
}