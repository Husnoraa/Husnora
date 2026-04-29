import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Award, 
  Star, 
  ChevronRight, 
  ShieldCheck, 
  Cpu, 
  Languages, 
  Trophy,
  Filter,
  ArrowUpDown
} from 'lucide-react';
import { SCHOOL_DATA } from './data';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 flex items-center px-6 md:px-12 justify-between">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
        <SchoolIcon className="text-white w-6 h-6" />
      </div>
      <span className="font-sans font-bold text-xl tracking-tight text-gray-900">{SCHOOL_DATA.name}</span>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
      <a href="#about" className="hover:text-blue-600 transition-colors">Biz haqimizda</a>
      <a href="#teachers" className="hover:text-blue-600 transition-colors">O'qituvchilar</a>
      <a href="#advantages" className="hover:text-blue-600 transition-colors">Afzalliklar</a>
      <a href="#stats" className="hover:text-blue-600 transition-colors">Statistika</a>
    </div>
    <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
      Bog'lanish
    </button>
  </nav>
);

const SchoolIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

export default function App() {
  const [teacherSort, setTeacherSort] = useState<'rating' | 'experience'>('rating');
  const [filterSubject, setFilterSubject] = useState<string>('All');

  const filteredTeachers = useMemo(() => {
    let result = [...SCHOOL_DATA.teachers];
    if (filterSubject !== 'All') {
      result = result.filter(t => t.subject === filterSubject);
    }
    // Handle both number ratings and experience strings if they were numbers
    return result.sort((a, b) => {
      if (teacherSort === 'experience') {
        const expA = parseInt(a.experience);
        const expB = parseInt(b.experience);
        return expB - expA;
      }
      return (b as any)[teacherSort] - (a as any)[teacherSort];
    });
  }, [teacherSort, filterSubject]);

  const subjects = ['All', ...Array.from(new Set(SCHOOL_DATA.teachers.map(t => t.subject)))];

  return (
    <div className="min-h-screen bg-white/95 text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900 relative">
      {/* Global Blurred Background - More visible classroom theme */}
      <div className="fixed inset-0 z-[-2] overflow-hidden pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2000&auto=format&fit=crop" 
          alt="School Library Background" 
          className="w-full h-full object-cover opacity-5 md:opacity-10 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-white via-transparent to-white opacity-40" />
      </div>

      <Navbar />

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-100">
              <Award size={14} />
              <span>O'zbekistonning eng yaxshi maktabi</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              Farzandingiz kelajagi <br />
              <span className="text-blue-600">shu yerdan</span> boshlanadi
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg mb-8">
              "Nurli Maktab" - bu nafaqat ta'lim maskani, balki har bir o'quvchining ichki iqtidorini yuzaga chiqaruvchi kreativ va do'stona muhitdir.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => document.getElementById('classes')?.scrollIntoView({ behavior: 'smooth'})} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 hover:-translate-y-1 transition-all shadow-xl shadow-blue-200">
                Sinflar bilan tanishish
              </button>
              <button className="bg-white/80 backdrop-blur text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center gap-2">
                Virtual tur <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200" 
                alt="Classroom" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-2xl -z-0 blur-3xl opacity-20 animate-pulse" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-400 rounded-2xl -z-0 blur-3xl opacity-20" />
          </motion.div>
        </div>
      </header>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-white/40 backdrop-blur-sm border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem icon={<Users />} label="Jami o'quvchilar" value={SCHOOL_DATA.stats.totalStudents} suffix="+" />
            <StatItem icon={<BookOpen />} label="Sinfxonalar soni" value={String(SCHOOL_DATA.stats.totalClasses)} />
            <StatItem icon={<GraduationCap />} label="Oliygohga kirish" value={SCHOOL_DATA.stats.graduatesSuccess} />
            <StatItem icon={<Trophy />} label="Yutuqlar soni" value={SCHOOL_DATA.stats.medalsCount} suffix="+" />
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">Ta'lim bosqichlari</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Maktabimizdagi sinflar</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {(SCHOOL_DATA as any).classes.map((cls: any, i: number) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-md p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="text-5xl font-black text-blue-600/10 mb-6 group-hover:text-blue-600/20 transition-colors uppercase italic">{cls.grade}</div>
              <h4 className="text-2xl font-bold mb-3">{cls.title}</h4>
              <p className="text-gray-500 mb-6 leading-relaxed">{cls.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <span className="text-sm font-bold text-gray-400">Jami sinflar:</span>
                <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold">{cls.count} ta</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Director Section */}
      <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="bg-white/70 backdrop-blur-lg rounded-[40px] p-8 md:p-16 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Award size={300} />
          </div>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img src={SCHOOL_DATA.director.image} alt={SCHOOL_DATA.director.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Rahbariyat</h2>
              <h3 className="text-4xl font-bold mb-2">{SCHOOL_DATA.director.name}</h3>
              <p className="text-blue-600 font-medium mb-6">{SCHOOL_DATA.director.position} • {SCHOOL_DATA.director.experience} tajriba</p>
              <p className="text-xl text-gray-600 leading-relaxed italic mb-8">
                "{SCHOOL_DATA.director.bio}"
              </p>
              <div className="flex gap-4">
                <div className="text-center bg-white/50 backdrop-blur p-4 rounded-xl border border-gray-100 flex-1">
                  <div className="text-2xl font-bold text-gray-900">O'zRMU</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">MA'LUMOTI</div>
                </div>
                <div className="text-center bg-white/50 backdrop-blur p-4 rounded-xl border border-gray-100 flex-1">
                  <div className="text-2xl font-bold text-gray-900">Oliy</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">TOIFASI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="advantages" className="py-24 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-blue-400 font-bold text-sm uppercase tracking-widest mb-4">Bizning ustunliklarimiz</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-sans tracking-tight">Nima uchun bizni <br /> tanlashadi?</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SCHOOL_DATA.advantages.map((adv, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                  {idx === 0 ? <Cpu /> : idx === 1 ? <ShieldCheck /> : idx === 2 ? <Languages /> : <Trophy />}
                </div>
                <h4 className="text-xl font-bold mb-4">{adv.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{adv.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">Ustozlar Jamoasi</h2>
            <h3 className="text-4xl font-bold tracking-tight">O'quvchilarni bilim o'zani <br /> sari yetaklovchilar</h3>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
              {['rating', 'experience'].map((type) => (
                <button
                  key={type}
                  onClick={() => setTeacherSort(type as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    teacherSort === type ? 'bg-white shadow-sm text-blue-600 font-bold' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {type === 'rating' ? 'Reyting bo\'yicha' : 'Tajriba bo\'yicha'}
                </button>
              ))}
            </div>

            <div className="relative">
              <select 
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="appearance-none bg-white border border-gray-200 pl-10 pr-10 py-3 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer"
              >
                {subjects.map(s => <option key={s} value={s}>{s === 'All' ? 'Hamma fanlar' : s}</option>)}
              </select>
              <Filter className="absolute left-3 top-3.5 text-gray-400" size={16} />
              <ArrowUpDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTeachers.map((teacher, idx) => (
              <motion.div
                key={teacher.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all p-4"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative">
                  <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-lg">
                    <Star size={14} className="text-amber-500 fill-amber-500" />
                    <span>{teacher.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                    {teacher.subject}
                  </div>
                </div>
                <div className="px-2">
                  <h4 className="text-xl font-bold mb-1">{teacher.name}</h4>
                  <p className="text-blue-600 text-sm font-medium mb-4">{teacher.level}</p>
                  <div className="flex items-center gap-6 mb-4 py-3 border-y border-gray-100">
                    <div className="text-center flex-1">
                      <div className="text-lg font-bold">{teacher.experience}</div>
                      <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Tajriba</div>
                    </div>
                    <div className="w-px h-8 bg-gray-100" />
                    <div className="text-center flex-1">
                      <div className="text-lg font-bold text-amber-500">#{idx + 1}</div>
                      <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">O'rni</div>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 italic">"{teacher.achievements}"</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <SchoolIcon className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight leading-none">{SCHOOL_DATA.name}</span>
            </div>
            <p className="text-gray-500 max-w-xs text-sm">
              Kelajak yoshlari uchun sifatli ta'lim va innovatsion muhit. Biz bilan yutuqlar sari!
            </p>
          </div>
          <div className="flex gap-12">
            <div>
              <h5 className="font-bold mb-4 text-xs uppercase tracking-widest opacity-50">Aloqa</h5>
              <ul className="text-gray-500 space-y-2 text-sm">
                <li className="font-medium">+998 (71) 234-56-78</li>
                <li className="font-medium">info@nurlimaktab.uz</li>
                <li className="font-medium">Toshkent shahri, Chilonzor tumani</li>
              </ul>
            </div>
          </div>
          <div className="flex gap-4">
            {['Telegram', 'Instagram', 'Youtube'].map(social => (
              <a key={social} href="#" className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all font-semibold text-xs uppercase tracking-wider shadow-sm">
                {social}
              </a>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-200 text-center text-xs text-gray-400 uppercase tracking-widest font-medium">
          © {new Date().getFullYear()} Nurli Maktab. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    </div>
  );
}

function StatItem({ icon, label, value, suffix = "" }: { icon: React.ReactNode, label: string, value: string | number, suffix?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
        {React.cloneElement(icon as React.ReactElement, { size: 24 })}
      </div>
      <div className="text-4xl font-black text-gray-900 mb-1">{value}{suffix}</div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </motion.div>
  );
}
