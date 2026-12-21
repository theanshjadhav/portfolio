import { Rover } from "./Characters";
import styles from "./Profile.module.css";

const internships = [
  {
    company: "EDBA Academy",
    location: "Virar",
    date: "Jun – Jul 2024",
    role: "Mobile App Development Intern",
    work: "I connected Flutter and Dart features to third-party APIs and backend services.",
  },
  {
    company: "Surfboard Ventures",
    location: "Mumbai",
    date: "Jun 2025 – Oct 2026",
    role: "Full Stack Web Development Intern",
    work: "I built web apps with Next.js, NestJS and MongoDB, integrated REST APIs and set up deployment pipelines to reduce manual release work.",
  },
];

export default function Career() {
  return (
    <section id="experience" className="section section-bordered">
      <span className="eyebrow">02 / Experience</span>
      <h2>Internships<span>.</span></h2>
      <div className={styles.timeline}>
        <div className={styles.track} aria-hidden="true">
          <svg viewBox="0 0 100 100" className={styles.rover}><Rover /></svg>
        </div>
        {internships.map(({ company, location, date, role, work }) => (
          <article key={company} className={styles.job}>
            <span className={styles.date}>{date}</span>
            <h3>{company}</h3>
            <strong>{role} · {location}</strong>
            <p>{work}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
