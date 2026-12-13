"use client";

import { useEffect, useState } from "react";

const title = "Make Linux yours.";
const duration = 100;

function TypedWord({ text, start, count }) {
  return (
    <span className="typed-word">
      {Array.from(text).map((letter, i) => {
        const index = start + i;
        const revealed = index < count;
        const caret = revealed && count <= title.length && (index === count - 1 || (title[count - 1] === " " && index === count - 2));
        return <span key={index} className={`typed-letter${revealed ? " is-revealed" : ""}${caret ? " is-caret" : ""}`}>{letter}</span>;
      })}
    </span>
  );
}

export default function TypeTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let index = 0;
    let timer;
    function typeNext() {
      index += 1;
      setCount(index);
      if (index < title.length) timer = window.setTimeout(typeNext, duration);
      else timer = window.setTimeout(() => setCount(title.length + 1), 800);
    }
    timer = window.setTimeout(typeNext, 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <h2 id="home-features-title" className="type-title" aria-label={title}>
      <span aria-hidden="true"><TypedWord text="Make" start={0} count={count} />{" "}<TypedWord text="Linux" start={5} count={count} />{" "}<em><TypedWord text="yours." start={11} count={count} /></em></span>
      <noscript><style>{".type-title .typed-letter { visibility: visible; }"}</style></noscript>
    </h2>
  );
}
