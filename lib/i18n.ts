export type Lang = "ar" | "en";

function normalizeLang(l: string | Lang) {
  const s = String(l || "").toLowerCase();
  if (s.startsWith("en")) return "en" as Lang;
  if (s.startsWith("ar")) return "ar" as Lang;
  return "ar" as Lang;
}

type Dict = Record<string, any>;

export const dict: Record<Lang, Dict> = {
  ar: {
    nav: {
      services: "الخدمات",
      about: "من أنا",
      contact: "تواصل",
      language: "اللغة",
    },

    lang: {
      ar: "AR",
      en: "EN",
    },

    hero: {
      kicker: "ويب — ذكاء اصطناعي — أتمتة",
      title: "تطبيق، موقع الكتروني، أم استشارة؟",
      subtitle:
        "حلول ويب وذكاء اصطناعي تترك أثرًا — ابتداءً من 490€ للمستقلين والشركات الصغيرة",
      cta: "اطلب عرضًا بدون التزام",
      secondary: "عرض الأعمال",
      note: "تركيز على الوضوح، تنفيذ نظيف، وحلول تُستخدم فعلاً.",
    },

    services: {
      kicker: "ويب · ذكاء اصطناعي · أتمتة",
      title: "كيف أستطيع مساعدتك",
      subtitle: "ثلاثة محاور يمكنك الجمع بينها — تسليم واضح، سريع، ومرتب.",
      items: [
        {
          title: "تطوير مواقع الويب",
          description:
            "انطلق بصفحة هبوط سريعة ومقنعة تحوّل الزيارات إلى عملاء فعليين.",
          cta: "تواصل مجانًا",
        },
        {
          title: "تكامل الأنظمة",
          description: "ربط الأدوات والمنصات بسرعة وموثوقية وأمان.",
          cta: "تواصل مجانًا",
        },
        {
          title: "الذكاء الاصطناعي والأتمتة",
          description:
            "أتمتة سير العمل عبر بوتات وتدفقات ذكية مصممة خصيصًا لعملك.",
          cta: "تواصل مجانًا",
        },
      ],
    },

    showcase: {
      kicker: "منتجات · تطبيقات · تسليم",
      title: "ويب وموبايل — من الفكرة إلى الإطلاق",
      subtitle:
        "أطوّر تطبيقات ويب وموبايل، وأدير مشاريع البرمجيات باحتراف — عبر قصص مستخدم واضحة، ولوحات Jira، وتسليم شفاف.",
      cta: "التفاصيل",
      contributors: "+3 مساهمين",
      items: [
        {
          title: "تطبيقات ويب",
          description:
            "تطبيقات Next.js حديثة — سريعة ونظيفة وسهلة الصيانة. من صفحات هبوط إلى لوحات تحكم مع تسجيل دخول وواجهات API وتكاملات.",
          badge: "Next.js · UI",
        },
        {
          title: "تطبيقات موبايل",
          description:
            "تجارب موبايل لأندرويد (وعند الحاجة Cross-Platform). تدفقات واضحة، أداء ثابت، وإصدارات مرتبة.",
          badge: "Android · UX",
        },
        {
          title: "تسليم مشاريع برمجية",
          description:
            "أحوّل المتطلبات إلى User Stories، وأرتّب الـBacklog، وأسلم تدريجيًا — باستخدام Jira وScrum وتواصل واضح.",
          badge: "Jira · Agile",
        },
      ],
    },

    results: {
      title: "نتائج واضحة — بلا تعقيد",
      p1:
        "أنفّذ المشاريع بحيث تحصل سريعًا على نتيجة قابلة للعرض — تنفيذ نظيف تقنيًا، وشرح واضح، وبدون دورات لا لزوم لها.",
      p2:
        "سواء كانت صفحة هبوط أو أتمتة أو استشارة: تبقى الصورة واضحة لديك دائمًا وتعرف بدقة ما الخطوة التالية.",
      cta: "لنناقش مشروعك بدون التزام →",
      cardTitle: "ملخّص المشروع",
      rows: {
        goal: "تحديد الهدف",
        implementation: "التنفيذ",
        goLive: "الإطلاق",
        optimization: "التحسين",
      },
      states: {
        done: "✓",
        progress: "قيد التنفيذ",
        pending: "قيد الانتظار",
        planned: "مخطط",
      },
    },

    about: {
      title: "من أنا",
      body:
        "أنا أنيس الكريدي — مستشار تقني ومطوّر بخبرة دولية تتجاوز 10 سنوات. تركيزي: حلول ذكية وأنيقة تعمل ببساطة وموثوقية.",
      tagline: "وضوح، أسلوب، وكفاءة.",
    },

    contact: {
      kicker: "تواصل",
      title: "لنبدأ",
      body: "سأساعدك على تحويل فكرتك إلى نتيجة ملموسة — بسرعة وفعالية.",
      highlight:
        "باختصار: أنت تحدد الهدف والسياق — وأنا أقدّم حلًا نظيفًا مع تحديثات واضحة وشفافة.",
      name: "الاسم",
      email: "البريد الإلكتروني",
      message: "رسالتك",
      submit: "إرسال الرسالة",
      sending: "جارٍ الإرسال...",
      success: "شكرًا لك! تم إرسال رسالتك بنجاح.",
      error: "حدث خطأ أثناء الإرسال.",
      errorSend: "فشل الإرسال. يرجى المحاولة مجددًا.",
      errorNetwork: "خطأ في الشبكة. يرجى التحقق من اتصال الإنترنت.",
      subject: "طلب جديد عبر alkredi.com",
      note: "يتم إرسال هذا النموذج عبر Formspree. تنطبق سياسة الخصوصية الخاصة بهم.",
    },

    footer: {
      rights: "© {year} Alkredi. جميع الحقوق محفوظة.",
      impressum: "البيانات القانونية",
      datenschutz: "الخصوصية",
      content: {
        impressum: `البيانات القانونية

أنيس الكريدي
Sonnenstraße 11
83052 Brückmühl
ألمانيا

الهاتف: +49 176 57766182
البريد: anis.alkredi@gmail.com

النشاط:
عمل حر كمستشار ومطوّر تقني وفق § 19 UStG (نظام الشركات الصغيرة — بدون ضريبة قيمة مضافة).

المسؤول عن المحتوى:
أنيس الكريدي`,
        datenschutz: `سياسة الخصوصية

نحترم خصوصيتك وحماية بياناتك الشخصية.

هذا الموقع لا يستخدم ملفات تعريف الارتباط (Cookies) ولا يخزّن بيانات شخصية دون موافقتك الصريحة.

عند استخدام نموذج التواصل، تُستخدم بياناتك فقط لمعالجة طلبك ويتم إرسالها إلى البريد المذكور أعلاه. لا يتم حفظها إضافيًا ولا مشاركتها مع أطراف أخرى.

يتم استضافة هذا الموقع على منصة Vercel (Vercel Inc., USA). قد تتم معالجة سجلات تقنية (مثل عنوان IP ونوع المتصفح ووقت الوصول) لأغراض تشغيلية فقط.

يستخدم نموذج التواصل خدمة Formspree، ويتم نقل البيانات عبر بنيتهم التحتية حصريًا لغرض التواصل.

حقوقك وفق اللائحة العامة لحماية البيانات GDPR (الاطلاع، التصحيح، الحذف، تقييد المعالجة، قابلية نقل البيانات، والاعتراض) محفوظة. يمكنك التواصل معنا عبر البيانات المذكورة في قسم البيانات القانونية.`,
      },
    },
  },

  en: {
    nav: {
      services: "Services",
      about: "About",
      contact: "Contact",
      language: "Language",
    },

    lang: {
      ar: "AR",
      en: "EN",
    },

    hero: {
      kicker: "WEB — AI — AUTOMATION",
      title: "Landing page, chatbot, or smart consulting?",
      subtitle:
        "Web & AI solutions that make an impression — from €490 for freelancers and small businesses",
      cta: "Request a quote",
      secondary: "View work",
      note: "Focused on clarity, clean execution, and solutions that are actually used.",
    },

    services: {
      kicker: "WEB · AI · AUTOMATION",
      title: "How I can help",
      subtitle:
        "Three building blocks you can mix and match — clear, fast, and cleanly delivered.",
      items: [
        {
          title: "Web Development",
          description:
            "Launch a fast, convincing landing page that turns clicks into customers.",
          cta: "Request info",
        },
        {
          title: "System Integration",
          description: "Connect tools & platforms — fast, reliable & secure.",
          cta: "Request info",
        },
        {
          title: "AI & Automation",
          description:
            "Automate your workflows with smart bots and tailored automations — built for your business.",
          cta: "Request info",
        },
      ],
    },

    showcase: {
      kicker: "PRODUCTS · APPS · DELIVERY",
      title: "Web & Mobile — from idea to release",
      subtitle:
        "I build web and mobile apps, and I run software projects cleanly — with clear user stories, Jira boards, and transparent delivery.",
      cta: "Details",
      contributors: "+3 contributors",
      items: [
        {
          title: "Web Applications",
          description:
            "Modern Next.js web apps — fast, clean, maintainable. From landing pages to dashboards with auth, APIs, and integrations.",
          badge: "Next.js · UI",
        },
        {
          title: "Mobile Apps",
          description:
            "Mobile experiences for Android (and cross-platform if needed). Clear flows, stable performance, clean releases.",
          badge: "Android · UX",
        },
        {
          title: "Software Project Delivery",
          description:
            "I turn requirements into user stories, manage backlog priorities, and ship iteratively — using Jira, Scrum, and clear communication.",
          badge: "Jira · Agile",
        },
      ],
    },

    results: {
      title: "Clear results — without complexity",
      p1:
        "I deliver projects so you get visible results fast — technically clean, clearly explained, and without unnecessary loops.",
      p2:
        "Whether it’s a landing page, automation, or consulting: you always know what’s happening and what the next step is.",
      cta: "Discuss your project →",
      cardTitle: "Project overview",
      rows: {
        goal: "Goal defined",
        implementation: "Implementation",
        goLive: "Go live",
        optimization: "Optimisation",
      },
      states: {
        done: "✓",
        progress: "In progress",
        pending: "Pending",
        planned: "Planned",
      },
    },

    about: {
      title: "About",
      body:
        "I’m Anis Alkredi — IT consultant & developer with over 10 years of international experience. My focus: smart, elegant solutions that simply work.",
      tagline: "Clarity, style & efficiency.",
    },

    contact: {
      kicker: "CONTACT",
      title: "Let’s get started",
      body:
        "I’ll help you turn your idea into something real — quickly and effectively.",
      highlight:
        "In short: you share the goal & context — I deliver a clean solution and keep you updated transparently.",
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send message",
      sending: "Sending...",
      success: "Thanks! Your message has been sent.",
      error: "Error while sending.",
      errorSend: "Sending failed. Please try again.",
      errorNetwork: "Network error. Please check your connection.",
      subject: "New inquiry via alkredi.com",
      note: "This form is provided by Formspree. Their privacy policy applies.",
    },

    footer: {
      rights: "© {year} Alkredi. All rights reserved.",
      impressum: "Imprint",
      datenschutz: "Privacy",
      content: {
        impressum: `Information according to § 5 TMG

Anis Alkredi
Sonnenstraße 11
83052 Brückmühl
Germany

Phone: +49 176 57766182
Email: anis.alkredi@gmail.com

Activity:
Freelance IT consultant and developer under § 19 UStG
(Small business regulation, no VAT charged).

Responsible for content according to § 55(2) RStV:
Anis Alkredi`,
        datenschutz: `Privacy Policy

Protecting your personal data is important to us.

This website does not use cookies and does not store personal data without your explicit consent.

When you use the contact form, your details are used solely to process your request and are sent directly to the email address listed in the imprint. No additional storage or sharing with third parties takes place.

This website is hosted on the Vercel platform (Vercel Inc., USA). Technical server logs (e.g. IP address, browser type, access time) may be processed solely to ensure technical operation.

The contact form uses the Formspree service. The data entered is transmitted only for the purpose of contacting you via their infrastructure.

Your rights under GDPR (access, rectification, deletion, restriction, data portability and objection) remain unaffected. You can contact us using the details provided in the imprint.`,
      },
    },
  },
};

export function t(lang: string | Lang, key: string): string {
  const l = normalizeLang(lang);
  const parts = key.split(".");
  let cur: any = dict[l];
  for (const p of parts) cur = cur?.[p];
  if (typeof cur === "string") return cur;
  return key;
}

export function servicesFor(lang: string | Lang) {
  const l = normalizeLang(lang);
  return dict[l].services.items as Array<{
    title: string;
    description: string;
    cta: string;
  }>;
}

export function showcaseFor(lang: string | Lang) {
  const l = normalizeLang(lang);
  return dict[l].showcase.items as Array<{
    title: string;
    description: string;
    badge?: string;
  }>;
}

/** مفيد إذا بدك contributors label بشكل مباشر */
export function showcaseContributors(lang: string | Lang) {
  const l = normalizeLang(lang);
  return dict[l].showcase.contributors as string;
}
