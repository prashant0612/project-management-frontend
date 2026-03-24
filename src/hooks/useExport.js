// src/hooks/useExport.js
import { useState } from 'react';
import { exportAPI } from '@/lib/api';
import { saveAs } from 'file-saver';
import toast from 'react-hot-toast';

export const useExport = () => {
  const [exporting, setExporting] = useState(false);

  const exportData = async (type, filters, format = 'csv') => {
    try {
      setExporting(true);
      const response = await exportAPI.exportData({
        type,
        filters,
        format,
      });
      
      // Create blob and download
      const blob = new Blob([response.data], { type: 'text/csv' });
      saveAs(blob, `${type}_export_${Date.now()}.csv`);
      
      toast.success('Export completed successfully');
      return true;
    } catch (error) {
      toast.error('Failed to export data');
      return false;
    } finally {
      setExporting(false);
    }
  };

  return {
    exporting,
    exportData,
  };
};