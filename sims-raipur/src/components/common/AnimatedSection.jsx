import { motion } from "framer-motion";

export default function AnimatedSection({ 
  children, 
  direction = "up", // 'up', 'down', 'left', 'right', 'none'
  delay = 0,        // एनिमेशन शुरू होने का वेट टाइम (सेकंड्स में)
  duration = 0.7,   // एनिमेशन की स्पीड
  className = ""    // अतिरिक्त टेलविंड क्लासेस जोड़ने के लिए
}) {
  
  // अलग-अलग डायरेक्शन्स के लिए 'initial' (शुरुआती) ऑफसेट्स
  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directionOffset[direction] 
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0 
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.215, 0.610, 0.355, 1.000], // प्रो-लेवल स्मूथ क्यूबिक-बेज़ियर कर्व
      }}
      viewport={{ 
        once: true,      // केवल एक बार एनिमेट होगा
        amount: 0.15     // जब सेक्शन 15% स्क्रीन पर आ जाएगा, तब ट्रिगर होगा
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}