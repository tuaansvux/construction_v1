import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const projects = [
    {
        id: '1',
        title: 'The Hillside Estate',
        location: 'Aspen, Colorado',
        desc: 'A masterpiece of modern architecture, this home blends seamlessly with the stunning mountain landscape.',
        img: '/nha_1/0.jpg'
    },
    {
        id: '2',
        title: 'Downtown Loft Renovation',
        location: 'New York, NY',
        desc: 'Transforming an industrial space into a warm, contemporary home with exposed brick and custom finishes.',
        img: '/nha_2/0.jpg'
    },
    {
        id: '3',
        title: 'Coastal Villa',
        location: 'Miami, Florida',
        desc: 'An oceanfront paradise featuring an open-plan design, infinity pool, and breathtaking panoramic views.',
        img: '/nha_3/0.jpg'
    },
    {
        id: '4',
        title: 'Urban Office Complex',
        location: 'Chicago, Illinois',
        desc: 'A sleek, sustainable office space designed to foster collaboration and innovation in the urban core.',
        img: '/nha_4/0.jpg'
    },
    {
        id: '5',
        title: 'Urban Office Complex',
        location: 'Chicago, Illinois',
        desc: 'A sleek, sustainable office space designed to foster collaboration and innovation in the urban core.',
        img: '/nha_5/0.jpg'
    },
    {
        id: '5',
        title: 'Urban Office Complex',
        location: 'Chicago, Illinois',
        desc: 'A sleek, sustainable office space designed to foster collaboration and innovation in the urban core.',
        img: '/nha_5/0.jpg'
    }
  ];

  return (
    <div className="dark bg-background-dark font-display min-h-screen text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        
        {/* Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800/80 bg-background-dark/80 px-4 py-3 backdrop-blur-sm">
          <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full text-white bg-white/10 hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none">
            <h1 className="text-lg font-bold leading-tight tracking-[-0.015em] text-white">{t('ourProjects')}</h1>
          </div>
          {/* <button className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">search</span>
          </button> */}
        </header>

        <main className="flex-1 px-4 py-6 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 pt-0">
            {projects.map((project) => (
                <div key={project.id} className="flex flex-col justify-between overflow-hidden rounded-xl bg-slate-900 shadow-sm border border-slate-800">
                    <div 
                        className="aspect-video w-full bg-cover bg-center transform transition-transform duration-300 hover:scale-105" 
                        style={{ backgroundImage: `url("${project.img}")` }}
                    ></div>
                    <div className="flex flex-col p-4 ">
                        <h2 className="text-lg font-bold leading-tight text-white">{project.title}</h2>
                        <p className="mt-1 text-sm text-slate-400">{project.location}</p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-2">{project.desc}</p>
                        <Link to={`/projects/${project.id}`} className="mt-4 flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                            {t('viewDetail')}
                        </Link>
                    </div>
                </div>
            ))}
          </div>
          {/* <div className="flex justify-center items-center h-24">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-primary"></div>
          </div> */}
        </main>

        {/* Bottom Nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-slate-800 bg-background-dark/95 p-2 backdrop-blur-sm">
          <Link to="/" className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg py-1 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-2xl">home</span>
            <p className="text-xs font-medium">Home</p>
          </Link>
          <Link to="/projects" className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg bg-primary/20 py-1 text-primary">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>grid_view</span>
            <p className="text-xs font-bold">Projects</p>
          </Link>
        </nav>

      </div>
    </div>
  );
};

export default Projects;
