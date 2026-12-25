import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useParams, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { work } from "../data/work";
import { getMeta } from "../lib/meta";
import { readVideo, toSeconds } from "../lib/video";
import NotFound from "./NotFound";

// `start` is a second to jump to, or null while nothing was asked for.
function Player({ video, start, onStart }) {
  const reducedMotion = useReducedMotion();
  const player = useRef(null);
  const { kind, image, src } = readVideo(video.url);
  const still = video.image || image;

  useEffect(() => {
    if (kind !== "file" || start === null) return;
    player.current.currentTime = start;
    player.current.play().catch(() => {});
  }, [kind, start]);

  if (kind === "file") {
    return (
      <video
        ref={player}
        src={video.url}
        poster={still || undefined}
        controls
        playsInline
        loop
        muted
        autoPlay={!reducedMotion}
      />
    );
  }
  if (kind === "embed" && start !== null) {
    return (
      <iframe
        key={start}
        src={src(start)}
        title={video.title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <>
      {still && <img src={still} alt="" />}
      {kind === "link" ? (
        <a className="button" href={video.url} target="_blank" rel="noopener noreferrer">
          Open video
        </a>
      ) : (
        <button type="button" className="button" onClick={() => onStart(0)}>
          Play
        </button>
      )}
    </>
  );
}

function CategoryPage({ category }) {
  const { slug, title, text, color, wide, videos } = category;
  const [params] = useSearchParams();
  const asked = Number(params.get("video")) - 1;
  const [index, setIndex] = useState(videos[asked] ? asked : 0);
  const [start, setStart] = useState(null);
  const video = videos[index];

  useEffect(() => {
    document.title = getMeta(`/work/${slug}`).title;
  }, [slug]);

  return (
    <main className={`category is-${color}${wide ? " is-wide" : ""}`}>
      <Navbar />
      <div className="category-main">
        <div className="player">
          <div className="player-frame" style={{ viewTransitionName: "stage" }}>
            {video && <Player key={video.url} video={video} start={start} onStart={setStart} />}
          </div>
        </div>

        <div className="category-text">
          <h1>{title}</h1>
          <p>{text}</p>
          {!video && <p>Videos are on the way.</p>}
          <ul className="bin">
            {videos.map((item, i) => {
              const still = item.image || readVideo(item.url).image;
              return (
                <li key={item.url}>
                  <button
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => {
                      setStart(null);
                      setIndex(i);
                    }}
                  >
                    {still ? <img src={still} alt="" /> : <i />}
                    <b>{item.title}</b>
                    <span>{item.note}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {video?.chapters && (
            <div className="chapters">
              {video.chapters.map(([time, label]) => (
                <button type="button" key={time} onClick={() => setStart(toSeconds(time))}>
                  {time} {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <nav className="switch" aria-label="Kinds of work">
        {work.map((item) => (
          <a
            key={item.slug}
            className={`is-${item.color}`}
            href={`/work/${item.slug}`}
            aria-current={item === category ? "page" : undefined}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </main>
  );
}

function Category() {
  const { slug } = useParams();
  const category = work.find((item) => item.slug === slug);
  return category ? <CategoryPage key={slug} category={category} /> : <NotFound />;
}

export default Category;
