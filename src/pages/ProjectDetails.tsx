import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const MAX_IMAGES = 20; // số ảnh tối đa cần kiểm tra

// Hàm kiểm tra ảnh tồn tại trong public
const loadGalleryImages = async (id: string | undefined) => {
  const tasks = [];

  for (let i = 1; i <= MAX_IMAGES; i++) {
    const path = `/nha_${id}/${i}.jpg`;

    const check = new Promise<string>((resolve) => {
      const img = new Image();
      img.src = path;
      img.onload = () => resolve(path);     // ảnh tồn tại
      img.onerror = () => resolve("");      // ảnh không tồn tại
    });

    tasks.push(check);
  }

  const results = await Promise.all(tasks);
  return results.filter((x) => x !== "");
};

const ProjectDetails: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams(); // Lấy id từ URL

  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [heroImage, setHeroImage] = useState<string>("");

  // --- Load gallery tự động theo ID ---
  useEffect(() => {
    loadGalleryImages(id).then((imgs) => {
      setGalleryImages(imgs);
      if (imgs.length > 0) setHeroImage(imgs[0]);
    });
  }, [id]);

  return (
    <div className="dark bg-background-dark font-display min-h-screen text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">

        {/* Header */}
        <div className="flex items-center bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 backdrop-blur-md bg-opacity-90">
          <button
            onClick={() => navigate(-1)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors text-zinc-100"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>

          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            The Hillside Residence
          </h2>

          <div className="flex size-10 shrink-0 items-center justify-center"></div>
        </div>

        {/* Hero */}
        <div className="px-4 py-3">
          <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl shadow-lg">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full h-[384px] object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Content */}
        <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight px-4 text-left pb-1 pt-4">
          The Hillside Residence
        </h1>

        <p className="text-zinc-400 text-base font-normal leading-normal pb-3 pt-1 px-4">
          Austin, Texas
        </p>

        <p className="text-zinc-200 text-base font-normal leading-relaxed pb-3 pt-1 px-4">
          A stunning example of modern farmhouse architecture, this residence blends natural materials like cedar and steel with polished concrete floors to create a warm, inviting, yet sophisticated living space.
        </p>

        {/* Gallery */}
        <div className="w-full overflow-hidden pt-6 pb-4">
          <div className="flex gap-3 overflow-x-auto px-4 no-scrollbar">

            {galleryImages.map((src, i) => (
              <div
                key={i}
                className={`h-28 w-44 shrink-0 overflow-hidden rounded-lg border cursor-pointer
                  ${heroImage === src ? 'border-primary' : 'border-zinc-800'}`}
                onClick={() => setHeroImage(src)}
              >
                <img className="h-full w-full object-cover" src={src} alt={`Gallery ${i}`} />
              </div>
            ))}

          </div>
        </div>

        {/* Details */}
        <div className="px-4 py-6">
          <h3 className="text-xl font-bold text-white mb-4">{t('projectDetail')}</h3>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            {[
              { icon: 'aspect_ratio', label: t('size'), val: '4,200 sqft' },
              { icon: 'calendar_month', label: t('completed'), val: '2023' },
              { icon: 'architecture', label: t('style'), val: 'Modern Farmhouse' },
              { icon: 'construction', label: t('materials'), val: 'Cedar, Steel, Concrete' }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-zinc-400 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-sm font-medium text-zinc-400">{item.label}</p>
                  <p className="text-base font-semibold text-white">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="px-4 py-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <p className="text-base italic leading-relaxed text-zinc-300">
              "The team transformed our vision into a reality that exceeded every expectation.
              Their attention to detail and commitment to quality is unparalleled."
            </p>
            <p className="text-right text-sm font-semibold text-white mt-4">- The Johnson Family</p>
          </div>
        </div>

        {/* Bottom Nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-slate-800 bg-background-dark/95 p-2 backdrop-blur-sm">
          <Link
            to="/"
            className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg py-1 text-slate-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">home</span>
            <p className="text-xs font-medium">{t('home')}</p>
          </Link>

          <Link
            to="/projects"
            className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg bg-primary/20 py-1 text-primary"
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              grid_view
            </span>
            <p className="text-xs font-bold">{t('projects')}</p>
          </Link>
        </nav>

      </div>
    </div>
  );
};

export default ProjectDetails;
