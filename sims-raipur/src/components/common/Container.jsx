export default function Container({ 
  children, 
  className = "", 
  clean = false // अगर किसी सेक्शन में साइड पैडिंग बिल्कुल नहीं चाहिए, तो इसे true कर सकते हैं
}) {
  return (
    <div
      className={`
        mx-auto 
        max-w-7xl 
        ${clean ? "px-0" : "px-4 sm:px-6 lg:px-8"} 
        ${className}
      `}
    >
      {children}
    </div>
  );
}