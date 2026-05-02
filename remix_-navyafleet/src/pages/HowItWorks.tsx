import { motion } from 'motion/react';
import { 
  FileUp, 
  Search, 
  FileText, 
  UserCheck, 
  ArrowRight,
  Database,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const steps = [
    {
      icon: FileUp,
      title: "Step 1: Data Submission",
      description: "Download our specialized Excel templates and upload your voyage and fuel data through our secure portal.",
      details: [
        "Structured voyage logs",
        "Fuel consumption records",
        "Vessel-specific master data",
        "Port-to-port logs"
      ]
    },
    {
      icon: Search,
      title: "Step 2: Data Validation",
      description: "Our experts review, clean, and standardize your data to ensure it meets the highest regulatory standards.",
      details: [
        "Anomaly detection",
        "Missing data recovery",
        "Standardized CO2 calculation",
        "Compliance sanity checks"
      ]
    },
    {
      icon: FileText,
      title: "Step 3: Report Generation",
      description: "We prepare comprehensive EU ETS, FuelEU Maritime, and UK ETS statements formatted for immediate submission.",
      details: [
        "Detailed emissions reports",
        "Energy efficiency metrics",
        "Verification-ready statements",
        "Electronic format exports"
      ]
    },
    {
      icon: UserCheck,
      title: "Step 4: Verification Support",
      description: "We don't just hand over a report. We handle queries and revisions directly with verifiers until final approval.",
      details: [
        "Verifier coordination",
        "Answering technical queries",
        "Adjusting reports as needed",
        "Final compliance confirmation"
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-24 bg-marine-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight uppercase"
            >
              Process <span className="text-emerald">Flow</span>
            </motion.h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium">
              Our streamlined 4-step process takes you from raw data to verified compliance without the technical overhead.
            </p>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky/5 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Steps Section */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="md:w-1/2">
                <div className="relative">
                   <div className="w-24 h-24 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 relative z-10 shadow-sm border border-slate-100 group-hover:border-emerald transition-all duration-500">
                     <step.icon className="h-10 w-10 text-emerald" />
                   </div>
                   <div className="absolute -top-6 -left-6 text-9xl font-black text-slate-50 -z-10 select-none">
                     0{i + 1}
                   </div>
                </div>
                <h2 className="text-3xl font-display font-bold text-marine-950 mb-6 tracking-tight uppercase">{step.title}</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {step.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {step.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-emerald flex-shrink-0" />
                      <span className="font-semibold text-xs uppercase tracking-wider">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="md:w-1/2 flex justify-center">
                 <div className="relative group cursor-default">
                    <div className="absolute inset-0 bg-emerald/5 rounded-[2.5rem] blur-2xl group-hover:bg-emerald/10 transition-all"></div>
                    <div className="relative bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden max-w-sm">
                        {/* Abstract graphic representing the step */}
                        <div className="h-48 bg-slate-50 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                           {i === 0 && <Database className="w-32 h-32 text-slate-200" />}
                           {i === 1 && <Search className="w-32 h-32 text-slate-200" />}
                           {i === 2 && <FileText className="w-32 h-32 text-slate-200" />}
                           {i === 3 && <ShieldCheck className="w-32 h-32 text-slate-200" />}
                        </div>
                        <div className="space-y-3">
                           <div className="h-3 w-1/2 bg-slate-100 rounded-full"></div>
                           <div className="h-3 w-3/4 bg-slate-100 rounded-full"></div>
                           <div className="h-3 w-2/3 bg-slate-100 rounded-full"></div>
                        </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-marine-950 text-white text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-display font-bold mb-8 uppercase tracking-tighter">Ready to Initiate Step 01?</h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Download our templates and see how easy maritime compliance can be with the right experts by your side.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="bg-emerald text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-marine-950 transition-all shadow-xl shadow-emerald/20"
            >
              Get Template Pack
            </Link>
            <Link
              to="/contact"
              className="border border-white/20 text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
