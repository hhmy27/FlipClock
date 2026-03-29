import { useState, useEffect } from "react";
import FlipDigit from "./FlipDigit";

function formatDate(d) {
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return [
    ...yyyy.split(""),
    "-",
    mm[0],
    mm[1],
    "-",
    dd[0],
    dd[1],
    " ",
    hh[0],
    hh[1],
    ":",
    mi[0],
    mi[1],
    ":",
    ss[0],
    ss[1],
  ];
}

export default function FlipClock() {
  const [chars, setChars] = useState(() => formatDate(new Date()));

  useEffect(() => {
    const update = () => setChars(formatDate(new Date()));
    const id = setInterval(update, 200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flip-clock-container">
      <div className="flip-clock">
        {chars.map((ch, i) => (
          <FlipDigit key={i} value={ch} width={57} height={79} fontSize={46} />
        ))}
      </div>
      <div
        className="clock-labels"
        style={{
          display: "flex",
          gap: "24px",
          justifyContent: "center",
          marginTop: "12px",
        }}
      >
        <span className="label-year">YEAR</span>
        <span className="label-month">MONTH</span>
        <span className="label-day">DAY</span>
        <span className="label-hour">HOUR</span>
        <span className="label-minute">MIN</span>
        <span className="label-second">SEC</span>
      </div>
    </div>
  );
}
