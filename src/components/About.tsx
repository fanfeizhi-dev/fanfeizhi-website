import React, { useState, useEffect } from 'react';
import { FileText, Linkedin, Github, ArrowUpRight, Mail, MapPin, X, Phone } from 'lucide-react';
import profilePhoto from '@/doc/professional_photo.jpg';

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    try {
      // ✅ SUCCESS: Using your real Formspree ID
      const FORMSPREE_ID = "xwvnjawg";

      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formState)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('SUCCESS');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('IDLE'), 5000);
      } else {
        console.error("Formspree Error:", data);
        setStatus('ERROR');
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus('ERROR');
    }
  };

  return (
    <div className="flex flex-col gap-20">
      {/* About Section */}
      <section className="flex flex-col md:flex-row gap-12 items-start justify-between pb-16 border-b border-border-light">
        <div className="w-full md:w-1/3 lg:w-1/4">
          <div className="aspect-[3/4] bg-slate-100 w-full overflow-hidden relative border border-border-light mb-4">
            <img
              src={profilePhoto}
              alt="Fanfei Zhi Headshot"
              className="object-cover w-full h-full transition-all duration-500"
            />
          </div>
          <div className="flex flex-col gap-3">
            <a
              href="mailto:fanfeizhiz@gmail.com"
              className="flex items-center gap-2.5 text-secondary-text hover:text-action-blue transition-all duration-300 group"
            >
              <div className="p-1.5 rounded-sm bg-slate-100 group-hover:bg-action-blue/10">
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              </div>
              <span className="text-[11px] font-bold tracking-wider uppercase">fanfeizhiz@gmail.com</span>
            </a>
            <a
              href="tel:+19196721646"
              className="flex items-center gap-2.5 text-secondary-text hover:text-action-blue transition-all duration-300 group"
            >
              <div className="p-1.5 rounded-sm bg-slate-100 group-hover:bg-action-blue/10">
                <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              </div>
              <span className="text-[11px] font-bold tracking-wider uppercase">(+1) 919 672 1646</span>
            </a>
          </div>
        </div>

        <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col gap-6">
          <span className="text-action-blue text-[10px] font-bold tracking-widest uppercase">About Me</span>
          <h1 className="text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-primary-text max-w-2xl">
            Bridging the gap between institutional finance and decentralized technology.
          </h1>

          <div className="flex flex-col gap-6 text-secondary-text leading-relaxed mt-4 max-w-3xl text-base">
            <p>
              I am a FinTech Developer and Engineering professional currently based at Duke University. My work focuses on building robust, scalable financial infrastructure that leverages the best of both traditional banking and blockchain innovation.
            </p>
            <p>
              With a background as a Chinese Equity Market Strategist at Changjiang Securities, I bring over 5 years of analytical experience to my engineering practice. I specialize in quantitative analysis, algorithmic trading strategies, and secure payment gateway integration.
            </p>
            <p>
              I have had the privilege of speaking at Harvard and Columbia, sharing insights on the evolving landscape of global finance. My mission is to engineer systems that are not only technically sound but also financially resilient.
            </p>
          </div>
        </div>
      </section>

      {/* Resource Hub */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold tracking-tight text-primary-text">Resource Hub</h3>
          <span className="text-secondary-text text-[10px] tracking-widest uppercase font-semibold">Connect</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResourceCard
            icon={<FileText className="w-6 h-6" strokeWidth={1.5} />}
            title="Resume / CV"
            subtitle="View PDF"
            onClick={() => setIsModalOpen(true)}
          />
          <ResourceCard
            icon={<Linkedin className="w-6 h-6" strokeWidth={1.5} />}
            title="LinkedIn"
            subtitle="Professional Network"
            href="https://www.linkedin.com/in/fanfei-zhi-218039324"
          />
          <ResourceCard
            icon={<Github className="w-6 h-6" strokeWidth={1.5} />}
            title="GitHub"
            subtitle="Code Repositories"
            href="https://github.com/fanfeizhi-dev"
          />
        </div>
      </section>

      {/* Project Archive */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold tracking-tight text-primary-text">Project Archive</h3>
          <span className="text-secondary-text text-[10px] tracking-widest uppercase font-semibold">Select Work</span>
        </div>

        <div className="flex flex-col border-t border-border-light">
          <ProjectListItem
            title="RWA Cash Terminal"
            tech="React, Node.js, Web3"
            year="2026"
            href="https://github.com/fanfeizhi-dev/rwa-cash-terminal"
          />
          <ProjectListItem
            title="Asset Management & Portfolio Strategy"
            tech="Market Analysis, Portfolio Optimization"
            year="2026"
            href="https://www.linkedin.com/pulse/d%C3%A9j%C3%A0-vu-2022-high-beta-breaks-first-equities-follow-gold-fanfei-zhi-ko09e/?trackingId=RFXSnf%2FVQvGN6pNRx6Z4pw%3D%3D"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="border border-border-light bg-slate-50 p-8 lg:p-12">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-1/3 flex flex-col">
            <span className="text-action-blue text-[10px] font-bold tracking-widest uppercase mb-4 block">Contact</span>
            <h3 className="text-2xl font-bold tracking-tight mb-4 text-primary-text">Let's build the future.</h3>
            <p className="text-secondary-text text-sm leading-relaxed mb-8">
              Available for freelance collaborations, technical consulting, and speaking engagements.
            </p>

            <div className="flex flex-col gap-4 mt-auto">
              <div className="flex items-center gap-3 text-sm text-secondary-text">
                <Mail className="w-5 h-5 text-action-blue" strokeWidth={1.5} />
                <span>fanfeizhiz@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-secondary-text">
                <MapPin className="w-5 h-5 text-action-blue" strokeWidth={1.5} />
                <span>Durham, NC</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/3">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-secondary-text">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="bg-white border border-border-light p-3 text-sm focus:ring-1 focus:ring-action-blue focus:border-action-blue outline-none transition-all placeholder:text-slate-300"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-secondary-text">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="bg-white border border-border-light p-3 text-sm focus:ring-1 focus:ring-action-blue focus:border-action-blue outline-none transition-all placeholder:text-slate-300"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-secondary-text">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="How can we work together?"
                  className="bg-white border border-border-light p-3 text-sm focus:ring-1 focus:ring-action-blue focus:border-action-blue outline-none transition-all h-32 resize-none placeholder:text-slate-300"
                ></textarea>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'SUBMITTING'}
                  className={`h-12 px-8 text-white text-xs font-bold tracking-wide uppercase transition-colors mt-2 ${status === 'SUBMITTING' ? 'bg-slate-400 cursor-not-allowed' : 'bg-action-blue hover:bg-blue-700'
                    }`}
                >
                  {status === 'SUBMITTING' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'SUCCESS' && (
                  <span className="text-green-600 text-xs font-bold uppercase tracking-widest animate-fade-in">
                    Message sent successfully!
                  </span>
                )}
                {status === 'ERROR' && (
                  <span className="text-red-600 text-xs font-bold uppercase tracking-widest animate-fade-in">
                    Something went wrong. Please try again.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* PDF Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-text/60 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white border border-border-light shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'modalFadeIn 0.3s ease-out forwards' }}
          >
            <div className="flex items-center justify-between p-4 border-b border-border-light">
              <h2 className="text-sm font-bold tracking-widest uppercase text-primary-text">Resume / CV</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-secondary-text hover:text-action-blue transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 w-full relative">
              <iframe
                src="/doc/Resume Fanfei.pdf"
                className="absolute inset-0 w-full h-full border-none"
                title="Resume PDF"
              />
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

interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  href?: string;
  onClick?: () => void;
}

function ResourceCard({ icon, title, subtitle, href, onClick }: ResourceCardProps) {
  const commonClasses = "group flex flex-col items-start p-6 border border-border-light hover:border-action-blue/30 hover:bg-slate-50 transition-all w-full h-full text-left";

  const content = (
    <>
      <div className="text-secondary-text group-hover:text-action-blue transition-colors mb-4">
        {icon}
      </div>
      <span className="text-sm font-bold uppercase tracking-wide text-primary-text mb-1">{title}</span>
      <span className="text-xs text-secondary-text">{subtitle}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={commonClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={commonClasses}
    >
      {content}
    </button>
  );
}

function ProjectListItem({ title, tech, year, href }: { title: string, tech: string, year: string, href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-border-light hover:bg-slate-50 transition-colors px-4 -mx-4"
    >
      <div className="flex flex-col gap-1.5">
        <h4 className="text-base font-bold text-primary-text group-hover:text-action-blue transition-colors">{title}</h4>
        <span className="text-secondary-text text-sm font-mono">{tech}</span>
      </div>
      <div className="mt-4 md:mt-0 flex items-center gap-6">
        <span className="text-secondary-text text-xs font-mono">{year}</span>
        <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-action-blue transition-colors" />
      </div>
    </a>
  );
}
