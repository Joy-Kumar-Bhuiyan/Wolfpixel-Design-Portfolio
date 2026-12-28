import { useEffect, useRef, useState } from "react";
export function Count({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1100, 1);
        setCount(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value.toLocaleString() + suffix}</span>
      <span aria-hidden="true">
        {count.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
}
export function TypedRole() {
  const [text, setText] = useState("C#/.NET Backend Developer");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [
      "C#/.NET Backend Developer",
      "Competitive Programmer",
      "Problem Solver",
    ];
    let word = 0,
      index = words[0].length,
      back = true;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      if (back) {
        index--;
        if (index === 0) {
          back = false;
          word = (word + 1) % words.length;
        }
      } else {
        index++;
        if (index === words[word].length) back = true;
      }
      setText(words[word].slice(0, index));
      timer = setTimeout(
        step,
        index === words[word].length ? 2400 : back ? 35 : 70,
      );
    };
    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, []);
  return (
    <p className="typed-role">
      <span className="sr-only">
        C#/.NET Backend Developer, Competitive Programmer, Problem Solver
      </span>
      <span aria-hidden="true">
        {text}
        <i />
      </span>
    </p>
  );
}
