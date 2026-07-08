import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

type AutoNextPageProps = {
  nextPath: string;
  nextLabel: string;
  currentLabel: string;
};


function AutoNextPage({ nextPath, nextLabel, currentLabel }: AutoNextPageProps) {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`auto-next ${isVisible ? "auto-next--visible" : ""}`}>
      <p className="auto-next-eyebrow">You've finished &ldquo;{currentLabel}&rdquo;</p>
      <h3>Continue to {nextLabel}</h3>
      <button className="auto-next-btn" onClick={() => navigate(nextPath)}>
        Go to {nextLabel}
        <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  );
}

export default AutoNextPage;
