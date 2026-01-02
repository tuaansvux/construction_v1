import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Interior: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="dark bg-background-dark font-display min-h-screen text-white">
      <div className="relative w-full flex-col group/design-root">
        
        {/* Header */}
        <div className="sticky top-0 z-50 flex items-center bg-background-dark/90 backdrop-blur-sm p-4 pb-2 justify-between border-b border-white/10">
          <button onClick={() => navigate(-1)} className="text-white flex size-12 shrink-0 items-center justify-start -ml-2 pl-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">{t('interiorDesign')}</h2>
          <div className="flex size-12 shrink-0 items-center"></div>
        </div>

        {/* Hero */}
        <div className="@container">
          <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden min-h-80 shadow-md" 
               style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZiEc13eSdUbU7MP_k0xh8mpC19Iid8BHrVfP2ZIfaDUxiYqWqRSagYlQ-3cdatXRNDlEXPbXxi8T-uqFjZ96LDp1eeQNrMv-tUyg561EP6VHMLj8ViaWzbkD4j6fid3ITDCsIn56uI1dBuKZn3OkXSUqLm7E0aR-rxhrcFADZdxMjukMm0u7dmPw5okiqK9CeFVBpVbV4wdCcwNEUBTgPCqhMWaD3GtbmS4jdLQRFUtz37EJ-mT9na38Mu8mD9euIbNOkZeH8Qm4")' }}></div>
        </div>

        {/* Content */}
        <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight px-4 text-left pt-6 pb-2">{t('interiorDesign')}</h1>
        <p className="text-slate-300 text-base font-normal leading-normal pb-6 pt-1 px-4">
          {t('interiorDesignContent')}
        </p>

        {/* Features */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 px-4 pb-6">
          {[
            { icon: 'chair', title: t('furniture'), desc: t('furnitureContent') },
            { icon: 'lightbulb', title: t('customLighting'), desc: t('customLightingContent') },
            { icon: 'grid_view', title: t('functionalSpace'), desc: t('functionalSpaceContent') },
            { icon: 'palette', title: t('colorPalette'), desc: t('colorPaletteContent') }
          ].map((item, i) => (
            <div key={i} className="flex flex-1 gap-3 rounded-xl border border-[#324467] bg-[#192233] p-4 flex-col shadow-sm hover:border-primary/50 transition-colors">
              <div className="text-primary">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-white text-base font-bold leading-tight">{item.title}</h2>
                <p className="text-[#92a4c9] text-sm font-normal leading-normal">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Work Gallery */}
        <div className="px-4 pb-6">
          <h2 className="text-white text-2xl font-bold leading-tight tracking-tight pb-4">{t('ourWork')}</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDTmCaRB4sxIBwJ-S7p8xtxfdqJonVB9jJZM2MsLSnZpnI4ZniKH4S6h17B_fYtZE0yHLArvdUJl8hze3tVq7rddshnzdPSS8ZMvNaxWdXIZupwiE8OgMTmtl0BQiCbQ2oLzlK3e573z67-WgcBunNmESbkZPbBzc5Xk5AFQMdMT5xBJplQ01-gW7Q0InpcdGPmLiAEpYPWpOMgmt-DWjrLnGmvpsyagXtqEhdPIVdpecLiMsZL_8Kr3-j9evS55w8yF-LlslMPtm8',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuBp5-hbHgKdwFxV5aDNyCcmkNz0lGjQveyNcGszIoq3_aveMYgBiXgN2gAR7fMpRWLv3emJC8SLkOpCzKbSnLuU58KRQTYg9XG-1FzzRM4PqSNwCVHHZWDgn3gkfEGzt3cJIK2WlAzjXYik8zSjiJ5j76gkYQJTxhV4oQMga-duENx-j72xLciNBoKOgeNgpRxIOJIGphtbO5ynbG0-XCAwer0gCHVTZuPGjSXX0ggNCw3ISIqluuaUXxNY_5aTqUlk1cj0nZUgyZ4',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDpFz6JYZ0vWFDTmVS6VHjGhfVi0snHyCyogb86Lc40vLn4nf31dQvjNBeV1n595wqUSf1wSHSL4OYdfr-Ja8QwQi1dko_3gm2XKqjUVSjxHQ8JBduMF6acfrxtfj2HNoZoJqLfVVLLHKQUAD-WFJhyMQMg0nu60sQj67nvdbRROPxXp_jNnni9tcb21MDHmTs_wt5529tp59PUJKIlM-J_fSBVAEiMMDffRWaSNXMV0w6iCc8sDLAmdgOM05fIoPLIptpbM1KYjUw',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuCqGeYBhP74bFX6rfVpSeB2KROUEcOFMTObroWQQ1SEfbFxNRlTrFUr_Om91oiOGOL8V3e0WxdEJM7902cAvubmiOdcLGcEhMXppJ8bqF62o04HrGdQGv4V4fkM3Z-JTfbE5gdQEwp9J36gJSSoMJDLxU2MjyVBeoIl88OFagGRdOl9n_JYLsUEaXYEPgxj51zkEUDfZuRmhof2TuykJV4kzD0Pmu168YrtuunJSwEpTUw_HKqJ4iYPINtClAzpFsf1W4bQav_tG3A'
            ].map((src, i) => (
              <img key={i} className="aspect-square w-full rounded-lg object-cover border border-[#324467]" src={src} alt="Interior Work" />
            ))}
          </div>
        </div>

        {/* CTA Card */}
        {/* <div className="px-4 pt-6 pb-8">
          <div className="flex flex-col items-center gap-4 rounded-xl bg-[#192233] border border-[#324467] p-6 text-center shadow-sm">
            <h3 className="text-white text-xl font-bold leading-tight">Ready to Transform Your Space?</h3>
            <p className="text-[#92a4c9] text-base font-normal leading-normal max-w-sm">Let our experts help you craft a space that is both beautiful and functional.</p>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-bold text-white w-full sm:w-auto hover:bg-primary/90 transition-colors">
              Request an Interior Consultation
            </button>
          </div>
        </div> */}

      </div>
    </div>
  );
};

export default Interior;
