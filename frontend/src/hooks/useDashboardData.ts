import { useState, useCallback } from 'react';
import { DashboardData } from '../interfaces/dashboard/dashboardData.interface';
import { dashboardService } from '../services/dashboard.service';

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await dashboardService.getAllDashboardData();
      setData(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    isLoading,
    error,
    fetchData,
  };
}
