import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Ship, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    fleetSize: '',
    vesselType: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    // In a real app, this would send data to a backend
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-marine-950 pt-24 pb-12 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 tracking-tighter">Initiate <span className="text-emerald">Dialogue.</span></h1>
            <div className="h-1 w-20 bg-emerald mx-auto rounded-full mb-8"></div>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium">
              Start your journey toward clinical maritime compliance.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-display font-bold text-marine-950 mb-10 uppercase tracking-widest">Connect with our Nodes</h2>
            <div className="space-y-10 mb-16">
              <div className="flex items-start space-x-6 group">
                <div className="bg-white p-5 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 group-hover:border-emerald transition-colors duration-500">
                  <Mail className="h-6 w-6 text-emerald" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-marine-950 text-sm uppercase tracking-widest mb-1">Electronic Mail</h4>
                  <p className="text-slate-500 font-bold">ops@navyafleet.io</p>
                  <p className="text-slate-400 text-[10px] font-mono tracking-widest uppercase mt-2">Latency: &lt; 24 Hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-white p-5 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 group-hover:border-emerald transition-colors duration-500">
                  <Phone className="h-6 w-6 text-emerald" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-marine-950 text-sm uppercase tracking-widest mb-1">Direct Terminal</h4>
                  <p className="text-slate-500 font-bold">+49 40 123 456 789</p>
                  <p className="text-slate-400 text-[10px] font-mono tracking-widest uppercase mt-2">Availability: Mon-Fri, 9:00 - 18:00 CET</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-white p-5 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 group-hover:border-emerald transition-colors duration-500">
                  <MapPin className="h-6 w-6 text-emerald" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-marine-950 text-sm uppercase tracking-widest mb-1">Physical Presence</h4>
                  <p className="text-slate-500 font-bold">Maritime Quarter, 20457 Hamburg, Germany</p>
                </div>
              </div>
            </div>

            <div className="bg-marine-950 rounded-[2.5rem] p-10 text-white relative overflow-hidden border border-white/5">
               <div className="relative z-10">
                  <h3 className="text-xl font-display font-bold mb-4 uppercase tracking-widest">Protocol Audit Request</h3>
                  <p className="text-slate-400 mb-8 font-medium italic text-sm">
                    Inspect a sample of our standardized compliance output.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-center space-x-4 text-xs font-mono tracking-tighter">
                      <CheckCircle2 className="h-4 w-4 text-emerald" />
                      <span className="text-slate-300">EU ETS NODE SUMMARY</span>
                    </li>
                    <li className="flex items-center space-x-4 text-xs font-mono tracking-tighter">
                      <CheckCircle2 className="h-4 w-4 text-emerald" />
                      <span className="text-slate-300">FUELEU PROJECTION MATRIX</span>
                    </li>
                    <li className="flex items-center space-x-4 text-xs font-mono tracking-tighter">
                      <CheckCircle2 className="h-4 w-4 text-emerald" />
                      <span className="text-slate-300">UK ETS VERIFICATION PACKAET</span>
                    </li>
                  </ul>
               </div>
               <Ship className="absolute bottom-0 right-0 h-48 w-48 text-white/5 -mb-16 -mr-16" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            {isSubmitted ? (
               <div className="text-center py-12">
                  <div className="w-20 h-20 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-emerald" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-marine-950 mb-4 uppercase tracking-tight">Message Transmitted</h2>
                  <p className="text-slate-600 mb-8 max-w-sm mx-auto">
                    One of our compliance experts will review your information and get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-emerald font-bold hover:underline uppercase text-xs tracking-widest"
                  >
                    Send another message
                  </button>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-marine-950 uppercase tracking-[0.2em] block ml-1 opacity-50">Full Designation</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-6 py-4 rounded-full border border-slate-200 focus:border-emerald focus:ring-4 focus:ring-emerald/5 outline-none transition-all font-medium text-sm"
                      placeholder="e.g. Captain Alexander Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-marine-950 uppercase tracking-[0.2em] block ml-1 opacity-50">Corporate Entity</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-6 py-4 rounded-full border border-slate-200 focus:border-emerald focus:ring-4 focus:ring-emerald/5 outline-none transition-all font-medium text-sm"
                      placeholder="Navya Logistics Inc"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-marine-950 uppercase tracking-[0.2em] block ml-1 opacity-50">Communication Hub (Email)</label>
                  <input 
                    required
                    type="email" 
                    className="w-full px-6 py-4 rounded-full border border-slate-200 focus:border-emerald focus:ring-4 focus:ring-emerald/5 outline-none transition-all font-medium text-sm"
                    placeholder="official@company.io"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-marine-950 uppercase tracking-[0.2em] block ml-1 opacity-50">Fleet Capacity</label>
                    <select 
                      className="w-full px-6 py-4 rounded-full border border-slate-200 focus:border-emerald focus:ring-4 focus:ring-emerald/5 outline-none transition-all bg-white font-medium text-sm appearance-none"
                      value={formData.fleetSize}
                      onChange={(e) => setFormData({...formData, fleetSize: e.target.value})}
                    >
                      <option value="">Select Capacity</option>
                      <option value="1-5">1-5 Vessels</option>
                      <option value="6-20">6-20 Vessels</option>
                      <option value="21-50">21-50 Vessels</option>
                      <option value="51+">51+ Vessels</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-marine-950 uppercase tracking-[0.2em] block ml-1 opacity-50">Primary Vessel Class</label>
                    <select 
                      className="w-full px-6 py-4 rounded-full border border-slate-200 focus:border-emerald focus:ring-4 focus:ring-emerald/5 outline-none transition-all bg-white font-medium text-sm appearance-none"
                      value={formData.vesselType}
                      onChange={(e) => setFormData({...formData, vesselType: e.target.value})}
                    >
                      <option value="">Select Class</option>
                      <option value="container">Container Nodes</option>
                      <option value="tanker">Liquid Cargo</option>
                      <option value="bulker">Dry Dry Bulk</option>
                      <option value="ro-ro">Rolling Stock</option>
                      <option value="cruise">Passenger</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-marine-950 uppercase tracking-[0.2em] block ml-1 opacity-50">Operational Brief</label>
                  <textarea 
                    rows={4}
                    className="w-full px-6 py-6 rounded-[2rem] border border-slate-200 focus:border-emerald focus:ring-4 focus:ring-emerald/5 outline-none transition-all font-medium text-sm"
                    placeholder="Draft your technical requirements here..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-marine-950 text-white py-6 rounded-full font-bold text-xs uppercase tracking-[0.3em] hover:bg-emerald hover:text-marine-950 transition-all duration-500 shadow-2xl shadow-marine-900/20 flex items-center justify-center space-x-4"
                >
                  <Send className="h-4 w-4" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
