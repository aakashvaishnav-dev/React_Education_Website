export default function Button({
  children,
  variant = "primary",
  size = "md", // 'sm', 'md', 'lg'
  className = "",
  disabled = false,
  ...props
}) {
  
  // Base Classes: एलाइनमेंट, कीबोर्ड फोकस रिंग और ट्रांजिशन को फिक्स किया गया है
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-tight transition-all duration-200 rounded-xl outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

  // बटन के साइज वेरिएंट्स (Size Matrix)
  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-5 py-2.5 text-xs sm:text-sm",
    lg: "px-6 py-3 text-sm sm:text-base"
  };

  // थीम के रंग वेरिएंट्स (Color System Mapping)
  const variantStyles = {
    primary:
      "bg-blue-900 text-white hover:bg-blue-950 focus:ring-blue-900 shadow-sm shadow-blue-900/10",

    secondary:
      "bg-amber-500 text-white hover:bg-amber-600 focus:ring-amber-500 shadow-sm shadow-amber-500/10",

    outline:
      "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 focus:ring-slate-400",
      
    ghost:
      "text-slate-600 hover:bg-slate-50 focus:ring-slate-200"
  };

  return (
    <button
      disabled={disabled}
      className={`
        ${baseStyles} 
        ${sizeStyles[size]} 
        ${variantStyles[variant]} 
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}