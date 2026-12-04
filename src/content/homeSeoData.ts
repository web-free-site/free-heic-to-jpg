/** Re-exports homepage SEO strings shared with scripts/home-seo-content.mjs — keep FAQ text in sync when editing. */
export const HOME_H1 =
  'Free HEIC to JPG Converter — Batch Convert iPhone Photos, No Upload'

export const HOME_HERO_LEAD =
  'Turn iPhone HEIC and HEIF photos into JPG or PNG in your browser. Batch convert, adjust quality, and download a ZIP archive—your files never leave your device.'

export const HOME_FAQ: { q: string; a: string }[] = [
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

export const HOME_INTERNAL_LINKS = [
  { href: '/how-to-convert-heic-to-jpg-in-the-browser', label: 'How to convert HEIC to JPG in the browser' },
  { href: '/how-to-convert-heic-to-jpg-on-windows', label: 'How to convert HEIC to JPG on Windows' },
  { href: '/how-to-stop-iphone-saving-photos-as-heic', label: 'Stop iPhone saving photos as HEIC' },
  { href: '/convert-heic-to-jpg-on-windows-11', label: 'Convert HEIC to JPG on Windows 11' },
  { href: '/bulk-convert-heic-to-jpg', label: 'Bulk convert HEIC to JPG' },
  { href: '/heic-to-png', label: 'HEIC to PNG converter' },
  { href: '/about', label: 'About this converter' },
  { href: '/privacy', label: 'Privacy policy' },
]

export const HUB_URL = 'https://web-free.site/'