import { create } from 'zustand';

export const useDashboardStore = create((set) => ({
    uploadState: 'idle', // 'idle' | 'analyzing' | 'ready'
    activeSectionId: 'hero',
    documentData: null,
    dashboardConfig: null,

    setUploadState: (state) => set({ uploadState: state }),
    setActiveSection: (id) => set({ activeSectionId: id }),
    setDashboardData: (docData, config) => set({
        documentData: docData,
        dashboardConfig: config,
        uploadState: 'ready'
    }),
    reset: () => set({ uploadState: 'idle', documentData: null, dashboardConfig: null, activeSectionId: 'hero' })
}));
