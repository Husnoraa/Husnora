export const SCHOOL_DATA = {
  name: "Nurli Maktab",
  director: {
    name: "Karimov Anvar Jo'rayevich",
    position: "Maktab Direktori",
    experience: "25 yil",
    bio: "Ta'lim sohasida ko'p yillik tajribaga ega mutaxassis. Maktabimizni zamonaviy texnologiyalar va yuqori sifatli ta'lim bilan ta'minlash yo'lida xizmat qiladi.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  stats: {
    totalStudents: 1250,
    totalClasses: 48,
    primaryClasses: 20,
    secondaryClasses: 28,
    graduatesSuccess: "95%",
    medalsCount: 124
  },
  classes: [
    { grade: "1-4", title: "Boshlang'ich sinflar", count: 20, description: "Bolalarning ilk bilim poydevori mustahkam qo'yiladi." },
    { grade: "5-9", title: "O'rta sinflar", count: 18, description: "Fanlar chuqurlashtirilgan tartibda o'rgatiladi." },
    { grade: "10-11", title: "Yuqori sinflar", count: 10, description: "Oliy ta'lim muassasalariga tayyorgarlik bosqichi." }
  ],
  teachers: [
    {
      id: 1,
      name: "Toshpo'latova Malika",
      subject: "Matematika",
      level: "Oliy toifa",
      rating: 4.9,
      experience: "15 yil",
      achievements: "Xalqaro olimpiada g'oliblari ustozi",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      name: "Sultonov Bekzod",
      subject: "Fizika",
      level: "Oliy toifa",
      rating: 4.8,
      experience: "12 yil",
      achievements: "Yilning eng yaxshi ustozi (2023)",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      name: "Nazarova Dilnoza",
      subject: "Ingliz tili",
      level: "Birinchi toifa",
      rating: 4.7,
      experience: "8 yil",
      achievements: "IELTS 8.5 sohibasi",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 4,
      name: "Ismoilov Rustam",
      subject: "Informatika",
      level: "Oliy toifa",
      rating: 5.0,
      experience: "10 yil",
      achievements: "Full-stack dasturchi, olimpiada murabbiyi",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 5,
      name: "Azimova Gulnoza",
      subject: "Ona tili",
      level: "Birinchi toifa",
      rating: 4.6,
      experience: "18 yil",
      achievements: "Respublika fan olimpiadasi hakami",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
    }
  ],
  advantages: [
    {
      title: "Zamonaviy IT laboratoriyalar",
      description: "Eng oxirgi modeldagi kompyuterlar va yuqori tezlikdagi internet bilan jihozlangan sinfxonalar."
    },
    {
      title: "Interaktiv ta'lim",
      description: "Darslar VR texnologiyalari va interaktiv doskalar yordamida qiziqarli tarzda o'tiladi."
    },
    {
      title: "Chet tillari chuqur o'rgatiladi",
      description: "Ingliz, Nemis va Koreys tillari bo'yicha maxsus kurslar va xorijiy mutaxassislar."
    },
    {
      title: "Sport majmualari",
      description: "Olimpiya standartlariga javob beruvchi suzish havzasi va yopiq sport zallari."
    }
  ]
};
