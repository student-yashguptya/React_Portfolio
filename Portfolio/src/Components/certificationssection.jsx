import { BadgeCheck, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import {
  staggerContainer, fadeUp, fadeUpSm, headingReveal, dividerReveal,
} from "../lib/animations";

const certifications = [
  {
    title: "Core Java – Industry Academia Interaction Program",
    issuer: "Softpro India",
    date: "2024",
    description: null,
    fileUrl: "/Documents/JAVA%20Certificate-787.pdf",
  },
  {
    title: "Innovation, Design, and Entrepreneurship (IDE) Bootcamp",
    issuer: "Edition 2 - Phase II, AICTE & Ministry of Educations Innovation Cell (MIC)",
    date: "Feb 2025",
    description:
      "Participated in a national-level bootcamp focused on innovation and entrepreneurial development.",
    fileUrl: null,
  },
];

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="bg-black py-16 sm:py-20 md:py-24 text-white">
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
              Certifications
            </motion.h2>
          </div>

          <motion.div variants={dividerReveal} className="section-divider mx-auto mb-5 max-w-xs" />

          <motion.p
            variants={fadeUpSm}
            className="mx-auto mb-8 sm:mb-10 md:mb-12 max-w-2xl text-center text-sm sm:text-base text-gray-300"
          >
            Professional development and training programs completed.
          </motion.p>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {certifications.map((cert, index) => {
              const cardContent = (
                <>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="icon-box rounded-lg border border-white/20 p-2 flex-shrink-0">
                        <BadgeCheck className="h-5 w-5" />
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-gray-400">
                        {cert.date}
                      </p>
                    </div>
                    {cert.fileUrl && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-gray-200 transition-colors group-hover:bg-white group-hover:text-black">
                        View Certificate
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <h3 className="mb-1 text-sm sm:text-lg font-medium leading-snug break-words">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400">{cert.issuer}</p>
                  {cert.description && (
                    <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </>
              );

              if (cert.fileUrl) {
                return (
                  <motion.a
                    variants={fadeUp}
                    key={`${cert.title}-${index}`}
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group block liquid-glass rounded-xl border border-white/20 p-4 sm:p-5 card-lift cursor-pointer"
                  >
                    {cardContent}
                  </motion.a>
                );
              }

              return (
                <motion.article
                  variants={fadeUp}
                  key={`${cert.title}-${index}`}
                  className="liquid-glass rounded-xl border border-white/20 p-4 sm:p-5 card-lift"
                >
                  {cardContent}
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};