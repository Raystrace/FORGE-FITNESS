import { motion } from "motion/react";
import { Dumbbell, Zap, Users, PlayCircle, ChevronRight, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { useState, FormEvent } from "react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-neon-lime rounded-sm rotate-45 flex items-center justify-center">
          <Zap className="text-black w-5 h-5 -rotate-45" />
        </div>
        <span className="font-display font-bold text-xl tracking-tighter uppercase">Aura<span className="text-neon-lime">Performance</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
        <a href="#services" className="hover:text-neon-lime transition-colors">Services</a>
        <a href="#stories" className="hover:text-neon-lime transition-colors">Success</a>
        <a href="#bio" className="hover:text-neon-lime transition-colors">Coach</a>
        <a href="#contact" className="px-5 py-2 bg-white text-black hover:bg-neon-lime transition-all rounded-full font-bold">Join Now</a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
        alt="Athlete training" 
        className="w-full h-full object-cover opacity-40 grayscale"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-transparent" />
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <h1 className="font-display text-6xl md:text-8xl font-black leading-none uppercase mb-6 italic">
          Forge Your <br />
          <span className="text-neon-lime drop-shadow-[0_0_10px_rgba(204,255,0,0.5)]">Legacy</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
          Elite performance coaching for those who demand more. Science-backed protocols, 3D-animated precision, and results that speak for themselves.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-4 bg-neon-lime text-black font-black uppercase tracking-tighter text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 neon-glow-lime">
            Start Your Transformation <ChevronRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-4 border border-white/20 hover:border-neon-lime transition-colors uppercase font-bold tracking-tighter text-lg flex items-center justify-center">
            View Programs
          </button>
        </div>
      </motion.div>
    </div>
    
    <div className="absolute bottom-10 left-6 flex items-center gap-4 text-xs font-mono text-gray-500 uppercase tracking-[0.3em]">
      <div className="w-12 h-[1px] bg-neon-lime" />
      <span>Est. 2024 / Elite Tier</span>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: <Users className="w-8 h-8 text-neon-lime" />,
      title: "1-on-1 Elite Coaching",
      desc: "Personalized biomechanical analysis and nutrition protocols tailored to your specific DNA and goals."
    },
    {
      icon: <PlayCircle className="w-8 h-8 text-neon-blue" />,
      title: "3D Exercise Library",
      desc: "Access our proprietary 3D-animated library for perfect form execution on every single rep."
    },
    {
      icon: <Zap className="w-8 h-8 text-neon-lime" />,
      title: "Performance Tracking",
      desc: "Real-time data integration with wearable tech to monitor recovery and output metrics."
    }
  ];

  return (
    <section id="services" className="py-32 bg-dark-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase italic mb-4">
              The <span className="text-neon-lime">Aura</span> Methodology
            </h2>
            <p className="text-gray-400 max-w-md">We combine high-tech analysis with high-intensity training to deliver unmatched physical evolution.</p>
          </div>
          <div className="text-right font-mono text-neon-lime text-sm">01 // SERVICES</div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 bg-dark-bg border border-white/5 hover:border-neon-lime/30 transition-all group"
            >
              <div className="mb-8 group-hover:scale-110 transition-transform duration-500">{s.icon}</div>
              <h3 className="text-2xl font-display font-bold uppercase mb-4 tracking-tight">{s.title}</h3>
              <p className="text-gray-500 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Bio = () => (
  <section id="bio" className="py-32">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="aspect-[4/5] bg-dark-surface overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
              alt="Coach profile" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-neon-lime p-8 flex flex-col justify-end">
            <span className="text-black font-black text-4xl leading-none">12+</span>
            <span className="text-black font-bold uppercase text-xs tracking-widest">Years Experience</span>
          </div>
        </div>
        
        <div>
          <span className="font-mono text-neon-lime text-sm uppercase tracking-widest mb-4 block">Meet Your Lead Performance Coach</span>
          <h2 className="font-display text-5xl font-black uppercase italic mb-8 leading-none">Marcus <br /> <span className="text-neon-lime">Vance</span></h2>
          <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
            <p>
              With over a decade of experience training professional athletes and high-performing executives, Marcus Vance founded Aura Performance to bridge the gap between elite sports science and everyday fitness.
            </p>
            <p>
              His philosophy is simple: <span className="text-white font-bold italic">Precision over volume.</span> Every movement is an opportunity to optimize. Every session is a step toward a more capable version of yourself.
            </p>
          </div>
          <div className="mt-12 flex gap-6">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon-lime hover:text-black transition-all"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon-lime hover:text-black transition-all"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SuccessStories = () => {
  const stories = [
    {
      name: "Alex Rivera",
      result: "-15kg Fat Loss / +5kg Muscle",
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      tag: "Body Recomp"
    },
    {
      name: "Sarah Chen",
      result: "Marathon PR: 3:15:00",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
      tag: "Endurance"
    },
    {
      name: "Jameson Holt",
      result: "Deadlift: 240kg (2.5x BW)",
      img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
      tag: "Strength"
    }
  ];

  return (
    <section id="stories" className="py-32 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase italic mb-4">
              Success <span className="text-neon-lime">Stories</span>
            </h2>
            <p className="text-gray-400 max-w-md">Real people. Real data. Extraordinary transformations.</p>
          </div>
          <div className="text-right font-mono text-neon-lime text-sm">02 // RESULTS</div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[3/4] group overflow-hidden border border-white/5"
            >
              <img 
                src={s.img} 
                alt={s.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block px-3 py-1 bg-neon-lime text-black text-[10px] font-black uppercase tracking-widest mb-4">{s.tag}</span>
                <h3 className="text-2xl font-display font-bold uppercase mb-1">{s.name}</h3>
                <p className="text-neon-lime font-mono text-xs uppercase tracking-tighter">{s.result}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setTimeout(() => setFormState("success"), 1500);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-neon-lime/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase italic mb-10 leading-none">
              Ready to <br /> <span className="text-neon-lime">Evolve?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-md leading-relaxed">
              Stop guessing. Start measuring. Join the elite few who take their performance seriously.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-lime group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-mono tracking-widest">Email Us</p>
                  <p className="text-lg font-bold">hello@auraperformance.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-lime group-hover:text-black transition-all">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-mono tracking-widest">HQ Location</p>
                  <p className="text-lg font-bold">77 Performance Way, Austin TX</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass p-10 md:p-16 border-white/10">
            {formState === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 bg-neon-lime rounded-full flex items-center justify-center mb-6">
                  <Zap className="text-black w-10 h-10" />
                </div>
                <h3 className="text-3xl font-display font-bold uppercase mb-4">Transmission Received</h3>
                <p className="text-gray-400">Our performance team will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono text-gray-500 tracking-widest">Full Name</label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon-lime outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono text-gray-500 tracking-widest">Email Address</label>
                    <input type="email" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon-lime outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-mono text-gray-500 tracking-widest">Primary Goal</label>
                  <select className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon-lime outline-none transition-all appearance-none">
                    <option className="bg-dark-bg">Elite Strength</option>
                    <option className="bg-dark-bg">Hypertrophy</option>
                    <option className="bg-dark-bg">Endurance Optimization</option>
                    <option className="bg-dark-bg">Body Recomposition</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-mono text-gray-500 tracking-widest">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon-lime outline-none transition-all"></textarea>
                </div>
                <button 
                  disabled={formState === "submitting"}
                  className="w-full py-5 bg-neon-lime text-black font-black uppercase tracking-tighter text-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {formState === "submitting" ? "Processing..." : "Initiate Transformation"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-neon-lime rounded-sm rotate-45 flex items-center justify-center">
            <Zap className="text-black w-3 h-3 -rotate-45" />
          </div>
          <span className="font-display font-bold text-lg tracking-tighter uppercase">Aura<span className="text-neon-lime">Performance</span></span>
        </div>
        
        <div className="flex gap-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
        
        <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
          © 2024 Aura Performance. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="selection:bg-neon-lime selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Bio />
        <SuccessStories />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
