/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BookOpen, Languages, GraduationCap, Globe2, ArrowRight, Instagram, Facebook, MessageCircle, Star, Sparkles } from "lucide-react";
import { useState } from "react";

const services = [
  {
    title: "تعليم اللغة الروسية للعرب",
    description: "انضم إلينا لتعلم اللغة الروسية من الصفر حتى الاحتراف بأساليب تعليمية حديثة.",
    icon: <Languages className="w-8 h-8 text-purple-500" />,
    color: "bg-purple-100/50",
  },
  {
    title: "تعليم اللغة الانجليزية للعرب",
    description: "طور مهاراتك في اللغة الإنجليزية مع مناهج تفاعلية تركز على المحادثة والقواعد.",
    icon: <BookOpen className="w-8 h-8 text-pink-500" />,
    color: "bg-pink-100/50",
  },
  {
    title: "تعليم اللغة العربية للأجانب",
    description: "Learn Arabic language through structured lessons designed for non-native speakers.",
    icon: <Globe2 className="w-8 h-8 text-indigo-500" />,
    color: "bg-indigo-100/50",
  },
  {
    title: "تعليم اللغة العربية للروس",
    description: "Курсы арабского языка для русскоязычных. Простая и понятная методика обучения.",
    icon: <GraduationCap className="w-8 h-8 text-rose-500" />,
    color: "bg-rose-100/50",
  },
];

