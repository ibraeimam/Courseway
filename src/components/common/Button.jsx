export default function Button({ variant = "primary", className = "", children, ...props }) {
  const variants = {
    primary: "bg-[var(--blue)] text-white hover:bg-[#1d4ed8]",
    secondary: "bg-[var(--white)] text-[var(--blue)] border border-[var(--border)]",
    disabled: "bg-[var(--border)] text-[var(--muted)] cursor-not-allowed",
    destructive: "bg-[#fff7ed] text-[#9a3412] border border-[#fed7aa]",
  };
  return <button className={`min-h-12 rounded-lg px-5 inline-flex items-center justify-center font-bold text-sm no-underline ${variants[variant]} ${className}`} {...props}>{children}</button>;
}
