import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  SectionType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  HeadingLevel,
  ShadingType,
} from 'docx';
import PptxGenJS from 'pptxgenjs';
import type { ProjectBlueprint } from '@/data/projects';

export interface AuthorMeta {
  authorName: string;
  department: string;
  organization: string;
  cityCountry: string;
  email: string;
  coAuthors: string;
}

function cleanText(raw: string | undefined, fallback: string): string {
  if (!raw || !raw.trim()) return fallback;
  return raw
    .replace(/[#*`>]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\n+/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter((p) => p.length > 0);
}

function extractCitations(phase1Raw: string): string[] {
  const lines = phase1Raw
    .split('\n')
    .map((l) => l.trim())
    .filter(
      (l) =>
        /(202[0-6]|doi\.org|ieee|scopus|journal|conference|et al\.)/i.test(l) &&
        l.length > 25 &&
        l.length < 320
    );

  if (lines.length === 0) {
    return [
      'IEEE Author et al., "Baseline embedded and machine learning benchmark study," IEEE Access, vol. 12, pp. 1024-1035, 2024.',
      'S. Researcher and A. Engineer, "Experimental evaluation of real-time cyber-physical prototypes," in Proc. IEEE INDICON, 2025, pp. 1-6.',
    ];
  }

  return lines.slice(0, 6).map((line) => line.replace(/^[\d.\-*•\s]+/, '').trim());
}

function extractAbstractFromPhase4(phase4Raw: string, project: ProjectBlueprint): string {
  const match = phase4Raw.match(/abstract[\s—:-]*([\s\S]{80,1400}?)(?=\n\s*(?:keywords|index terms|section|i\.|1\.|viva|question|$))/i);
  if (match && match[1]) {
    return match[1].replace(/[#*`\\{}]/g, '').replace(/\s+/g, ' ').trim();
  }
  return `This paper presents the design, implementation, and experimental validation of ${project.title}. Addressing key latency, accuracy, and resource bottlenecks in existing literature, the proposed system integrates ${project.bom.map((b) => b.item).slice(0, 3).join(', ')} with ${project.noveltyAngle} Multi-regime ablation experiments demonstrate measurable gains over baseline benchmarks while maintaining reproducible deployment specifications.`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadIeeeConferencePaperDocx(
  project: ProjectBlueprint,
  phaseOutputs: Record<string, string>,
  meta: AuthorMeta
) {
  const p1 = cleanText(phaseOutputs['1'], 'Literature survey and baseline benchmark parameters.');
  const p2 = cleanText(phaseOutputs['2'], 'System architecture, interface mapping, and telemetry logging pipeline.');
  const p3 = cleanText(phaseOutputs['3'], 'Three-condition ablation evaluation comparing baseline and proposed system.');
  const p4 = cleanText(phaseOutputs['4'], 'IEEEtran manuscript abstract and experimental discussion.');

  const abstractText = extractAbstractFromPhase4(p4, project);
  const citations = extractCitations(p1);
  const cleanTitle = project.title.replace(/[:*]/g, ' -');

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Times New Roman', size: 20 },
          paragraph: { spacing: { line: 240, after: 100 } },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 1080, bottom: 1440, left: 900, right: 900 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 180 },
            children: [new TextRun({ text: cleanTitle, font: 'Times New Roman', size: 48 })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 40 },
            children: [new TextRun({ text: meta.authorName || '1st Author Name', font: 'Times New Roman', size: 22 })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 20 },
            children: [new TextRun({ text: `${meta.department} (${meta.organization})`, font: 'Times New Roman', italics: true, size: 20 })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 20 },
            children: [new TextRun({ text: meta.cityCountry, font: 'Times New Roman', italics: true, size: 20 })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 120 },
            children: [new TextRun({ text: meta.email, font: 'Times New Roman', size: 20 })],
          }),
          ...(meta.coAuthors.trim()
            ? [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 180 },
                  children: [new TextRun({ text: `Co-Authors: ${meta.coAuthors.trim()}`, font: 'Times New Roman', italics: true, size: 19 })],
                }),
              ]
            : []),
        ],
      },
      {
        properties: {
          type: SectionType.CONTINUOUS,
          column: { count: 2, space: 360 },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 120 },
            children: [
              new TextRun({ text: 'Abstract—', bold: true, italics: true, font: 'Times New Roman', size: 18 }),
              new TextRun({ text: abstractText, bold: true, font: 'Times New Roman', size: 18 }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 180 },
            children: [
              new TextRun({ text: 'Keywords—', bold: true, italics: true, font: 'Times New Roman', size: 18 }),
              new TextRun({ text: project.tags.join(', ').toLowerCase(), bold: true, font: 'Times New Roman', size: 18 }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: 'I. INTRODUCTION', font: 'Times New Roman', size: 20 })],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            children: [new TextRun({ text: `${project.problemStatement} To overcome existing operational bottlenecks, this work implements ${project.noveltyAngle}` })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: 'II. RELATED WORK AND BASELINE FORMULATION', font: 'Times New Roman', size: 20 })],
          }),
          ...splitParagraphs(p1).slice(0, 5).map((para) => new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: [new TextRun({ text: para })] })),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: 'III. PROPOSED SYSTEM ARCHITECTURE', font: 'Times New Roman', size: 20 })],
          }),
          ...splitParagraphs(p2).slice(0, 5).map((para) => new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: [new TextRun({ text: para })] })),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: 'IV. EXPERIMENTAL RESULTS AND ABLATION', font: 'Times New Roman', size: 20 })],
          }),
          ...splitParagraphs(p3).slice(0, 6).map((para) => new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: [new TextRun({ text: para })] })),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: 'V. CONCLUSION', font: 'Times New Roman', size: 20 })],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: `This study demonstrated an end-to-end implementation of ${project.title}. Experimental validation confirmed improvements across ${project.metrics.join('; ')}, establishing a reproducible engineering baseline for IEEE deployment.`,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: 'REFERENCES', font: 'Times New Roman', size: 20 })],
          }),
          ...citations.map(
            (cite, idx) =>
              new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 60 },
                children: [new TextRun({ text: `[${idx + 1}] ${cite}`, font: 'Times New Roman', size: 16 })],
              })
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `${project.slug}-IEEE-Conference-Paper.docx`);
}

