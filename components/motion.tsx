"use client";

import React, { useRef, useState, useEffect } from "react";

// Scroll-triggered reveal
export function Reveal({ children, variant = "", delay = 0, as: Tag = "div", className = "", ...rest }: any) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          setTimeout(() => el.classList.add("in"), delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <Tag ref={ref} className={`reveal ${variant} ${className}`} {...rest}>{children}</Tag>;
}

// Count-up that triggers when scrolled into view
export function CountUp({ to, dur = 1800, prefix = "", suffix = "", decimals = 0 }: any) {
  const ref = useRef<HTMLElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((ents) => {
      if (ents[0].isIntersecting) {
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(to * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, dur]);
  const shown = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN");
  return <span ref={ref}>{prefix}{shown}{suffix}</span>;
}

// 3D tilt wrapper (mouse physics)
export function Tilt({ children, className = "", max = 9, ...rest }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-6px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} className={className} onMouseMove={onMove} onMouseLeave={reset}
      style={{ transition: "transform .4s cubic-bezier(.2,.8,.2,1)" }} {...rest}>
      {children}
    </div>
  );
}

// Ripple-effect button (anchor or button)
export function Ripple({ as: Tag = "a", className = "", children, onClick, ...rest }: any) {
  const onDown = (e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const s = document.createElement("span");
    const size = Math.max(r.width, r.height);
    s.className = "ripple";
    s.style.width = s.style.height = size + "px";
    s.style.left = e.clientX - r.left - size / 2 + "px";
    s.style.top = e.clientY - r.top - size / 2 + "px";
    el.appendChild(s);
    setTimeout(() => s.remove(), 650);
  };
  return (
    <Tag className={className} onMouseDown={onDown} onClick={onClick} {...rest}>{children}</Tag>
  );
}