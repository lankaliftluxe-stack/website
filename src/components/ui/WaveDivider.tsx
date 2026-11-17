const waves = {
  rolling: <path d="M0 35.2C226.667 -6.4 453.333 70.4 680 35.2C906.667 -4.76837e-07 1133.33 -6.4 1360 35.2V64H0V35.2Z" />,
  swell: <path d="M0 12.8C283.333 60.8 491.111 -6.4 812.222 32C1133.33 70.4 1180.56 64 1360 9.6V64H0V12.8Z" />,
  layered: (
    <>
      <path opacity="0.4" d="M0 19.2C188.889 -6.4 396.667 -6.4 585.556 22.4C774.444 51.2 944.444 54.4 1133.33 19.2C1322.22 -16 1284.44 3.2 1360 16V64H0V19.2Z" />
      <path d="M0 39.7C170 7.7 358.889 7.7 528.889 37.1C698.889 66.5 868.889 67.2 1038.89 35.2C1208.89 3.2 1256.11 12.8 1360 32V64H0V39.7Z" />
    </>
  ),
};

// Organic wave at the bottom of a section. It is filled with the NEXT section's colour via `className`
// (e.g. "text-bg-page"). Heights: 64px desktop (default), 40px mobile, 20px beside icon strips.
export default function WaveDivider({ variant = "rolling", className = "text-bg-page" }: { variant?: keyof typeof waves; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1360 64" preserveAspectRatio="none" fill="currentColor" className={`block h-10 w-full lg:h-16 ${className}`}>
      {waves[variant]}
    </svg>
  );
}
