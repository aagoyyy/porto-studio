import { motion } from "framer-motion";
import { about } from "../data/profile";

const colors = ["amber", "coral", "green", "violet"];
const months = (text) => {
  const [year, month] = text.split("-").map(Number);
  return year * 12 + month - 1;
};

function Career() {
  const now = new Date();
  const jobs = [...about.experience].reverse();
  const first = Math.min(...jobs.map(({ start }) => months(start)));
  const last = Math.max(
    now.getFullYear() * 12 + now.getMonth(),
    ...jobs.map(({ start, end }) => months(end || start))
  );
  const count = last - first + 1;
  // Name every month, or fewer of them once the line gets long.
  const every = Math.ceil(count / 12);

  return (
    <div className="career" style={{ "--count": count }}>
      <h3>Experience</h3>
      <div className="career-months" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => {
          const date = new Date(2000, (first + i) % 12, 1);
          return (
            <span key={i}>
              {i % every === 0 && date.toLocaleString("en", { month: "short" })}
            </span>
          );
        })}
      </div>
      <ul>
        {jobs.map((job, i) => {
          const from = months(job.start) - first;
          const to = (job.end ? months(job.end) : last) - first + 1;
          return (
            <motion.li
              key={job.role}
              className={`is-${colors[i % colors.length]}${from / count > 0.4 ? " is-late" : ""}`}
              style={{ "--from": from + 1, "--to": to + 1, "--row": i + 1, originX: 0 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <b>{job.role}</b>
                <span>{[job.place, job.time].filter(Boolean).join(", ")}</span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-top">
        <figure>
          <img
            src={about.photo}
            alt={about.photoIsSample ? "A hand holding a film camera" : about.name}
            loading="lazy"
          />
          {about.photoIsSample && <figcaption>Sample photo</figcaption>}
        </figure>
        <div className="about-story">
          <h2 id="about-title">The person at the keyboard</h2>
          {about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="tools" aria-label="Tools">
            {about.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
      <Career />
    </section>
  );
}

export default About;
