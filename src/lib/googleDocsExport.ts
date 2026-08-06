// Helper utilities for 100% Google Docs & Word academic document compatibility
import { Chapter } from '../types';

export function generateGoogleDocsHTML(
  title: string,
  chapters: Chapter[],
  norm: string,
  country: string
): string {
  const chapterHTMLs = chapters
    .map((ch, index) => {
      const pageBreakCss = index > 0 ? 'page-break-before: always; margin-top: 2cm;' : '';
      return `
        <div class="chapter-block" data-named-range="cap_${index + 1}" style="${pageBreakCss}">
          <h1 style="font-size: 16pt; font-weight: bold; font-family: 'Times New Roman', Times, serif; text-transform: uppercase; text-align: left; margin-top: 0; margin-bottom: 18pt; line-height: 120%;">
            ${ch.title}
          </h1>
          <div class="chapter-content" style="font-size: 12pt; font-family: 'Times New Roman', Times, serif; line-height: 150%; text-align: justify;">
            ${ch.content}
          </div>
        </div>
      `;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page Section1 {
      size: 210mm 297mm; /* A4 Portrait */
      margin: 3.0cm 2.0cm 2.0cm 3.0cm; /* Top 3cm, Right 2cm, Bottom 2cm, Left 3cm */
      mso-page-orientation: portrait;
      mso-header-margin: 1.25cm;
      mso-footer-margin: 1.25cm;
    }
    div.Section1 {
      page: Section1;
    }
    body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 12pt;
      line-height: 1.5;
      color: #000000;
      background-color: #ffffff;
      margin: 0;
      padding: 0;
    }
    p {
      font-size: 12pt;
      line-height: 150%;
      text-align: justify;
      text-indent: 1.25cm;
      margin-top: 0;
      margin-bottom: 6pt;
    }
    h1, h2, h3, h4 {
      font-family: 'Times New Roman', Times, serif;
      font-weight: bold;
      color: #000000;
      text-indent: 0;
      page-break-after: avoid;
    }
    h1 { font-size: 14pt; margin-top: 18pt; margin-bottom: 12pt; text-transform: uppercase; }
    h2 { font-size: 13pt; margin-top: 14pt; margin-bottom: 8pt; }
    h3 { font-size: 12pt; margin-top: 12pt; margin-bottom: 6pt; font-style: italic; }
    blockquote {
      margin-left: 4.0cm;
      font-size: 10pt;
      line-height: 100%;
      text-indent: 0;
      margin-top: 10pt;
      margin-bottom: 10pt;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 12pt 0;
    }
    table, th, td {
      border: 1px solid #000000;
      padding: 6pt;
      font-size: 10pt;
    }
    .named-range-tag {
      display: none;
      visibility: hidden;
    }
  </style>
</head>
<body>
  <div class="Section1">
    ${chapterHTMLs}

    <!-- Invisible Named Ranges Metadata Footer for Panic Style Restorer -->
    <div class="named-range-tag" data-worconsince-metadata="true" data-norm="${norm}" data-country="${country}">
      <!-- WORCONSINCE_NAMED_RANGES_RESTORE_HASH_${Date.now()} -->
    </div>
  </div>
</body>
</html>`;
}

/**
 * Copies document formatted content to system clipboard using rich HTML MIME type
 * When pasted directly into Google Docs or MS Word, all headings, line spacing,
 * paragraph indents and A4 margins are preserved!
 */
export async function copyFormattedToGoogleDocsClipboard(
  title: string,
  chapters: Chapter[],
  norm: string,
  country: string
): Promise<boolean> {
  try {
    const fullHtml = generateGoogleDocsHTML(title, chapters, norm, country);

    // Create plain text fallback
    const plainText = `${title.toUpperCase()}\nNorma: ${norm}\n\n` +
      chapters.map((ch) => `--- ${ch.title.toUpperCase()} ---\n` + ch.content.replace(/<[^>]*>?/gm, '')).join('\n\n');

    if (navigator.clipboard && window.ClipboardItem) {
      const htmlBlob = new Blob([fullHtml], { type: 'text/html' });
      const textBlob = new Blob([plainText], { type: 'text/plain' });
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': htmlBlob,
          'text/plain': textBlob,
        }),
      ]);
      return true;
    } else {
      // Fallback using temporary contenteditable DOM element
      const div = document.createElement('div');
      div.contentEditable = 'true';
      div.innerHTML = fullHtml;
      div.style.position = 'fixed';
      div.style.left = '-9999px';
      document.body.appendChild(div);
      
      const range = document.createRange();
      range.selectNodeContents(div);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      const success = document.execCommand('copy');
      document.body.removeChild(div);
      return success;
    }
  } catch (e) {
    console.error('Failed to copy formatted Google Docs content:', e);
    return false;
  }
}

/**
 * Triggers a direct file download of a Word / Google Docs compatible .docx / .doc file
 */
export function downloadGoogleDocsDocxFile(
  title: string,
  chapters: Chapter[],
  norm: string,
  country: string
) {
  const htmlContent = generateGoogleDocsHTML(title, chapters, norm, country);
  const blob = new Blob(['\ufeff', htmlContent], {
    type: 'application/msword;charset=utf-8',
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeFilename = title.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 40) || 'Trabalho_Academico';
  a.download = `${safeFilename}_WORCONSINCE_${norm.replace(/[^a-zA-Z0-9]/g, '')}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Direct file download of Plain Text (.TXT) file
 */
export function downloadPlainTextFile(title: string, chapters: Chapter[], norm: string) {
  const textContent = `${title.toUpperCase()}\nNorma Reguladora: ${norm}\nGerado por worconsince — Mentoria Acadêmica\n\n` +
    chapters
      .map(
        (ch) =>
          `==================================================\n` +
          `${ch.title.toUpperCase()}\n` +
          `==================================================\n\n` +
          ch.content.replace(/<[^>]*>?/gm, '').trim()
      )
      .join('\n\n\n');

  const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeFilename = title.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 40) || 'Trabalho_Academico';
  a.download = `${safeFilename}_worconsince.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Direct file download of Markdown (.MD) file
 */
export function downloadMarkdownFile(title: string, chapters: Chapter[], norm: string) {
  const mdContent = `# ${title}\n\n**Norma:** ${norm}\n\n` +
    chapters
      .map(
        (ch) =>
          `## ${ch.title}\n\n` +
          ch.content
            .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n')
            .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n')
            .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n')
            .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<[^>]*>?/gm, '')
      )
      .join('\n\n---\n\n');

  const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeFilename = title.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 40) || 'Trabalho_Academico';
  a.download = `${safeFilename}_worconsince.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

