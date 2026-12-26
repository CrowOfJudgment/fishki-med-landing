const strokes = {
  arrow: "M4 12h16m-6-6 6 6-6 6",
  external: "M5 19 19 5M6 5h13v13",
  back: "M20 12H4m6-6-6 6 6 6",
  down: "M12 4v16m-6-6 6 6 6-6",
  plus: "M5 12h14M12 5v14",
  menu: "M3 8h18M3 16h18",
  close: "m5 5 14 14M19 5 5 19",
  check: "m5 12 4 4L19 6",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20m-10 10a16 16 0 0 1 0-20 16 16 0 0 1 0 20Z",
  expand: "M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5",
  mask: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 17l6-6 5 5 3-3 4 4M14 6.5h4v3h-4z",
  groups: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2m20 0v-2a5 5 0 0 0-4-4.9M8.5 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8 0a4 4 0 0 1 0 8",
  cards: "M8 5.5 5 5a2 2 0 0 0-2.3 1.7L1 17a2 2 0 0 0 1.6 2.3l3.5.6M11 5l8-2a2 2 0 0 1 2.4 1.5l2 11a2 2 0 0 1-1.6 2.4l-9 1.8a2 2 0 0 1-2.3-1.6L8.7 7.5A2 2 0 0 1 11 5Z",
  imports: "M4 6.5V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-.5M1.5 12h13M10 7.5l4.5 4.5-4.5 4.5",
  review: "M20.5 9a9 9 0 0 0-15-3.3L3 8.3m0-5v5h5m-4.5 6.7a9 9 0 0 0 15 3.3l2.5-2.6m0 5v-5h-5M9 12l2 2 4-4",
  calendar: "M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM3 10h18M8 3v4m8-4v4M9 15.5l2 2 4-4",
  offline: "m2 2 20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.8m6 1a9 9 0 0 1 3 1.8M2 9a14 14 0 0 1 4-2.5M10 5a15 15 0 0 1 12 4M12 20h.01",
  play: "M7 4v16l13-8Z",
  pause: "M8 5v14M16 5v14",
};

export default function Icon({ name, size = 20 }: {
  name: keyof typeof strokes | "apple" | "android";
  size?: number;
}) {
  const shape = { "aria-hidden": true, width: size, height: size, viewBox: "0 0 24 24" };
  if (name === "apple") {
    return <svg {...shape} fill="currentColor">
      <path d="M17.1.8a5.6 5.6 0 0 1-1.3 4.1 4.9 4.9 0 0 1-3.9 1.9A5.2 5.2 0 0 1 13.2 3 5.9 5.9 0 0 1 17.1.8Zm3.8 7.9a5.3 5.3 0 0 0-2.5 4.5 5.2 5.2 0 0 0 3.1 4.7 12.5 12.5 0 0 1-1.7 3.4c-1 1.4-2 2.8-3.6 2.7-1.5 0-2-1-3.9-1s-2.5 1-4 1c-1.6 0-2.8-1.5-3.8-3C2.4 18 1 12.5 3.3 9a5.8 5.8 0 0 1 4.9-3c1.6 0 3 1.1 4 1.1s2.7-1.3 4.6-1.2a5.5 5.5 0 0 1 4.1 2.8Z" />
    </svg>;
  }
  if (name === "android") {
    return <svg {...shape} fill="currentColor">
      <path fillRule="evenodd" d="M.6 18.5A11.4 11.4 0 0 1 6.1 9L4 5.4a.7.7 0 1 1 1.2-.7l2.2 3.7a12 12 0 0 1 9.2 0l2.2-3.7a.7.7 0 0 1 1.2.7L17.9 9a11.4 11.4 0 0 1 5.5 9.5H.6ZM7 15.1a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Zm10 0a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Z" />
    </svg>;
  }
  return <svg {...shape} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d={strokes[name]} />
  </svg>;
}
