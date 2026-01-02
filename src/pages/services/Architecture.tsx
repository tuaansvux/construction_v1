import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Architecture: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="dark bg-background-dark font-display min-h-screen text-white">
      <div className="relative flex min-h-screen w-full flex-col">

        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center bg-background-dark/90 p-4 pb-2 backdrop-blur-sm">
          <button onClick={() => navigate(-1)} className="text-white flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">{t('architectDesign')}</h1>
        </header>

        <main className="flex-1 pb-28">
          {/* Hero Image */}
          <div className="@container px-4 pt-2">
            <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-xl min-h-80 shadow-md"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcyylXon2CgLyYHhF37myVDrEtkxvYf8TG6S9h1AdkegnerTZ2gU9fnfCqgMBdqE5u-_MMC4-A0gz8I2Bt8zRgH4UYTaVo5YOX8sMAgaNh9k4KzjQdD7Bo6zWB2RsUIh_RPSNVOh3XZ75ELZOGFiCA5JCCWEyzEbfJlnQ3Y_SlQ6qEInpD0YvznP-zjeu0vooCzK51MBCW_kLfh3uuWa8JJ7RDy1H6ECZGxHLDYkP_bs2JIVuJSx6OCSFjYQfbgB3yz_84BI45CDI")' }}></div>
          </div>

          {/* Content */}
          <h2 className="text-white tracking-tight text-[32px] font-bold leading-tight px-4 text-left pb-1 pt-6">{t('architectDesign')}</h2>
          <p className="text-slate-300 text-base font-normal leading-normal pb-3 pt-1 px-4">
            {t('architectContent')}
          </p>

          {/* Feature List */}
          <div className="flex flex-col gap-px pt-4">
            {[
              { icon: 'architecture', text: t('architectStep1') },
              { icon: 'eco', text: t('architectStep2') },
              { icon: 'layers', text: t('architectStep3') }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-background-dark px-4 min-h-14 justify-between border-b border-slate-800/50 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="text-primary flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-10">
                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                  </div>
                  <p className="text-slate-200 text-base font-medium leading-normal flex-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Gallery */}
          <div className="px-4 pt-8">
            <h3 className="text-white text-xl font-bold leading-tight tracking-tight pb-4">{t('ourDesign')}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO2KdkstdM5C8xmcO_QJiY8K7dkgM9gV9gZxaByUDNLXaE05rKvRrKZBpwf7Zj0GqgzHwZDQdHOAvACbguhFzL1m_skSyrjJpHXXFkg8b6jJK43692VKOvm4FwAk7bBRkUsZMS1Fr1NKAX99Xu_I_ObHESlsKn4KddIb34gFGlTtxRLyUyw5EMPQ0nVIkHH6rSSnBRJ9lzdbS2qDmcKsKFvciVjwe3QBsnB7z58fqNYlp0T5NrjuRHa7Lve6iqUAqW2O-itu3ZOl0', label: 'Modern Villa, Coastal Region' },
                { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmhX37SJvcprB0D9PgvPtaF9c4hHR88mMIqbIBWJfojbEmUv-_OA8chIYIXQGeAowudcRchxUBTOIdn7eYtySvJlNK56i5-CcP90sCAz5YZzhxQ6akUxCMQXbnHCIEf4sPVpzSHS88lrGEMcCM0ZRRYy4G4zPoUwaAEFppTpM6PEcNHCpW_qPA3oTJqut6qisjp5xo1bu7510iMGXfeUlBSzllP3HMhIUZEKMroxyUaJ8rmoMccSm3ksoWPnnkqlmaNZEe6AQo7Js', label: 'Suburban Retreat, Woodland Area' },
                { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZxDh4cP6Z9xmuV8MsTG_t-TlFNOrM8yjxaJhaJ9mYrTT8c9LWhjUzfKmSE5DcEbMitF7a0ZVKO-eqLUZIr3huDA23XTEli6sAAGCUnEPzzPPNtJ9RewYQbv5po_CXNtAVOmTc-aezu59TYA9iEGEQCZZVw91uvveHGsH7wze0sg-lVrMJQWERu-CYopGyglwxA6F_Mx75ODu6VeUgca62sygGKo7LYgsh1YjwRKi48VN3tXpNHK0WDOT-G-MAsfzICmFdp9Sx81U', label: 'Urban Oasis, City Center' },
                { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvVW81UAG1sWuRJeBQMqdOWAfY__Uahx_wQRH0OAGlM1iDO6jDF143C5hxC7xZgomiouJe5PBWxKblyCitD-VhgEbPpvNRBl8rNZRmaxLzmRlxR1a0hAoOllNrSg_9Ttvrw3LFint2sTE3hK6RDqvEDEx_47VnQEc4u7qdKOKo6gLRBYZ5upW9trkZUHkCJhHc7rzlCnxt20hhlItpUA-A48ZyjlLGoQarJ18B7xgQrMC6EfSLrzzcenoBjrE3m3d2zEdblRcJNUg', label: 'Loft Conversion, Downtown' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="w-full bg-cover bg-center rounded-lg aspect-[3/4] border border-slate-800" style={{ backgroundImage: `url('${item.img}')` }}></div>
                  <p className="text-slate-400 text-sm font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* CTA */}
        <footer className="fixed bottom-0 left-0 right-0 z-10 p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent">
          {/* <button className="w-full h-12 px-6 bg-primary text-white text-base font-bold rounded-xl flex items-center justify-center shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-dark transition-all">
            Request a Design Consultation
          </button> */}
        </footer>

      </div>
    </div>
  );
};

export default Architecture;
