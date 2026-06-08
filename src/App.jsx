import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import SiteLogs from './pages/SiteLogs';
import Materials from './pages/Materials';
import Sustainability from './pages/Sustainability';
import Assets from './pages/Assets';
import Reports from './pages/Reports';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="site-logs" element={<SiteLogs />} />
          <Route path="materials" element={<Materials />} />
          <Route path="sustainability" element={<Sustainability />} />
          <Route path="assets" element={<Assets />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
