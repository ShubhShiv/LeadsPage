import { motion } from 'motion/react';
import { Check, Info, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      slug: "Statement Ready",
      price: "€500–€800",
      period: "/ vessel / year",
      description: "Best for teams that handle most of the ground work but need a finalized audit-ready statement.",
      features: [
        "Statement generation",
        "Basic data validation",
        "1 revision cycle",
        "Standard templates",
        "Email support"
      ],
      cta: "Get Basic Plan",
      featured: false
    },
    {
      name: "Standard",
      slug: "Verification Support",
      price: "€1,200–€2,500",
      period: "/ vessel / year",
      description: "Complete hands-off reporting for companies that want full peace of mind during audit cycles.",
      features: [
        "Full reporting (ETS + FuelEU)",
        "Advanced validation protocols",
        "Up to 3 query revision cycles",
        "Verifier query support",
        "Standard turnaround"
      ],
      highlight: "RECOMMENDED",
      cta: "Get Standard Plan",
      featured: true
    },
    {
      name: "Premium",
      slug: "Full Support",
      price: "€3,000+",
      period: "/ vessel / year",
      description: "End-to-end management for larger fleets or complex operational structures.",
      features: [
        "End-to-end compliance mgmt",
        "Unlimited revision cycles",
        "Full verifier coordination",
        "Priority handling (48h)",
        "Dedicated compliance expert",
        "Fleet-wide analytics"
      ],
      cta: "Contact for Quote",
      featured: false
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-marine-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 tracking-tighter">Investment in <span className="text-emerald">Precision.</span></h1>
            <div className="h-1 w-20 bg-emerald mx-auto rounded-full mb-8"></div>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Transparent, professional-grade pricing tiers designed for operational peace of mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-10 rounded-[3rem] bg-white border transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/50 ${
                plan.featured 
                  ? 'border-emerald shadow-2xl shadow-emerald/5 scale-105 z-10' 
                  : 'border-slate-200'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald text-white text-[10px] font-bold px-6 py-2 rounded-full tracking-[0.2em] uppercase shadow-lg">
                  {plan.highlight}
                </div>
              )}

              <div className="mb-10">
                <h3 className="text-xl font-display font-bold text-marine-950 mb-1 uppercase tracking-widest">{plan.name}</h3>
                <p className="text-emerald font-mono text-[10px] tracking-[0.2em] uppercase mb-6">{plan.slug}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-display font-bold text-marine-950 tracking-tighter">{plan.price}</span>
                  <span className="text-slate-400 ml-2 font-mono text-[10px] uppercase tracking-widest">{plan.period}</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed font-medium min-h-[3.5rem]">
                  {plan.description}
                </p>
              </div>

              <div className="flex-grow">
                <p className="text-marine-950 font-bold uppercase tracking-widest text-[10px] mb-8 opacity-40">Tier Specifications:</p>
                <ul className="space-y-5 mb-12">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-xs font-medium text-slate-700 leading-tight">
                      <Check className={`h-4 w-4 mr-4 flex-shrink-0 ${plan.featured ? 'text-emerald' : 'text-slate-300'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                className={`w-full py-5 rounded-full font-bold text-[11px] uppercase tracking-[0.2em] text-center transition-all duration-500 ${
                  plan.featured
                    ? 'bg-emerald text-white hover:bg-marine-950 hover:text-white shadow-xl shadow-emerald/20'
                    : 'bg-slate-50 text-marine-950 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-20 bg-white p-10 rounded-[2rem] border border-slate-200 flex flex-col md:flex-row items-center md:items-start text-center md:text-left shadow-2xl shadow-slate-200/50 max-w-4xl mx-auto">
          <div className="p-4 bg-emerald-muted rounded-full mb-6 md:mb-0 md:mr-8 border border-emerald/10">
            <Info className="h-6 w-6 text-emerald" />
          </div>
          <div>
            <h4 className="font-display font-bold text-marine-950 uppercase tracking-widest text-xs mb-4">Regulatory Policy & Fair Usage</h4>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">
              Elite node pricing applies to standard fleet operations. High-frequency revisions, urgent certifications (&lt; 48h), and complex technical restructuring may require modular adjustments. We adhere strictly to the established Maritime Fair Usage protocols.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Placeholder */}
      <section className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <HelpCircle className="h-10 w-10 text-emerald/20 mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-marine-950 mb-6 tracking-tighter uppercase">Consult an Expert</h2>
            <p className="text-slate-500 mb-10 max-w-lg mx-auto font-medium">
              Compliance strategy is highly individualized. We recommend a technical consultation to establish a configuration optimized for your fleet's specific architecture.
            </p>
            <Link to="/contact" className="text-marine-950 font-bold uppercase tracking-widest text-[11px] link-underline">Initiate Technical Dialogue →</Link>
        </div>
      </section>
    </div>
  );
}
