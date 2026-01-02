import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';


const Renovation: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="dark bg-background-dark font-display min-h-screen text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">

        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-background-dark/80 p-4 backdrop-blur-sm border-b border-zinc-800">
          <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
            <h2 className="text-text-dark text-lg font-bold leading-tight tracking-tight">{t('renovation')}</h2>
          <div className="size-10"></div>
        </div>

        {/* Header Split Image */}
        <div className="@container px-4">
          <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-xl min-h-[320px] md:min-h-96 shadow-lg"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZbXZymz4xtQkBGV89MG-cNOm0SmofXkVaxthkIkdVoj9AYfK_nzEjy3gCll1MUi87E7kn5WcIf3DLwdgItMlQxngrhxkqKqGaQjlzddWl3si65LwhNDTyi2ti0Kzsveik1lm6yoBLno94w_A-HxVtSnRtudKS4g9R3G9lEKSejK6ZnikNaBkrxK2wHY-fP1BD_ai819Y2gfuZ-AOVcT85Ul9o8NH4cv76ooyRs_Km06Ji7-YZ3t0_uU70nuNO78PRGd3YLiah7UU")' }}>
          </div>
        </div>

        <main className="flex-1">
          {/* Title */}
          <h1 className="text-white tracking-tight text-3xl font-bold leading-tight px-4 text-left pb-2 pt-6">{t('renovationAndRemodeling')}</h1>

          {/* Description Box */}
          <div className="px-4">
            <div className="bg-zinc-800/50 p-4 rounded-xl shadow-sm border border-zinc-700/50">
              <p className="text-zinc-300 text-base font-normal leading-relaxed">
                {t('renovationAndRemodelingContent')}
              </p>
            </div>
          </div>

          {/* Transformations Grid */}
          <h3 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8">{t('ourTransForm')}</h3>
          <div className="grid grid-cols-2 gap-4 px-4">
            <div className="flex flex-col gap-2">
              <img className="w-full h-auto rounded-lg object-cover aspect-square border border-zinc-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHR9D0jNCwx0bDdSSUaApDx1MkigcdI1DBcljpGWGZFJyTqWFLr7_tuQrrw4MXFwkH7nNImwOE7M29_nfCm9ohhKlfpsbed3zvEeSuCi_zEiXdr7YBhUylg-UqV1z56043KjK-ORVmUo4D5o8Gfrb3iMsoqrE95rETuHqnhEPSys_OhiX5WZlOj-V7mp_DDfE23NF07pIcas9P6T9fDAz1jpfNyQM9zBG-a_MMOarAvI8TK-WCmZciswPk1i7TXSPWEWnUqL2aD_A" alt="Before Kitchen" />
              <p className="text-sm text-zinc-400 font-medium text-center">Before</p>
            </div>
            <div className="flex flex-col gap-2">
              <img className="w-full h-auto rounded-lg object-cover aspect-square border border-zinc-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvWIPOCR-iJYkOdxR51dgyPZ25Wo4go_PXclmS6m8d0esL7MI7FZ95JCQVViJiMfaZEEePhODC5dj0NFOzdEZoY9hjaqLVG7cacnGGlefw4YhbepUUyIpxVBQKSUQ3evdz1QiUHQlG5h2_QpHpdB4YqFCBbckjrzGw2fUlHk0yzQtSRstWruwLBNtW7gIMjjaLAS1IZjqNEXsk5SIXuOPWNRZs-U8jMj8Y7mJwq64SF6auxQyVqv1YUiM98dmaUAc6XDy70p8Yhog" alt="After Kitchen" />
              <p className="text-sm text-zinc-400 font-medium text-center">After</p>
            </div>
            <div className="flex flex-col gap-2">
              <img className="w-full h-auto rounded-lg object-cover aspect-square border border-zinc-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0man9xraugosRuHYn5d4NbWnj1VODhMaK5tsuTZfeQQCIwYfk_XnaNuF4MN95cyu5VBWL5mFNiYLRcVEV2Jvgp6hV3FJov8gLnxo5ZfAbqLQjN65jJYdKDfzCayFhBwcRrBscr4UTB0eHYEgZZOeNfIFD1BB5DhXXpjmGfPe40EfG1oafx31wkl0O2kxp4VtJoRgtTDlEvUDtWOUBb1EX11LCBjgnHKHrqHhGe_tk76gdN0cBG7HzHlagfyH8JS1S99VyR8MIh2U" alt="Before Bath" />
              <p className="text-sm text-zinc-400 font-medium text-center">Before</p>
            </div>
            <div className="flex flex-col gap-2">
              <img className="w-full h-auto rounded-lg object-cover aspect-square border border-zinc-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjbTTEDClJx4sD7HI54kBxov0z7xmMNnmnpCHyuDTWTmoAiWjQInpP836imr_u-uRyC_4tcu_qRRTJyVEPhsyKaLAm2SZVGOr1jJOkojfva6ArDG8g62TBGEnTBvxZs8aUHwlO-XNus2LgPo-IM-gttgqSY8PK0IZrnSFvgM-WkvsJQFfnY_ugv2XI9UxXNyhc_vfi1IZHjxej3aXNnpO5j9N1Zlgy_Fd9ZBL4kEGvE7Xz-zmTRs21TdC-WnLZNvUAF85j2zXlWh0" alt="After Bath" />
              <p className="text-sm text-zinc-400 font-medium text-center">After</p>
            </div>
          </div>

          {/* Testimonial */}
          {/* <div className="px-4 pt-8">
            <div className="bg-zinc-800/50 p-6 rounded-xl shadow-sm text-center border border-zinc-700/50">
              <p className="text-white italic text-lg leading-relaxed">"They completely transformed our living space beyond our wildest dreams. The attention to detail and craftsmanship was second to none."</p>
              <p className="text-zinc-400 font-semibold mt-4">- The Johnson Family</p>
            </div>
          </div> */}

          {/* CTA */}
          {/* <div className="p-4 pt-8 pb-6">
            <button className="w-full h-12 px-6 bg-primary text-white rounded-xl font-bold text-base shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 transition-colors">
              Start Your Renovation Project
            </button>
          </div> */}
        </main>
      </div>
    </div>
  );
};

export default Renovation;
