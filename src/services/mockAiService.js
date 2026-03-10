import { mockDashboardData } from "../data/dashboardData";

export const uploadAndAnalyzeDocument = async (file) => {
    return new Promise((resolve) => {
        // Deep clone the base mock data so we can mutate it
        const dynamicData = JSON.parse(JSON.stringify(mockDashboardData));

        // Customize the mock data based on the uploaded file to prove it was detected
        if (file) {
            dynamicData.meta.title = `Analysis: ${file.name}`;
            dynamicData.meta.source = file.name;

            // Generate a random score based on the file name length to make it feel dynamic
            const pseudoRandomScore = 5 + ((file.name.length % 50) / 10);
            dynamicData.meta.overallScore.value = pseudoRandomScore.toFixed(1);

            // Adjust the KPIs slightly based on file size
            const sizeMod = (file.size % 100) / 100;
            dynamicData.kpis[0].value = `$${(10 + (sizeMod * 10)).toFixed(1)}`;
            dynamicData.kpis[1].value = `${(12 + (sizeMod * 15)).toFixed(1)}`;
        }

        // Simulated upload and processing delay handled by the AnalyzingState UI
        setTimeout(() => {
            resolve({
                success: true,
                data: dynamicData
            });
        }, 4500);
    });
};
