import {
  Atom, Braces, Code2, CreditCard, Database, FileCode2,
  GitBranch, Github, Globe, Layers, Server, Smartphone,
  Sparkles, Terminal, Cloud,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  staggerContainer, fadeUpSm, headingReveal, dividerReveal, scaleIn,
} from "../lib/animations";

const skills = [
  // Programming Languages
  { name: "JavaScript", category: "language" },
  { name: "TypeScript", category: "language" },
  { name: "Java", category: "language" },
  { name: "SQL", category: "language" },

  // Frontend
  { name: "React.js", category: "frontend" },
  { name: "React Native", category: "frontend" },
  { name: "Expo", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "REST APIs", category: "backend" },

  // Databases
  { name: "MongoDB", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Firebase", category: "database" },

  // Cloud, Tools & Integrations
  { name: "Vercel", category: "cloud" },
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "Android Studio", category: "tools" },
  { name: "Razorpay", category: "integrations" },
  { name: "AI Integration", category: "ai" },
];

const categoryColors = {
  ai: "255, 100, 150",
  frontend: "142, 249, 252",
  backend: "142, 252, 204",
  database: "142, 202, 252",
  tools: "204, 142, 252",
  language: "252, 208, 142",
  cloud: "167, 139, 250",
  integrations: "52, 211, 153",
};

const skillIcons = {
  JavaScript: FileCode2,
  TypeScript: Braces,
  Java: Terminal,
  SQL: Database,
  "React.js": Atom,
  "React Native": Smartphone,
  Expo: Layers,
  "Tailwind CSS": Globe,
  "Node.js": Server,
  "Express.js": Terminal,
  "REST APIs": Globe,
  MongoDB: Database,
  PostgreSQL: Database,
  Firebase: Database,
  Vercel: Cloud,
  Git: GitBranch,
  GitHub: Github,
  "Android Studio": Smartphone,
  Razorpay: CreditCard,
  "AI Integration": Sparkles,
};

const skillCategories = [
  {
    category: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Java", "SQL"],
  },
  {
    category: "Frontend Development",
    items: ["React.js", "React Native", "Expo", "Tailwind CSS"],
  },
  {
    category: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "Firebase"],
  },
  {
    category: "Cloud & Deployment",
    items: ["Vercel", "Netlify", "Render"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Android Studio", "VS Code"],
  },
  {
    category: "Integrations & Services",
    items: ["Razorpay", "Cloudinary", "Google Maps API"],
  },
  {
    category: "Additional Skills",
    items: ["SEO", "DNS & Domain Configuration", "API Integration", "AI Integration"],
  },
];

const fallbackColor = "142, 202, 252";
const FallbackIcon = Code2;

export const SkillsSection = () => {
  return (
    <section id="skills" className="bg-black py-16 sm:py-20 md:py-24 text-white">
      <div className="px-4 sm:px-6 md:px-12 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto max-w-6xl"
        >
          <div className="overflow-hidden mb-3 sm:mb-4">
            <motion.h2
              variants={headingReveal}
              className="text-center text-2xl sm:text-3xl font-normal md:text-5xl"
            >
              Technical Skills
            </motion.h2>
          </div>

          <motion.div
            variants={dividerReveal}
            className="section-divider mx-auto mb-5 max-w-xs"
          />

          <motion.p
            variants={fadeUpSm}
            className="mx-auto mb-8 sm:mb-10 md:mb-12 max-w-2xl text-center text-sm sm:text-base text-gray-300"
          >
            Languages, frameworks, databases, cloud deployment, and integrations.
          </motion.p>

          <motion.div variants={scaleIn} className="skills-rotator">
            <div className="wrapper">
              <div className="inner" style={{ "--quantity": skills.length }}>
                {skills.map((skill, index) => {
                  const SkillIcon = skillIcons[skill.name] ?? FallbackIcon;
                  const color = categoryColors[skill.category] ?? fallbackColor;
                  return (
                    <div
                      key={`${skill.name}-${skill.category}`}
                      className="card"
                      style={{ "--index": index, "--color-card": color }}
                    >
                      <div className="img">
                        <SkillIcon size={30} strokeWidth={1.8} />
                        <span>{skill.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="liquid-glass rounded-xl border border-white/15 p-4 card-lift"
              >
                <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-gray-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};