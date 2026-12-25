import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { compare } from "../data/profile";

// Drag the line to see a frame before and after the edit.
function Compare() {
  const [at, setAt] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frame = useRef(null);
  const move = (event) => {
    const box = frame.current.getBoundingClientRect();
    setAt(Math.max(0, Math.min(100, ((event.clientX - box.left) / box.width) * 100)));
  };

  return (
    <section className={`compare${compare.isSample ? " is-sample" : ""}`} aria-labelledby="compare-title">
      <div>
        <h2 id="compare-title">Same shot, after the edit</h2>
        <p>
          Drag the line. Colour, contrast and captions decide whether a clip
          looks like a file or like something worth watching.
          {compare.isSample && " This one is a sample."}
        </p>
      </div>
      <div
        className="compare-frame"
        ref={frame}
        style={{ "--at": `${at}%` }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
          move(event);
        }}
        onPointerMove={(event) => dragging && move(event)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="compare-before">
          <img src={compare.before} alt="The frame before editing" loading="lazy" />
        </div>
        <div className="compare-after">
          <img src={compare.after} alt="The same frame after editing" loading="lazy" />
          {compare.isSample && <strong>Morning, everyone</strong>}
        </div>
        <span className="tag">Before</span>
        <span className="tag is-right">After</span>
        <div
          className="compare-handle"
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(at)}
          onKeyDown={(event) => {
            const step = { ArrowRight: 5, ArrowLeft: -5 }[event.key];
            if (!step) return;
            event.preventDefault();
            setAt(Math.max(0, Math.min(100, at + step)));
          }}
        >
          <ChevronsLeftRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export default Compare;
