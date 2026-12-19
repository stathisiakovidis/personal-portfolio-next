import { useEffect, useState } from "react";

// Height (px) from the top of a timeline container to the centre of its last
// dot, so the vertical line ends at the last item instead of running past it.
export function useTimelineHeight(containerRef) {
  const [height, setHeight] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const dots = container.querySelectorAll("li figure svg circle:last-of-type");
      const last = dots[dots.length - 1];
      if (!last) return;
      const box = last.getBoundingClientRect();
      const dotCentre = box.top + box.height / 2;
      setHeight(Math.round(dotCentre - container.getBoundingClientRect().top));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  return height;
}
