
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Activity,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Dna,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Layers,
  LibraryBig,
  Microscope,
  PersonStanding,
  Stethoscope,
  Bone,
  Baby,
  Trophy,
} from "lucide-react";
import type { Section } from "@/lib/sections";

const icons: Record<string, React.ElementType> = {
  Activity,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Dna,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Layers,
  LibraryBig,
  Microscope,
  PersonStanding,
  Stethoscope,
  Bone,
  Baby,
  Trophy,
};

export function SectionCard({
  section,
  locale,
}: {
  section: Section;
  locale: string;
}) {
  const rtl = locale === "ar";
  const Icon = icons[section.icon] || BookOpen;
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <Link href={`/${locale}/${section.slug}`} className="section-card">
      <div className="card-icon">
        <Icon size={22} />
      </div>
      <h3>{section.title[rtl ? "ar" : "en"]}</h3>
      <p>{section.description[rtl ? "ar" : "en"]}</p>
      <div className="card-bottom">
        <span>{rtl ? "استكشف القسم" : "Explore section"}</span>
        <Arrow size={17} />
      </div>
    </Link>
  );
}
