type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
} as const;

export function Wordmark({ className = "", size = "md" }: Props) {
  return (
    <span
      className={`font-semibold tracking-[0.22em] text-brand ${sizes[size]} ${className}`}
    >
      C l a r i f i e
    </span>
  );
}
