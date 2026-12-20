// Decorative arcs inspired by the New Era logo swoosh
export default function Arcs({ className = "arcs" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="90" stroke="#fff" strokeWidth="10" strokeDasharray="480 100" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${70 + i * 6} 140 Q ${75 + i * 6} 30 ${150 + i * 4} 120`} stroke="#fff" strokeWidth="4" />
      ))}
    </svg>
  );
}
