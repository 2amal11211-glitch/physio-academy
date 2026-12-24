
export type Section = {
  slug: string;
  icon: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  groups: { ar: string[]; en: string[] };
};

export const sections: Section[] = [
  {
    slug: "anatomical-sciences",
    icon: "Bone",
    title: { ar: "العلوم التشريحية", en: "Anatomical Sciences" },
    description: {
      ar: "دراسة تركيب جسم الإنسان والأجهزة والأنسجة والعضلات والأعصاب والمفاصل.",
      en: "Study of human structure, body systems, tissues, muscles, nerves, and joints."
    },
    groups: {
      ar: ["التشريح العام", "تشريح الجهاز العضلي الهيكلي", "التشريح العصبي", "تشريح القلب والأوعية", "تشريح الجهاز التنفسي", "المفاصل والأربطة"],
      en: ["General Anatomy", "Musculoskeletal Anatomy", "Neuroanatomy", "Cardiovascular Anatomy", "Respiratory Anatomy", "Joints and Ligaments"]
    }
  },
  {
    slug: "human-physiology",
    icon: "Activity",
    title: { ar: "علم وظائف الأعضاء", en: "Human Physiology" },
    description: {
      ar: "فهم وظائف أجهزة الجسم وآليات عملها واستجابتها للنشاط البدني.",
      en: "Understand body systems, their functions, and responses to physical activity."
    },
    
groups: {
  ar: [
    "مقدمة في علم وظائف الأعضاء",
    "فسيولوجيا الخلية والاتزان الداخلي",
    "فسيولوجيا الجهاز العصبي",
    "فسيولوجيا العضلات",
    "فسيولوجيا الجهاز القلبي الوعائي",
    "فسيولوجيا الجهاز التنفسي",
    "فسيولوجيا الجهاز الهضمي",
    "فسيولوجيا الجهاز الكلوي",
    "فسيولوجيا الغدد الصماء",
    "فسيولوجيا الجهاز المناعي",
    "فسيولوجيا النشاط البدني",
    "التكامل الوظيفي بين أجهزة الجسم"
  ],
  en: [
    "Introduction to Human Physiology",
    "Cell Physiology & Homeostasis",
    "Nervous System Physiology",
    "Muscle Physiology",
    "Cardiovascular Physiology",
    "Respiratory Physiology",
    "Gastrointestinal Physiology",
    "Renal Physiology",
    "Endocrine Physiology",
    "Immune System Physiology",
    "Exercise Physiology",
    "Integration of Body Systems"
  ]
}

  },
  {
    slug: "kinesiology-biomechanics",
    icon: "PersonStanding",
    title: { ar: "علم الحركة والميكانيكا الحيوية", en: "Kinesiology & Biomechanics" },
    description: {
      ar: "تحليل حركة الإنسان والقوى المؤثرة في الجسم والاتزان والمشي.",
      en: "Analysis of human movement, forces, balance, and gait."
    },
    groups: {
      ar: ["علم الحركة", "ميكانيكا المفاصل", "تحليل المشي", "ميكانيكا العمود الفقري", "القوى والعزوم", "الحركة الوظيفية"],
      en: ["Kinesiology", "Joint Mechanics", "Gait Analysis", "Spinal Biomechanics", "Forces and Moments", "Functional Movement"]
    }
  },
  {
    slug: "clinical-assessment",
    icon: "Stethoscope",
    title: { ar: "التقييم والفحص السريري", en: "Clinical Assessment & Examination" },
    description: {
      ar: "منهجية أخذ التاريخ المرضي والفحص البدني والتقييم الوظيفي والاستدلال السريري.",
      en: "Patient history, physical examination, functional assessment, and clinical reasoning."
    },
    groups: {
      ar: ["التاريخ المرضي", "الفحص البدني", "تقييم القوة العضلية", "مدى الحركة", "التقييم العصبي", "مقاييس النتائج", "الاستدلال السريري"],
      en: ["Patient History", "Physical Examination", "Muscle Strength Assessment", "Range of Motion", "Neurological Assessment", "Outcome Measures", "Clinical Reasoning"]
    }
  },
  {
    slug: "musculoskeletal-physiotherapy",
    icon: "Bone",
    title: { ar: "العلاج الطبيعي العضلي الهيكلي", en: "Musculoskeletal Physiotherapy" },
    description: {
      ar: "دراسة اضطرابات العضلات والمفاصل والعظام وأساليب التأهيل المرتبطة بها.",
      en: "Study of musculoskeletal disorders and their rehabilitation approaches."
    },
    groups: {
      ar: ["اضطرابات الكتف", "اضطرابات الركبة", "آلام الظهر والرقبة", "إصابات الأربطة والعضلات", "التأهيل بعد العمليات", "اضطرابات المفاصل"],
      en: ["Shoulder Conditions", "Knee Conditions", "Back and Neck Conditions", "Ligament and Muscle Injuries", "Postoperative Rehabilitation", "Joint Disorders"]
    }
  },
  {
    slug: "neurological-physiotherapy",
    icon: "Brain",
    title: { ar: "العلاج الطبيعي العصبي", en: "Neurological Physiotherapy" },
    description: {
      ar: "تأهيل الاضطرابات العصبية وتأثيرها على الحركة والاتزان والوظائف اليومية.",
      en: "Rehabilitation of neurological conditions affecting movement, balance, and daily function."
    },
    groups: {
      ar: ["السكتة الدماغية", "إصابات الحبل الشوكي", "التصلب المتعدد", "مرض باركنسون", "إصابات الدماغ", "الاتزان والتناسق الحركي"],
      en: ["Stroke", "Spinal Cord Injury", "Multiple Sclerosis", "Parkinson's Disease", "Traumatic Brain Injury", "Balance and Coordination"]
    }
  },
  {
    slug: "pediatric-physiotherapy",
    icon: "Baby",
    title: { ar: "العلاج الطبيعي للأطفال", en: "Pediatric Physiotherapy" },
    description: {
      ar: "النمو الحركي وتقييم وتأهيل الاضطرابات الحركية لدى الأطفال.",
      en: "Motor development, assessment, and rehabilitation of pediatric conditions."
    },
    groups: {
      ar: ["النمو الحركي", "الشلل الدماغي", "التأخر النمائي", "الاضطرابات العصبية العضلية", "التقييم الحركي للأطفال", "التدخل المبكر"],
      en: ["Motor Development", "Cerebral Palsy", "Developmental Delay", "Neuromuscular Disorders", "Pediatric Assessment", "Early Intervention"]
    }
  },
  {
    slug: "cardiopulmonary-physiotherapy",
    icon: "HeartPulse",
    title: { ar: "العلاج الطبيعي القلبي الرئوي", en: "Cardiopulmonary Physiotherapy" },
    description: {
      ar: "تأهيل أمراض القلب والجهاز التنفسي وتحسين القدرة الوظيفية والتحمل.",
      en: "Cardiac and respiratory rehabilitation to improve functional capacity and endurance."
    },
    groups: {
      ar: ["فسيولوجيا القلب والرئة", "التأهيل القلبي", "التأهيل الرئوي", "تقنيات تنظيف مجرى الهواء", "تمارين التنفس", "اختبارات القدرة البدنية"],
      en: ["Cardiopulmonary Physiology", "Cardiac Rehabilitation", "Pulmonary Rehabilitation", "Airway Clearance", "Breathing Exercises", "Exercise Capacity"]
    }
  },
  {
    slug: "sports-physiotherapy",
    icon: "Trophy",
    title: { ar: "العلاج الطبيعي الرياضي", en: "Sports Physiotherapy" },
    description: {
      ar: "الوقاية من الإصابات الرياضية وتقييمها وتأهيلها والعودة الآمنة للنشاط.",
      en: "Sports injury prevention, assessment, rehabilitation, and return to sport."
    },
    groups: {
      ar: ["الإصابات الرياضية", "الوقاية من الإصابات", "التأهيل الرياضي", "العودة إلى الرياضة", "الأداء البدني", "اختبارات اللياقة"],
      en: ["Sports Injuries", "Injury Prevention", "Sports Rehabilitation", "Return to Sport", "Physical Performance", "Fitness Testing"]
    }
  },
  {
    slug: "therapeutic-interventions",
    icon: "HandHeart",
    title: { ar: "التدخلات والوسائل العلاجية", en: "Therapeutic Interventions & Modalities" },
    description: {
      ar: "المبادئ العلمية للتدخلات العلاجية والتمارين والوسائل الفيزيائية.",
      en: "Scientific principles of therapeutic interventions, exercise, and physical modalities."
    },
    groups: {
      ar: ["التمارين العلاجية", "العلاج اليدوي", "العلاج الكهربائي", "الوسائل الحرارية", "العلاج المائي", "تدريب المشي", "التدريب الوظيفي"],
      en: ["Therapeutic Exercise", "Manual Therapy", "Electrotherapy", "Thermal Modalities", "Aquatic Therapy", "Gait Training", "Functional Training"]
    }
  },
  {
    slug: "specialized-physiotherapy",
    icon: "Layers",
    title: { ar: "تخصصات العلاج الطبيعي المتقدمة", en: "Specialized Physiotherapy" },
    description: {
      ar: "مجالات الممارسة المتخصصة والفئات التي تحتاج إلى برامج تأهيلية متقدمة.",
      en: "Specialized practice areas and populations requiring advanced rehabilitation."
    },
    groups: {
      ar: ["صحة المرأة", "صحة الحوض", "علاج كبار السن", "التأهيل في العناية المركزة", "تأهيل الحروق", "إدارة الألم"],
      en: ["Women's Health", "Pelvic Health", "Geriatric Physiotherapy", "ICU Rehabilitation", "Burn Rehabilitation", "Pain Management"]
    }
  },
  {
    slug: "research-evidence",
    icon: "Microscope",
    title: { ar: "البحث العلمي والممارسة المبنية على الدليل", en: "Research & Evidence-Based Practice" },
    description: {
      ar: "أسس البحث العلمي والإحصاء الحيوي وتقييم الأدلة وتطبيقها في الممارسة.",
      en: "Research methodology, biostatistics, evidence appraisal, and clinical application."
    },
    groups: {
      ar: ["منهجية البحث", "الإحصاء الحيوي", "الممارسة المبنية على الدليل", "التقييم النقدي", "تصميم الدراسات", "أخلاقيات البحث", "الكتابة العلمية"],
      en: ["Research Methodology", "Biostatistics", "Evidence-Based Practice", "Critical Appraisal", "Research Design", "Research Ethics", "Scientific Writing"]
    }
  }
];
