// Automatic Table of Contents (Sumário / Índice Automático) Generator
// Compliant with ABNT NBR 6027, CAMES, UNIKIN, UAN and International Academic Standards

import { Chapter } from '../types';

export interface TocEntry {
  id: string;
  numberPrefix: string;
  title: string;
  level: number; // 1 = H1 / Chapter, 2 = H2 / Section, 3 = H3 / Sub-section
  pageEstimate: number;
  chapterId: string;
  isPreOrPost: boolean;
}

/**
 * Extracts headings and chapters from document structure to build an automated Table of Contents (Sumário)
 */
export function generateTocEntries(chapters: Chapter[]): TocEntry[] {
  const entries: TocEntry[] = [];
  let mainChapterIndex = 0;
  let estimatedPageNumber = 12; // Start after pre-textual elements (Cover, Title Page, Abstract, etc.)

  chapters.forEach((ch) => {
    // Skip the SUMÁRIO chapter itself if it exists to avoid self-reference
    if (ch.title.toUpperCase().includes('SUMÁRIO') || ch.title.toUpperCase().includes('ÍNDICE') || ch.title.toUpperCase().includes('TABLE OF CONTENTS')) {
      return;
    }

    const isPre = ch.type === 'pre';
    const isPost = ch.type === 'post';
    const isPreOrPost = isPre || isPost;

    let numberPrefix = '';
    if (!isPreOrPost) {
      mainChapterIndex += 1;
      numberPrefix = `${mainChapterIndex}.`;
    }

    // Add Main Chapter Entry
    entries.push({
      id: `toc_ch_${ch.id}`,
      numberPrefix,
      title: ch.title.toUpperCase(),
      level: 1,
      pageEstimate: estimatedPageNumber,
      chapterId: ch.id,
      isPreOrPost,
    });

    // Parse subheadings from HTML (H2 and H3 tags)
    if (ch.content) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = ch.content;
      const headings = tempDiv.querySelectorAll('h2, h3, h4');

      let sectionIdx = 1;
      let subSectionIdx = 1;

      headings.forEach((heading, hIdx) => {
        const hText = heading.textContent?.trim();
        if (!hText) return;

        const tag = heading.tagName.toLowerCase();
        let subPrefix = '';
        let lvl = 2;

        if (tag === 'h2') {
          if (!isPreOrPost) {
            subPrefix = `${mainChapterIndex}.${sectionIdx}`;
            sectionIdx += 1;
            subSectionIdx = 1;
          }
          lvl = 2;
        } else if (tag === 'h3' || tag === 'h4') {
          if (!isPreOrPost) {
            subPrefix = `${mainChapterIndex}.${Math.max(1, sectionIdx - 1)}.${subSectionIdx}`;
            subSectionIdx += 1;
          }
          lvl = 3;
        }

        // Slight page bump for long chapters
        const pageOffset = Math.min(6, Math.floor(hIdx * 1.5));

        entries.push({
          id: `toc_h_${ch.id}_${hIdx}`,
          numberPrefix: subPrefix,
          title: hText,
          level: lvl,
          pageEstimate: estimatedPageNumber + pageOffset,
          chapterId: ch.id,
          isPreOrPost,
        });
      });
    }

    // Estimate page increment based on character length
    const textLen = ch.content ? ch.content.replace(/<[^>]*>?/gm, '').length : 0;
    const estimatedPages = Math.max(2, Math.ceil(textLen / 1800));
    estimatedPageNumber += estimatedPages;
  });

  return entries;
}

/**
 * Generates clean, universally styled HTML for the Table of Contents (Sumário / Índice Automático)
 */
export function generateTocHTML(entries: TocEntry[], normName: string = 'ABNT/CAMES'): string {
  const itemsHtml = entries
    .map((item) => {
      const isLevel1 = item.level === 1;
      const isLevel2 = item.level === 2;
      const isLevel3 = item.level === 3;

      const fontClass = isLevel1 ? 'font-black uppercase text-slate-900 dark:text-white' : isLevel2 ? 'font-bold text-slate-800 dark:text-slate-200 pl-4' : 'font-normal italic text-slate-700 dark:text-slate-300 pl-8';

      const dots = '. '.repeat(35);

      return `
        <div class="toc-row flex items-baseline justify-between my-2 text-xs font-serif leading-relaxed ${fontClass}">
          <div class="flex items-baseline space-x-2 shrink-0 max-w-[75%]">
            ${item.numberPrefix ? `<span class="font-mono font-bold text-blue-700 dark:text-blue-400 shrink-0">${item.numberPrefix}</span>` : ''}
            <span class="truncate">${item.title}</span>
          </div>
          <div class="flex-grow mx-2 overflow-hidden text-slate-300 dark:text-slate-700 text-[10px] tracking-widest select-none whitespace-nowrap">
            ${dots}
          </div>
          <span class="font-mono font-bold text-slate-900 dark:text-white shrink-0 ml-2">${item.pageEstimate}</span>
        </div>
      `;
    })
    .join('\n');

  return `
<div class="toc-container p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md my-4 max-w-3xl mx-auto font-serif">
  <div class="text-center mb-8 border-b border-slate-300 dark:border-slate-700 pb-4">
    <h1 class="text-xl sm:text-2xl font-black uppercase tracking-widest text-slate-900 dark:text-white">
      SUMÁRIO
    </h1>
    <p class="text-[10px] font-sans font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mt-1">
      Índice Automático Gerado conforme as Normas da Instituição (${normName})
    </p>
  </div>

  <div class="space-y-1">
    ${itemsHtml}
  </div>

  <div class="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 text-[10px] font-sans text-slate-400 text-center flex items-center justify-between">
    <span>✨ Gerado Automaticamente pelo worconsince</span>
    <span>Página Reservada — Não numerada na capa</span>
  </div>
</div>
  `;
}
