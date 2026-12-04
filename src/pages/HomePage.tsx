import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { Dropzone } from '../components/Dropzone';
import { BatchConverter } from '../components/BatchConverter';
import { HomeSeoSection } from '../components/HomeSeoSection';
import { HomeGuidesSection } from '../components/HomeGuidesSection';
import { HOME_H1, HOME_HERO_LEAD } from '../content/homeSeoData';
import type { ImageItem, TargetFormat } from '../types';

interface HomePageProps {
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
  onNavigate: (path: string) => void;
  defaultFormat?: TargetFormat;
}

export const HomePage: React.FC<HomePageProps> = ({
  items,
  onFilesSelected,
  ...converterProps
}) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      <section className="text-center space-y-5 pt-2 sm:pt-6 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-tight">
          {HOME_H1}
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
          {HOME_HERO_LEAD}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Private client-side
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-emerald-500" />
            No account
          </span>
        </div>
      </section>

      <Dropzone onFilesSelected={onFilesSelected} isProcessing={converterProps.isProcessingAll} heicOnly />

      {items.length > 0 ? <BatchConverter items={items} {...converterProps} /> : null}

      <HomeGuidesSection />
      <HomeSeoSection />
    </div>
  );
};