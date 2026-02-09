import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Sparkles, Calendar } from "lucide-react";

const lifePathDefinitions: Record<number, string> = {
  1: "Le Leader — Vous êtes né(e) pour diriger, innover et ouvrir de nouvelles voies. Indépendant(e) et déterminé(e), vous avez le courage de suivre votre propre chemin. En couple, vous devez apprendre à partager le pouvoir et à écouter l'autre.",
  2: "Le Médiateur — Vous êtes fait(e) pour la coopération, la diplomatie et l'harmonie. Sensible et intuitif(ve), vous excellez dans les relations et la construction de ponts entre les personnes. Votre force réside dans l'écoute et la patience.",
  3: "Le Communicant — Vous portez la joie, la créativité et l'expression de soi. Votre nature enthousiaste inspire les autres. En relation, vous apportez légèreté et optimisme, mais devez veiller à ne pas fuir les sujets profonds.",
  4: "Le Bâtisseur — Vous incarnez la stabilité, l'ordre et le travail méthodique. Fiable et persévérant(e), vous construisez des fondations solides pour votre famille. Votre défi : accepter l'imprévu et lâcher prise sur le contrôle.",
  5: "L'Aventurier — Vous êtes animé(e) par la liberté, le changement et l'expérience. Curieux(se) et adaptable, vous avez besoin de mouvement. En couple, le défi est de concilier votre besoin d'indépendance avec l'engagement.",
  6: "Le Responsable — Vous êtes le pilier de la famille et des relations. Aimant(e), protecteur(trice) et dévoué(e), vous cherchez l'harmonie au foyer. Attention à ne pas vous oublier en voulant trop prendre soin des autres.",
  7: "Le Chercheur — Vous êtes guidé(e) par la réflexion, l'analyse et la quête de sens. Introspectif(ve) et spirituel(le), vous cherchez à comprendre les mystères de la vie. En relation, apprenez à ouvrir votre monde intérieur.",
  8: "Le Réalisateur — Vous êtes fait(e) pour le pouvoir, l'abondance et la réussite matérielle. Ambitieux(se) et stratégique, vous savez mener des projets à bien. En famille, équilibrez ambition professionnelle et présence affective.",
  9: "L'Humaniste — Vous portez la compassion, la générosité et l'idéal. Altruiste et sage, vous aspirez à un monde meilleur. En couple, apprenez à recevoir autant que vous donnez et à poser vos limites.",
  11: "Le Maître Inspirateur — Nombre Maître. Vous possédez une intuition exceptionnelle et une sensibilité élevée. Vous êtes fait(e) pour inspirer et élever les autres par votre vision. Votre défi est de gérer l'intensité émotionnelle dans vos relations.",
  22: "Le Maître Bâtisseur — Nombre Maître. Vous avez la capacité de concrétiser de grands projets et de transformer vos rêves en réalité. Votre vision est vaste. En famille, vous êtes un pilier, mais devez apprendre à déléguer.",
  33: "Le Maître Enseignant — Nombre Maître. Vous incarnez l'amour inconditionnel et le dévouement absolu. Votre mission est de guérir, enseigner et élever la conscience. Votre défi : ne pas porter le poids du monde sur vos épaules.",
};

const personalYearDefinitions: Record<number, string> = {
  1: "Année de Nouveaux Départs — C'est le moment d'initier de nouveaux projets, de prendre des décisions importantes et de poser les bases de votre avenir. En couple, c'est le temps du renouveau et des nouvelles résolutions à deux.",
  2: "Année de Patience et Coopération — Une période de gestation où les choses mûrissent doucement. Privilégiez l'écoute, la diplomatie et le travail d'équipe dans votre couple. Les résultats viendront avec le temps.",
  3: "Année d'Expression et Créativité — L'heure est à la communication, aux sorties et à la joie de vivre. Exprimez vos sentiments, partagez des moments légers en couple. Une année favorable aux projets créatifs communs.",
  4: "Année de Construction et Effort — Il faut bâtir, organiser, structurer. C'est le moment de consolider les bases de votre relation ou de votre famille. Travail, discipline et persévérance sont les mots clés.",
  5: "Année de Changement et Liberté — Attendez-vous à des bouleversements, des voyages ou des prises de conscience. En couple, c'est le moment de casser la routine et de retrouver la flamme. Restez flexible.",
  6: "Année de Responsabilité et Famille — Les questions de foyer, d'engagement et de responsabilité sont au centre. C'est une année idéale pour renforcer les liens familiaux, se marier ou fonder un foyer.",
  7: "Année de Réflexion et Introspection — Prenez du recul, analysez votre parcours et vos relations. C'est le moment de la spiritualité, de la méditation et de la compréhension profonde de soi et de l'autre.",
  8: "Année de Récolte et Abondance — Les efforts des années précédentes portent leurs fruits. C'est une période de réalisations concrètes. En couple, les projets matériels communs avancent. Gérez bien le pouvoir.",
  9: "Année de Bilan et Achèvement — Un cycle se termine. C'est le moment de faire le tri, de pardonner et de lâcher ce qui ne sert plus votre évolution. Préparez-vous à un nouveau cycle. En couple, la sincérité est essentielle.",
};

