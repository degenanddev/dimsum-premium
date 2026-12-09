export default function CurvedDivider({ flip = false }) {
  return (
    <div className={`relative -mt-1 w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`} aria-hidden>
      <svg
        viewBox="0 0 1440 120"
        className="block w-full text-cream-50"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,64 C320,120 480,0 720,48 C960,96 1120,24 1440,72 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}