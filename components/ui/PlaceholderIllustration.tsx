interface PlaceholderIllustrationProps {
  description: string;
  className?: string;
  accentColor?: string;
}

/* Easy to find + replace: search for PlaceholderIllustration to swap in real art */
export default function PlaceholderIllustration({
  description,
  className = "",
  accentColor = "#F5F1E8",
}: PlaceholderIllustrationProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg ${className}`}
      style={{
        border: "2px dashed var(--ink)",
        backgroundColor: accentColor,
        opacity: 0.85,
      }}
    >
      <p
        className="font-caveat text-center px-4 py-2 text-ink text-lg leading-snug"
        style={{ color: "var(--ink)" }}
      >
        illustration: {description}
      </p>
    </div>
  );
}
