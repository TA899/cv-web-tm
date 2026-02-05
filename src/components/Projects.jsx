import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut"
    }
  }
};

export default function Projects({ projects, lang, viewText }) {
  return (
    <motion.section
      className="projects-grid"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {projects.map((project, index) => (
        <motion.div
          key={index}
          variants={cardVariants}
          className="project-card"
        >
          <h4>{project.name}</h4>

          {/* ✅ ACÁ ESTABA EL ERROR */}
          <p>{project.description[lang]}</p>

          <p className="project-tech">
            {project.technologies.join(" · ")}
          </p>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            {viewText} →
          </a>
        </motion.div>
      ))}
    </motion.section>
  );
}