function reduceToSingleDigit(num: number): number {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    const digits = String(num).split("").map(Number);
    num = digits.reduce((a, b) => a + b, 0);
  }
  return num;
}

function calculateLifePathNumber(dateStr: string): number {
  const digits = dateStr.replace(/-/g, "").split("").map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);
  return reduceToSingleDigit(sum);
}

function calculatePersonalYear(dateStr: string): number {
  const [year, month, day] = dateStr.split("-").map(Number);
  const currentYear = new Date().getFullYear();
  const currentYearDigits = String(currentYear).split("").map(Number);
  const dayDigits = String(day).split("").map(Number);
  const monthDigits = String(month).split("").map(Number);
  const sum = [...dayDigits, ...monthDigits, ...currentYearDigits].reduce((a, b) => a + b, 0);
  return reduceToSingleDigit(sum);
}

export default function LifePathCalculator() {
  const [date, setDate] = useState("");
  const [lifePathResult, setLifePathResult] = useState<number | null>(null);
  const [personalYearResult, setPersonalYearResult] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    if (!date) return;
    const lifePath = calculateLifePathNumber(date);
    const personalYear = calculatePersonalYear(date);
    setLifePathResult(lifePath);
    setPersonalYearResult(personalYear);
    setShowResults(true);
  };

  return (
    <div className="bg-card border border-primary/20 rounded-2xl p-8 max-w-lg mx-auto shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      
      <div className="text-center mb-6">
        <h3 className="font-serif text-2xl font-bold mb-2 flex items-center justify-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          Calculateur Numérologique
        </h3>
        <p className="text-sm text-muted-foreground">
          Découvrez votre Chemin de Vie et votre Année Personnelle à partir de votre date de naissance.
        </p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
            Date de naissance
          </label>
          <input
            data-testid="input-birthdate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground"
          />
        </div>
        
        <button
          data-testid="button-calculate"
          onClick={handleCalculate}
          disabled={!date}
          className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Révéler mes nombres
        </button>
      </div>
      
      {showResults && lifePathResult !== null && personalYearResult !== null && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-6 pt-6 border-t border-white/10 space-y-8"
        >
          {/* Life Path Number */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <Calculator className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">Chemin de Vie</span>
            </div>
            <div data-testid="text-life-path-number" className="text-6xl font-serif font-bold text-primary mb-3 glow-text">
              {lifePathResult}
            </div>
            <p data-testid="text-life-path-definition" className="text-sm text-muted-foreground leading-relaxed text-left bg-white/5 rounded-xl p-4 border border-white/5">
              {lifePathDefinitions[lifePathResult] || "Ce nombre révèle votre parcours, vos talents et vos défis dans cette vie."}
            </p>
          </div>

          {/* Personal Year Number */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">Année Personnelle {new Date().getFullYear()}</span>
            </div>
            <div data-testid="text-personal-year-number" className="text-6xl font-serif font-bold text-primary mb-3 glow-text">
              {personalYearResult}
            </div>
            <p data-testid="text-personal-year-definition" className="text-sm text-muted-foreground leading-relaxed text-left bg-white/5 rounded-xl p-4 border border-white/5">
              {personalYearDefinitions[personalYearResult] || "Cette année personnelle influence vos énergies et vos opportunités pour l'année en cours."}
            </p>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-muted-foreground italic">
              Pour une analyse approfondie de vos nombres et de vos dynamiques relationnelles, n'hésitez pas à prendre rendez-vous.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