const testimonials = [
  { name: "سارة", text: "أفضل أكاديمية لتعلم اللغة الروسية، المدرسين محترفين جداً.", rating: 5 },
  { name: "Ahmed", text: "Exceptional Arabic lessons. Highly recommended!", rating: 5 },
  { name: "Елена", text: "Очень хорошие курсы арабского языка. Все доступно и понятно.", rating: 5 },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-pink-200" dir="rtl">
      {/* Decorative background blobs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-purple-200/50 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -left-24 w-[600px] h-[600px] bg-pink-200/40 rounded-full blur-3xl" 
        />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 px-6 py-4 glass-nav">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg text-white font-bold text-xl">
              R
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 tracking-tight">
              Rofyda Academy
            </span>
          </motion.div>

          <div className="hidden md:flex gap-8 items-center font-bold text-purple-800">
            <a href="#services" className="hover:text-pink-600 transition-colors">خدماتنا</a>
            <a href="#about" className="hover:text-pink-600 transition-colors">من نحن</a>
            <a href="#testimonials" className="hover:text-pink-600 transition-colors">آراء الطلاب</a>
            <motion.a 
              href="https://wa.me/96879961135"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-pink-500 text-white px-6 py-2 rounded-full shadow-md hover:bg-pink-600 transition-all"
            >
              ابدأ الآن
            </motion.a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className="w-6 h-0.5 bg-purple-900 mb-1.5" />
            <div className="w-6 h-0.5 bg-purple-900 mb-1.5" />
            <div className="w-6 h-0.5 bg-purple-900" />
          </button>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pt-4 pb-4 space-y-3 px-4 glass-card mt-2 rounded-2xl"
          >
            <a href="#services" className="block px-4 py-2 hover:bg-white/40 rounded-lg">خدماتنا</a>
            <a href="#about" className="block px-4 py-2 hover:bg-white/40 rounded-lg">من نحن</a>
            <a href="#testimonials" className="block px-4 py-2 hover:bg-white/40 rounded-lg">آراء الطلاب</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-pill text-purple-700 font-bold text-sm mb-6 border border-white/40">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span>مرحبا بك في روفيدة أكاديمي</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8 text-purple-900">
              تعلم اللغات <br />
              <span className="text-pink-500">ببساطة ومتعة</span>
            </h1>
            <p className="text-xl text-purple-800/70 mb-10 leading-relaxed max-w-xl font-medium">
              أكاديمية رفيدة هي وجهتك الأولى لإتقان اللغات بأساليب تعليمية حديثة ومبتكرة تناسب الجميع وتفتح لك آفاقاً جديدة.
            </p>
            <div className="flex flex-wrap gap-4 justify-start">
              <motion.a 
                href="https://wa.me/96879961135"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-purple-900 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 text-lg shadow-2xl hover:bg-black transition-colors"
              >
                تواصل معنا <MessageCircle className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(236,72,153,0.2)] border-8 border-white/40">
              <img 
                src="https://images.unsplash.com/photo-1544717297-fa95b3ee51f3?auto=format&fit=crop&q=80&w=2070" 
                alt="Learning" 
                className="w-full h-[550px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 to-transparent" />
            </div>
            
            <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute top-10 -right-10 p-6 glass-card rounded-[2rem] shadow-2xl z-20"
            >
              <div className="flex gap-1 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="font-black text-purple-900">تقييم ممتاز 4.9/5</p>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black text-purple-900 mb-6 italic">خدماتنا التعليمية</h2>
            <p className="text-purple-800/60 max-w-xl mx-auto text-lg font-medium">نجمع بين الخبرة الأكاديمية والأساليب التفاعلية لضمان رحلة تعلم ممتعة.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-8 rounded-[2.5rem] glass-card transition-all group flex flex-col items-center text-center"
              >
                <div className={`w-20 h-20 bg-white/50 rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-white/80 group-hover:bg-white group-hover:scale-110 transition-all`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-black text-purple-900 mb-3">{service.title}</h3>
                <p className="text-purple-800/70 leading-relaxed mb-6 font-medium text-sm">
                  {service.description}
                </p>
                <motion.a 
                  href={`https://wa.me/96879961135?text=${encodeURIComponent(`مرحباً روفيدة أكاديمي، أرغب في الاستفسار عن كورس: ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto text-pink-600 font-black flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  ابدأ الآن <ArrowRight className="w-4 h-4 rotate-180" />
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-tr from-pink-200 to-purple-200 rounded-[3rem] blur-2xl opacity-50"></div>
             <div className="relative grid grid-cols-2 gap-6">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b096678?auto=format&fit=crop&q=80&w=1000" 
                  className="rounded-[2.5rem] shadow-xl mt-12 border-4 border-white/60"
                  alt="Work"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1000" 
                  className="rounded-[2.5rem] shadow-xl border-4 border-white/60"
                  alt="Students"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
          <div>
            <h2 className="text-4xl lg:text-5xl font-black text-purple-900 mb-8 italic">لماذا روفيدة أكاديمي؟</h2>
            <div className="space-y-8">
               {[
                 {title: "معلمون معتمدون", desc: "نخبة من المعلمين المتخصصين ذوي الخبرة الطويلة في تدريس اللغات."},
                 {title: "مناهج عالمية", desc: "نعتمد أحدث الوسائل التعليمية والكتب المعتمدة دولياً لكل لغة."},
                 {title: "بيئة تعليمية محفزة", desc: "نؤمن بأن المتعة والراحة هي أساس التعلم الفعال والمستدام."}
               ].map((item, i) => (
                 <motion.div 
                   key={i} 
                   whileHover={{ x: -10 }}
                   className="flex gap-6 items-start"
                 >
                    <div className="w-14 h-14 glass-pill rounded-2xl flex-shrink-0 flex items-center justify-center text-pink-600 font-black text-xl shadow-sm border border-white/60">
                       {i+1}
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-purple-900 mb-2">{item.title}</h4>
                      <p className="text-purple-800/60 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black text-purple-900 mb-6 italic">قالوا عن تجربتهم</h2>
            <div className="w-24 h-1 bg-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[3rem] glass-card flex flex-col justify-between hover:shadow-2xl transition-all"
              >
                <div>
                   <div className="flex gap-1 mb-6">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                   </div>
                   <p className="text-xl italic mb-8 text-purple-900 font-serif leading-relaxed">"{t.text}"</p>
                </div>
                <div className="flex items-center gap-4 border-t border-purple-100 pt-6">
                  <div className="w-14 h-14 bg-gradient-to-tr from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center font-black text-purple-600 text-xl shadow-sm">
                    {t.name[0]}
                  </div>
                  <span className="font-black text-purple-900 text-lg">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-[4rem] bg-gradient-to-br from-purple-900 via-purple-800 to-pink-600 p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl border-b-8 border-pink-500/30"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-[2px]" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight italic">انطلق في رحلتك <br /> المعرفية اليوم</h2>
            <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto font-medium">
              احجز مقعدك الآن في واحدة من مجموعاتنا التفاعلية واستمتع بخصم ٢٠٪ على أول كورس تختاره.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <motion.a 
                href="https://wa.me/96879961135"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, bg: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-900 px-12 py-5 rounded-2xl font-black text-xl hover:shadow-xl transition-all"
              >
                تواصل معنا
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 glass-nav px-6 mt-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center font-black text-white shadow-lg">R</div>
              <span className="text-2xl font-black italic bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">Rofyda Academy</span>
            </div>
            <p className="text-purple-800/60 max-w-sm mb-10 text-lg font-medium">
              الأكاديمية الأفضل في المنطقة لتعلم اللغات بأساليب مبتكرة وأسعار مناسبة للجميع.
            </p>
            <div className="flex gap-5">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-[1rem] glass-pill flex items-center justify-center text-purple-700 hover:bg-pink-500 hover:text-white transition-all shadow-sm border border-white/60">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-black text-purple-900 mb-8 text-xl">روابط هامة</h4>
            <ul className="space-y-4 text-purple-800/60 font-bold">
              <li><a href="#" className="hover:text-pink-600 transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-pink-600 transition-colors">الدورات المتاحة</a></li>
              <li><a href="#" className="hover:text-pink-600 transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-pink-600 transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-purple-900 mb-8 text-xl">اتصل بنا</h4>
            <ul className="space-y-4 text-purple-800/60 font-bold">
              <li>info@rofyda.com</li>
              <li>+968 79961135</li>
              <li>مسقط، سلطنة عمان</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-purple-100 text-center text-purple-400 text-sm font-bold uppercase tracking-widest">
          &copy; 2026 Rofyda Academy • تعلم بلا حدود • جميع الحقوق محفوظة
        </div>
      </footer>
    </div>
  );
}