export async function downloadIeeeBrandedReportDocx(
  project: ProjectBlueprint,
  phaseOutputs: Record<string, string>,
  meta: AuthorMeta
) {
  const todayStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const bomTableRows = [
    new TableRow({
      tableHeader: true,
      children: ['Category', 'Component / Toolchain', 'Specification', 'Est. Cost (INR)'].map(
        (header) =>
          new TableCell({
            shading: { fill: '002855', type: ShadingType.CLEAR },
            children: [new Paragraph({ children: [new TextRun({ text: header, bold: true, color: 'FFFFFF', size: 19 })] })],
          })
      ),
    }),
    ...project.bom.map(
      (b) =>
        new TableRow({
          children: [
            b.category,
            b.item,
            b.spec,
            b.costInr > 0 ? `Rs. ${b.costInr.toLocaleString('en-IN')}` : 'Free / Open Source',
          ].map((val) => new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: val, size: 18 })] })] })),
        })
    ),
  ];

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Calibri', size: 22 },
          paragraph: { spacing: { line: 276, after: 120 } },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 },
          },
        },
        children: [
          new Paragraph({
            shading: { fill: '002855', type: ShadingType.CLEAR },
            spacing: { after: 200 },
            children: [new TextRun({ text: '  IEEE TECHNICAL PROJECT REPORT  |  BUILDTOCITE ENGINEERING INDEX  ', bold: true, color: 'FFFFFF', size: 20 })],
          }),
          new Paragraph({
            heading: HeadingLevel.TITLE,
            spacing: { after: 120 },
            children: [new TextRun({ text: project.title, bold: true, color: '002855', size: 44 })],
          }),
          new Paragraph({
            spacing: { after: 240 },
            children: [
              new TextRun({ text: `${project.subtitle}\n`, italics: true, color: '475569', size: 24 }),
              new TextRun({ text: `\nPresenter: ${meta.authorName} (${meta.department}, ${meta.organization})   |   Date: ${todayStr}`, bold: true, color: '006272', size: 20 }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun({ text: 'Table of Contents', bold: true, color: '002855', size: 28 })],
          }),
          ...[
            '1. Executive Problem Statement & Novelty Contribution',
            '2. Bill of Materials (BOM) & Experimental Toolchain',
            '3. Phase 01 Deliverable: Literature Review & Mathematical Baseline',
            '4. Phase 02 Deliverable: System Architecture & Data Pipeline',
            '5. Phase 03 Deliverable: Optimization & Ablation Benchmark Results',
            '6. Phase 04 Deliverable: IEEE Publication Summary & Panel Viva Defense',
          ].map((tocItem) => new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: tocItem, size: 21, color: '1E293B' })] })),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 240 },
            children: [new TextRun({ text: '1. Executive Problem Statement & Novelty Contribution', bold: true, color: '002855', size: 28 })],
          }),
          new Paragraph({ children: [new TextRun({ text: project.problemStatement })] }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Core Novelty Angle: ', bold: true, color: '006272' }),
              new TextRun({ text: project.noveltyAngle }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 240 },
            children: [new TextRun({ text: '2. Bill of Materials (BOM) & Experimental Toolchain', bold: true, color: '002855', size: 28 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
              left: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
              right: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
              insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: 'E2E8F0' },
              insideVertical: { style: BorderStyle.SINGLE, size: 1, color: 'E2E8F0' },
            },
            rows: bomTableRows,
          }),
          ...[
            { sec: '3. Phase 01 Deliverable: Literature Review & Baseline', body: cleanText(phaseOutputs['1'], 'Phase 01 literature output.') },
            { sec: '4. Phase 02 Deliverable: System Architecture & Data Pipeline', body: cleanText(phaseOutputs['2'], 'Phase 02 architecture output.') },
            { sec: '5. Phase 03 Deliverable: Optimization & Ablation Results', body: cleanText(phaseOutputs['3'], 'Phase 03 ablation benchmark output.') },
            { sec: '6. Phase 04 Deliverable: IEEE Abstract & Viva Preparation', body: cleanText(phaseOutputs['4'], 'Phase 04 manuscript & viva output.') },
          ].flatMap((secObj) => [
            new Paragraph({
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 240 },
              children: [new TextRun({ text: secObj.sec, bold: true, color: '002855', size: 28 })],
            }),
            ...splitParagraphs(secObj.body).map((p) => new Paragraph({ children: [new TextRun({ text: p, size: 21 })] })),
          ]),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `${project.slug}-IEEE-Technical-Report-A4.docx`);
}

