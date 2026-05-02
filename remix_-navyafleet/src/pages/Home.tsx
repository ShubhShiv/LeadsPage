import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, Clock, CheckCircle2, AlertCircle, ArrowRight, BarChart3, Database, FileSpreadsheet } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 md:pt-24 md:pb-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-marine-900/5 text-marine-900 text-xs font-bold uppercase tracking-widest mb-8 border border-marine-900/10">
                <span className="flex h-2 w-2 rounded-full bg-emerald mr-3 animate-pulse"></span>
                Supporting FuelEU Maritime 2025
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-marine-950 leading-[1.1] mb-8 tracking-tighter">
                Maritime <span className="text-emerald">Compliance</span> <br />
                Without the Complexity.
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg font-medium">
                Precise reporting for EU ETS, FuelEU Maritime, and UK ETS. We transform fragmented data into verified compliance assets.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link
                  to="/contact"
                  className="bg-marine-950 text-white px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-widest hover:bg-emerald transition-all flex items-center justify-center shadow-2xl shadow-marine-900/20"
                >
                  Get Sample Report
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="bg-white text-marine-950 border border-slate-200 px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center"
                >
                  Book Demo
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1494412574743-01de9624bf3c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Cargo Ship" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-marine-950/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg border border-white/20">
                    <div className="flex items-center space-x-4">
                      <div className="bg-emerald/10 p-3 rounded-full">
                        <ShieldCheck className="h-6 w-6 text-emerald" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Verification Status</p>
                        <p className="text-lg font-bold text-marine-900 leading-none">100% Approval Rate</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-emerald/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-sky/10 rounded-full blur-3xl -z-10"></div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-marine-950 mb-8 tracking-tight">
              Simplified Compliance for <br /> Modern Fleets.
            </h2>
            <div className="h-1 w-20 bg-emerald mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 rounded-2xl overflow-hidden">
            {[
              { icon: AlertCircle, title: "Complex Regulations", desc: "ETS, FuelEU, and UK ETS with evolving technical requirements." },
              { icon: Clock, title: "Efficiency Gaps", desc: "Manual data cleaning adds weeks to your verification timeline." },
              { icon: BarChart3, title: "High Rejection Rates", desc: "Frequent back-and-forth due to inconsistent data quality." },
              { icon: ShieldCheck, title: "Compliance Risk", desc: "Financial exposure from non-compliance and missed deadlines." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="p-10 border-r border-b border-slate-100 last:border-r-0 hover:bg-slate-50 transition-colors group"
              >
                <div className="mb-8">
                  <item.icon className="h-8 w-8 text-marine-900/30 group-hover:text-emerald transition-colors duration-500" />
                </div>
                <h3 className="text-lg font-display font-bold text-marine-950 mb-4 uppercase tracking-wider">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-marine-950 text-white px-8 py-4 rounded-2xl italic font-serif text-lg">
              "Most companies spend more time fixing data than actually submitting reports."
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold text-marine-950 mb-8 leading-tight tracking-tighter">Your Data, <br /> Our Expertise.</h2>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                Provide your raw voyage data. We return <span className="text-emerald font-bold italic">Verification-Ready Reports</span> and handle all regulatory inquiries until your fleet is certified.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { step: "01", title: "Ingestion", desc: "Automated parsing of voyage documents." },
                  { step: "02", title: "Validation", desc: "Multi-layered protocol checks." },
                  { step: "03", title: "Synthesis", desc: "Cross-regulatory report generation." },
                  { step: "04", title: "Resolution", desc: "End-to-end verifier management." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <p className="text-xs font-mono text-emerald mb-2 tracking-widest">{item.step}</p>
                    <h4 className="text-lg font-display font-bold text-marine-950 mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-medium leading-normal">{item.desc}</p>
                    <div className="h-px w-0 group-hover:w-full bg-emerald/30 transition-all duration-700 mt-4"></div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-[2rem] bg-marine-950 shadow-3xl"
            >
              <div className="bg-marine-900 rounded-[1.5rem] p-10 border border-white/5 relative overflow-hidden backdrop-blur-3xl">
                {/* Technical Aesthetic Grid */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 rounded-full bg-white/20"></div>
                      <div className="w-2 h-2 rounded-full bg-white/20"></div>
                      <div className="w-2 h-2 rounded-full bg-white/20"></div>
                    </div>
                    <span className="text-[10px] font-mono text-white/40 tracking-[0.3em] uppercase">Compliance Node v4.1</span>
                  </div>
                  
                  <div className="space-y-10">
                    <div className="flex items-center justify-between p-5 bg-white/[0.03] rounded-xl border border-white/10 group hover:border-emerald/30 transition-all cursor-default">
                      <div className="flex items-center space-x-4">
                        <Database className="h-5 w-5 text-emerald" />
                        <span className="text-white font-mono text-sm tracking-tight capitalize">fleet_emissions_sync</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald transition-all duration-1000 animate-pulse"></div>
                        <span className="text-emerald text-[10px] font-mono tracking-tighter">SECURE</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 bg-white/[0.03] rounded-xl border border-white/10">
                        <p className="text-white/40 text-[10px] font-mono uppercase tracking-widest mb-3">CO2 Equivalency</p>
                        <p className="text-white font-display font-medium text-2xl tracking-tight">14,282.8 <span className="text-xs text-white/40 font-mono">MT</span></p>
                      </div>
                      <div className="p-6 bg-white/[0.03] rounded-xl border border-white/10">
                        <p className="text-white/40 text-[10px] font-mono uppercase tracking-widest mb-3">Health Profile</p>
                        <p className="text-emerald font-display font-medium text-2xl tracking-tight">CLASS A</p>
                      </div>
                    </div>

                    <div className="p-8 bg-emerald-muted rounded-xl border border-emerald/20 border-dashed relative group">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-emerald font-mono text-[10px] tracking-widest uppercase">System Status</p>
                        <span className="text-emerald text-[10px] font-mono">92% Verified</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: '92%' }}
                          transition={{ duration: 2, ease: "circOut" }}
                          className="bg-emerald h-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                        ></motion.div>
                      </div>
                      <p className="text-white/60 text-[11px] mt-4 font-mono text-center tracking-tight italic opacity-0 group-hover:opacity-100 transition-opacity duration-700">Synthesizing ETS-2024 compliance packet...</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Prop Section */}
      <section className="py-24 bg-marine-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 px-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Strategic Advantage.</h2>
            <div className="h-1 w-20 bg-emerald mx-auto rounded-full mb-8"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
              We provide the specialized maritime intelligence needed to turn regulatory compliance from a cost center into a competitive operational asset.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {[
              { title: "Zero Rejection Policy", desc: "Our pre-verification protocols ensure near-instant verifier approval." },
              { title: "Rapid Turnaround", desc: "Expert workflows that deliver certified statements in record timelines." },
              { title: "Operational Freedom", desc: "We handle the data burden so your technical team stays focused." },
              { title: "Regulatory Foresight", desc: "Stay ahead of FuelEU and global ETS updates with expert guidance." },
              { title: "Unified Compliance", desc: "A single, authoritative source for all maritime environmental reporting." },
              { title: "Professional Rigor", desc: "Built by maritime veterans who understand vessel performance data." }
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-6 group">
                <div className="mt-1">
                  <CheckCircle2 className="h-5 w-5 text-emerald opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <h4 className="text-lg font-display font-bold mb-3 tracking-wide">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed font-normal">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Banner */}
          <div className="mt-24 pt-12 border-t border-white/10 text-center">
            <p className="text-slate-500 font-semibold uppercase tracking-[0.2em] mb-8 text-sm">Trusted by Industry Leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 grayscale opacity-50 contrast-200">
               {/* Placeholders for logos */}
               <div className="text-2xl font-black italic">GLOBAL LOGISTICS</div>
               <div className="text-2xl font-black italic">MARITIME GROUP</div>
               <div className="text-2xl font-black italic">OCEA SHIP CO.</div>
               <div className="text-2xl font-black italic">TRANS SEA</div>
            </div>
          </div>
        </div>
        
        {/* Background Decorative */}
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-sky/5 rounded-full blur-3xl -z-10 translate-x-[-10%] translate-y-[-50%]"></div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white text-center border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-50 rounded-[3rem] p-12 md:p-24 border border-slate-200/50 relative overflow-hidden"
          >
            {/* Subtle background ship silhouette or pattern could go here */}
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-marine-950 mb-10 leading-[1.1] tracking-tighter">
                Compliance Secured. <br /><span className="text-emerald">Operations Simplified.</span>
              </h2>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  to="/contact"
                  className="bg-marine-950 text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-emerald transition-all shadow-2xl shadow-marine-900/10"
                >
                  Request Sample Report
                </Link>
                <Link
                  to="/contact"
                  className="bg-white text-marine-950 border border-slate-200 px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-slate-50 transition-all"
                >
                  Schedule Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
