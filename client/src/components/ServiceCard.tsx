import { Link } from "wouter";
import { Service } from "@shared/schema";
import { motion } from "framer-motion";
import { Sparkles, CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";

const categoryLabels: Record<string, string> = {
  numerology: "Numerologie",
  cartomancy: "Cartomancie",
  coaching: "Coaching",
};

interface StripeProduct {
  id: string;
  name: string;
  description: string;
  metadata: any;
  prices: { id: string; unit_amount: number; currency: string; recurring: any }[];
}

interface ServiceCardProps {
  service: Service;
  index: number;
  stripeProducts?: StripeProduct[];
}

export default function ServiceCard({ service, index, stripeProducts }: ServiceCardProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const matchedProduct = stripeProducts?.find(p => 
    p.name.toLowerCase().trim() === service.title.toLowerCase().trim()
  );

  const handleCheckout = async (priceId: string) => {
    setIsCheckingOut(true);
    try {
      const res = await apiRequest("POST", "/api/stripe/checkout", { priceId });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-colors duration-300"
      data-testid={`card-service-${service.id}`}
    >
      <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60 z-10" />
        <img 
          src={service.imageUrl} 
          alt={service.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary border border-primary/20 uppercase tracking-wider">
          {categoryLabels[service.category] || service.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow relative z-20">
        <h3 className="font-serif text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        
        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
          {service.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/5 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Duree</span>
            <span className="text-sm font-medium text-foreground">{service.duration}</span>
          </div>
          
          <div className="flex flex-col text-right">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Tarif</span>
            <span className="text-lg font-serif font-bold text-primary">{service.price}</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 mt-6">
          {matchedProduct && matchedProduct.prices.length > 0 && (
            <Button
              data-testid={`button-pay-${service.id}`}
              onClick={() => handleCheckout(matchedProduct.prices[0].id)}
              disabled={isCheckingOut}
              className="w-full"
            >
              {isCheckingOut ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4" />
              )}
              {isCheckingOut ? "Redirection..." : "Payer en ligne"}
            </Button>
          )}
          
          <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
            <button
              data-testid={`button-reserve-${service.id}`}
              className="w-full py-3 rounded-lg bg-white/5 hover:bg-primary hover:text-primary-foreground text-foreground border border-white/10 hover:border-primary transition-all duration-300 flex items-center justify-center gap-2 font-medium"
            >
              <Sparkles className="w-4 h-4" />
              Reserver par email
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
