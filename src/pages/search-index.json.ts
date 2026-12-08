import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { timelineEntries } from '../data/timeline';
import { primaryDocuments } from '../data/documents';
import { withBase } from '../utils/url';

export interface SearchDocument {
  id: string;
  type: 'Investigation' | 'Timeline Event' | 'Primary Document';
  title: string;
  url: string;
  date: string;
  category: string;
  excerpt: string;
  keywords: string[];
  content: string;
}

function stripMdxToPlainText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&mdash;|&ndash;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/[#*_`>|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const investigations = await getCollection('investigations');

  const records: SearchDocument[] = [];

  for (const inv of investigations) {
    const plainBody = stripMdxToPlainText(inv.body ?? '');
    const evidenceText = inv.data.evidenceLedger.map((e) => e.summary).join(' ');
    const sourceText = inv.data.sources
      .map((s) => `${s.publication} ${s.headline} ${s.date}`)
      .join(' ');

    records.push({
      id: `inv-${inv.slug}`,
      type: 'Investigation',
      title: inv.data.title,
      url: withBase(`/investigations/${inv.slug}`),
      date: inv.data.publishedDate,
      category: inv.data.category,
      excerpt: inv.data.subtitle,
      keywords: [
        ...inv.data.institutions,
        ...inv.data.keyFigures,
        ...inv.data.keyDates,
        inv.data.category,
      ],
      content: `${plainBody} ${evidenceText} ${sourceText}`,
    });
  }

  for (const tl of timelineEntries) {
    records.push({
      id: tl.id,
      type: 'Timeline Event',
      title: tl.title,
      url: withBase(`/investigations/${tl.investigationSlug}`),
      date: tl.displayDate,
      category: tl.category,
      excerpt: tl.summary,
      keywords: [...tl.institutions, tl.date, tl.displayDate, tl.classification],
      content: `${tl.summary} ${tl.investigationTitle} ${tl.institutions.join(' ')}`,
    });
  }

  for (const doc of primaryDocuments) {
    records.push({
      id: doc.id,
      type: 'Primary Document',
      title: doc.title,
      url: doc.sourceUrl,
      date: doc.date,
      category: doc.docType,
      excerpt: doc.explanation,
      keywords: [doc.institution, doc.docType, doc.date, doc.relatedInvestigationTitle],
      content: `${doc.institution} ${doc.explanation} ${doc.relatedInvestigationTitle}`,
    });
  }

  return new Response(JSON.stringify(records), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
