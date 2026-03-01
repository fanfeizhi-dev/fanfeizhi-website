import React, { useState, useEffect } from 'react';
import { Play, ArrowRight, RefreshCcw, TrendingDown, Box, LineChart, X, Mail, Phone } from 'lucide-react';


interface ModuleData {
  icon: React.ReactNode;
  title: string;
  tech: string;
  description: string;
  detailedOverview: string;
  technicalStack: string[];
  links?: { label: string; url: string }[];
}

const modules: ModuleData[] = [
  {
    icon: <RefreshCcw className="w-8 h-8" strokeWidth={1.5} />,
    title: "Circle Payment API",
    tech: "NestJS, TypeScript, Prisma, JWE",
    description: "Secure USDC-to-fiat off-ramp integration facilitating compliant cross-border transactions.",
    detailedOverview: "Duke Tesser CPN is a NestJS backend for the Circle Payments Network, enabling seamless USDC-to-MXN (SPEI) off-ramps. It automates currency quoting, JWE-encrypted payments, and secure webhook processing. Built with TypeScript and Prisma, the system includes a CLI and web dashboard for end-to-end validation and robust SQLite data persistence.",
    technicalStack: ["NestJS", "TypeScript", "Prisma", "Circle API", "JWE Encryption", "SQLite"]
  },
  {
    icon: <TrendingDown className="w-8 h-8" strokeWidth={1.5} />,
    title: "BB-Alpha Short Strategy",
    tech: "Python, QuantConnect, Bollinger Bands",
    description: "Volatility-based mean-reversion strategy targeting overextended price levels in high-beta equities.",
    detailedOverview: "A systematic short-selling algorithm engineered to capitalize on overextended price action in high-volatility equities like AMD. Developed on QuantConnect, the model utilizes Bollinger Band deviations to identify entry points. It triggers short positions when market price exceeds a 1.01x alpha-threshold of the upper volatility band, targeting mean-reversion during structural market breaks.",
    technicalStack: ["Python", "QuantConnect", "Bollinger Bands", "Alpha Factors", "Mean Reversion"]
  },
  {
    icon: <Box className="w-8 h-8" strokeWidth={1.5} />,
    title: "FFZZ Token (UUPS)",
    tech: "Solidity, EIP-1822, BNB Chain",
    description: "Upgradeable ERC20 token architecture using UUPS proxy pattern for seamless protocol evolution.",
    detailedOverview: "An enterprise-grade implementation of the FFZZ token utilizing the Universal Upgradeable Proxy Standard (UUPS/EIP-1822). The architecture features a stable proxy entry point and an upgradeable logic layer, allowing for future enhancements and tokenomics adjustments without state loss. Implementation includes Ownable access control and ERC20Permit for secure, gasless meta-transactions.",
    technicalStack: ["Solidity", "UUPS Proxy", "ERC20Permit", "OpenZeppelin", "BNB Smart Chain"],
    links: [
      { label: "Proxy Contract (BSC)", url: "https://bscscan.com/address/0x42b74595c05Da1000832A349904b5ab437081E2b#code" },
      { label: "Implementation V1", url: "https://bscscan.com/address/0x9aa5dab2e41baf44cbcf8f9dae6269dcc0bd3ae2#code" }
    ]
  },
  {
    icon: <LineChart className="w-8 h-8" strokeWidth={1.5} />,
    title: "Investment Strategy",
    tech: "Macro Rotation & Risk Sequencing",
    description: "Systematic framework for navigating complex market regimes using high-dimensional sequencing.",
    detailedOverview: "A sophisticated investment philosophy focused on structural survival and macro-political sequencing. By integrating industrial life cycles with a 'Dark Forest' risk framework, I identify non-linear market transitions. My 2026 strategy emphasizes risk-off sequencing (BTC → SPX → Gold) and risk-budgeted portfolio architecture, utilizing convex option structures to capture downside volatility while strictly bounding loss.",
    technicalStack: ["Macro Strategy", "Risk Sequencing", "Option Greeks", "Portfolio Hedging"]
  }
];

