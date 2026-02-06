import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Quote, Star, Heart, Moon } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      <div className="pt-32 pb-16 px-4 text-center">
        <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">La Mystique derriere le Voile</h1>
        <div className="w-24 h-1 bg-primary mx-auto" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80" 
                alt="Portrait" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex gap-2 mb-2 text-primary">
                  <Star className="fill-primary w-4 h-4" />
                  <Star className="fill-primary w-4 h-4" />
                  <Star className="fill-primary w-4 h-4" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Elena Starweaver</h3>
                <p className="text-primary/90 text-sm tracking-wider uppercase">Numerologue & Coach Intuitive</p>
              </div>
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-primary/30 rounded-tl-3xl" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-primary/30 rounded-br-3xl" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <h2 className="font-serif text-3xl text-foreground font-semibold">Mon Parcours vers les Etoiles</h2>
            <p>
              Depuis plus de 15 ans, j'emprunte le chemin du mystique, creant un pont entre la sagesse ancestrale et la vie moderne. Mon voyage a commence lorsque j'ai decouvert le jeu de tarot de ma grand-mere dans un vieux coffret de velours — au moment ou j'ai touche les cartes, j'ai ressenti un courant electrique de reconnaissance.
            </p>
            <p>
              Je crois que <span className="text-primary font-medium">nous ne sommes pas des accidents du hasard</span>, mais des ames intentionnelles avec un plan unique. A travers les mathematiques precises de la Numerologie et le langage archetypique du Tarot, je vous aide a lire ce plan.
            </p>
            <p>
              Mon approche est bienveillante mais directe. Je ne predis pas simplement l'avenir ; je vous donne les moyens de le creer. En comprenant les courants cosmiques qui influencent votre vie, vous pouvez cesser de nager a contre-courant et commencer a suivre le flux de votre destinee.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                <Heart className="w-8 h-8 text-primary mb-3" />
                <h4 className="font-serif font-bold text-foreground mb-1">Bienveillante</h4>
                <p className="text-sm">Une guidance delivree avec empathie et comprehension.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                <Moon className="w-8 h-8 text-primary mb-3" />
                <h4 className="font-serif font-bold text-foreground mb-1">Intuitive</h4>
                <p className="text-sm">Des eclairages profonds qui vont au-dela de la surface.</p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Philosophy */}
        <div className="bg-card/30 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden border border-white/5">
          <Quote className="absolute top-10 left-10 text-primary/10 w-24 h-24" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">Ma Philosophie</h2>
            <p className="text-xl md:text-2xl font-serif italic text-muted-foreground leading-relaxed">
              "Les etoiles peuvent nous impulser, mais elles ne nous contraignent pas. La conscience est la cle qui transforme le destin en destinee."
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
