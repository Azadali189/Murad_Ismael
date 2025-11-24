import { SiteContent } from './types.ts';

export const IMAGES = {
  hero: "https://i.postimg.cc/pXwHQ7Fx/Picsart-25-11-23-19-43-44-259.jpg",
  speaking: "https://i.postimg.cc/MKCS04Qp/Picsart-25-11-23-19-44-43-502.jpg",
  portrait: "https://i.postimg.cc/FsM4bqJp/Picsart-25-11-23-19-47-48-117.jpg",
  field: "https://i.postimg.cc/SN24MqjL/Picsart-25-11-23-19-58-33-332.jpg"
};

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/murad_ismael1?igsh=MXczdndteDZ3ZTBhcQ=="
};

export const CONTENT: Record<'en' | 'ar', SiteContent> = {
  en: {
    hero: {
      title: "Murad Ismael",
      subtitle: "Activist. Scientist. Humanitarian.",
    },
    about: {
      title: "Early Life & Education",
      intro: "Born in Sinjar (Shingal), Iraq, the historical homeland of the Yazidi people, Murad Ismael brings a unique perspective rooted in both science and humanitarian service. He completed his early schooling in Iraq before moving to the United States, bridging two worlds in his fight for justice.",
      educationTitle: "Academic Background",
      educationPoints: [
        "Master’s in Environmental Engineering, Norwich University",
        "Master’s in Geophysics, University of Houston",
        "Scientist by training, formerly in the Texas energy sector",
      ],
    },
    activism: {
      title: "Impact & Advocacy",
      yazdaTitle: "Co-founding Yazda",
      yazdaDesc: "Following the 2014 genocide, Murad co-founded Yazda. He led the documentation of genocide for the ICC and advocated at the White House, UK Parliament, and UN, working alongside Nadia Murad and Amal Clooney.",
      sinjarTitle: "Sinjar Academy",
      sinjarDesc: "As President and Co-founder, Murad leads this initiative to rebuild the Yazidi homeland. The Academy focuses on providing education and skills training to Yazidis remaining in Sinjar.",
      advocacyTitle: "Global Voice",
      advocacyDesc: "Murad writes op-eds for outlets like Rudaw, Al-Monitor, and Jummar Media. He analyzes political struggles and warns against the security vacuum that could allow ISIS resurgence.",
    },
    philosophy: {
      title: "Philosophy & Vision",
      quote: "Education is the key to preventing future persecution and empowering the minority community to survive.",
      columns: [
        {
          title: "Strategic Reconstruction",
          body: "Murad believes that physical rebuilding must be accompanied by intellectual empowerment. Through Sinjar Academy, he implements long-term solutions that equip the next generation with the tools to govern and sustain their own communities."
        },
        {
          title: "Security & Oversight",
          body: "A vocal critic of the withdrawal of US troops and international forces, Murad argues that a lack of oversight invites instability. He consistently highlights how regional militias destabilize Sinjar and impede the return of displaced families."
        }
      ]
    },
    news: {
      title: "Recent Developments",
      date: "April 2025",
      headline: "Legal Challenges & Resilience",
      body: "An Iraqi court in Nineveh issued a warrant following a complaint by the Ministry of Migration. The charge cited 'insulting' the ministry.",
      response: "Murad stated the warrant is 'politically motivated' and an attempt to silence critics exposing failures to support displaced Yazidis. He remains steadfast in his advocacy.",
    },
    footer: {
      copyright: "© 2025 Murad Ismael. All Rights Reserved.",
      social: "Follow on Instagram",
    },
  },
  ar: {
    hero: {
      title: "مراد إسماعيل",
      subtitle: "ناشط. عالم. إنسان.",
    },
    about: {
      title: "النشأة والتعليم",
      intro: "ولد مراد في سنجار (شنكال)، العراق، الوطن التاريخي للإيزيديين. أكمل تعليمه المبكر في العراق قبل الانتقال إلى الولايات المتحدة. على عكس العديد من النشطاء، مراد عالم بحكم تدريبه.",
      educationTitle: "الخلفية الأكاديمية",
      educationPoints: [
        "ماجستير في الهندسة البيئية، جامعة نورويتش",
        "ماجستير في الجيوفيزياء، جامعة هيوستن",
        "عمل سابقاً في قطاع الطاقة والجيوفيزياء في تكساس",
      ],
    },
    activism: {
      title: "التأثير والمناصرة",
      yazdaTitle: "تأسيس يازدا",
      yazdaDesc: "بعد إبادة 2014، أسس يازدا وقاد توثيق الإبادة للمحكمة الجنائية الدولية. دافع عن القضية في البيت الأبيض والبرلمان البريطاني والأمم المتحدة مع نادية مراد وأمل كلوني.",
      sinjarTitle: "أكاديمية سنجار",
      sinjarDesc: "بصفته الرئيس والمؤسس المشارك، يقود مبادرة لإعادة بناء الوطن. تركز الأكاديمية على توفير التعليم والمهارات للإيزيديين الباقين في سنجار.",
      advocacyTitle: "صوت عالمي",
      advocacyDesc: "يكتب مراد مقالات رأي في رووداو والمونيتور وجمّار. يحلل الصراعات السياسية ويحذر من الفراغ الأمني الذي قد يسمح بعودة داعش أو زعزعة الاستقرار.",
    },
    philosophy: {
      title: "الرؤية والفلسفة",
      quote: "التعليم هو المفتاح لمنع الاضطهاد في المستقبل وتمكين الأقليات من البقاء.",
      columns: [
        {
          title: "إعادة البناء الاستراتيجي",
          body: "يؤمن مراد بأن إعادة البناء المادي يجب أن يرافقها تمكين فكري. من خلال أكاديمية سنجار، يطبق حلولاً طويلة الأمد تزود الجيل القادم بالأدوات اللازمة لإدارة مجتمعاتهم والحفاظ عليها."
        },
        {
          title: "الأمن والرقابة الدولية",
          body: "بصفته ناقدًا لانسحاب القوات الدولية، يجادل مراد بأن غياب الرقابة يجلب عدم الاستقرار. يسلط الضوء باستمرار على كيفية قيام الميليشيات الإقليمية بزعزعة استقرار سنجار وعرقلة عودة العائلات النازحة."
        }
      ]
    },
    news: {
      title: "تطورات حديثة",
      date: "أبريل 2025",
      headline: "تحديات قانونية وصمود",
      body: "أصدرت محكمة عراقية في نينوى مذكرة اعتقال بناءً على شكوى من وزارة الهجرة بتهمة 'إهانة' الوزارة.",
      response: "صرح مراد أن المذكرة 'ذات دوافع سياسية' ومحاولة لإسكات المنتقدين لفشل الوزارة في دعم النازحين. وهو مستمر في دفاعه عن قضايا مجتمعه.",
    },
    footer: {
      copyright: "© 2025 مراد إسماعيل. جميع الحقوق محفوظة.",
      social: "تابع على انستغرام",
    },
  },
};