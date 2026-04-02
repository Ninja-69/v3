/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary/30 min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl shadow-2xl shadow-orange-900/5">
        <nav className="flex justify-between items-center px-8 py-4 max-w-[1440px] mx-auto w-full">
          <div className="text-2xl font-bold tracking-tighter text-white uppercase font-headline">Heating Ninja</div>
          <div className="hidden md:flex items-center space-x-8">
            <a className="text-[#FFB77D] font-bold border-b-2 border-[#FF8C00] pb-1 font-headline" href="#services">Services</a>
            <a className="text-gray-400 hover:text-white transition-colors font-headline" href="#why-us">Why Us</a>
            <a className="text-gray-400 hover:text-white transition-colors font-headline" href="#portfolio">Portfolio</a>
            <a className="text-gray-400 hover:text-white transition-colors font-headline" href="#testimonials">Testimonials</a>
          </div>
          <div className="flex items-center gap-4">
            <a className="hidden lg:block text-[#FFB77D] font-headline font-bold hover:scale-105 transition-transform duration-300" href="tel:062586506">Call Now: 062 586506</a>
            <button className="kinetic-gradient text-on-primary px-6 py-2.5 rounded-lg font-headline font-bold uppercase tracking-wider text-sm hover:scale-105 active:scale-95 transition-all">Get Free Quote</button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover opacity-40 grayscale" alt="Modern sleek industrial AC unit close-up with dramatic orange lighting highlighting the metallic textures and precision vents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4EzyE4W3fGmwrzjarQqPLvCxlj6y7iLVMdSdKcgJGMHh9saUCNqQfEJJ3jz2--L3z3_cr72qOBOvEfB1krWyRESeP5HMjkvCDGy5xLncghSZhRdIhxipgTCF3ScfmLMSCQ9bIipZ6efwki_qzQ-e-Jug5dtO96baJbNDDlMKPmHXMZP84Nyg1npbeKwsnL16_Y_NVFUkcc2gOKOToI3I_rqrbd4iYrqf_gdT8ve2TYQvDvuU4yHU8MUuSap15-E18Th9aC4gZHw"/>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full border border-outline-variant/20">
                <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="text-xs font-label uppercase tracking-[0.2em] text-on-surface-variant">Precision HVAC Engineering</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter leading-tight">
                Fast &amp; Reliable <br/>
                <span className="text-primary text-glow">Heating &amp; Air</span> <br/>
                Conditioning.
              </h1>
              <p className="text-xl text-on-secondary-container max-w-lg font-light leading-relaxed">
                Engineered for comfort. Delivered with speed. We provide high-performance HVAC solutions that keep your environment perfect 24/7.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="kinetic-gradient text-on-primary px-8 py-4 rounded-lg font-headline font-bold text-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined">call</span>
                  Call Now: 062 586506
                </button>
                <button className="bg-surface-bright text-white px-8 py-4 rounded-lg font-headline font-bold text-lg hover:bg-surface-container-highest transition-all">
                  Get Free Quote
                </button>
              </div>
              <div className="flex items-center gap-8 pt-8 border-t border-outline-variant/20">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white">5.0 ★</span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">Rated Service</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white">Fast</span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">Response Time</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white">Pro</span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">Technicians</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full"></div>
              <div className="relative glass-panel p-8 rounded-2xl border border-outline-variant/30 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img className="rounded-xl shadow-2xl" alt="Professional HVAC technician in uniform inspecting a heating system with precision tools in a clean modern environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY8U6nP5pf35VUs5iBDRoiO8m8HxL9WXRYa3A-stdEClKELxOha9m2sjUIQEDZqn4DmmmHayLhT_clkk9EjtHnmH2iFsQAh6rPrz_IVb4Ly0LOlPyIk28t8B5_YCMG84u4rPOF8_GDSexyCglW5sw99ko5DjFeYvp4KAYKKWoxjm-IQ_798aajYghTKl_JjiXYHw37ruJnfzHR8wS9pLQ0-tlyZ8FrNDixqpX4ou9Lkk3LuIEe2aFhupvRsIG0u6adXTalWJ54iw"/>
                <div className="absolute -bottom-6 -left-6 bg-surface-container-highest p-6 rounded-xl border border-outline-variant/20 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full kinetic-gradient flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary">bolt</span>
                    </div>
                    <div>
                      <p className="text-white font-bold">Rapid Dispatch</p>
                      <p className="text-xs text-on-surface-variant">Active in your area now</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section: Bento Grid */}
        <section className="py-24 bg-surface-container-low px-8" id="services">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <span className="label-md uppercase tracking-[0.3em] text-primary font-bold">Solutions</span>
                <h2 className="text-4xl md:text-5xl font-headline font-bold mt-4 tracking-tight">Our Precision Services</h2>
              </div>
              <p className="text-on-secondary-container max-w-sm text-sm font-light leading-relaxed">
                From emergency repairs to large-scale industrial installations, our technicians apply surgical precision to every duct and wire.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-2 bg-surface p-10 rounded-2xl border border-outline-variant/10 hover:border-primary/40 transition-colors group">
                <span className="material-symbols-outlined text-4xl text-primary mb-6 block group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>ac_unit</span>
                <h3 className="text-2xl font-headline font-bold mb-4">AC Installation</h3>
                <p className="text-on-secondary-container font-light mb-8">State-of-the-art cooling systems designed for maximum energy efficiency and silent operation.</p>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-xs text-primary">check_circle</span> Smart Thermostat Integration</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-xs text-primary">check_circle</span> Energy Star Certified Units</li>
                </ul>
              </div>
              <div className="bg-surface-container p-10 rounded-2xl border border-outline-variant/10 hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-4xl text-tertiary mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
                <h3 className="text-xl font-headline font-bold mb-4">AC Repair</h3>
                <p className="text-sm text-on-secondary-container font-light">Emergency diagnostics and component replacement for all major brands.</p>
              </div>
              <div className="bg-surface-container p-10 rounded-2xl border border-outline-variant/10 hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>fireplace</span>
                <h3 className="text-xl font-headline font-bold mb-4">Heating Systems</h3>
                <p className="text-sm text-on-secondary-container font-light">Precision furnace and heat pump engineering for absolute winter warmth.</p>
              </div>
              <div className="md:col-span-4 bg-surface-container-highest p-8 rounded-2xl flex flex-col md:flex-row items-center gap-12 border border-outline-variant/20">
                <div className="flex-1 space-y-4">
                  <div className="inline-block px-2 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold uppercase tracking-widest rounded">Prevention</div>
                  <h3 className="text-3xl font-headline font-bold">Planned Maintenance</h3>
                  <p className="text-on-secondary-container font-light">Our signature Ninja Tune-Up prevents 90% of future breakdowns and optimizes performance.</p>
                </div>
                <div className="flex gap-4">
                  <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-bold font-headline hover:bg-primary-container transition-colors">Schedule Maintenance</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 px-8 overflow-hidden" id="why-us">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img className="rounded-2xl w-full h-64 object-cover" alt="Close up of a technician's hands working on complex HVAC wiring with extreme precision" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvt2X9Y82p5FVc3E7Vdo8JtcH6pHClqiIE4Ftl5kClTSFHOLojzPansY07bBLbdq5Zf2LfYMVLur8iuw9oH3NTUSicOUiRHn0lEi9C9iCaQ0XVjDvGIBKquRj0R_T6hVq-ZfSACdetOE2t9JrYXPWdZWlgppB2_gSETyEfPwEGW7K8UDnnpvOWZxe9UVZHz37Vmuemq6OTUjell_Ki8mbX1j987FWIdHoZ6u7qBdHKI4wFzuBUPieRDATb0XIkHoVPdyMZ0ZT-mQ"/>
                  <div className="bg-surface-container p-8 rounded-2xl border border-outline-variant/10">
                    <span className="text-4xl font-bold font-headline text-primary">60</span>
                    <p className="text-xs uppercase tracking-widest text-on-surface-variant mt-2">Minute Response</p>
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="bg-primary text-on-primary p-8 rounded-2xl">
                    <span className="text-4xl font-bold font-headline">5.0</span>
                    <p className="text-xs uppercase tracking-widest text-on-primary/80 mt-2">Star Average</p>
                  </div>
                  <img className="rounded-2xl w-full h-64 object-cover" alt="Modern minimalist home interior with a sleek AC unit perfectly integrated into the luxury design" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdFAxpZVW1DfZV4byjB-6-7CzauC7KVEcfaVS1ikKErEGVCHbtEV7IWogaitGdEyoRAqV-NAdk8V-OWp9mu8bEEccOK2jRjS3nB2tUi1UlN6TNRhkU-Uete0BmL48N5vrkXjdSXzNE80UrdoabNWx42EJXYiPDpKpNZwdIQmVl37gyJ0xVsxvCWJGtqbJThsMbdtn7MAepigH-QK8co0P2tfj26JoBo4tgiZJw-d5ZLch85BQsdIOS-8EoqgHLmm5jsm5_zGBqZw"/>
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[120px] rounded-full"></div>
            </div>
            <div className="space-y-8">
              <span className="label-md uppercase tracking-[0.3em] text-primary font-bold">The Difference</span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">The Heating Ninja Standard</h2>
              <div className="space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 shrink-0 bg-surface-container-high flex items-center justify-center rounded-lg border border-outline-variant/20">
                    <span className="material-symbols-outlined text-primary">speed</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Fastest Response</h4>
                    <p className="text-on-secondary-container font-light text-sm">We treat HVAC emergencies with surgical urgency. Most repairs are completed within 2 hours of arrival.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 shrink-0 bg-surface-container-high flex items-center justify-center rounded-lg border border-outline-variant/20">
                    <span className="material-symbols-outlined text-primary">engineering</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Expert Technicians</h4>
                    <p className="text-on-secondary-container font-light text-sm">Every Ninja is background-checked, drug-tested, and certified in the latest HVAC technologies.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 shrink-0 bg-surface-container-high flex items-center justify-center rounded-lg border border-outline-variant/20">
                    <span className="material-symbols-outlined text-primary">payments</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Affordable Pricing</h4>
                    <p className="text-on-secondary-container font-light text-sm">Flat-rate pricing with zero hidden fees. You know the exact cost before we start any work.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Gallery */}
        <section className="py-24 bg-surface-container-lowest px-8" id="portfolio">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline font-bold tracking-tight mb-4">Precision Portfolio</h2>
              <p className="text-on-secondary-container font-light max-w-xl mx-auto">A visual record of our commitment to engineering excellence across residential and commercial spaces.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="group relative overflow-hidden rounded-xl aspect-[4/5]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Modern penthouse living room with invisible recessed AC vents and industrial minimalist lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR2PBXqQ6qtWAcKH_a7M3i7xMdxLckjfcL2zsSzNtma0-JRYTDGxKNj44vFtdBKeTEvUBFBUSejDK2a_78YCIAhwQpWuI9Yf9V6wQ3HJX7E0gb8pfgtogiFhNbt8wAIMjnRzg68kpO6e9N6LGBkuB80whISKw70o0-d5YVI9jsKRzt_LZidR-TnO2bhWdQYIpsDi6_v0GtVZrFCSelULFhTCz_mC8dYoyBARHfTDszlFDKHVzZJsJG-Nxy_rIKd8lGvjPhRU9kcg"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2">Residential</span>
                  <h4 className="text-xl font-headline font-bold text-white">Penthouse Climate Control</h4>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl aspect-[4/5]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Architectural photo of a modern glass office building with exterior HVAC infrastructure visible in an artistic way" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuXMCjIYw5-GMg3B_bhMeU2-dAf67Jppe2pSOcCC9DK8-Gkl0kNloZxOVVl_zmElzCv6l6dMPaX5AKJ-k-jCjtIrxpDAvCCvcv9eG2W7bBxV8OP4H2LrU-9wRc2MArkf1i9yGXeJGVAP_-_zrgkpLRTd3OS-gj07mvYYS8ZObSMzeIKDQEm3b3_uOst5Nvm6xLPR4Oh5swucXOt0TjY8jigfLTwm5yKPNokOYeuc5CLs0M4y3oL31XwM91hlV1fQhJYFst_V_XlA"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2">Commercial</span>
                  <h4 className="text-xl font-headline font-bold text-white">Tech Hub Air Purification</h4>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl aspect-[4/5]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Sleek modern office interior with visible ductwork painted black to match industrial aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRHRNETZqfgBNT3YGIdApV_1DBC4qAiRLEkZncq0jfJkcq9toggwLVexjzddWzSqOv68bobUHyoEA6S-JESHygb5DxwlO9yQHb4-S44X0N1y9I6UfkPfvKosZJsCUrwl6muj2FUtXDiY5JpaUDlSCA5iNaajTrH4gIeLtew0XLzRwfEWRzoanuXtkc5Y5IbEfC8mL1e0fu6mlkXc_PNuyUym4CA-2HxTcedwyhWMXSWBJH37faWRISR3-Q8UrWTzOxJWa3G6ieqw"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2">Industrial</span>
                  <h4 className="text-xl font-headline font-bold text-white">Open Loft Ventilation</h4>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl aspect-[4/5]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Luxury villa bedroom with a smart thermostat showing a warm orange interface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIa8hW4qGZsRqv-6H0PUBUpb361MkqDhg-xMW5umaJXulXmAPjQDn3CYqE_sYO76ZE2PGkzJnQVE6IhF-q6rzp0WfipvXSlTSCKvf_0Rmso3FRjTCIXx-TvAeXrHarT64ZKZobnmxAYEuoK1GsBZMsB5a_H2-fbNtgAKCruQXAoOGZ2CnBuw6aeFptfz1btWqdZRtQWh6cAwjtCt6DqXuuvXOKoBkgJe6XROUOpUlRy2ofiNm6th6ujbOrkPEAmALkrjdPpofpgg"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2">Smart Home</span>
                  <h4 className="text-xl font-headline font-bold text-white">Integrated Thermal Logic</h4>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl aspect-[4/5]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Technician working on a high-efficiency furnace in a clean dark-walled mechanical room" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUU5eG8jIR3q6lTbzozLxXYaRR9_qGgimuCH6R8mnsHrMF6Ks-yiN4MEvi3Rv_ENKk9cDMl8mUcJ-uDlGnkQspAlk4_eQADZTAStn7OnUu-BTxu3-5aHmC0pGaapiWrC2_EaHtAOGW4S2HFZh5QI-ZUN-6iQumR_y2nb-DgfAlmm6H4n0zt13Hx0rM7FWMzoIcTshuSH5rPFI9ZMOKVoid08sLDH4Rg-_w-6qSk_xSwCa4wLQZnJyc-8_JFdPplF_CL8mLXBBvRA"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2">Heating</span>
                  <h4 className="text-xl font-headline font-bold text-white">Furnace Retrofit</h4>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl aspect-[4/5]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="High angle view of a skyscraper roof with complex HVAC machinery and pipe networks" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOVIyGit41JL27_wyEwX23sBWLjxtbMHZtEcRJRaKhQJYwTwFGJP8GacY_gp6odP-AxXKszs6oLfQzwwKzzr7VxCeIgcJeWwK91HJNhy6OvRLHezXVShJcg_dclF6-DLvXcUZHlwee9u0snjsammHOaNnQwUC0I7PEsS8jTc-x1sBwrTYmyg9ihEPQrftyyyoO_hCDsPro4c6Po7_kLf5NTPjq3cymDpdTVEmdiBLhVP1JEEpCenFecn8KEagOrZtl92oDrlXkhQ"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-primary mb-2">Custom</span>
                  <h4 className="text-xl font-headline font-bold text-white">Rooftop Logistics</h4>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-8 bg-surface-container" id="testimonials">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <span className="label-md uppercase tracking-[0.3em] text-primary font-bold">The Verdict</span>
            <div className="relative py-12">
              <span className="material-symbols-outlined text-8xl text-outline-variant/10 absolute top-0 left-0 -translate-x-12 -translate-y-8">format_quote</span>
              <div className="space-y-8">
                <div className="text-2xl md:text-3xl font-headline font-medium leading-relaxed italic text-white">
                  "Heating Ninja lived up to the name. They were here within an hour when our AC died in mid-July. The tech was professional and the price was exactly what they quoted. Truly life-saving service!"
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-1">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  </div>
                  <span className="font-bold text-white">Marcus Thorne</span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">Homeowner, Downtown</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:border-primary transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:border-primary transition-colors">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Conversion Survey */}
        <section className="py-24 px-8">
          <div className="max-w-7xl mx-auto glass-panel p-8 md:p-16 rounded-[2rem] border border-outline-variant/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <span className="material-symbols-outlined text-8xl text-primary/5">fact_check</span>
            </div>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">Need Service Today?</h2>
                <p className="text-on-secondary-container text-lg font-light">Tell us what you need and get a precision quote in under 10 minutes. Our experts are standing by to restore your comfort.</p>
                <div className="flex items-center gap-6 pt-4">
                  <a className="text-3xl font-headline font-bold text-primary hover:underline" href="tel:062586506">062 586506</a>
                </div>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="label-sm text-on-surface-variant uppercase tracking-widest">What service do you need?</label>
                    <select className="w-full bg-surface-container-lowest border-outline-variant/20 rounded-lg text-white focus:ring-primary focus:border-primary p-3">
                      <option>AC Repair</option>
                      <option>New AC Installation</option>
                      <option>Heating System Repair</option>
                      <option>Maintenance Tune-Up</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="label-sm text-on-surface-variant uppercase tracking-widest">When do you need it?</label>
                    <select className="w-full bg-surface-container-lowest border-outline-variant/20 rounded-lg text-white focus:ring-primary focus:border-primary p-3">
                      <option>Emergency (ASAP)</option>
                      <option>Within 24 Hours</option>
                      <option>Later this week</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="label-sm text-on-surface-variant uppercase tracking-widest">Phone Number</label>
                  <input className="w-full bg-surface-container-lowest border-outline-variant/20 rounded-lg text-white focus:ring-primary focus:border-primary p-3" placeholder="Enter your phone" type="tel"/>
                </div>
                <button type="button" className="w-full kinetic-gradient text-on-primary py-4 rounded-lg font-headline font-bold text-lg uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Get Free Offer
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Contact & Maps */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-2xl font-headline font-bold mb-6">Ninja Headquarters</h3>
                <div className="space-y-4 text-on-secondary-container">
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                    <p>123 HVAC Precision Way<br/>Engineering District, 50621</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    <div>
                      <p>Mon-Sat: 8:00 AM - 6:00 PM</p>
                      <p className="text-error">Sun: Closed (Emergency Only)</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <p>dispatch@heatingninja.pro</p>
                  </div>
                </div>
              </div>
              <div className="glass-panel p-6 rounded-xl border border-outline-variant/20">
                <p className="text-sm font-bold text-white mb-2">Ninja Quick Contact</p>
                <p className="text-xs text-on-surface-variant mb-4">Tap to call our emergency line instantly.</p>
                <a className="flex items-center justify-between bg-surface-bright p-4 rounded-lg hover:bg-primary transition-all group" href="tel:062586506">
                  <span className="font-headline font-bold group-hover:text-black">062 586506</span>
                  <span className="material-symbols-outlined group-hover:text-black">call</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-2 h-[500px] rounded-2xl overflow-hidden border border-outline-variant/10 shadow-2xl relative">
              <img className="w-full h-full object-cover grayscale opacity-60" alt="Digital map background with dark stylized topography and orange highlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEN7xSrQ0yhCVcsQZLSW_-u6aKHqnZybYyd87GgbsC-E-fHIPfDELb5E_vqfNTbQzrpRWVk_-NIvOM4cwpl1qF1Z2I8UZFaiD5zQmhx59fH1ZnHAunTzL0NaJRtNk17TEZ-ISi5yfZfslc3erYS3nz7lokslOYTA9dpRijWkBR4QJ8XgqE3wBG2SVFKad-NYhSJjALBhP5Qku77wuVg5RKB7ku-dl2bG2GqybHx0vrps-sXJcO1lsoTiide4dTaYUtDkzRITDvPA"/>
              <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0E0E0E] w-full border-t border-white/5 pb-24 md:pb-0">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto">
          <div className="space-y-6">
            <div className="text-xl font-black text-white font-headline">HEATING NINJA</div>
            <p className="text-gray-500 text-sm leading-relaxed">Precision HVAC engineering for those who demand the highest standards of climate comfort and operational speed.</p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-gray-400 hover:text-primary transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-lg">share</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-gray-400 hover:text-primary transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-lg">thumb_up</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 font-headline uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-body">
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#services">Services</a></li>
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#why-us">Why Us</a></li>
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#portfolio">Portfolio</a></li>
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#testimonials">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 font-headline uppercase tracking-widest text-xs">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-body">
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#">Terms of Service</a></li>
              <li><a className="hover:text-[#44D8F1] transition-colors" href="#">Licensing Info</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 font-headline uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-xs text-gray-500 mb-4">Get maintenance tips and seasonal offers.</p>
            <div className="flex">
              <input className="bg-surface-container border-none text-white text-xs p-3 rounded-l-lg focus:ring-1 focus:ring-primary w-full" placeholder="Email address" type="email"/>
              <button className="bg-primary text-black px-4 rounded-r-lg hover:bg-primary-container transition-colors">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
        <div className="px-8 py-6 border-t border-white/5 text-center text-[10px] uppercase tracking-[0.3em] text-gray-600">
          © 2024 Heating Ninja. All rights reserved. Precision HVAC Engineering.
        </div>
      </footer>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="fixed bottom-0 w-full flex justify-around items-center p-2 pb-6 md:hidden z-50 bg-[#201F1F]/90 backdrop-blur-md rounded-t-2xl shadow-[0_0_20px_rgba(255,140,0,0.15)] border-t border-white/10">
        <a className="flex flex-col items-center justify-center text-gray-400 p-2 active:scale-95 transition-all" href="#services">
          <span className="material-symbols-outlined">build</span>
          <span className="text-[10px] uppercase tracking-widest mt-1 font-label">Services</span>
        </a>
        <a className="flex flex-col items-center justify-center bg-[#FF8C00] text-black rounded-xl p-2 px-4 shadow-lg scale-110 -translate-y-2" href="tel:062586506">
          <span className="material-symbols-outlined">call</span>
          <span className="text-[10px] uppercase tracking-widest mt-1 font-label font-bold">Call</span>
        </a>
        <a className="flex flex-col items-center justify-center text-gray-400 p-2 active:scale-95 transition-all" href="#contact">
          <span className="material-symbols-outlined">location_on</span>
          <span className="text-[10px] uppercase tracking-widest mt-1 font-label">Locate</span>
        </a>
        <a className="flex flex-col items-center justify-center text-gray-400 p-2 active:scale-95 transition-all" href="#">
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="text-[10px] uppercase tracking-widest mt-1 font-label">Book</span>
        </a>
      </nav>
    </div>
  );
}
