import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { ASSETS, type Language } from '../data/portfolioData';

const CV_FILENAMES: Record<Language, string> = {
  en: 'Junhee_Lee_CV_EN.pdf',
  fr: 'Junhee_Lee_CV_FR.pdf',
  kr: 'Junhee_Lee_CV_KR.pdf',
};

function triggerOriginalUploadedPdfDownload(filename: string): void {
  const link = document.createElement('a');
  link.href = ASSETS.cvPdfFr;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Generates and downloads a real single-page A4 PDF for the given language:
 * - FR downloads the exact original uploaded PDF file as requested.
 * - EN and KR export the live CvDocument (with the zoomed-out gray-background headshot).
 */
export async function exportCvPdf(
  lang: Language,
  element: HTMLElement | null
): Promise<void> {
  if (lang === 'fr') {
    triggerOriginalUploadedPdfDownload(CV_FILENAMES.fr);
    return;
  }

  if (!element) {
    throw new Error('CV document element is not mounted.');
  }

  // Ensure Google Fonts (Noto Sans KR, DM Sans, Plus Jakarta Sans) are ready
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = await html2canvas(element, {
    scale: 2.2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#FFFFFF',
    width: 794,
    height: 1123,
    windowWidth: 794,
    windowHeight: 1123,
  });

  const imgData = canvas.toDataURL('image/png', 1.0);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  pdf.save(CV_FILENAMES[lang]);
}
