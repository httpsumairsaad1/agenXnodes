import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  WandSparkles, Layers3, Cpu, PlugZap, BadgeCheck, 
  Brain, Bell, Shield, Play, ChevronRight, CheckCircle2
} from 'lucide-react';

const customStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) scale(1); }
    50% { transform: translateY(-20px) scale(1.05); }
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  .animate-float-delayed {
    animation: float 6s ease-in-out 3s infinite;
  }
  
  @keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-scroll {
    animation: scroll 30s linear infinite;
  }
  
  .fade-in-section {
    opacity: 0;
    transform: translateY(20px);
    visibility: hidden;
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
    will-change: opacity, visibility;
  }
  .fade-in-section.is-visible {
    opacity: 1;
    transform: none;
    visibility: visible;
  }

  .glass-panel {
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.6);
  }
  .glass-panel-strong {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.8);
  }
  .shadow-soft {
    box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
  }
  .shadow-glass {
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
  }

  .pipeline-track { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; position: relative; width: 100%; max-width: 900px; margin: 0 auto; flex-wrap: wrap; }
  .pipeline-node { z-index: 10; display: flex; flex-direction: column; align-items: center; flex: 1; min-width: 80px; }
  .pipeline-icon { width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: white; box-shadow: 0 4px 12px -2px rgb(0 0 0 / 0.1); border: 2px solid #eef2ff; color: #4f46e5; transition: all 0.3s ease; }
  .pipeline-icon:hover { transform: translateY(-4px) scale(1.05); box-shadow: 0 10px 25px -5px rgb(79 70 229 / 0.3); border-color: #c7d2fe; }
  .pipeline-action { font-size: 0.875rem; font-weight: 700; color: #0f172a; margin-top: 0.75rem; }
  .pipeline-step { font-size: 0.75rem; font-weight: 500; color: #64748b; margin-top: 0.25rem; }
  .pipeline-signal { height: 3px; flex: 1; background: #e2e8f0; position: relative; overflow: hidden; min-width: 30px; border-radius: 4px; }
  .pipeline-signal::after { content: ''; position: absolute; top: 0; left: 0; height: 100%; width: 40%; background: linear-gradient(90deg, transparent, #4f46e5, transparent); animation: signal 2s linear infinite; }
  @keyframes signal { 0% { transform: translateX(-100%); } 100% { transform: translateX(250%); } }
`;

const FadeInSection = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    const current = domRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, [delay]);
  return (
    <div className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`} ref={domRef}>
      {children}
    </div>
  );
};

const integrations = [
  "Google Gemini", "OpenAI", "Anthropic", "HuggingFace", 
  "Slack", "Discord", "Telegram", "WhatsApp", 
  "Gmail", "Google Sheets", "Twilio", "AWS S3", 
  "Stripe", "PostgreSQL", "Airtable", "Notion"
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#eef2ff] font-sans text-slate-600 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900 relative">
      <style dangerouslySetInnerHTML={{ __html: customStyles }} />

      {/* Floating Blobs Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-300/30 blur-[100px] animate-float"></div>
        <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] rounded-full bg-cyan-300/30 blur-[100px] animate-float-delayed"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-blue-300/20 blur-[120px] animate-float"></div>
      </div>

      {/* HEADER/NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto glass-panel rounded-3xl px-6 py-3 flex items-center justify-between shadow-glass">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="h-11 w-11 rounded-2xl bg-indigo-600 text-xs font-bold uppercase tracking-[0.3em] text-white flex items-center justify-center shadow-soft">
              AX
            </div>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">AgenXNodes</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How It Works</a>
            <a href="#integrations" className="hover:text-indigo-600 transition-colors">Integrations</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/login')}
              className="hidden sm:block font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Sign in
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 text-white font-medium shadow-soft hover:-translate-y-0.5 hover:bg-indigo-500 transition-all duration-200"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center relative z-10">
        <FadeInSection>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-strong text-indigo-600 text-xs font-bold uppercase tracking-wider mb-8 shadow-sm">
            <WandSparkles className="w-4 h-4" /> AI-POWERED AUTOMATION
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto">
            Build Intelligent Workflows with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">AI-Driven Automation</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-500 mb-10 max-w-3xl mx-auto leading-relaxed">
            The next generation of visual programming. Connect AI models, APIs, and business tools to automate complex processes in minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button 
              onClick={() => navigate('/login')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 text-white font-semibold text-lg shadow-[0_8px_20px_rgb(79,70,229,0.3)] hover:-translate-y-1 hover:bg-indigo-500 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Get Started <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Integration Nodes', value: '33+' },
              { label: 'AI Models Supported', value: '6' },
              { label: 'Guaranteed Uptime', value: '99.9%' }
            ].map((stat, i) => (
              <div key={i} className="glass-panel rounded-3xl p-6 border border-white/60 shadow-soft transform transition duration-300 hover:-translate-y-1 hover:shadow-glass">
                <div className="text-4xl font-extrabold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* LIVE FLOW DEMO */}
      <section className="py-20 px-6 max-w-7xl mx-auto relative z-10">
        <FadeInSection>
          <div className="glass-panel-strong rounded-[2.5rem] p-10 md:p-16 border-2 border-indigo-50 shadow-glass">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Watch It Work In Real-Time</h3>
              <p className="text-slate-500">Live execution visualization of a natural language AI workflow</p>
            </div>
            <div className="mt-8">
              <div className="relative hidden sm:block mb-8">
                <div className="h-2 w-full bg-indigo-100 rounded-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-indigo-500 to-transparent animate-[signal_3s_linear_infinite]" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-5">
                <div className="rounded-2xl border border-amber-200/50 bg-white/80 p-5 shadow-sm transform transition hover:-translate-y-1">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mb-3">
                    Prompt <WandSparkles className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-slate-900">User Intent</div>
                  <div className="text-xs text-slate-500 mt-1">"Summarize leads"</div>
                </div>
                
                <div className="rounded-2xl border border-cyan-200/50 bg-white/80 p-5 shadow-sm transform transition hover:-translate-y-1 sm:mt-4">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-cyan-500 font-bold mb-3">
                    Tokens <Layers3 className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-slate-900">Context Prep</div>
                  <div className="text-xs text-slate-500 mt-1">Tokenized & routed</div>
                </div>

                <div className="rounded-2xl border border-indigo-200/50 bg-white/80 p-5 shadow-sm transform transition hover:-translate-y-1 sm:mt-8">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-indigo-500 font-bold mb-3">
                    Machine <Cpu className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-slate-900">AI Working</div>
                  <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span> Processing
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200/50 bg-white/80 p-5 shadow-sm transform transition hover:-translate-y-1 sm:mt-4">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-emerald-500 font-bold mb-3">
                    API <PlugZap className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-slate-900">Integration</div>
                  <div className="text-xs text-slate-500 mt-1">Slack + CRM Sync</div>
                </div>

                <div className="rounded-2xl border border-blue-200/50 bg-white/80 p-5 shadow-sm transform transition hover:-translate-y-1">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">
                    Result <BadgeCheck className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-slate-900">Delivered</div>
                  <div className="text-xs text-slate-500 mt-1">Alerts sent</div>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Everything You Need to Automate</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">Powerful features designed to help you build, test, and deploy AI-driven workflows faster than ever.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Bento Card 1: Wide AI Generation */}
          <FadeInSection delay={100} className="md:col-span-2">
            <div className="glass-panel rounded-[2rem] p-8 md:p-10 border border-white/60 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glass hover:border-amber-200 h-full flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-100 to-transparent rounded-full blur-3xl -z-10 opacity-50 group-hover:opacity-80 transition-opacity"></div>
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100/50 text-amber-600 flex items-center justify-center shrink-0">
                    <WandSparkles className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">AI Workflow Generation</h4>
                </div>
                <p className="text-slate-500 leading-relaxed max-w-md text-lg">Generate complex, multi-step workflows instantly simply by describing what you want to automate in plain English.</p>
              </div>
            </div>
          </FadeInSection>

          {/* Bento Card 2: Square Integrations */}
          <FadeInSection delay={200} className="md:col-span-1">
            <div className="glass-panel rounded-[2rem] p-8 border border-white/60 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glass hover:border-cyan-200 h-full flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100 to-transparent rounded-full blur-2xl -z-10 opacity-50 group-hover:opacity-80"></div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100/50 text-cyan-600 flex items-center justify-center shrink-0">
                  <PlugZap className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">33+ Integration Nodes</h4>
              </div>
              <p className="text-slate-500 leading-relaxed">Connect APIs, AI models, databases, and tools with zero code.</p>
            </div>
          </FadeInSection>

          {/* Bento Card 3: Square Execution */}
          <FadeInSection delay={300} className="md:col-span-1">
            <div className="glass-panel rounded-[2rem] p-8 border border-white/60 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glass hover:border-indigo-200 h-full flex flex-col group relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-indigo-100 to-transparent rounded-full blur-2xl -z-10 opacity-50 group-hover:opacity-80"></div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100/50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Cpu className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Real-time Execution</h4>
              </div>
              <p className="text-slate-500 leading-relaxed">Watch workflows execute node by node with live visual feedback.</p>
            </div>
          </FadeInSection>

          {/* Bento Card 4: Wide ReAct Agent */}
          <FadeInSection delay={400} className="md:col-span-2">
            <div className="glass-panel rounded-[2rem] p-8 md:p-10 border border-white/60 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glass hover:border-emerald-200 h-full flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-emerald-100 to-transparent rounded-full blur-3xl -z-10 opacity-50 group-hover:opacity-80 transition-opacity"></div>
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100/50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Brain className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">ReAct AI Agent</h4>
                </div>
                <p className="text-slate-500 leading-relaxed max-w-md text-lg">Deploy autonomous agents that perform multi-step reasoning and automatically invoke external tools when needed to solve complex tasks.</p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 bg-white/40 border-y border-white/60 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">From Idea to Automation in Minutes</h2>
            <p className="text-lg text-slate-500">Three simple steps to supercharge your productivity.</p>
          </div>

          <div className="flex flex-col md:flex-row items-start justify-between gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-indigo-100 via-indigo-300 to-indigo-100 z-0"></div>
            
            {[
              { num: 1, title: "Describe", desc: "Explain what you want to automate in plain English." },
              { num: 2, title: "Design", desc: "AI generates the workflow graph. Tweak it visually." },
              { num: 3, title: "Deploy", desc: "Execute and monitor in real-time with one click." }
            ].map((step, i) => (
              <FadeInSection key={i} delay={i * 200} className="relative z-10 flex-1 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full glass-panel-strong shadow-glass flex items-center justify-center mb-8 border-4 border-[#eef2ff]">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white flex items-center justify-center text-2xl font-bold">
                    {step.num}
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h4>
                <p className="text-slate-500 px-4">{step.desc}</p>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS SHOWCASE */}
      <section id="integrations" className="py-24 relative z-10 overflow-hidden">
        <div className="text-center mb-12 px-6">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Seamlessly Connect Your Favorite Tools</h2>
          <p className="text-slate-500">Natively integrated with the ecosystem you already use.</p>
        </div>

        <div className="relative w-full max-w-full overflow-hidden flex group">
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#eef2ff] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#eef2ff] to-transparent z-10"></div>
          
          <div className="flex w-max animate-scroll group-hover:[animation-play-state:paused] py-4">
            {[...integrations, ...integrations].map((integration, i) => (
              <div key={i} className="mx-4 glass-panel px-6 py-3 rounded-2xl border border-white/60 shadow-soft flex items-center gap-2 text-slate-700 font-semibold whitespace-nowrap transition-transform hover:-translate-y-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <FadeInSection>
          <div className="glass-panel-strong rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-indigo-200/50 shadow-glass group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-cyan-400/5 opacity-100 transition-opacity duration-500 group-hover:opacity-70"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Ready to Build Your First AI Workflow?</h2>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                Join teams using AgenXNodes to automate complex processes in minutes. No credit card required.
              </p>
              
              <button 
                onClick={() => navigate('/login')}
                className="px-10 py-5 rounded-2xl bg-indigo-600 text-white font-bold text-lg shadow-[0_8px_20px_rgb(79,70,229,0.3)] hover:-translate-y-1 hover:bg-indigo-500 transition-all duration-300"
              >
                Get Started — It's Free
              </button>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-indigo-100 py-12 px-6 bg-white/30 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 opacity-80">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 text-[10px] font-bold uppercase tracking-[0.2em] text-white flex items-center justify-center">
              AX
            </div>
            <span className="font-bold text-slate-700">© 2026 AgenXNodes</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Security</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Status</a>
            <a href="https://github.com/Abdull-Majeed/agenxnodes" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
