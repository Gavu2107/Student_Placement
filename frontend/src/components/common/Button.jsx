export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`rounded-xl bg-brand-500 px-4 py-2 font-medium text-white transition hover:bg-brand-600 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
