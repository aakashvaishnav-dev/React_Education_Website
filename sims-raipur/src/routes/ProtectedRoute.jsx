import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation(); // 2026 UX Detail: यूज़र की मौजूदा लोकेशन ट्रैक करने के लिए

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Cleanup subscription to avoid memory leaks
    return () => unsubscribe();
  }, []);

  // 1. Premium Loading View (2026 UI Standard)
  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-50 gap-4">
        {/* एक सुंदर, स्मूथ स्पिनर */}
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 animate-pulse">
          Verifying Session...
        </p>
      </div>
    );
  }

  // 2. Redirect with Memory State
  if (!user) {
    // 'state={{ from: location }}' की मदद से हम उस यूआरएल को स्टोर कर लेते हैं जहाँ यूजर जाना चाहता था
    return <Navigate to="/admin" state={{ from: location }} replace />;
  }

  return children;
}