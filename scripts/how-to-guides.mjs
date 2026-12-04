/**
 * Prerender metadata for long-form how-to guides. Keep titles, descriptions, and FAQ text aligned with
 * src/content/howToGuidesData.ts when editing.
 */

export const LONG_FORM_GUIDE_PRERENDER = [
  {
    path: '/how-to-convert-heic-to-jpg-on-windows',
    title: 'How to Convert HEIC to JPG on Windows — Open iPhone Photos on PC',
    description:
      'Step-by-step guide to open and convert iPhone HEIC photos on a Windows 10 or Windows 11 PC without uploading files. Transfer, convert in the browser, and save JPG.',
    h1: 'How to convert HEIC to JPG on Windows',
    trailingSlash: true,
    snippet:
      '<p>Copy HEIC files from your iPhone, open this converter in Edge or Chrome, and save JPG files without installing Microsoft HEIC codecs or uploading to the cloud.</p>',
    howToSteps: [
      'Copy .heic or .heif files from your iPhone to a folder on your PC.',
      'Open Edge, Chrome, or Firefox and visit the free HEIC to JPG converter.',
      'Add files via drag-and-drop or the file picker.',
      'Set JPG output and quality, then run Convert or Convert all.',
      'Download JPG files or a ZIP archive to your Pictures folder.',
    ],
    faqs: [
      {
        q: 'Do I have to install the Microsoft HEIC codec on Windows?',
        a: 'No, not for this workflow. The browser-based converter decodes HEIC without the Store extensions.',
      },
      {
        q: 'Will converting HEIC to JPG reduce image quality?',
        a: 'JPG uses compression. At the default quality setting you should see little difference on screen.',
      },
      {
        q: 'Are my photos uploaded when I use this Windows guide?',
        a: 'No. Decoding and encoding happen in your browser session.',
      },
      {
        q: 'Can I convert HEIC on Windows 10 as well as Windows 11?',
        a: 'Yes. Recent Chrome, Edge, or Firefox on Windows 10 or 11 can run the client-side converter.',
      },
      {
        q: 'What if File Explorer shows zero-byte or broken HEIC files?',
        a: 'Re-copy from the iPhone or re-download from iCloud and confirm the .heic extension.',
      },
    ],
  },
  {
    path: '/how-to-stop-iphone-saving-photos-as-heic',
    title: 'How to Stop iPhone Saving Photos as HEIC — Use Most Compatible (JPG)',
    description:
      'Change iPhone camera settings from High Efficiency (HEIC) to Most Compatible (JPG), and convert existing HEIC photos to JPG on your computer or in the browser.',
    h1: 'How to stop iPhone saving photos as HEIC',
    trailingSlash: true,
    snippet:
      '<p>Open Settings → Camera → Formats on iPhone, choose Most Compatible for new JPG photos, and convert existing HEIC shots in the browser.</p>',
    howToSteps: [
      'On iPhone, open Settings → Camera → Formats.',
      'Tap Most Compatible instead of High Efficiency.',
      'Take a test photo and verify a .jpg extension on your PC.',
      'Convert existing HEIC photos with the browser HEIC to JPG tool.',
    ],
    faqs: [
      {
        q: 'Does Most Compatible make every old photo JPG automatically?',
        a: 'No. It only affects new photos you take after you change the setting.',
      },
      {
        q: 'Where is the Formats option if I do not see it?',
        a: 'Formats appears on iPhones that support HEIC; update iOS if the menu is missing on a supported phone.',
      },
      {
        q: 'Will JPG files be much larger than HEIC?',
        a: 'Often yes—JPEG can be roughly twice the size or more at the same resolution.',
      },
      {
        q: 'Can I convert HEIC to JPG without iTunes or the App Store?',
        a: 'Yes. Copy photos to a computer and use the browser converter on this site.',
      },
      {
        q: 'Do Live Photos still work in Most Compatible mode?',
        a: 'Live Photos can still be captured; sharing the still frame to other devices usually yields a JPG.',
      },
    ],
  },
]

export function buildHowToGuideJsonLd(page) {
  const url = `https://free-heic-to-jpg.web-free.site${page.path}/`
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    name: page.title,
    description: page.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: 'web-free.site' },
    publisher: { '@type': 'Organization', name: 'web-free.site' },
  }
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: page.h1,
    description: page.description,
    step: page.howToSteps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text,
    })),
  }
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return JSON.stringify([article, howTo, faq])
}