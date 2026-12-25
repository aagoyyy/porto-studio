import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { steps } from "../data/profile";

const colors = ["coral", "violet", "green"];

function Process() {
  const section = useRef(null);
  const strip = useRef(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 40 });
  const x = useTransform(smooth, (progress) => -progress * distance);

  // Far enough that the last clip ends just past the playhead.
  useEffect(() => {
    const measure = () => {
      const last = strip.current.lastElementChild;
      const pad = parseFloat(getComputedStyle(strip.current).paddingLeft);
      setDistance(last.offsetLeft + last.offsetWidth * 0.35 - pad);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(strip.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section className="process" ref={section} aria-labelledby="process-title">
      <div className="process-view">
        <h2 id="process-title">From raw files to finished video</h2>
        <div className="process-strip">
          <motion.ol ref={strip} style={{ x }}>
            {steps.map((step, i) => (
              <li key={step.title} className={`is-${colors[i % colors.length]}`}>
                <img src={step.image} alt="" loading="lazy" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </motion.ol>
          <div className="process-head" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export default Process;
