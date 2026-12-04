import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Dropzone } from '../components/Dropzone';
import { BatchConverter } from '../components/BatchConverter';
import type { ImageItem } from '../types';
import { LONG_FORM_HOW_TO_GUIDES, type LongFormHowToGuide } from '../content/howToGuidesData';

export type HowToConfig = {
  path: string;
  title: string;
  intro: string;
  steps: string[];
  tips?: string[];
};

export const HOW_TO_PAGES: Record<string, HowToConfig> = {
  '/how-to-convert-heic-to-jpg-in-the-browser': {
    path: '/how-to-convert-heic-to-jpg-in-the-browser',
    title: 'How to convert HEIC to JPG in the browser',
    intro:
      'You can turn iPhone HEIC photos into JPG without installing software or uploading files to a server. This page walks through the process using our private client-side converter.',
    steps: [
      'Copy .heic or .heif files from your phone or camera to your computer.',
      'Open this site in Chrome, Edge, Firefox, or Safari.',
      'Drop the files into the converter below (or click to browse).',
      'Leave the output format on JPG and adjust the quality slider if needed.',
      'Click Convert on each file or use Convert all, then download JPGs or a ZIP.',
    ],
    tips: ['Nothing is uploaded: decoding uses heic2any locally in your tab.'],
  },
  '/convert-heic-to-jpg-on-windows-11': {
    path: '/convert-heic-to-jpg-on-windows-11',
    title: 'Convert HEIC to JPG on Windows 11',
    intro:
      'Windows 11 Photos and older viewers often refuse HEIC files from iPhones. Use this browser tool instead of paid extensions or cloud converters.',
    steps: [
      'Transfer HEIC files via USB, iCloud Drive, or email attachments.',
      'In Windows 11, open Microsoft Edge or Google Chrome.',
      'Visit this converter and add your HEIC files.',
      'Convert to JPG and save outputs to your Pictures folder.',
    ],
    tips: ['No HEIC codec install is required because decoding happens in the browser.'],
  },
  '/bulk-convert-heic-to-jpg': {
    path: '/bulk-convert-heic-to-jpg',
    title: 'Bulk convert HEIC to JPG',
    intro: 'Process a vacation folder or entire camera roll: queue many HEIC files, convert in one pass, and download a single ZIP of JPG images.',
    steps: [
      'Select multiple .heic/.heif files at once in the file picker.',
      'Apply a global JPG quality with the batch slider.',
      'Run Convert all and wait for the queue to finish.',
      'Click Download ZIP to save every converted JPG in one archive.',
    ],
  },
};

function HtmlParagraph({ html }: { html: string }) {
  return <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: html }} />;
}

function LongFormGuideBody({ guide }: { guide: LongFormHowToGuide }) {
  return (
    <article className="how-to-guide-article space-y-8 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed border-t border-zinc-200/80 dark:border-white/10 pt-8 [&_a]:text-emerald-700 [&_a]:dark:text-emerald-400 [&_a]:font-semibold [&_a:hover]:underline">
      {guide.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <HtmlParagraph key={p.slice(0, 48)} html={p} />
          ))}
          {section.orderedSteps?.length ? (
            <ol className="list-decimal pl-5 space-y-2">
              {section.orderedSteps.map((step) => (
                <li key={step} dangerouslySetInnerHTML={{ __html: step }} />
              ))}
            </ol>
          ) : null}
          {section.bullets?.length ? (
            <ul className="list-disc pl-5 space-y-2">
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-zinc-950 dark:text-white">Frequently asked questions</h2>
        <div className="space-y-4">
          {guide.faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-xl border border-zinc-200/80 dark:border-white/10 p-4 bg-white/70 dark:bg-[#0A0A0C]/70"
            >
              <h3 className="font-bold text-zinc-950 dark:text-white text-base mb-2">{f.q}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm">
        Ready to convert? Use the tool above or{' '}
        <a href="/" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
          open the free HEIC to JPG converter homepage
        </a>
        . More utilities are listed in the More free tools section at the bottom of this page.
      </p>
    </article>
  );
}

interface Props extends HowToConfig {
  items: ImageItem[];
  onFilesSelected: (files: File[]) => void;
  onUpdateItem: (id: string, updates: Partial<ImageItem>) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onConvertItem: (id: string) => Promise<void>;
  onConvertAll: () => Promise<void>;
  onDownloadZip: () => Promise<void>;
  onPreviewImage: (item: ImageItem) => void;
  isProcessingAll: boolean;
}

export const HowToPage: React.FC<Props> = ({
  path,
  title,
  intro,
  steps,
  tips,
  items,
  onFilesSelected,
  ...rest
}) => {
  const longForm = LONG_FORM_HOW_TO_GUIDES[path];

  return (
    <div className="space-y-10 max-w-3xl mx-auto">
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{intro}</p>
        <h2 className="text-lg font-bold text-zinc-950 dark:text-white pt-2">Quick steps</h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {tips?.length ? (
          <ul className="space-y-1 text-sm">
            {tips.map((t) => (
              <li key={t} className="flex gap-2 items-start text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <Dropzone onFilesSelected={onFilesSelected} isProcessing={rest.isProcessingAll} heicOnly />
      {items.length > 0 ? <BatchConverter items={items} {...rest} /> : null}

      {longForm ? <LongFormGuideBody guide={longForm} /> : null}
    </div>
  );
};

export function getHowToRouteConfig(normalizedPath: string): HowToConfig | undefined {
  const longForm = LONG_FORM_HOW_TO_GUIDES[normalizedPath];
  if (longForm) {
    return {
      path: longForm.path,
      title: longForm.title,
      intro: longForm.intro,
      steps: longForm.steps,
      tips: longForm.tips,
    };
  }
  return HOW_TO_PAGES[normalizedPath];
}