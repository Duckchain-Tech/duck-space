import { useLayoutEffect, useRef, useState } from "react";

import { cva } from "cva";
import { twMerge } from "tailwind-merge";

export const opacityAndMoveStyle = cva({
  base: "opacity-0",
  variants: {
    start: { true: "", false: "" },
    isVisible: { true: "", false: "" },
    direction: {
      opacity: "",
      scale: "",
      top: "",
      bottom: "",
      left: "",
      right: "",
      "left-full": "",
      "right-full": "",
    },
  },
  compoundVariants: [
    { start: true, isVisible: true, direction: "opacity", className: "animate-opacity" },
    { start: true, isVisible: true, direction: "scale", className: "animate-scale" },
    { start: true, isVisible: true, direction: "top", className: "animate-opacity-move-top" },
    { start: true, isVisible: true, direction: "bottom", className: "animate-opacity-move-bottom" },
    { start: true, isVisible: true, direction: "left", className: "animate-opacity-move-left" },
    { start: true, isVisible: true, direction: "right", className: "animate-opacity-move-right" },
    {
      start: true,
      isVisible: true,
      direction: "left-full",
      className: "animate-opacity-move-left-full",
    },
    {
      start: true,
      isVisible: true,
      direction: "right-full",
      className: "animate-opacity-move-right-full",
    },
  ],
  defaultVariants: { isVisible: false, direction: "bottom" },
});

export default function OpacityAndMoveAnimation({
  className,
  direction = "bottom",
  delay = 0,
  start = true,
  children,
}: {
  className?: string;
  direction?:
    | "opacity"
    | "scale"
    | "bottom"
    | "top"
    | "left"
    | "left-full"
    | "right"
    | "right-full";
  delay?: number;
  start?: boolean;
  children?: React.ReactNode;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(false);
  const domRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const current = domRef.current;
    if (!current || observerRef.current) return;

    observerRef.current = true;

    const rect = current.getBoundingClientRect();
    const winH = window.innerHeight;
    const winW = window.innerWidth;

    const isIntersecting =
      rect.top <= winH && rect.bottom >= 0 && rect.left <= winW && rect.right >= 0;

    if (isIntersecting) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(current);
        }
      });
    });

    observer.observe(current);

    return () => {
      observerRef.current = false;
      observer.unobserve(current);
    };
  }, []);

  return (
    <div
      className={twMerge(opacityAndMoveStyle({ start, isVisible, direction }), className)}
      style={{ animationDelay: `${delay}ms` }}
      ref={domRef}
    >
      {children}
    </div>
  );
}