export default function Home({ setCurrentView }: { setCurrentView: (view: 'home' | 'about') => void }) {
  const [activeModule, setActiveModule] = useState<ModuleData | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModule(null);
      }
    };
    if (activeModule) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activeModule]);

  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <section className="flex flex-col items-start gap-8 border-b border-border-light pb-20 pt-4">
        <div className="flex flex-col gap-6 max-w-4xl">
          <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight text-primary-text uppercase">
            Fanfei Zhi
          </h1>
          <h2 className="text-secondary-text text-lg lg:text-xl font-normal leading-relaxed">
            FinTech Developer at Duke University <span className="text-border-light mx-3">|</span> Speaker at Harvard & Columbia <span className="text-border-light mx-3">|</span> 5+ Years Chinese Equity Market Strategist
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-secondary-text text-sm font-medium mt-2">
            <a href="mailto:fanfeizhiz@gmail.com" className="flex items-center gap-2 hover:text-action-blue transition-colors group">
              <Mail className="w-4 h-4 text-action-blue/70 group-hover:text-action-blue transition-colors" />
              <span>fanfeizhiz@gmail.com</span>
            </a>
            <a href="tel:+19196721646" className="flex items-center gap-2 hover:text-action-blue transition-colors group">
              <Phone className="w-4 h-4 text-action-blue/70 group-hover:text-action-blue transition-colors" />
              <span>(+1) 919 672 1646</span>
            </a>
          </div>
        </div>

        <button
          onClick={() => setCurrentView('about')}
          className="flex items-center justify-center h-12 px-8 bg-action-blue text-white text-sm font-bold tracking-wide uppercase hover:bg-blue-700 transition-colors mt-4"
        >
          About Me
        </button>
      </section>

      {/* Spotlight Project */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold tracking-tight text-primary-text">Spotlight Project</h3>
          <span className="text-secondary-text text-xs tracking-widest uppercase font-semibold">Featured Work</span>
        </div>

        <div className="flex flex-col lg:flex-row border border-border-light bg-white group hover:border-action-blue/30 transition-colors">
          <a
            href="https://youtu.be/huHQbbuhZMM"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-3/5 bg-slate-50 aspect-video flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary-text/5 group-hover:bg-primary-text/10 transition-colors z-10"></div>
            <Play className="w-16 h-16 text-secondary-text/50 z-20 group-hover:scale-110 group-hover:text-action-blue transition-all duration-300" fill="currentColor" />
            {/* Project screenshot */}
            <div className="absolute inset-0 opacity-40 bg-[url('../../doc/terminal_image.png')] bg-cover bg-center mix-blend-multiply"></div>
          </a>

          <div className="w-full lg:w-2/5 p-8 lg:p-10 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-border-light">
            <div className="mb-auto">
              <span className="inline-block px-2 py-1 bg-slate-100 text-secondary-text text-[10px] font-bold tracking-widest uppercase mb-6">FinTech</span>
              <h4 className="text-2xl font-bold leading-tight mb-4 text-primary-text">RWA Cash Terminal</h4>
              <p className="text-secondary-text text-sm leading-relaxed mb-8">
                A comprehensive terminal for Real World Assets cash management. Integrates secure payment gateways and blockchain technology to bridge traditional finance with decentralized assets.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="text-xs text-secondary-text border border-border-light px-2 py-1 font-mono">React</span>
                <span className="text-xs text-secondary-text border border-border-light px-2 py-1 font-mono">Node.js</span>
                <span className="text-xs text-secondary-text border border-border-light px-2 py-1 font-mono">Web3</span>
              </div>
            </div>
            <a
              href="https://github.com/fanfeizhi-dev/rwa-cash-terminal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-text text-sm font-bold tracking-wide uppercase hover:text-action-blue transition-colors w-fit group/link"
            >
              Github Repo
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Core Technical Modules */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold tracking-tight text-primary-text">Core Technical Modules</h3>
          <span className="text-secondary-text text-xs tracking-widest uppercase font-semibold">Expertise</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border-light border border-border-light">
          {modules.map((module, index) => (
            <ModuleCard
              key={index}
              icon={module.icon}
              title={module.title}
              tech={module.tech}
              description={module.description}
              onClick={() => setActiveModule(module)}
            />
          ))}
        </div>
      </section>

      {/* Asset Management Section */}
      <section className="flex flex-col md:flex-row gap-12 md:gap-24 pt-12 border-t border-border-light">
        <div className="w-full md:w-1/3">
          <h3 className="text-lg font-bold tracking-tight mb-4 text-primary-text">Asset Management & Portfolio Strategy</h3>
          <p className="text-secondary-text text-sm leading-relaxed">
            Selected writing and thoughts on the intersection of traditional finance and technology.
          </p>
        </div>
        <div className="w-full md:w-2/3 flex flex-col">
          <a
            href="https://www.linkedin.com/pulse/d%C3%A9j%C3%A0-vu-2022-high-beta-breaks-first-equities-follow-gold-fanfei-zhi-ko09e/?trackingId=RFXSnf%2FVQvGN6pNRx6Z4pw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-4 cursor-pointer"
          >
            <h4 className="text-2xl md:text-3xl font-bold leading-tight tracking-tight group-hover:text-action-blue transition-colors text-primary-text">
              Market Sequencing & Late-Cycle Risk: A Comparative Study (2022 vs. 2026)
            </h4>
            <p className="text-secondary-text text-base leading-relaxed mt-2">
              Analyzing the lead-lag relationship between BTC, Equities, and Gold to engineer a systematic hedging framework. Featuring a 95% risk-budgeted allocation strategy (34% Cash, 40% GLD, 26% Options).
            </p>
            <div className="inline-flex items-center gap-2 text-primary-text text-xs font-bold tracking-widest uppercase group-hover:text-action-blue transition-colors mt-6 w-fit group/link">
              Read Full Analysis on LinkedIn
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* Module Modal */}
      {activeModule && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-text/60 backdrop-blur-sm"
          onClick={() => setActiveModule(null)}
        >
          <div
            className="bg-white border border-border-light shadow-2xl w-full max-w-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'modalFadeIn 0.3s ease-out forwards' }}
          >
            <div className="flex items-center justify-between p-6 border-b border-border-light">
              <h2 className="text-sm font-bold tracking-widest uppercase text-primary-text">{activeModule.title}</h2>
              <button
                onClick={() => setActiveModule(null)}
                className="p-1 text-secondary-text hover:text-action-blue transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 lg:p-10 flex flex-col items-center text-center">
              <div className="text-action-blue mb-8">
                {React.cloneElement(activeModule.icon as React.ReactElement, { className: 'w-16 h-16', strokeWidth: 1 })}
              </div>

              <div className="w-full text-left">
                <div className="mb-10">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-secondary-text mb-4 block font-semibold">Detailed Overview</span>
                  <p className="text-primary-text text-base md:text-lg leading-relaxed">
                    {activeModule.detailedOverview}
                  </p>
                </div>

                <div className="mb-10">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-secondary-text mb-4 block font-semibold">Technical Stack</span>
                  <div className="flex flex-wrap gap-2">
                    {activeModule.technicalStack.map((item, idx) => (
                      <span key={idx} className="text-xs text-secondary-text border border-border-light px-2 py-1 font-mono bg-slate-50">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {activeModule.links && (
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-secondary-text mb-4 block font-semibold">Project Links</span>
                    <div className="flex flex-col gap-3">
                      {activeModule.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-action-blue text-sm font-bold tracking-wide uppercase hover:text-blue-700 transition-colors group/modal-link"
                        >
                          {link.label}
                          <ArrowRight className="w-4 h-4 group-hover/modal-link:translate-x-1 transition-transform" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <style>{`
            @keyframes modalFadeIn {
              from { opacity: 0; transform: scale(0.95); }
              to { opacity: 1; transform: scale(1); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}

interface ModuleCardProps {
  key?: React.Key;
  icon: React.ReactNode;
  title: string;
  tech: string;
  description: string;
  onClick: () => void;
}

function ModuleCard({ icon, title, tech, description, onClick }: ModuleCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-8 lg:p-10 flex flex-col gap-6 group hover:bg-slate-50 transition-colors cursor-pointer"
    >
      <div className="text-action-blue">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-bold mb-3 group-hover:text-action-blue transition-colors text-primary-text">{title}</h4>
        <p className="text-secondary-text text-xs font-mono mb-4">{tech}</p>
        <p className="text-secondary-text text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
