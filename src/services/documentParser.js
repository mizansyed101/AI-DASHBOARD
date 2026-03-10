import * as pdfjsLib from 'pdfjs-dist';

// Set up worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export const extractTextFromPdf = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const numPages = pdf.numPages;
        let fullText = '';

        // Extract from first 5 pages to keep it fast
        const pagesToExtract = Math.min(numPages, 5);

        for (let i = 1; i <= pagesToExtract; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n\n';
        }

        return fullText;
    } catch (e) {
        console.error("Error extracting PDF text:", e);
        return "";
    }
};

// Generic extractor
export const extractDocumentContent = async (file) => {
    if (!file) return "";

    const extension = file.name.split('.').pop().toLowerCase();

    if (extension === 'pdf') {
        return await extractTextFromPdf(file);
    } else if (['txt', 'csv', 'json', 'md'].includes(extension)) {
        return await file.text();
    }

    // Fallback
    return "";
};
