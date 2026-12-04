export type GuideFaq = { q: string; a: string }

export type GuideSection = {
  heading: string
  paragraphs: string[]
  orderedSteps?: string[]
  bullets?: string[]
}

export type LongFormHowToGuide = {
  path: string
  title: string
  metaTitle: string
  metaDescription: string
  intro: string
  steps: string[]
  tips?: string[]
  sections: GuideSection[]
  faqs: GuideFaq[]
}

export const HOW_TO_CONVERT_HEIC_ON_WINDOWS: LongFormHowToGuide = {
  path: '/how-to-convert-heic-to-jpg-on-windows',
  title: 'How to convert HEIC to JPG on Windows',
  metaTitle: 'How to Convert HEIC to JPG on Windows — Open iPhone Photos on PC',
  metaDescription:
    'Step-by-step guide to open and convert iPhone HEIC photos on a Windows 10 or Windows 11 PC without uploading files. Transfer, convert in the browser, and save JPG.',
  intro:
    'When you copy photos from an iPhone to a Windows PC, File Explorer and the Photos app often show a blank icon or ask you to install a HEIC extension. You do not need paid codecs or a cloud upload to get usable JPG files. This guide explains how to move HEIC images to your computer and convert them privately in your browser.',
  steps: [
    'Copy .heic or .heif files from your iPhone to a folder on your PC (USB, iCloud for Windows, or cloud storage).',
    'Open Microsoft Edge, Google Chrome, or Firefox and go to the free HEIC to JPG converter on this site.',
    'Drag the files into the converter or use the file picker to select them from your Pictures or Downloads folder.',
    'Keep JPG as the output format, adjust quality if needed (85 is a good default), then click Convert or Convert all.',
    'Download individual JPG files or one ZIP archive and open them in Photos, Paint, or any app that expects .jpg.',
  ],
  tips: [
    'Decoding runs locally with heic2any—your photos are not uploaded to a server for conversion.',
    'For dozens of vacation shots, use Convert all and Download ZIP instead of saving one file at a time.',
  ],
  sections: [
    {
      heading: 'Why Windows struggles with HEIC',
      paragraphs: [
        'Apple’s default camera format on modern iPhones is HEIC (High Efficiency Image Container). It keeps file sizes small while preserving detail, which is great on the phone. On Windows, support is inconsistent: Windows 10 and Windows 11 can open some HEIC files only after you install the “HEIF Image Extensions” and “HEVC Video Extensions” from the Microsoft Store, and thumbnails in File Explorer may stay missing even then.',
        'That mismatch is a format problem, not a sign that your photos are damaged. Employment sites, insurance portals, older photo editors, and many email clients still expect JPG or PNG. Converting HEIC to JPG on your PC gives you files that open everywhere without arguing with codecs.',
      ],
    },
    {
      heading: 'Get HEIC files from your iPhone onto your PC',
      paragraphs: [
        'Pick the transfer method that matches how you usually sync. Any of these work as long as the files land in a normal folder with a .heic or .heif extension.',
      ],
      bullets: [
        'USB cable: Unlock the iPhone, trust the PC if prompted, then in File Explorer open Apple iPhone → Internal Storage → DCIM and copy the folders you need.',
        'iCloud for Windows: Turn on Photos in the iCloud app so HEIC originals download; locate them under iCloud Photos or your chosen sync folder.',
        'Cloud drive: Upload from the phone to OneDrive, Google Drive, or Dropbox, then download on the PC (files usually keep the HEIC extension).',
        'Email or messaging: Fine for a few images; rename if the extension was stripped and the file still opens as HEIC.',
      ],
    },
    {
      heading: 'Convert HEIC to JPG in the browser (no install)',
      paragraphs: [
        'Instead of installing store codecs or sending pictures to a random online converter, use the converter embedded below on this page. It runs entirely in your browser tab: HEIC is decoded with the open-source heic2any library and written to JPG through the HTML5 Canvas API.',
        'Open Edge or Chrome on Windows, add your files, set JPG quality, and save outputs to Documents or Pictures. Processing stays on your machine, which matters for family photos, IDs, and work documents.',
      ],
      orderedSteps: [
        'Visit the <a href="/">free HEIC to JPG converter</a> (homepage) if you navigated here from search.',
        'Drop one or more HEIC files onto the upload area.',
        'Confirm the batch format is JPG and move the quality slider (85 balances size and sharpness).',
        'Click Convert all for a folder of images, wait for the queue to finish, then Download ZIP or save files individually.',
        'Double-click a JPG in File Explorer to confirm it opens in Photos or your default viewer.',
      ],
    },
    {
      heading: 'When to use JPG quality and batch ZIP',
      paragraphs: [
        'JPG is lossy: higher quality means larger files. For printing or archiving favorites, try 90–92. For email and chat, 80–85 is usually enough. If you need lossless output for design work, switch the format to PNG on the <a href="/heic-to-png">HEIC to PNG</a> page instead.',
        'After a trip or event you might have hundreds of HEIC files. Select them all in the file picker, run one batch conversion, and download a single ZIP rather than converting in small groups.',
      ],
    },
    {
      heading: 'Related guides',
      paragraphs: [
        'If you also use a Mac or only need a quick browser workflow, see <a href="/how-to-convert-heic-to-jpg-in-the-browser">how to convert HEIC to JPG in the browser</a>. To stop new iPhone shots from saving as HEIC, read <a href="/how-to-stop-iphone-saving-photos-as-heic">how to stop iPhone saving photos as HEIC</a>. For large folders, try the <a href="/bulk-convert-heic-to-jpg">bulk HEIC to JPG</a> walkthrough.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I have to install the Microsoft HEIC codec on Windows?',
      a: 'No, not for this workflow. The browser-based converter decodes HEIC without the Store extensions. You may still install codecs if you want native previews in File Explorer, but conversion here does not depend on them.',
    },
    {
      q: 'Will converting HEIC to JPG reduce image quality?',
      a: 'JPG uses compression. At the default quality setting you should see little difference on screen. Extreme cropping or printing very large may benefit from a higher quality slider or PNG output.',
    },
    {
      q: 'Are my photos uploaded when I use this Windows guide?',
      a: 'No. Decoding and encoding happen in your browser session. Your image bytes are not sent to our servers for conversion.',
    },
    {
      q: 'Can I convert HEIC on Windows 10 as well as Windows 11?',
      a: 'Yes. Any recent version of Chrome, Edge, or Firefox on Windows 10 or 11 can run the client-side converter as long as JavaScript is enabled.',
    },
    {
      q: 'What if File Explorer shows zero-byte or broken HEIC files?',
      a: 'Re-copy from the iPhone or re-download from iCloud. If the file is intact but still fails in the browser, check that the extension is .heic or .heif and that the tab has enough memory for very large panoramas.',
    },
  ],
}

export const HOW_TO_STOP_IPHONE_HEIC: LongFormHowToGuide = {
  path: '/how-to-stop-iphone-saving-photos-as-heic',
  title: 'How to stop iPhone saving photos as HEIC',
  metaTitle: 'How to Stop iPhone Saving Photos as HEIC — Use Most Compatible (JPG)',
  metaDescription:
    'Change iPhone camera settings from High Efficiency (HEIC) to Most Compatible (JPG), and convert existing HEIC photos to JPG on your computer or in the browser.',
  intro:
    'By default, many iPhones save photos in HEIC format to save storage space. That is fine inside Apple’s ecosystem but awkward on Windows PCs, older apps, and websites that only accept JPG. You can tell the Camera app to shoot JPG going forward and still convert HEIC files you already have.',
  steps: [
    'On your iPhone, open Settings → Camera → Formats.',
    'Tap Most Compatible instead of High Efficiency.',
    'Take a test photo and AirDrop or copy it to a PC—you should see a .jpg extension.',
    'For existing HEIC shots, transfer them to your computer and use the converter below or on the homepage to export JPG copies.',
  ],
  tips: [
    'Most Compatible applies to new photos only; older HEIC files in your library stay HEIC until you convert or export them.',
    'Live Photos and some ProRAW settings interact with formats—check Formats after a major iOS update.',
  ],
  sections: [
    {
      heading: 'HEIC vs JPG on iPhone',
      paragraphs: [
        'High Efficiency (HEIC/HEIF) stores roughly half the data of JPEG at similar visible quality, so your iCloud and on-device library grow more slowly. Apple uses it as the default on supported devices.',
        'Most Compatible tells the Camera to save new still photos as JPEG and new videos as H.264, which nearly every desktop, Android phone, and web form understands. You trade a bit of storage for compatibility, which is the right choice if you constantly move photos to a Windows PC or upload them to third-party sites.',
      ],
    },
    {
      heading: 'Switch iPhone camera to Most Compatible',
      paragraphs: [
        'The setting takes a few seconds and does not delete your existing library. Only new captures use JPG.',
      ],
      orderedSteps: [
        'Open the Settings app on your iPhone or iPad.',
        'Scroll to Camera and tap it.',
        'Tap Formats at the top of the list.',
        'Select Most Compatible (not High Efficiency).',
        'Optional: connect to a PC and shoot one test picture to confirm the file ends in .jpg.',
      ],
    },
    {
      heading: 'What changes—and what does not',
      paragraphs: [
        'New photos from the Camera app save as JPG. Screenshots were already PNG and are unaffected. Burst sequences and Live Photos follow Apple’s rules for Most Compatible; you may see slightly larger files than HEIC.',
        'Photos already in your library remain HEIC until you change them. iCloud Photos keeps originals; enabling Most Compatible does not rewrite ten thousand old files overnight.',
      ],
      bullets: [
        'Sharing from Photos to a Windows PC may still transcode depending on the share sheet—verify with a USB copy if compatibility matters.',
        'If you re-enable High Efficiency later, only new shots revert to HEIC.',
        'Some third-party camera apps have their own format settings independent of Apple’s Formats menu.',
      ],
    },
    {
      heading: 'Convert existing HEIC photos to JPG',
      paragraphs: [
        'After you change the setting, you will still have HEIC images from last month or last year. On a Windows or Mac computer, the fastest approach for many files is the free <a href="/">HEIC to JPG converter</a> on this site: add files, convert in the browser, download JPG or a ZIP. Nothing is uploaded to a cloud converter.',
        'On iPhone itself you can sometimes use Share → Save to Files or export through Photos, but batch work is easier on a desktop with a keyboard and large screen. For a full folder, see <a href="/bulk-convert-heic-to-jpg">bulk convert HEIC to JPG</a>. PC users should read <a href="/how-to-convert-heic-to-jpg-on-windows">how to convert HEIC to JPG on Windows</a> for transfer tips.',
      ],
    },
    {
      heading: 'When to keep HEIC instead',
      paragraphs: [
        'If you live entirely inside Apple devices and iCloud, High Efficiency is reasonable—you save space and keep quality. Switch to Most Compatible when Windows, Android, or the web is part of your daily workflow, or when a site rejects uploads.',
        'You can also leave the phone on HEIC and convert only the files you need to share. The converter below is built for that selective workflow.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does Most Compatible make every old photo JPG automatically?',
      a: 'No. It only affects new photos you take after you change the setting. Existing HEIC images stay HEIC until you export or convert them.',
    },
    {
      q: 'Where is the Formats option if I do not see it?',
      a: 'Formats appears on iPhones that support HEIC. Very old devices that never shot HEIC may not show the menu. Update iOS if Camera → Formats is missing on a supported phone.',
    },
    {
      q: 'Will JPG files be much larger than HEIC?',
      a: 'Often yes—JPEG at the same resolution can be roughly twice the size or more. Many people accept that trade for easier sharing with Windows and web uploads.',
    },
    {
      q: 'Can I convert HEIC to JPG without iTunes or the App Store?',
      a: 'Yes. Copy photos to a computer and use the browser converter on this page. No Apple software is required for that conversion path.',
    },
    {
      q: 'Do Live Photos still work in Most Compatible mode?',
      a: 'Live Photos can still be captured; Apple stores them in a compatible structure. If you share only the still frame to a non-Apple device, you usually get a normal JPG still image.',
    },
  ],
}

export const LONG_FORM_HOW_TO_GUIDES: Record<string, LongFormHowToGuide> = {
  [HOW_TO_CONVERT_HEIC_ON_WINDOWS.path]: HOW_TO_CONVERT_HEIC_ON_WINDOWS,
  [HOW_TO_STOP_IPHONE_HEIC.path]: HOW_TO_STOP_IPHONE_HEIC,
}

/** Short legacy guides (original pages) — re-exported keys for navigation lists */
export const ALL_GUIDE_PATHS = [
  '/how-to-convert-heic-to-jpg-in-the-browser',
  '/how-to-convert-heic-to-jpg-on-windows',
  '/how-to-stop-iphone-saving-photos-as-heic',
  '/convert-heic-to-jpg-on-windows-11',
  '/bulk-convert-heic-to-jpg',
] as const

export const GUIDE_NAV_LABELS: Record<string, string> = {
  '/how-to-convert-heic-to-jpg-in-the-browser': 'How to convert in the browser',
  '/how-to-convert-heic-to-jpg-on-windows': 'HEIC to JPG on Windows',
  '/how-to-stop-iphone-saving-photos-as-heic': 'Stop iPhone HEIC format',
  '/convert-heic-to-jpg-on-windows-11': 'HEIC on Windows 11',
  '/bulk-convert-heic-to-jpg': 'Bulk convert HEIC',
}