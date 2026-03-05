import { useEffect } from 'react';
import { useCompanyStore } from '../stores/companyStore';
import { generateRandomLog } from '../data/mockData';

export function useCompanyData() {
  const store = useCompanyStore();

  useEffect(() => {
    store.loadMockData();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const log = generateRandomLog();
      store.addActivityLog(log);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return store;
}
