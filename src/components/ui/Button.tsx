interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  href,
  variant = "primary",
}: ButtonProps) {
  const styles = {
    primary: "bg-[#7A1E1E] text-white hover:opacity-90",

    secondary:
      "border border-white text-white hover:bg-white hover:text-black",
  };

  const className = `
    inline-flex
    items-center
    justify-center
    rounded-full
    px-6
    py-3
    font-medium
    transition-all
    duration-300
    ${styles[variant]}
  `;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button className={className}>
      {children}
    </button>
  );
}