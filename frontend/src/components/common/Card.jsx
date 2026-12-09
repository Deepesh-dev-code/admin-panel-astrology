// Shared white panel surface; callers add layout utilities through className.
function Card({ children, className = "" }) {
  return (
    <section
      className={`min-w-0 rounded-[11px] border border-[#ebe7df] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_8%)] ${className}`}
    >
      {children}
    </section>
  );
}

export default Card;
