import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Sparkles, Calendar } from "lucide-react";

const lifePathDefinitions: Record<number, string> = {
  1: "Le Leader — Vous etes ne(e) pour diriger, innover et ouvrir de nouvelles voies. Independant(e) et determine(e), vous avez le courage de suivre votre propre chemin. En couple, vous devez apprendre a partager le pouvoir et a ecouter l'autre.",
  2: "Le Mediateur — Vous etes fait(e) pour la cooperation, la diplomatie et l'harmonie. Sensible et intuitif(ve), vous excellez dans les relations et la construction de ponts entre les personnes. Votre force reside dans l'ecoute et la patience.",
  3: "Le Communicant — Vous portez la joie, la creativite et l'expression de soi. Votre nature enthousiaste inspire les autres. En relation, vous apportez legerete et optimisme, mais devez veiller a ne pas fuir les sujets profonds.",
  4: "Le Batisseur — Vous incarnez la stabilite, l'ordre et le travail methodique. Fiable et perseverant(e), vous construisez des fondations solides pour votre famille. Votre defi : accepter l'imprevu et lacher prise sur le controle.",
  5: "L'Aventurier — Vous etes anime(e) par la liberte, le changement et l'experience. Curieux(se) et adaptable, vous avez besoin de mouvement. En couple, le defi est de concilier votre besoin d'independance avec l'engagement.",
  6: "Le Responsable — Vous etes le pilier de la famille et des relations. Aimant(e), protecteur(trice) et devoue(e), vous cherchez l'harmonie au foyer. Attention a ne pas vous oublier en voulant trop prendre soin des autres.",
  7: "Le Chercheur — Vous etes guide(e) par la reflexion, l'analyse et la quete de sens. Introspectif(ve) et spirituel(le), vous cherchez a comprendre les mysteres de la vie. En relation, apprenez a ouvrir votre monde interieur.",
  8: "Le Realisateur — Vous etes fait(e) pour le pouvoir, l'abondance et la reussite materielle. Ambitieux(se) et strategique, vous savez mener des projets a bien. En famille, equilibrez ambition professionnelle et presence affective.",
  9: "L'Humaniste — Vous portez la compassion, la generosite et l'ideal. Altruiste et sage, vous aspirez a un monde meilleur. En couple, apprenez a recevoir autant que vous donnez et a poser vos limites.",
  11: "Le Maitre Inspirateur — Nombre Maitre. Vous possedez une intuition exceptionnelle et une sensibilite elevee. Vous etes fait(e) pour inspirer et elever les autres par votre vision. Votre defi est de gerer l'intensite emotionnelle dans vos relations.",
  22: "Le Maitre Batisseur — Nombre Maitre. Vous avez la capacite de concretiser de grands projets et de transformer vos reves en realite. Votre vision est vaste. En famille, vous etes un pilier, mais devez apprendre a deleguer.",
  33: "Le Maitre Enseignant — Nombre Maitre. Vous incarnez l'amour inconditionnel et le devouement absolu. Votre mission est de guerir, enseigner et elever la conscience. Votre defi : ne pas porter le poids du monde sur vos epaules.",
};

const personalYearDefinitions: Record<number, string> = {
  1: "Annee de Nouveaux Departs — C'est le moment d'initier de nouveaux projets, de prendre des decisions importantes et de poser les bases de votre avenir. En couple, c'est le temps du renouveau et des nouvelles resolutions a deux.",
  2: "Annee de Patience et Cooperation — Une periode de gestation ou les choses murissent doucement. Privilegiez l'ecoute, la diplomatie et le travail d'equipe dans votre couple. Les resultats viendront avec le temps.",
  3: "Annee d'Expression et Creativite — L'heure est a la communication, aux sorties et a la joie de vivre. Exprimez vos sentiments, partagez des moments legers en couple. Une annee favorable aux projets creatifs communs.",
  4: "Annee de Construction et Effort — Il faut batir, organiser, structurer. C'est le moment de consolider les bases de votre relation ou de votre famille. Travail, discipline et perseverance sont les mots cles.",
  5: "Annee de Changement et Liberte — Attendez-vous a des bouleversements, des voyages ou des prises de conscience. En couple, c'est le moment de casser la routine et de retrouver la flamme. Restez flexible.",
  6: "Annee de Responsabilite et Famille — Les questions de foyer, d'engagement et de responsabilite sont au centre. C'est une annee ideale pour renforcer les liens familiaux, se marier ou fonder un foyer.",
  7: "Annee de Reflexion et Introspection — Prenez du recul, analysez votre parcours et vos relations. C'est le moment de la spiritualite, de la meditation et de la comprehension profonde de soi et de l'autre.",
  8: "Annee de Recolte et Abondance — Les efforts des annees precedentes portent leurs fruits. C'est une periode de realisations concretes. En couple, les projets materiels communs avancent. Gerez bien le pouvoir.",
  9: "Annee de Bilan et Achevement — Un cycle se termine. C'est le moment de faire le tri, de pardonner et de lacher ce qui ne sert plus votre evolution. Preparez-vous a un nouveau cycle. En couple, la sincerite est essentielle.",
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
          Calculateur Numerologique
        </h3>
        <p className="text-sm text-muted-foreground">
          Decouvrez votre Chemin de Vie et votre Annee Personnelle a partir de votre date de naissance.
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
          Reveler mes nombres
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
              {lifePathDefinitions[lifePathResult] || "Ce nombre revele votre parcours, vos talents et vos defis dans cette vie."}
            </p>
          </div>

          {/* Personal Year Number */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">Annee Personnelle {new Date().getFullYear()}</span>
            </div>
            <div data-testid="text-personal-year-number" className="text-6xl font-serif font-bold text-primary mb-3 glow-text">
              {personalYearResult}
            </div>
            <p data-testid="text-personal-year-definition" className="text-sm text-muted-foreground leading-relaxed text-left bg-white/5 rounded-xl p-4 border border-white/5">
              {personalYearDefinitions[personalYearResult] || "Cette annee personnelle influence vos energies et vos opportunites pour l'annee en cours."}
            </p>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-muted-foreground italic">
              Pour une analyse approfondie de vos nombres et de vos dynamiques relationnelles, n'hesitez pas a prendre rendez-vous.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
