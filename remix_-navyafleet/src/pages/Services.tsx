import { motion } from 'motion/react';
import { 
  FileText, 
  ShieldAlert, 
  MessagesSquare, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Database,
  BarChart3,
  FileCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function Services() {
  const services = [
    {
      icon: FileText,
      title: "Compliance Reporting",
      description: "We prepare complete, verification-ready reports for all major maritime regulations.",
      features: [
        "EU ETS (Emissions Trading System)",
        "FuelEU Maritime Compliance",
        "UK ETS Reporting",
        "IMO DCS Support"
      ],
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: Database,
      title: "Data Validation & Standardization",
      description: "Ensure your data is accurate and consistent before it ever reaches a verifier.",
      features: [
        "Identification of missing/inconsistent data",
        "Standardized formats for automated submission",
        "Rigorous pre-checks to reduce queries",
        "Voyage-by-voyage validation"
      ],
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      icon: MessagesSquare,
      title: "Verifier Query Handling",
      description: "We coordinate directly with verifiers and respond to technical queries until final approval.",
      features: [
        "Direct communication with third-party verifiers",
        "Data corrections and technical justifications",
        "Complete ownership of the revision process",
        "Resubmission management"
      ],
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: Zap,
      title: "Fast Turnaround Support",
      description: "Meet tight deadlines with our optimized workflows and expert bandwidth.",
      features: [
        "Guaranteed standard delivery timelines",
        "Priority handling for urgent submissions",
        "Seamless integration with your operations",
        "End-of-year rush capacity management"
      ],
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-marine-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-display font-bold mb-8 tracking-tighter leading-tight">Elite Maritime <br /><span className="text-emerald">Compliance Nodes.</span></h1>
            <div className="h-1 w-20 bg-emerald mx-auto rounded-full mb-8"></div>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Precision-engineered reporting solutions for the global shipping industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 md:p-12 rounded-3xl border border-slate-100 bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all"
              >
                <div className={`w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-8 group-hover:border-emerald group-hover:bg-emerald-muted transition-all duration-500`}>
                  <service.icon className="h-7 w-7 text-marine-900 group-hover:text-emerald" />
                </div>
                <h3 className="text-2xl font-display font-bold text-marine-950 mb-6 tracking-tight uppercase">{service.title}</h3>
                <p className="text-base text-slate-500 mb-8 leading-relaxed font-medium">
                  {service.description}
                </p>
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-slate-700 text-sm font-medium">
                      <CheckCircle2 className="h-4 w-4 text-emerald mr-4 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-8 border-t border-slate-100">
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center text-marine-950 text-xs font-bold uppercase tracking-widest link-underline"
                    >
                      Infrastructure Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Banner */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-12 border border-slate-200/50">
              <div className="bg-marine-950 rounded-[2rem] p-12 text-white md:w-1/3 text-center border border-white/5">
                 <ShieldAlert className="h-16 w-16 text-emerald mx-auto mb-6" />
                 <h4 className="text-xl font-display font-bold uppercase tracking-widest">Complex Instances</h4>
              </div>
              <div className="md:w-2/3">
                 <h2 className="text-3xl font-display font-bold text-marine-950 mb-6 tracking-tight uppercase">Technical Case Management</h2>
                 <p className="text-base text-slate-500 mb-8 leading-relaxed font-medium">
                   From multi-charterer voyage isolation and complex bunkering events to biofuel blending—we manage the most intricate compliance scenarios with clinical precision.
                 </p>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3 text-slate-700">
                      <FileCheck className="h-4 w-4 text-emerald" />
                      <span className="font-bold text-[10px] uppercase tracking-widest text-marine-900">Biofuel Delta</span>
                    </div>
                    <div className="flex items-center space-x-3 text-slate-700">
                      <BarChart3 className="h-4 w-4 text-emerald" />
                      <span className="font-bold text-[10px] uppercase tracking-widest text-marine-900">Charters Sync</span>
                    </div>
                 </div>
              </div>
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-marine-950 mb-10 tracking-tighter uppercase">Initiate Compliance Phase</h2>
          <Link
            to="/contact"
            className="inline-flex bg-marine-950 text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-emerald transition-all shadow-2xl shadow-marine-900/10"
          >
            Request Technical Proposal
          </Link>
        </div>
      </section>
    </div>
  );
}
