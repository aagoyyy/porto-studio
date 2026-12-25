import { useEffect, useRef, useState } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { captions } from "../data/profile";
import { sequence, work } from "../data/work";

const starts = sequence.map((_, i) =>
  sequence.slice(0, i).reduce((sum, clip) => sum + clip.seconds, 0)
);
const total = starts.at(-1) + sequence.at(-1).seconds;

// Every caption gets an equal share of the timeline, every word a share of that.
const share = total / captions.length;
const lines = captions.map((line) => line.split(" "));

const wave = Array.from({ length: 160 }, (_, i) => {
  const level = Math.abs(Math.sin(i * 0.61) * Math.sin(i * 0.17 + 1) + Math.sin(i * 2.3) * 0.35);
  return Math.max(0.12, Math.min(1, level)).toFixed(2);
});

const timecode = (seconds) => {
  const pad = (n) => String(Math.floor(n)).padStart(2, "0");
  return `${pad(seconds / 60)}:${pad(seconds % 60)}:${pad((seconds % 1) * 25)}`;
};

const Wave = ({ played }) => (
  <div className={`wave${played ? " is-played" : ""}`} aria-hidden="true">
    {wave.map((level, i) => (
      <i key={i} style={{ "--level": level }} />
    ))}
  </div>
);

function Hero() {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(!reducedMotion);
  const [clip, setClip] = useState(0);
  const [word, setWord] = useState([0, 0]);
  const [scrubbing, setScrubbing] = useState(false);
  const time = useRef(0);
  const visible = useRef(true);
  const videos = useRef([]);
  const section = useRef(null);
  const tracks = useRef(null);
  const code = useRef(null);
  const head = useRef(null);
  const running = playing && !scrubbing;

  // Puts everything on screen at the current time.
  const draw = () => {
    const now = time.current;
    const next = starts.findLastIndex((start) => now >= start);
    setClip(next);
    const line = Math.min(lines.length - 1, Math.floor(now / share));
    // Finish speaking a little early so the last word can be read.
    const spoken = Math.floor(((now - line * share) / (share * 0.8)) * lines[line].length);
    const said = Math.min(lines[line].length - 1, spoken);
    setWord((old) => (old[0] === line && old[1] === said ? old : [line, said]));

    const done = `${(now / total) * 100}%`;
    tracks.current.style.setProperty("--done", done);
    head.current.style.left = `calc(14px + (100% - 28px) * ${now / total})`;
    head.current.setAttribute("aria-valuenow", now.toFixed(1));
    code.current.textContent = timecode(now);
  };

  const jump = (seconds) => {
    time.current = Math.max(0, Math.min(total - 0.05, seconds));
    draw();
    const at = starts.findLastIndex((start) => time.current >= start);
    const video = videos.current[at];
    if (video) video.currentTime = time.current - starts[at];
  };

  const jumpTo = (event) => {
    const box = tracks.current.getBoundingClientRect();
    jump(((event.clientX - box.left - 14) / (box.width - 28)) * total);
  };

  useAnimationFrame((_, delta) => {
    if (!running || !visible.current) return;
    time.current = (time.current + Math.min(delta, 100) / 1000) % total;
    draw();
  });

  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (i === clip && running) {
        const local = time.current - starts[i];
        if (Math.abs(video.currentTime - local) > 0.4) video.currentTime = local;
        video.play().catch(() => {});
      } else video.pause();
    });
  }, [clip, running]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const kind = work.find(({ slug }) => slug === sequence[clip].slug);

  return (
    <section className={`hero is-${kind.color}`} ref={section} aria-label="Introduction">
      <div className="monitor">
        {sequence.map((item, i) => (
          <video
            key={item.url}
            ref={(node) => {
              videos.current[i] = node;
            }}
            className={i === clip ? "is-on" : undefined}
            src={item.url}
            poster={item.image}
            muted
            loop
            playsInline
            preload={i < 2 ? "auto" : "metadata"}
            aria-hidden="true"
          />
        ))}

        <div className="monitor-text">
          <h1>I make videos move.</h1>
          <p>
            Video editor in Indonesia for creators and brands who want people to
            keep watching.
          </p>
          <a href="#work" className="button">
            See my work
          </a>
        </div>

        <p className="captions" aria-hidden="true">
          {lines[word[0]].map((text, i) => (
            <span
              key={`${word[0]}-${i}`}
              className={i === word[1] ? "is-said is-now" : i < word[1] ? "is-said" : undefined}
            >
              {text}{" "}
            </span>
          ))}
        </p>
      </div>

      <div className="timeline">
        <div className="timeline-bar">
          <button
            type="button"
            aria-label={playing ? "Pause video" : "Play video"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <b ref={code}>00:00:00</b>
          <a href={`/work/${kind.slug}`}>{kind.title}</a>
        </div>

        <div
          className="tracks"
          ref={tracks}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            setScrubbing(true);
            jumpTo(event);
          }}
          onPointerMove={(event) => scrubbing && jumpTo(event)}
          onPointerUp={() => setScrubbing(false)}
          onPointerCancel={() => setScrubbing(false)}
        >
          <div className="track-clips">
            {sequence.map((item, i) => (
              <div
                key={item.url}
                className={`track-clip is-${work.find(({ slug }) => slug === item.slug).color}${
                  i === clip ? " is-on" : ""
                }`}
                style={{ flexGrow: item.seconds, backgroundImage: `url(${item.image})` }}
              />
            ))}
          </div>
          <Wave />
          <Wave played />
          <div
            className="playhead"
            ref={head}
            role="slider"
            tabIndex={0}
            aria-label="Playhead"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={0}
            style={{ left: 14 }}
            onKeyDown={(event) => {
              const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
              if (!step) return;
              event.preventDefault();
              jump(time.current + step);
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
