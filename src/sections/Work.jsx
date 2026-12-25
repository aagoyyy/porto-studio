import { useState } from "react";
import { motion } from "framer-motion";
import Clip from "../components/Clip";
import { work } from "../data/work";

function Lane({ item }) {
  const [on, setOn] = useState(0);
  const href = `/work/${item.slug}`;

  return (
    // The row is watched, because a fully clipped element never counts as in view.
    <motion.article
      className={`lane is-${item.color}`}
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="lane-head">
        <h3>
          <a href={href}>{item.title}</a>
        </h3>
        <p>{item.text}</p>
        <a href={href}>Watch {item.videos.length} videos</a>
      </div>
      <motion.div
        className="lane-clips"
        variants={{
          closed: { clipPath: "inset(0 100% 0 0)" },
          open: { clipPath: "inset(0 0% 0 0)" },
        }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {item.videos.map((video, i) => (
          <a
            key={video.url}
            className={`lane-clip${i === on ? " is-on" : ""}`}
            href={`${href}?video=${i + 1}`}
            data-stage
            aria-label={`Watch ${video.title}`}
            onPointerEnter={() => setOn(i)}
            onFocus={() => setOn(i)}
          >
            <Clip src={video.url} poster={video.image} active={i === on} />
            <span>{video.title}</span>
          </a>
        ))}
      </motion.div>
    </motion.article>
  );
}

function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Four kinds of video, one timeline</h2>
      <div className="lanes">
        {work.map((item) => (
          <Lane key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Work;
