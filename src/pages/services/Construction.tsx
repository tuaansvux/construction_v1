import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Construction: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="dark bg-background-dark font-display min-h-screen text-text-dark">
      <div className="relative flex min-h-screen w-full flex-col group/design-root ">

        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center bg-background-dark/80 backdrop-blur-sm p-4 justify-between border-b border-white/10">
          <button onClick={() => navigate(-1)} className="text-text-dark flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5 hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h2 className="text-text-dark text-lg font-bold leading-tight tracking-tight">{t('construction')}</h2>
          <div className="size-10"></div>
        </header>

        <main className="flex-1">
          {/* Hero */}
          <div className="w-full h-80 bg-center bg-no-repeat bg-cover flex flex-col justify-end"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBNpq_bL_JLI60T4KGFeVwDV0PZ55rtxOeNNc2mjomY7y0lglj55D_2VPASk4jiNGxe0XkOiDJ9s1TIl99xPv_KpxyzOpQjFeR-V6v-kcJSIbA7SPUzxp3QJXrvEASu-3DO1XDeVjEV3xxrR09AQGRZb8Ys0mHwBG0Lipk1B7pZBbxpY_WV8l1HgyrOICw0l9PhduJPFN5NYaFI1qyASA6v4vG4nXQaDsyCPJ0PDAkSWIn2l_gBbUcIAxZ4F2w15k5k0zGcZkP70g")' }}>
            <div className="w-full h-24 bg-gradient-to-t from-background-dark to-transparent"></div>
          </div>

          <div className="p-6 -mt-16 space-y-8">
            {/* Intro Card */}
            <div className="bg-card-dark p-6 rounded-xl shadow-lg shadow-black/20 border border-white/5">
              <h1 className="text-text-dark tracking-tight text-3xl font-bold leading-tight text-left">{t('constructionAndBuilding')}</h1>
              <p className="text-subtle-dark text-base font-normal leading-relaxed mt-4">
                {t('constructionAndBuildingContent')}
              </p>
            </div>

            {/* Process */}
            <div>
              <h3 className="text-text-dark text-xl font-bold leading-tight tracking-tight px-2 pb-4">{t('ourProcess')}</h3>
              <div className="space-y-4">
                {[
                  { step: '01', title: t('planning'), desc: t('planningContent') },
                  { step: '02', title: t('foudation'), desc: t('foudationContent') },
                  { step: '03', title: t('interior'), desc: t('interiorContent') },
                  { step: '04', title: t('finish'), desc: t('finishContent') }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-card-dark rounded-xl shadow-lg shadow-black/5 border border-white/5 hover:border-primary/30 transition-colors">
                    <div className="flex-shrink-0 bg-primary/20 text-primary h-12 w-12 flex items-center justify-center rounded-full font-bold text-lg">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-dark">{item.title}</h4>
                      <p className="text-subtle-dark text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div>
              <h3 className="text-text-dark text-xl font-bold leading-tight tracking-tight px-2 pb-4">{t('projectGallery')}</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCoZ1HgYwi3SoBmYxI438neZm_QTSgZjt286lURpNshtc30hQx-JrfyLUuyiRFNlxCXQGz_rTDaxpD5Ak4fBgUdz703mgX3ingSm5q8bixBrbii5aQWLA5FOHSQ-Yvm51NDnuh3vDrm6felIPwhFy6JAt-LytgO0kvsI0QzVSagdMQUYJ9pG_MJQykVksIjXe2ioJBrrPuBE6uQDhfBluflLmjRXwAQkGNGvb8226eWE0_mwwT9X7K22dMTVNjFZQp6pxHEwnp_x-s',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuARlQMjBsqf4lv8Uo1tnx2YgX1DgyzvleG_ZFYwO6rSnxt30JV_Pm9EJEc_BI7d6ym6xmgtlHRRNM_pNYh_BHsWObPCoxpmLDxZklCyigwTOfJRdZfc1CrL210BURkNZ7D_3txwJz8SkDX6ajlQ7ypbSXgIV4wetI02bDuTbej4nIUGxsKae6GoW99Jl-1WZK08chl5qt43Delw9kGkD2BmBY2YV6inD9cPrj_wZ6yJcTu5yBJf-tuvNdOoHwnV8ZlgZU7JLMxkNLQ',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBIsQpRcJe5wBayeezV81J0ClMEXAbrkzJiDa7rSjIjth288mH-tOzf5EeDp--zHqVpNZs5WXJCogbwlilghYoXEZEB1Q9RZYjDeQGRa5YevnvAPp8nEexny2F_lXWXx1U9SDR56_NS2oM8I60GXxoOwtF1qkVD2smCcS2yLfYQo7Q5DZcknhkon6zfFnZKnyY-jutJyOlxVOBW-if_Xd5iogvjOpUazKEix0-__siN1gT0l-ZJFK8rqhZyPir9SbaZjv8Ts6FNCl0',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuC0DThfgz2rvTmjIn4BBz-I_pa4Oh4W0AFQ1rCgNBecFiXD5xzMjQyh8P6yT0GKgUg7B-Fp_TPnDWW9HqXkbpyGQb5zxD_VWNX-ArVd291A0l0H6KgFIya3iOHtJKhRlby6bynxRlaeY0m_hBIfE0JW_YlL59VUMfnM5vjy8Q4bMZfa8GFs6udSEdos5OtmjKwHO6Yc4rQkb3TzQs1vf4Ot_jhuURmFpr8m5R9VLGvFq-NLsOA7OJzldzaicUjyXwb4Y1ywVyIbHTo'
                ].map((src, i) => (
                  <div key={i} className="aspect-square bg-cover bg-center rounded-xl ease-in-out border border-white/5" style={{ backgroundImage: `url('${src}')` }}></div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="sticky bottom-0 bg-background-dark/90 backdrop-blur-sm p-4 pt-2 border-t border-white/10">
          {/* <button className="w-full h-14 bg-accent text-gray-900 font-bold rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 hover:bg-opacity-90 transition-opacity">
            Get a Free Quote
          </button> */}
        </footer>

      </div>
    </div>
  );
};

export default Construction;
