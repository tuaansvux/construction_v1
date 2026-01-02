import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Architecture from './pages/services/Architecture';
import Construction from './pages/services/Construction';
import Interior from './pages/services/Interior';
import Renovation from './pages/services/Renovation';

import './i18n'; // import config i18next

// ScrollToTop component
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

// LanguageSwitcher có thể dùng chung nếu muốn đặt ở Header global
export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <button className="flex h-9 w-6  cursor-pointer items-center justify-center rounded-full text-gray-600 hover:bg-gray-200">
      <span className="material-symbols-outlined !text-2xl">language</span>
      <select
        value={i18n.language}
        onChange={handleChange}
        className="h-9 ư rounded-full border border-gray-300 bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
      >
        <option value="en">Eng</option>
        <option value="vi">Vi</option>
      </select>
    </button>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/services/architecture" element={<Architecture />} />
        <Route path="/services/construction" element={<Construction />} />
        <Route path="/services/interior" element={<Interior />} />
        <Route path="/services/renovation" element={<Renovation />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
