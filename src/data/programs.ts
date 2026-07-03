import { GraduationCap, Compass, BookOpen, Shirt, Users, Stethoscope, type LucideIcon } from "lucide-react";

export type ProgramCategory = "Education" | "Women" | "Health" | "Relief";

export interface Program {
  slug: string;
  title: string;
  category: ProgramCategory;
  icon: LucideIcon;
  blurb: string;
  longDescription: string;
  funded: number;
  beneficiaries: string;
}

export const PROGRAMS: Program[] = [
  {
    slug: "free-neet-jee-classes",
    title: "Free NEET / JEE Classes",
    category: "Education",
    icon: GraduationCap,
    blurb: "Free coaching for students from weaker sections preparing for NEET and JEE entrance exams.",
    longDescription:
      "We run year-long, fully-subsidised coaching for students who otherwise couldn't afford private NEET/JEE preparation. Classes are held in-person and online, with weekly mock tests, doubt-clearing sessions and mentor check-ins. Materials, test series and counselling are included.",
    funded: 42,
    beneficiaries: "Students preparing for NEET & JEE",
  },
  {
    slug: "career-counseling",
    title: "Career Counseling",
    category: "Education",
    icon: Compass,
    blurb: "Guidance sessions for school and college students to choose the right career path.",
    longDescription:
      "Structured one-on-one and group counselling for Class 9–12 students and first-generation college students. We cover stream selection, government exam pathways, scholarship navigation and modern career options outside the usual checklist.",
    funded: 45,
    beneficiaries: "School & college students",
  },
  {
    slug: "book-distribution",
    title: "Book Distribution",
    category: "Education",
    icon: BookOpen,
    blurb: "Free textbooks, notebooks and study material distributed at the start of each academic year.",
    longDescription:
      "Every academic year we hand out subject textbooks, notebooks, geometry boxes and writing material so that no child is held back at the school gate by a missing book. Distribution is run with the local school administration and the village panchayat.",
    funded: 53,
    beneficiaries: "School students",
  },
  {
    slug: "blanket-distribution",
    title: "Blanket Distribution",
    category: "Relief",
    icon: Shirt,
    blurb: "Warm blankets distributed every winter to elderly, daily-wage workers and homeless families.",
    longDescription:
      "Each winter we identify the most exposed households — elderly couples, daily-wage workers, families without permanent shelter — and distribute heavy quilts and blankets door-to-door. Lists are verified by local volunteers before distribution.",
    funded: 48,
    beneficiaries: "Families in winter need",
  },
  {
    slug: "womens-empowerment",
    title: "Women's Empowerment",
    category: "Women",
    icon: Users,
    blurb: "Skill training and livelihood support so women can stand on their own with dignity.",
    longDescription:
      "Tailoring, embroidery, food processing and small-business training delivered in cohorts of 20–40 women. Graduates form self-help groups with seed support so they can move from training to actual earning — not just certificates on a wall.",
    funded: 45,
    beneficiaries: "Women across nearby villages",
  },
  {
    slug: "health-awareness",
    title: "Health Awareness",
    category: "Health",
    icon: Stethoscope,
    blurb: "Camps and sessions on hygiene, nutrition, women's health and seasonal disease prevention.",
    longDescription:
      "Community health camps run with visiting doctors and ASHA workers. We focus on early-stage prevention — nutrition, hygiene, menstrual health, monsoon disease awareness and basic screening — and refer onward where treatment is needed.",
    funded: 42,
    beneficiaries: "Community members",
  },
];
