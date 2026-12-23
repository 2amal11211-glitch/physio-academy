
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Search,
  BookOpen,
  Microscope,
  Activity,
  GraduationCap,
  Brain,
  MoveUpRight,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { sections } from "@/lib/sections";
import { SectionCard } from "@/components/section-card";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const rtl = locale === "ar";
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;

  const featured = sections.slice(0, 3);
  const remaining = sections.slice(3);

  return (
    <main className="home-page">
      <section className="hero hero-new">
        <div className="hero-inner hero-new-inner">
          <div className="hero-copy">
            <div className="eyebrow">
              {rtl
                ? "منصة معرفية أكاديمية متخصصة"
                : "A Specialized Academic Knowledge Platform"}
            </div>

            <h1>
              {rtl
                ? "العلم وراء الحركة، والمعرفة أساس التأهيل"
                : "The Science Behind Movement. The Knowledge Behind Rehabilitation."}
            </h1>

            <p>
              {rtl
                ? "اكتشف جسم الإنسان بعمق، وتعلّم علوم الحركة والتقييم والتأهيل من خلال موسوعة أكاديمية تجمع الشرح العلمي والرسوم التوضيحية والتطبيقات السريرية."
                : "Explore the human body in depth and study movement, assessment, and rehabilitation through an academic encyclopedia combining scientific explanations, illustrations, and clinical applications."}
            </p>

            <div className="hero-actions">
              <Link
                className="button-primary"
                href={`/${locale}/specialties`}
              >
                {rtl ? "اكتشف التخصصات" : "Explore Specialties"}
                <Arrow size={18} />
              </Link>

              <Link
                className="button-secondary"
                href={`/${locale}/learning-paths`}
              >
                {rtl ? "المسارات التعليمية" : "Learning Paths"}
              </Link>
            </div>

            <div className="hero-trust">
              <span><BookOpen size={16} /> {rtl ? "محتوى أكاديمي" : "Academic Content"}</span>
              <span><Microscope size={16} /> {rtl ? "معرفة مبنية على الدليل" : "Evidence-Informed"}</span>
              <span><Activity size={16} /> {rtl ? "تعلم تفاعلي" : "Interactive Learning"}</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Skeletal_muscles_homo_sapiens.JPG"
                alt="Human skeletal muscular system anatomical illustration"
              />
              <div className="image-caption">
                <span>{rtl ? "علم التشريح البشري" : "HUMAN ANATOMY"}</span>
                <small>ANATOMICAL STUDY · 01</small>
              </div>
            </div>

            <div className="floating-note">
              <Brain size={21} />
              <div>
                <strong>{rtl ? "من التركيب إلى الوظيفة" : "Structure to Function"}</strong>
                <small>{rtl ? "افهم الجسم كوحدة متكاملة" : "Understand the body as a whole"}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="search-wrap search-new">
        <form className="search-box" action={`/${locale}/search`}>
          <Search size={21} />
          <input
            name="q"
            placeholder={
              rtl
                ? "ابحث عن تخصص، موضوع، عضلة أو مصطلح طبي..."
                : "Search for a specialty, topic, muscle, or medical term..."
            }
            aria-label={rtl ? "البحث في الموسوعة" : "Search the encyclopedia"}
          />
          <button className="button-primary" type="submit">
            {rtl ? "ابحث" : "Search"}
          </button>
        </form>
      </div>

      <section className="container section-block intro-block">
        <div className="intro-heading">
          <div className="section-kicker">
            {rtl ? "مرحبًا بك في PHYSIO ACADEMY" : "WELCOME TO PHYSIO ACADEMY"}
          </div>
          <h2>
            {rtl
              ? "مساحة تجمع علوم العلاج الطبيعي في مكان واحد"
              : "A Complete Space for Physiotherapy Sciences"}
          </h2>
          <p>
            {rtl
              ? "سواء كنت طالبًا أو أكاديميًا أو باحثًا، ستجد هنا محتوى منظمًا يساعدك على الربط بين الأسس العلمية والتطبيقات العملية."
              : "Whether you are a student, educator, or researcher, discover structured content connecting scientific foundations with practical applications."}
          </p>
        </div>

        <div className="intro-points">
          <div>
            <span>01</span>
            <BookOpen size={23} />
            <h3>{rtl ? "شرح علمي متعمق" : "In-depth Explanations"}</h3>
            <p>{rtl ? "مفاهيم ومعلومات منظمة بمستوى جامعي." : "Organized concepts and university-level content."}</p>
          </div>
          <div>
            <span>02</span>
            <Microscope size={23} />
            <h3>{rtl ? "رسوم وصور توضيحية" : "Visual Learning"}</h3>
            <p>{rtl ? "أطالس تشريحية ورسوم تساعد على الفهم." : "Anatomical illustrations and diagrams."}</p>
          </div>
          <div>
            <span>03</span>
            <GraduationCap size={23} />
            <h3>{rtl ? "اختبر معرفتك" : "Test Your Knowledge"}</h3>
            <p>{rtl ? "أسئلة وتطبيقات لترسيخ التعلم." : "Quizzes and applications to reinforce learning."}</p>
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {rtl ? "ابدأ من هنا" : "START HERE"}
            </div>
            <h2>{rtl ? "استكشف العلوم الأساسية" : "Explore the Core Sciences"}</h2>
            <p>
              {rtl
                ? "ابدأ بفهم تركيب الجسم ووظائفه وآليات الحركة."
                : "Begin with the structure, functions, and mechanics of the human body."}
            </p>
          </div>
          <Link className="card-bottom" href={`/${locale}/specialties`}>
            {rtl ? "جميع التخصصات" : "All Specialties"} <Arrow size={17} />
          </Link>
        </div>

        <div className="section-grid">
          {featured.map((section) => (
            <SectionCard key={section.slug} section={section} locale={locale} />
          ))}
        </div>
      </section>

      <section className="visual-banner">
        <div className="visual-banner-inner">
          <div>
            <div className="section-kicker">
              {rtl ? "التعلم البصري" : "VISUAL LEARNING"}
            </div>
            <h2>
              {rtl
                ? "لا تكتفِ بقراءة المعلومة، شاهد كيف يعمل الجسم."
                : "Don't Just Read About the Body. Explore How It Works."}
            </h2>
            <p>
              {rtl
                ? "التشريح والعضلات والأعصاب والحركة؛ المعرفة تصبح أوضح حين تراها."
                : "Anatomy, muscles, nerves, and movement become clearer when you can see them."}
            </p>
            <Link className="button-primary" href={`/${locale}/specialties`}>
              {rtl ? "ابدأ الاستكشاف" : "Start Exploring"}
              <MoveUpRight size={17} />
            </Link>
          </div>
          <div className="visual-banner-image">
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Muscular_System.jpg"
              alt="Historical anatomical illustration of the muscular system"
            />
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {rtl ? "الموسوعة الأكاديمية" : "ACADEMIC ENCYCLOPEDIA"}
            </div>
            <h2>{rtl ? "تخصصات العلاج الطبيعي" : "Physiotherapy Specialties"}</h2>
            <p>
              {rtl
                ? "اثنا عشر مجالًا معرفيًا تغطي علوم العلاج الطبيعي وممارساته."
                : "Twelve knowledge areas covering physiotherapy sciences and practice."}
            </p>
          </div>
        </div>

        <div className="section-grid">
          {remaining.map((section) => (
            <SectionCard key={section.slug} section={section} locale={locale} />
          ))}
        </div>
      </section>

      <section className="container">
        <div className="feature-band feature-new">
          <div>
            <div className="section-kicker">
              {rtl ? "معرفة تتجاوز الحدود" : "KNOWLEDGE WITHOUT BORDERS"}
            </div>
            <h2>
              {rtl
                ? "تعلّم بالعربية والإنجليزية"
                : "Learn in Arabic and English"}
            </h2>
            <p>
              {rtl
                ? "محتوى ثنائي اللغة يسهّل الوصول إلى المصطلحات العلمية والمراجع الأكاديمية العالمية."
                : "Bilingual content makes scientific terminology and international academic references more accessible."}
            </p>
            <Link className="button-primary" href={`/${locale}/about`}>
              {rtl ? "تعرف على الموسوعة" : "About the Academy"}
              <Arrow size={17} />
            </Link>
          </div>

          <div className="feature-stats">
            <div className="stat">
              <strong>12</strong>
              <span>{rtl ? "مجالًا معرفيًا" : "Knowledge Areas"}</span>
            </div>
            <div className="stat">
              <strong>02</strong>
              <span>{rtl ? "لغتان" : "Languages"}</span>
            </div>
            <div className="stat">
              <strong>∞</strong>
              <span>{rtl ? "فرص للتعلم" : "Learning Opportunities"}</span>
            </div>
            <div className="stat">
              <strong>01</strong>
              <span>{rtl ? "وجهة معرفية" : "Academic Destination"}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
