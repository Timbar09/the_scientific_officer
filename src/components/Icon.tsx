interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

const Icon = ({ name, className = "", filled = false }: IconProps) => {
  return (
    <span
      className={`material-symbols-outlined${filled ? " is-filled" : ""} ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
};

export default Icon;
