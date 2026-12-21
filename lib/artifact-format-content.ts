import type { FileFormatKey } from '@/lib/resource-utils'

export interface ArtifactFormatContent {
  heading: string
  intro: string
  points: string[]
  closing: string
}

/**
 * Format-specific guidance shown on each artifact page so that the PDF,
 * Word, and Excel versions of one template family each carry genuinely
 * different, useful content instead of identical text.
 */
const FORMAT_CONTENT: Record<FileFormatKey, ArtifactFormatContent> = {
  pdf: {
    heading: 'Using the PDF Version',
    intro:
      'The PDF version of this template is the fixed-layout edition: it looks identical on every screen and in print, which makes it the right choice when the completed document will be signed, filed, issued to a supplier, or attached to a formal record.',
    points: [
      'Print it or send it as-is when the document must not change after issue — for example a signed copy, a supplier-facing instruction, or an audit attachment.',
      'Fill it in by hand after printing, or annotate it with any standard PDF reader; the layout, field order, and page breaks stay exactly as designed.',
      'Keep the blank PDF as your controlled master and file each completed copy with its reference number so versions never get mixed up.',
      'If figures or wording need to change often, complete the working copy in Word or Excel first and export the final version to PDF for issue.',
    ],
    closing:
      'Choose the PDF when permanence matters more than editability: approvals, external issue, and records that must read the same years later.',
  },
  docx: {
    heading: 'Using the Word (DOCX) Version',
    intro:
      'The Word version of this template is the editable narrative edition: it opens in Microsoft Word, Google Docs, and compatible editors, so you can type directly into every field, adjust wording to your organisation\u2019s terminology, and keep the document\u2019s professional formatting intact.',
    points: [
      'Type into the fields in place — headings, tables, and spacing are already styled, so the finished document stays consistent without manual formatting.',
      'Adapt the wording once to match your internal vocabulary and approval titles, then save that adapted copy as your team\u2019s standard version.',
      'Use Word\u2019s track changes and comments when a colleague or approver needs to review the completed document before it is issued.',
      'When the document is final, export or print it to PDF for signature and filing so the issued copy cannot drift from the approved text.',
    ],
    closing:
      'Choose the Word version when the document is mainly text — descriptions, terms, justifications, and approvals — and will be edited by more than one person.',
  },
  xlsx: {
    heading: 'Using the Excel (XLSX) Version',
    intro:
      'The Excel version of this template is the working-data edition: it opens in Microsoft Excel, Google Sheets, and compatible spreadsheet tools, so quantities, prices, dates, and scores can be entered as data, sorted, filtered, and totalled instead of retyped.',
    points: [
      'Enter values into the input cells and let totals and summaries calculate from the entered data rather than typing results by hand.',
      'Sort and filter rows to compare lines, suppliers, or periods, and use the same file across review meetings so everyone works from one set of numbers.',
      'Protect the structure before sharing: keep the blank workbook as the master, work in a dated copy, and lock formula or header cells if your team edits collaboratively.',
      'Before issuing, check print settings and freeze panes so the printed or PDF copy shows the same columns and totals you reviewed on screen.',
    ],
    closing:
      'Choose the Excel version when the document carries numbers that must add up, be compared, or be updated repeatedly over a project\u2019s life.',
  },
  other: {
    heading: 'Using This Download',
    intro:
      'This download is the working edition of the template: keep the downloaded file as your blank master, complete a copy for each use, and file the completed copy with its reference so the record stays traceable.',
    points: [
      'Work in a copy, never in the master, so a clean blank is always available for the next use.',
      'Name each completed copy with its document reference and date to keep versions unambiguous.',
      'If the completed document will be issued externally or signed, export a fixed copy (such as PDF) for issue and file.',
    ],
    closing:
      'If the same template is available in PDF, Word, and Excel editions, choose the format that matches how the completed document will be used: fixed issue, editable text, or working data.',
  },
}

export function getArtifactFormatContent(key: FileFormatKey): ArtifactFormatContent {
  return FORMAT_CONTENT[key]
}
