import React from 'react';
import { useDashboardStore } from './store/dashboardStore';
import UploadPage from './pages/UploadPage';
import AnalyzingState from './pages/AnalyzingState';
import DashboardRenderer from './pages/DashboardRenderer';
import { uploadAndAnalyzeDocument } from './services/mockAiService';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const { uploadState, setUploadState, setDashboardData } = useDashboardStore();

  const handleUpload = async (file) => {
    setUploadState('analyzing');
    try {
      const response = await uploadAndAnalyzeDocument(file);
      if (response.success) {
        setDashboardData(response.data, null);
      }
    } catch (error) {
      console.error("Upload failed", error);
      setUploadState('idle'); // In a real app we'd show an error state
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {uploadState === 'idle' && (
          <motion.div key="upload" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <UploadPage onUpload={handleUpload} />
          </motion.div>
        )}

        {uploadState === 'analyzing' && (
          <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <AnalyzingState />
          </motion.div>
        )}

        {uploadState === 'ready' && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <DashboardRenderer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
