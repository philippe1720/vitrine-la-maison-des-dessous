import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Sparkles } from "lucide-react";

export default function LifePathCalculator() {
  const [date, setDate] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculateLifePath = () => {
    if (!date) return;
    
    // Remove dashes and split into digits
    const digits = date.replace(/-/g, "").split("").map(Number);
    
    // Sum all digits
    let sum = digits.reduce((a, b) => a + b, 0);
    
    // Reduce to single digit (unless 11, 22, 33 - master numbers)
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
      const sumDigits = String(sum).split("").map(Number);
      sum = sumDigits.reduce((a, b) => a + b, 0);
    }
    
    setResult(sum);
  };

  return (
    <div className="bg-card border border-primary/20 rounded-2xl p-8 max-w-lg mx-auto shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      
      <div className="text-center mb-6">
        <h3 className="font-serif text-2xl font-bold mb-2 flex items-center justify-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          Life Path Calculator
        </h3>
        <p className="text-sm text-muted-foreground">
          Discover your numerological essence based on your birth date.
        </p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
            Date of Birth
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
          />
        </div>
        
        <button
          onClick={calculateLifePath}
          disabled={!date}
          className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Reveal My Number
        </button>
      </div>
      
      {result !== null && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-6 pt-6 border-t border-white/10 text-center"
        >
          <span className="text-sm text-muted-foreground uppercase tracking-widest">Your Life Path Number</span>
          <div className="text-6xl font-serif font-bold text-primary mt-2 mb-2 glow-text">
            {result}
          </div>
          <p className="text-sm text-muted-foreground">
            {result === 11 || result === 22 || result === 33 
              ? "A Master Number! You possess great potential for spiritual growth."
              : "This number reveals your journey, talents, and challenges in this lifetime."}
          </p>
        </motion.div>
      )}
    </div>
  );
}
