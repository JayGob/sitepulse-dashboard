import { useEffect, useState } from 'react';
import { projects } from '../data/mockData';

const baseActiveWorkers = projects
  .filter((p) => p.status === 'Active')
  .reduce((sum, p) => sum + p.workersOnSite, 0);

const baseCo2Today = 18.6;
const baseEnergyKwh = 1284;

function jitter(base, range) {
  return +(base + (Math.random() - 0.5) * range).toFixed(1);
}

export default function useLiveMetrics() {
  const [metrics, setMetrics] = useState({
    activeWorkers: baseActiveWorkers,
    co2Today: baseCo2Today,
    energyKwh: baseEnergyKwh,
    sitesOnline: projects.filter((p) => p.status === 'Active').length,
    lastUpdated: new Date(),
  });

  useEffect(() => {
    const id = setInterval(() => {
      setMetrics((prev) => ({
        activeWorkers: Math.max(0, Math.round(jitter(baseActiveWorkers, 6))),
        co2Today: Math.max(0, jitter(baseCo2Today, 2.4)),
        energyKwh: Math.max(0, Math.round(jitter(baseEnergyKwh, 80))),
        sitesOnline: prev.sitesOnline,
        lastUpdated: new Date(),
      }));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return metrics;
}
