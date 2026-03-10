import { mockDashboardData } from "../data/dashboardData";
import { extractDocumentContent } from "./documentParser";

// Rudimentary heuristic to find a company name or subject
function extractSubject(text) {
    if (!text) return null;
    // Look for common patterns like "Prepared for [Name]", "Company: [Name]", or capitalize words near the top
    const preparedMatch = text.match(/prepared for:?\s+([A-Z][a-zA-Z\s]+)/i);
    if (preparedMatch && preparedMatch[1]) return preparedMatch[1].trim();

    const companyMatch = text.match(/(?:company|client|organization):\s*([A-Z][a-zA-Z\s]+)/i);
    if (companyMatch && companyMatch[1]) return companyMatch[1].trim();

    // Just grab the first sequence of Capitalized Words from the first 500 chars 
    const firstLines = text.substring(0, 500).split('\n');
    for (const line of firstLines) {
        if (line.trim().length > 3 && line.trim().length < 50) {
            const capsMatch = line.match(/^([A-Z][a-zA-Z0-9\s&]+)$/);
            if (capsMatch) return capsMatch[1].trim();
        }
    }

    return null;
}

// Rudimentary heuristic to find percentages or dollar amounts
function extractMetrics(text) {
    const metrics = [];
    if (!text) return metrics;

    // Look for $ amounts
    const dollarMatches = [...text.matchAll(/\$([0-9,]+(?:\.[0-9]+)?)[mMbBkK]?/g)].slice(0, 3);
    dollarMatches.forEach(match => {
        metrics.push({ label: 'Financial Figure', value: `$${match[1]}`, unit: match[0].slice(-1).match(/[mbk]/i) ? match[0].slice(-1).toUpperCase() : '' });
    });

    // Look for percentages
    const pctMatches = [...text.matchAll(/([0-9]+(?:\.[0-9]+)?)\s*%/g)].slice(0, 3);
    pctMatches.forEach(match => {
        metrics.push({ label: 'Metric', value: match[1], unit: '%' });
    });

    return metrics;
}

export const uploadAndAnalyzeDocument = async (file) => {
    return new Promise(async (resolve) => {
        // Deep clone the base mock data so we can mutate it
        const dynamicData = JSON.parse(JSON.stringify(mockDashboardData));

        let extractedText = "";
        try {
            extractedText = await extractDocumentContent(file);
        } catch (e) {
            console.error("Failed to parse document text", e);
        }

        if (file) {
            const subject = extractSubject(extractedText);
            const titleRoot = subject ? subject : file.name.replace(/\.[^/.]+$/, ""); // Strip extension

            dynamicData.meta.title = `Analysis: ${titleRoot}`;
            dynamicData.meta.source = file.name;

            // Generate a random score based on the file name
            const pseudoRandomScore = 5 + ((file.name.length % 50) / 10);
            dynamicData.meta.overallScore.value = pseudoRandomScore.toFixed(1);

            // Try to override KPIs with actual document metrics
            const foundMetrics = extractMetrics(extractedText);

            if (foundMetrics.length > 0) {
                dynamicData.kpis[0].value = foundMetrics[0].value;
                dynamicData.kpis[0].unit = foundMetrics[0].unit;
                dynamicData.kpis[0].label = "Extracted Figure 1";
                dynamicData.kpis[0].tooltip.content = "Extracted directly from the document text.";
            }
            if (foundMetrics.length > 1) {
                dynamicData.kpis[1].value = foundMetrics[1].value;
                dynamicData.kpis[1].unit = foundMetrics[1].unit;
                dynamicData.kpis[1].label = "Extracted Figure 2";
                dynamicData.kpis[1].tooltip.content = "Extracted directly from the document text.";
            }
        }

        // Simulated upload and processing delay handled by the AnalyzingState UI
        setTimeout(() => {
            resolve({
                success: true,
                data: dynamicData
            });
        }, 4000); // slightly shorter delay
    });
};
