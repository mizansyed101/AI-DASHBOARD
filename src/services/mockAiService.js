import { mockDashboardData } from "../data/dashboardData";

export const uploadAndAnalyzeDocument = async (file) => {
    return new Promise((resolve) => {
        // Simulated upload and processing delay handled by the AnalyzingState UI
        setTimeout(() => {
            resolve({
                success: true,
                data: mockDashboardData
            });
        }, 4500);
    });
};
