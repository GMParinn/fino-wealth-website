import React from "react";

const Ic = ({ d, size = 24, sw = 1.8, fill, children, ...p }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || "none"}
    stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>
    {d ? <path d={d} /> : children}
  </svg>
);

export const Icon = {
  phone: (p: any) => <Ic {...p} d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
  mail: (p: any) => <Ic {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></Ic>,
  pin: (p: any) => <Ic {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Ic>,
  arrowR: (p: any) => <Ic {...p} d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpR: (p: any) => <Ic {...p} d="M7 17 17 7M8 7h9v9" />,
  chevL: (p: any) => <Ic {...p} d="m15 18-6-6 6-6" />,
  chevR: (p: any) => <Ic {...p} d="m9 18 6-6-6-6" />,
  chart: (p: any) => <Ic {...p}><path d="M3 3v18h18" /><path d="m7 14 3-4 3 3 5-7" /></Ic>,
  target: (p: any) => <Ic {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Ic>,
  umbrella: (p: any) => <Ic {...p}><path d="M12 12v8a2 2 0 0 0 4 0" /><path d="M2 12a10 10 0 0 1 20 0Z" /></Ic>,
  shield: (p: any) => <Ic {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></Ic>,
  pie: (p: any) => <Ic {...p}><path d="M21 12A9 9 0 1 1 12 3v9z" /><path d="M21 12A9 9 0 0 0 12 3v9z" opacity=".4" /></Ic>,
  scale: (p: any) => <Ic {...p}><path d="M12 3v18M5 7h14" /><path d="m5 7-3 6a3 3 0 0 0 6 0Z" /><path d="m19 7-3 6a3 3 0 0 0 6 0Z" /></Ic>,
  grad: (p: any) => <Ic {...p}><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" /></Ic>,
  compass: (p: any) => <Ic {...p}><circle cx="12" cy="12" r="9" /><path d="m15 9-2 6-4 0 2-6 4 0Z" fill="currentColor" stroke="none" opacity=".25" /><path d="m16 8-3 8-3-8 6 0Z" /></Ic>,
  sprout: (p: any) => <Ic {...p}><path d="M12 22V11" /><path d="M12 11C12 7 9 5 5 5c0 4 3 6 7 6Z" /><path d="M12 13c0-3 3-5 7-5 0 3-3 5-7 5Z" /></Ic>,
  check: (p: any) => <Ic {...p} d="M20 6 9 17l-5-5" />,
  layers: (p: any) => <Ic {...p}><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></Ic>,
  eye: (p: any) => <Ic {...p}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></Ic>,
  refresh: (p: any) => <Ic {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></Ic>,
  star: (p: any) => <Ic {...p} fill="currentColor" sw="0" d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 6.9L12 17.8 5.4 21l1.4-6.9L1.6 9.3l7-.8L12 2Z" />,
  in: (p: any) => <Ic {...p}><rect x="2" y="2" width="20" height="20" rx="3" /><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-4" /></Ic>,
  x: (p: any) => <Ic {...p}><path d="M18 6 6 18M6 6l12 12" /></Ic>,
};

/* Brand logo — modern Next.js setup */
export function Logo({ size = 40 }: { size?: number }) {
  // Make sure you place fino-advantedge-logo.png inside the public/assets/ folder
  return (
    <img className="logo-img" src="/assets/fino-advantedge-logo.png"
      alt="Fino AdvantEdge Wealth Pvt Ltd" style={{ height: size * 1.12 }} />
  );
}