export async function downloadIeeePresentationPptx(
  project: ProjectBlueprint,
  phaseOutputs: Record<string, string>,
  meta: AuthorMeta,
  theme: 'blue' | 'teal'
) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = meta.authorName;
  pptx.title = project.title;

  const primaryHex = theme === 'blue' ? '002855' : '006272';
  const secondaryHex = theme === 'blue' ? '006699' : '008296';
  const accentHex = 'EA580C';

  const p1Summary = splitParagraphs(cleanText(phaseOutputs['1'], '')).slice(0, 3).join('\n• ');
  const p2Summary = splitParagraphs(cleanText(phaseOutputs['2'], '')).slice(0, 3).join('\n• ');
  const p3Summary = splitParagraphs(cleanText(phaseOutputs['3'], '')).slice(0, 3).join('\n• ');
  const p4Summary = extractAbstractFromPhase4(cleanText(phaseOutputs['4'], ''), project);

  const addSlideChrome = (slide: PptxGenJS.Slide, slideTitle: string, slideNum: number) => {
    slide.background = { color: 'F8FAFC' };
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.9, fill: { color: primaryHex } });
    slide.addText(slideTitle, { x: 0.6, y: 0.18, w: 10.2, h: 0.55, fontSize: 20, bold: true, color: 'FFFFFF', fontFace: 'Arial' });
    slide.addText('IEEE', { x: 11.4, y: 0.18, w: 1.4, h: 0.55, fontSize: 20, bold: true, color: 'FFFFFF', align: 'right', fontFace: 'Arial' });
    slide.addShape(pptx.ShapeType.line, { x: 0.6, y: 7.05, w: 12.13, h: 0, line: { color: 'CBD5E1', width: 1 } });
    slide.addText(`IEEE — Advancing Technology for Humanity  |  ${project.title.slice(0, 58)}`, { x: 0.6, y: 7.12, w: 10.5, h: 0.3, fontSize: 9, italic: true, color: '64748B' });
    slide.addText(`${slideNum}`, { x: 11.8, y: 7.12, w: 0.9, h: 0.3, fontSize: 10, bold: true, color: primaryHex, align: 'right' });
  };

  const s1 = pptx.addSlide();
  s1.background = { color: primaryHex };
  s1.addShape(pptx.ShapeType.rect, { x: 0, y: 6.45, w: 13.33, h: 1.05, fill: { color: secondaryHex } });
  s1.addText('IEEE\nAdvancing Technology for Humanity', { x: 0.7, y: 0.55, w: 5.5, h: 0.9, fontSize: 16, bold: true, color: 'FFFFFF' });
  s1.addText(project.title, { x: 0.7, y: 2.0, w: 11.8, h: 1.7, fontSize: 30, bold: true, color: 'FFFFFF' });
  s1.addText(project.subtitle, { x: 0.7, y: 3.85, w: 11.5, h: 1.0, fontSize: 15, color: 'E2E8F0' });
  s1.addText(`${meta.authorName}  ·  ${meta.department}, ${meta.organization}  ·  ${meta.email}`, { x: 0.7, y: 5.2, w: 11.5, h: 0.5, fontSize: 13, bold: true, color: 'FDBA74' });
  s1.addText("A public charity, IEEE is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity.", { x: 0.7, y: 6.65, w: 11.8, h: 0.6, fontSize: 10, italic: true, color: 'FFFFFF' });

  const s2 = pptx.addSlide();
  addSlideChrome(s2, '1. Problem Statement & Technical Novelty', 2);
  s2.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 1.25, w: 5.8, h: 5.3, fill: { color: 'FFFFFF' }, line: { color: 'CBD5E1', width: 1 } });
  s2.addText('Engineering Problem Statement', { x: 0.85, y: 1.45, w: 5.3, h: 0.4, fontSize: 15, bold: true, color: primaryHex });
  s2.addText(project.problemStatement, { x: 0.85, y: 1.95, w: 5.3, h: 4.3, fontSize: 12.5, color: '334155', valign: 'top' });
  s2.addShape(pptx.ShapeType.roundRect, { x: 6.8, y: 1.25, w: 5.9, h: 5.3, fill: { color: 'FFFFFF' }, line: { color: accentHex, width: 1.5 } });
  s2.addText('Proposed Research Novelty', { x: 7.05, y: 1.45, w: 5.4, h: 0.4, fontSize: 15, bold: true, color: accentHex });
  s2.addText(project.noveltyAngle, { x: 7.05, y: 1.95, w: 5.4, h: 2.2, fontSize: 13, bold: true, color: '0F172A', valign: 'top' });
  s2.addText(`Target Venues:\n• ${project.targetVenues.join('\n• ')}`, { x: 7.05, y: 4.3, w: 5.4, h: 2.0, fontSize: 11.5, color: '475569', valign: 'top' });

  const s3 = pptx.addSlide();
  addSlideChrome(s3, '2. Phase 01: Literature Review & Baseline Findings', 3);
  s3.addText(`• ${p1Summary.slice(0, 1450)}`, { x: 0.7, y: 1.25, w: 11.9, h: 5.5, fontSize: 12.5, color: '1E293B', valign: 'top' });

  const s4 = pptx.addSlide();
  addSlideChrome(s4, '3. Phase 02: System Architecture & Hardware/Software BOM', 4);
  s4.addText(`Architecture & Pipeline:\n• ${p2Summary.slice(0, 820)}`, { x: 0.65, y: 1.2, w: 6.2, h: 5.5, fontSize: 12, color: '1E293B', valign: 'top' });
  s4.addShape(pptx.ShapeType.roundRect, { x: 7.1, y: 1.2, w: 5.6, h: 5.5, fill: { color: 'FFFFFF' }, line: { color: 'CBD5E1', width: 1 } });
  s4.addText(
    `Bill of Materials (Est. Rs. ${project.costInr.toLocaleString('en-IN')}):\n\n` +
      project.bom.map((b) => `• ${b.item} (${b.category}) — ${b.costInr > 0 ? `Rs. ${b.costInr}` : 'Free'}`).join('\n'),
    { x: 7.35, y: 1.4, w: 5.1, h: 5.1, fontSize: 11.5, color: '0F172A', valign: 'top' }
  );

  const s5 = pptx.addSlide();
  addSlideChrome(s5, '4. Phase 03: Ablation Studies & Quantitative Benchmarks', 5);
  s5.addText(`• ${p3Summary.slice(0, 1450)}`, { x: 0.7, y: 1.25, w: 11.9, h: 5.5, fontSize: 12.5, color: '1E293B', valign: 'top' });

  const s6 = pptx.addSlide();
  addSlideChrome(s6, '5. Phase 04: IEEE Manuscript Abstract & Key Contributions', 6);
  s6.addShape(pptx.ShapeType.roundRect, { x: 0.7, y: 1.25, w: 11.9, h: 3.4, fill: { color: 'FFFFFF' }, line: { color: primaryHex, width: 1.2 } });
  s6.addText(`Abstract:\n${p4Summary.slice(0, 950)}`, { x: 0.95, y: 1.4, w: 11.4, h: 3.1, fontSize: 12, color: '0F172A', valign: 'top' });
  s6.addText(`Evaluated IEEE Metrics:\n• ${project.metrics.join('\n• ')}`, { x: 0.75, y: 4.9, w: 11.8, h: 1.9, fontSize: 12, bold: true, color: primaryHex, valign: 'top' });

  const suffix = theme === 'blue' ? 'IEEE-Blue' : 'IEEE-Teal';
  await pptx.writeFile({ fileName: `${project.slug}-Presentation-${suffix}.pptx` });
}
