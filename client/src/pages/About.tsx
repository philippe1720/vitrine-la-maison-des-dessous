import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Quote, Star, Heart, Moon } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      <div className="pt-32 pb-16 px-4 text-center">
        <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">The Mystic Behind the Veil</h1>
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
              {/* Unsplash portrait of a spiritual woman */}
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80" 
                alt="Profile Portrait" 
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
                <p className="text-primary/90 text-sm tracking-wider uppercase">Master Numerologist & Intuitive Coach</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-primary/30 rounded-tl-3xl" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-primary/30 rounded-br-3xl" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <h2 className="font-serif text-3xl text-foreground font-semibold">My Journey to the Stars</h2>
            <p>
              For over 15 years, I have walked the path of the mystic, bridging the gap between ancient wisdom and modern life. My journey began when I discovered my grandmother's tarot deck in an old velvet chest—the moment I touched the cards, I felt an electric current of recognition.
            </p>
            <p>
              I believe that <span className="text-primary font-medium">we are not random accidents</span>, but intentional souls with a unique blueprint. Through the precise mathematics of Numerology and the archetypal language of Tarot, I help you read that blueprint.
            </p>
            <p>
              My approach is compassionate but direct. I don't just predict the future; I empower you to create it. By understanding the cosmic currents influencing your life, you can stop swimming upstream and start flowing with your destiny.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                <Heart className="w-8 h-8 text-primary mb-3" />
                <h4 className="font-serif font-bold text-foreground mb-1">Compassionate</h4>
                <p className="text-sm">Guidance delivered with empathy and understanding.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                <Moon className="w-8 h-8 text-primary mb-3" />
                <h4 className="font-serif font-bold text-foreground mb-1">Intuitive</h4>
                <p className="text-sm">Deep insights that go beyond the surface level.</p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Philosophy */}
        <div className="bg-card/30 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden border border-white/5">
          <Quote className="absolute top-10 left-10 text-primary/10 w-24 h-24" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">My Philosophy</h2>
            <p className="text-xl md:text-2xl font-serif italic text-muted-foreground leading-relaxed">
              "The stars may impel, but they do not compel. Awareness is the key that turns fate into destiny."
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
