import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../App';

const Home: React.FC = () => {
  const { t } = useTranslation();
  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="light bg-background-light text-gray-800 font-display min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light group/design-root overflow-x-hidden">

        {/* Header */}
        <header className="sticky top-0 z-50 flex items-center bg-background-light/80 backdrop-blur-sm p-4 justify-between border-b border-gray-200">
          <div className="flex items-center gap-2">
            {/* <span className="material-symbols-outlined text-[#0d121b] text-3xl">villa</span> */}
            <img
              src="/logo.png"
              alt="villa icon"
              className="w-10 h-10 object-contain"
            />
            <h2 className="text-[#0d121b] text-lg font-bold leading-tight tracking-[-0.015em]">FES Company</h2>
          </div>
          <div className="flex px-5 items-center justify-end gap-5">
            <LanguageSwitcher />
          </div>
        </header>

        {/* Hero */}
        <div className="@container">
          <div className="@[480px]:p-4">
            <div
              className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-start justify-end px-4 pb-10 @[480px]:px-10"
              style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDNNq-zM43ZqNNdv-U-WdWYLNFNYjgl305lR96lC2-KnmQttF0VjY94i_PmGyQfrAlDB7fMz2ly4eQKxwKzVgs7yCDodrFX8C6kt_lF0d7BzrWyuYXLyyXQS2Ht8-A-HHjuBDNA9Wnr_VUU8LKyDL0X2PKnBog_LevRwTR9msypqXm41O6b6mDDPi9Wcuq9bYJks1lHwkPSX_gqO0igDmEAfKb8Qzhz8s6sMt-gUea99PTzGFY966YHCF8KfqWRbiF9dxtz9w3xo8E")' }}
            >
              <div className="flex flex-col gap-2 text-left">
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">{t('solugon')}</h1>
                <h2 className="text-white text-sm font-normal leading-normal @[480px]:text-base">{t('experience')}</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/projects" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base hover:bg-primary/90 transition-colors">
                  <span className="truncate">{t('viewProjects')}</span>
                </Link>
                <button onClick={scrollToBottom} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-background-light text-[#0d121b] text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base hover:bg-gray-200 transition-colors">
                  <span className="truncate">{t('requestConsultion')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <h2 className="text-[#0d121b] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8">{t('requestConsultion')}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4 pt-0">
          <Link to="/services/architecture" className="flex flex-1 gap-3 rounded-lg border border-gray-200 bg-background-light p-4 flex-col shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl">design_services</span>
            <div className="flex flex-col gap-1">
              <h2 className="text-[#0d121b] text-base font-bold leading-tight">{t('architectDesign')}</h2>
              <p className="text-gray-500 text-sm font-normal leading-normal">{t('architectDesignMean')}</p>
            </div>
          </Link>
          <Link to="/services/construction" className="flex flex-1 gap-3 rounded-lg border border-gray-200 bg-background-light p-4 flex-col shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl">construction</span>
            <div className="flex flex-col gap-1">
              <h2 className="text-[#0d121b] text-base font-bold leading-tight">{t('construction')}</h2>
              <p className="text-gray-500 text-sm font-normal leading-normal">{t('constructionMean')}</p>
            </div>
          </Link>
          <Link to="/services/interior" className="flex flex-1 gap-3 rounded-lg border border-gray-200 bg-background-light p-4 flex-col shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl">chair</span>
            <div className="flex flex-col gap-1">
              <h2 className="text-[#0d121b] text-base font-bold leading-tight">{t('interiorDesign')}</h2>
              <p className="text-gray-500 text-sm font-normal leading-normal">{t('interiorDesignMean')}</p>
            </div>
          </Link>
          <Link to="/services/renovation" className="flex flex-1 gap-3 rounded-lg border border-gray-200 bg-background-light p-4 flex-col shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl">build</span>
            <div className="flex flex-col gap-1">
              <h2 className="text-[#0d121b] text-base font-bold leading-tight">{t('renovation')}</h2>
              <p className="text-gray-500 text-sm font-normal leading-normal">{t('renovationMean')}</p>
            </div>
          </Link>
        </div>

        {/* Featured Projects */}
        <h2 className="text-[#0d121b] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">{t('featuredProject')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 pt-0">
          <div className="flex flex-col gap-3 rounded-lg overflow-hidden border border-gray-200 bg-background-light shadow-sm">
            <img className="aspect-[4/3] w-full object-cover transform transition-transform duration-300 hover:scale-105" src="/nha_1/0.jpg" alt="Hillside Villa" />
            <div className="p-4 pt-0 flex flex-col gap-3">
              <div>
                <h3 className="font-bold text-lg text-[#0d121b]">The Hillside Villa</h3>
                <p className="text-sm text-gray-500">Malibu, California</p>
              </div>
              <Link to="/projects/1" className="w-full flex items-center justify-center rounded-lg h-10 px-4 bg-primary/20 text-primary text-sm font-bold hover:bg-primary/30 transition-colors">{t('viewDetail')}</Link>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-lg overflow-hidden border border-gray-200 bg-background-light shadow-sm">
            <img className="aspect-[4/3] w-full object-cover transform transition-transform duration-300 hover:scale-105" src="/nha_2/0.jpg" alt="Urban Minimalist" />
            <div className="p-4 pt-0 flex flex-col gap-3">
              <div>
                <h3 className="font-bold text-lg text-[#0d121b]">Urban Minimalist</h3>
                <p className="text-sm text-gray-500">Austin, Texas</p>
              </div>
              <Link to="/projects/2" className="w-full flex items-center justify-center rounded-lg h-10 px-4 bg-primary/20 text-primary text-sm font-bold hover:bg-primary/30 transition-colors">{t('viewDetail')}</Link>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-lg overflow-hidden border border-gray-200 bg-background-light shadow-sm">
            <img className="aspect-[4/3] w-full object-cover transform transition-transform duration-300 hover:scale-105" src="/nha_3/0.jpg" alt="Hillside Villa" />
            <div className="p-4 pt-0 flex flex-col gap-3">
              <div>
                <h3 className="font-bold text-lg text-[#0d121b]">The Hillside Villa</h3>
                <p className="text-sm text-gray-500">Malibu, California</p>
              </div>
              <Link to="/projects/3" className="w-full flex items-center justify-center rounded-lg h-10 px-4 bg-primary/20 text-primary text-sm font-bold hover:bg-primary/30 transition-colors">{t('viewDetail')}</Link>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-lg overflow-hidden border border-gray-200 bg-background-light shadow-sm">
            <img className="aspect-[4/3] w-full object-cover transform transition-transform duration-300 hover:scale-105" src="/nha_4/0.jpg" alt="Urban Minimalist" />
            <div className="p-4 pt-0 flex flex-col gap-3">
              <div>
                <h3 className="font-bold text-lg text-[#0d121b]">Urban Minimalist</h3>
                <p className="text-sm text-gray-500">Austin, Texas</p>
              </div>
              <Link to="/projects/4" className="w-full flex items-center justify-center rounded-lg h-10 px-4 bg-primary/20 text-primary text-sm font-bold hover:bg-primary/30 transition-colors">{t('viewDetail')}</Link>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <h2 className="text-[#0d121b] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">{t('whyChooseUs')}</h2>
        <div className="flex flex-col gap-4 p-4 pt-0">
          {[
            { icon: "groups", title: t('experiencedTeam'), desc: t('experiencedTeamMean') },
            { icon: "workspace_premium", title: t('highQuality'), desc: t('highQualityMean') },
            { icon: "schedule", title: t('ontimeDelivery'), desc: t('ontimeDeliveryMean') },
            { icon: "receipt_long", title: t('transparentPricing'), desc: t('transparentPricingMean') }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 rounded-lg border border-gray-200 bg-background-light p-4">
              <span className="material-symbols-outlined text-primary text-3xl">{item.icon}</span>
              <div>
                <h3 className="font-bold text-[#0d121b]">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <h2 className="text-[#0d121b] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">{t('clientSay')}</h2>
        <div className="flex flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-background-light p-4">
            <div className="flex items-center gap-3">
              <img className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT2SCqwsve4k_bP3MT90yYmt-jvVWTKN10ajnnv9JUVxMKoZX6U9IwmtcP26_zaF7i1MZ9ghXfO9Nplm0dMRgn0mhBb8utBDDZv_91oMjOEUaoC7UwbwRJVoH1sZE4Q7CrrOP6qAJ_IvC8PFi_ZU0w5QPMUudFhjK_AbbqQFK4h-J8MCW26jll6RDWoNBN3xtzTuGkvsPeu0Dpn1C-vLGpevLQsh1n07qeS_6buG27CEmalywvthYML7aOJDafUUx3zNVPH-lQMfE" alt="User" />
              <div>
                <h4 className="font-bold text-[#0d121b]">John & Sarah D.</h4>
                <p className="text-sm text-gray-500">Homeowners</p>
              </div>
            </div>
            <p className="text-gray-600">"FES Company transformed our vision into a stunning reality. Their attention to detail and professionalism were exceptional from start to finish."</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-background-light p-4">
            <div className="flex items-center gap-3">
              <img className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT2SCqwsve4k_bP3MT90yYmt-jvVWTKN10ajnnv9JUVxMKoZX6U9IwmtcP26_zaF7i1MZ9ghXfO9Nplm0dMRgn0mhBb8utBDDZv_91oMjOEUaoC7UwbwRJVoH1sZE4Q7CrrOP6qAJ_IvC8PFi_ZU0w5QPMUudFhjK_AbbqQFK4h-J8MCW26jll6RDWoNBN3xtzTuGkvsPeu0Dpn1C-vLGpevLQsh1n07qeS_6buG27CEmalywvthYML7aOJDafUUx3zNVPH-lQMfE" alt="User" />
              <div>
                <h4 className="font-bold text-[#0d121b]">John & Sarah D.</h4>
                <p className="text-sm text-gray-500">Homeowners</p>
              </div>
            </div>
            <p className="text-gray-600">"FES Company transformed our vision into a stunning reality. Their attention to detail and professionalism were exceptional from start to finish."</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-background-light p-4">
            <div className="flex items-center gap-3">
              <img className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT2SCqwsve4k_bP3MT90yYmt-jvVWTKN10ajnnv9JUVxMKoZX6U9IwmtcP26_zaF7i1MZ9ghXfO9Nplm0dMRgn0mhBb8utBDDZv_91oMjOEUaoC7UwbwRJVoH1sZE4Q7CrrOP6qAJ_IvC8PFi_ZU0w5QPMUudFhjK_AbbqQFK4h-J8MCW26jll6RDWoNBN3xtzTuGkvsPeu0Dpn1C-vLGpevLQsh1n07qeS_6buG27CEmalywvthYML7aOJDafUUx3zNVPH-lQMfE" alt="User" />
              <div>
                <h4 className="font-bold text-[#0d121b]">John & Sarah D.</h4>
                <p className="text-sm text-gray-500">Homeowners</p>
              </div>
            </div>
            <p className="text-gray-600">"FES Company transformed our vision into a stunning reality. Their attention to detail and professionalism were exceptional from start to finish."</p>
          </div>
        </div>

        {/* Lead Gen */}
        <div className="p-4 pb-8">
          <div className="flex flex-col gap-4 rounded-lg bg-primary p-6 text-center">
            <h2 className="text-white text-2xl font-bold">{t('startProject')}</h2>
            <p className="text-white/80 text-sm">{t('fillOut')}</p>
            <form className="flex flex-col gap-4 text-left" onSubmit={(e) => e.preventDefault()}>
              <input className="rounded-lg border-none h-12 text-sm bg-white/90 text-[#0d121b] placeholder:text-gray-400 focus:ring-2 focus:ring-white/50 px-4" placeholder="Your Name" type="text" />
              <input className="rounded-lg border-none h-12 text-sm bg-white/90 text-[#0d121b] placeholder:text-gray-400 focus:ring-2 focus:ring-white/50 px-4" placeholder="Email Address" type="email" />
              <input className="rounded-lg border-none h-12 text-sm bg-white/90 text-[#0d121b] placeholder:text-gray-400 focus:ring-2 focus:ring-white/50 px-4" placeholder="Phone Number" type="tel" />
              <select className="rounded-lg border-none h-12 text-sm bg-white/90 text-gray-500 focus:ring-2 focus:ring-white/50 px-4">
                <option>Select Project Type</option>
                <option>New Construction</option>
                <option>Renovation</option>
                <option>Interior Design</option>
              </select>
              <button className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 px-5 bg-background-light text-[#0d121b] text-base font-bold hover:bg-gray-100 transition-colors" type="submit">
                {t('GetFree')}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-4 pt-8 text-center text-sm text-gray-500 bg-background-light border-t border-gray-200">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="villa icon"
                className="w-10 h-10 object-contain"
              />
              <h2 className="text-gray-800 text-lg font-bold leading-tight tracking-[-0.015em]">FES Company</h2>
            </div>
            <div className="flex gap-6">
              <a className="hover:text-primary transition-colors" href="#">About</a>
              <Link className="hover:text-primary transition-colors" to="/projects">Projects</Link>
              <a className="hover:text-primary transition-colors" href="#">Contact</a>
            </div>
            <p className="mt-4 text-xs">© 2025 FES Company. All Rights Reserved. <br /> <a className="underline hover:text-primary" href="#">Privacy Policy</a></p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
