const icons = {
  menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
  close: ["M6 6l12 12", "M18 6L6 18"],
  arrowRight: ["M5 12h14", "M13 6l6 6-6 6"],
  check: ["M20 6L9 17l-5-5"],
  user: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M4.5 21a7.5 7.5 0 0 1 15 0"],
  clipboard: [
    "M9 4h6v3H9z",
    "M15 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2",
    "M9 13l2 2 4-4",
  ],
  truck: [
    "M3 7h11v9H3z",
    "M14 10h4l3 3v3h-7z",
    "M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    "M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  ],
  package: ["M21 8l-9-5-9 5 9 5 9-5z", "M3 8v8l9 5 9-5V8", "M12 13v8"],
  layers: ["M12 3l9 5-9 5-9-5z", "M3 13l9 5 9-5", "M3 17l9 5 9-5"],
  bolt: ["M13 2L4 14h6l-1 8 9-12h-6z"],
  shield: ["M12 3l8 3v6c0 5-3.4 7.6-8 9-4.6-1.4-8-4-8-9V6z", "M9 12l2 2 4-4"],
  wrench: [
    "M14.5 6.5a4 4 0 0 0-5.6 5L4 16.4V20h3.6l4.9-4.9a4 4 0 0 0 5-5.6l-2.4 2.4-2.6-2.6z",
  ],
  droplet: ["M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"],
  plus: ["M12 5v14", "M5 12h14"],
  mail: ["M3 6h18v12H3z", "M3 7l9 6 9-6"],
  phone: [
    "M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  ],
  pin: ["M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z", "M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18", "M12 7v5l3 2"],
  star: {
    solid: true,
    paths: ["M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9z"],
  },
};

export default function Icon({ name, size = 22, strokeWidth = 1.8, className, ...rest }) {
  const definition = icons[name] ?? icons.package;
  const isSolid = !Array.isArray(definition) && definition.solid;
  const paths = Array.isArray(definition) ? definition : definition.paths;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isSolid ? "currentColor" : "none"}
      stroke={isSolid ? "none" : "currentColor"}
      strokeWidth={isSolid ? 0 : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
