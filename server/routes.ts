import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api, tarotInputSchema } from "@shared/routes";
import { z } from "zod";
import { getUncachableStripeClient } from "./stripeClient";
import { db } from "./db";
import { sql } from "drizzle-orm";

const TAROT_CARDS = [
  { name: "Le Bateleur", image: "magician", upright: "Nouveau depart, initiative, creativite et potentiel. Vous avez toutes les ressources en main.", reversed: "Manque de confiance, hesitation, potentiel non exploite. Il est temps d'oser." },
  { name: "La Papesse", image: "high_priestess", upright: "Intuition, sagesse interieure et patience. Ecoutez votre voix profonde.", reversed: "Secrets caches, deconnexion de soi. Prenez le temps de vous retrouver." },
  { name: "L'Imperatrice", image: "empress", upright: "Abondance, fertilite emotionnelle et epanouissement dans les liens. L'amour est present.", reversed: "Dependance affective, etouffement dans la relation. Retrouvez votre autonomie." },
  { name: "L'Empereur", image: "emperor", upright: "Stabilite, autorite bienveillante et structure. Vos bases relationnelles sont solides.", reversed: "Rigidite, controle excessif. Apprenez a lacher prise dans vos relations." },
  { name: "Le Pape", image: "hierophant", upright: "Guidance, transmission et valeurs partagees. Un mentor ou un guide peut vous eclairer.", reversed: "Remise en question des conventions. Trouvez votre propre chemin." },
  { name: "L'Amoureux", image: "lovers", upright: "Choix du coeur, union et harmonie. Une decision importante en matiere de relation se presente.", reversed: "Conflit interieur, indecision amoureuse. Clarifiez vos desirs profonds." },
  { name: "Le Chariot", image: "chariot", upright: "Determination, avancee et victoire sur les obstacles relationnels. Foncez avec confiance.", reversed: "Dispersion, manque de direction. Recentrez vos energies sur l'essentiel." },
  { name: "La Justice", image: "justice", upright: "Equilibre, equite et verite dans vos relations. La clarte s'installe.", reversed: "Desequilibre, injustice ressentie. Retrouvez l'harmonie par le dialogue." },
  { name: "L'Hermite", image: "hermit", upright: "Introspection, solitude choisie et sagesse. Prenez du recul pour mieux avancer.", reversed: "Isolement subi, repli sur soi. Reconnectez-vous a vos proches." },
  { name: "La Roue de Fortune", image: "wheel", upright: "Changement positif, cycle nouveau et opportunite. La chance tourne en votre faveur.", reversed: "Resistance au changement, stagnation. Acceptez les transformations necessaires." },
  { name: "La Force", image: "strength", upright: "Courage interieur, maitrise de soi et douceur. Votre force reside dans la bienveillance.", reversed: "Doute de soi, faiblesse passagere. Reconnectez-vous a votre puissance interieure." },
  { name: "Le Pendu", image: "hanged_man", upright: "Lacher-prise, nouveau regard et sacrifice constructif. Changez de perspective.", reversed: "Blocage, sacrifice inutile. Arretez de vous oublier pour les autres." },
  { name: "L'Arcane Sans Nom", image: "death", upright: "Transformation profonde, fin d'un cycle et renaissance. Un renouveau s'annonce.", reversed: "Resistance a la transformation. Ce qui doit finir doit finir pour renaître." },
  { name: "Temperance", image: "temperance", upright: "Equilibre, patience et harmonie. La moderation apporte la paix dans vos relations.", reversed: "Exces, impatience, desequilibre. Retrouvez la mesure et la serenite." },
  { name: "Le Diable", image: "devil", upright: "Passions, attachements et tentations. Prenez conscience de ce qui vous enchaine.", reversed: "Liberation, prise de conscience. Vous vous liberez de schemas toxiques." },
  { name: "La Maison Dieu", image: "tower", upright: "Bouleversement, revelation et reconstruction. Ce choc est necessaire pour avancer.", reversed: "Peur du changement, crise evitee de justesse. Anticipez les transformations." },
  { name: "L'Etoile", image: "star", upright: "Espoir, inspiration et serenite. Un avenir lumineux se dessine pour vos relations.", reversed: "Decouragement passager, perte de foi. Gardez confiance, la lumiere revient." },
  { name: "La Lune", image: "moon", upright: "Emotions profondes, intuition et monde interieur. Explorez vos sentiments caches.", reversed: "Confusion, illusions et peurs. Distinguez le vrai du faux dans vos relations." },
  { name: "Le Soleil", image: "sun", upright: "Joie, reussite et bonheur partage. Vos relations s'illuminent et s'epanouissent.", reversed: "Joie masquee, optimisme excessif. Restez ancre(e) dans la realite." },
  { name: "Le Jugement", image: "judgement", upright: "Renouveau, appel interieur et pardon. Un nouveau chapitre relationnel s'ouvre.", reversed: "Difficulte a pardonner, regrets. Liberez-vous du poids du passe." },
  { name: "Le Monde", image: "world", upright: "Accomplissement, plenitude et aboutissement. Vos efforts relationnels portent leurs fruits.", reversed: "Inachevement, objectif non atteint. Perseverez, vous y etes presque." },
  { name: "Le Mat", image: "fool", upright: "Liberte, aventure et nouveau depart sans attache. Lancez-vous avec confiance.", reversed: "Imprudence, manque de reflexion. Mesurez les consequences avant d'agir." },
];

function drawThreeCards() {
  const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3);
  return selected.map(card => {
    const reversed = Math.random() < 0.3;
    return {
      name: card.name + (reversed ? " (Inversee)" : ""),
      image: card.image,
      meaning: reversed ? card.reversed : card.upright,
      reversed,
    };
  });
}

function generateInterpretation(question: string, cards: { name: string; meaning: string; reversed: boolean }[]) {
  const positions = ["Le Passe / La Situation", "Le Present / Le Defi", "L'Avenir / Le Conseil"];
  let interpretation = `Votre question : "${question}"\n\n`;
  
  cards.forEach((card, i) => {
    interpretation += `${positions[i]} — ${card.name}\n${card.meaning}\n\n`;
  });
  
  interpretation += "Synthese : ";
  
  const reversedCount = cards.filter(c => c.reversed).length;
  if (reversedCount === 0) {
    interpretation += "Les trois cartes sont a l'endroit, ce qui indique une energie globalement positive et fluide. Votre situation evolue dans le bon sens. Continuez sur cette lancee et restez a l'ecoute de votre intuition pour nourrir vos relations.";
  } else if (reversedCount === 1) {
    interpretation += "Une carte inversee signale un point d'attention dans votre parcours. Prenez le temps d'explorer ce blocage specifique — il contient une cle importante pour l'evolution de vos relations. Le reste du tirage est encourageant.";
  } else if (reversedCount === 2) {
    interpretation += "Deux cartes inversees suggerent des tensions ou des resistances a travailler. C'est une invitation a l'introspection et au dialogue. Des ajustements dans votre maniere d'interagir avec vos proches sont necessaires pour retrouver l'harmonie.";
  } else {
    interpretation += "Les trois cartes inversees revelent une periode de profonde remise en question. C'est un moment charniere qui demande du courage et de l'honnetete envers vous-meme. Un accompagnement personnalise pourrait vous aider a traverser cette phase de transformation.";
  }
  
  return interpretation;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Services
  app.get(api.services.list.path, async (_req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get(api.services.get.path, async (req, res) => {
    const id = Number(req.params.id);
    const service = await storage.getService(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(service);
  });

  // Testimonials
  app.get(api.testimonials.list.path, async (_req, res) => {
    const testimonials = await storage.getTestimonials();
    res.json(testimonials);
  });

  // Inquiries
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      await storage.createInquiry(input);
      res.status(201).json({ success: true, message: "Inquiry received" });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Tarot
  app.post(api.tarot.draw.path, async (req, res) => {
    try {
      const input = tarotInputSchema.parse(req.body);
      const count = await storage.getTarotReadingCountByEmail(input.email);
      
      if (count >= 3) {
        return res.status(429).json({
          message: "Vous avez atteint la limite de 3 tirages gratuits. Reservez une consultation privee pour aller plus loin.",
        });
      }
      
      const cards = drawThreeCards();
      const interpretation = generateInterpretation(input.question, cards);
      
      await storage.createTarotReading({
        email: input.email,
        question: input.question,
        cards: cards.map(c => c.name),
        interpretation,
      });
      
      const newCount = count + 1;
      
      res.json({
        cards,
        interpretation,
        readingCount: newCount,
        showConsultationLink: newCount >= 3,
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get("/api/tarot/count/:email", async (req, res) => {
    const email = decodeURIComponent(req.params.email);
    const count = await storage.getTarotReadingCountByEmail(email);
    res.json({ count });
  });

  // Stripe: list products with prices
  app.get("/api/stripe/products", async (_req, res) => {
    try {
      const result = await db.execute(sql`
        SELECT 
          p.id as product_id,
          p.name as product_name,
          p.description as product_description,
          p.active as product_active,
          p.metadata as product_metadata,
          pr.id as price_id,
          pr.unit_amount,
          pr.currency,
          pr.recurring,
          pr.active as price_active
        FROM stripe.products p
        LEFT JOIN stripe.prices pr ON pr.product = p.id AND pr.active = true
        WHERE p.active = true
        ORDER BY p.id, pr.unit_amount
      `);

      const productsMap = new Map();
      for (const row of result.rows as any[]) {
        if (!productsMap.has(row.product_id)) {
          productsMap.set(row.product_id, {
            id: row.product_id,
            name: row.product_name,
            description: row.product_description,
            metadata: row.product_metadata,
            prices: []
          });
        }
        if (row.price_id) {
          productsMap.get(row.product_id).prices.push({
            id: row.price_id,
            unit_amount: row.unit_amount,
            currency: row.currency,
            recurring: row.recurring,
          });
        }
      }

      res.json({ data: Array.from(productsMap.values()) });
    } catch (error) {
      console.error('Error listing Stripe products:', error);
      res.json({ data: [] });
    }
  });

  // Stripe: create checkout session for one-time payment
  app.post("/api/stripe/checkout", async (req, res) => {
    try {
      const { priceId } = req.body;
      if (!priceId) {
        return res.status(400).json({ error: "priceId is required" });
      }

      const stripe = await getUncachableStripeClient();
      const baseUrl = `${req.protocol}://${req.get('host')}`;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{ price: priceId, quantity: 1 }],
        mode: 'payment',
        success_url: `${baseUrl}/contact?success=true`,
        cancel_url: `${baseUrl}/services?cancelled=true`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      console.error('Checkout error:', error.message);
      res.status(500).json({ error: 'Failed to create checkout session' });
    }
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      title: "Coaching Conjugal par la Numerologie",
      description: "Un accompagnement personnalise pour les couples. Grace a la numerologie humaniste, nous analysons vos chemins de vie respectifs, vos compatibilites et vos zones de friction pour construire une relation plus harmonieuse et epanouissante.",
      price: "120\u20ac",
      duration: "90 min",
      category: "coaching",
      imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80"
    });
    
    await storage.createService({
      title: "Coaching Familial Numerologique",
      description: "Explorez les dynamiques de votre famille a travers la lecture des nombres de chaque membre. Comprenez les roles, les tensions et les forces de votre cellule familiale pour favoriser une communication plus fluide et des liens plus forts.",
      price: "140\u20ac",
      duration: "2h",
      category: "coaching",
      imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80"
    });

    await storage.createService({
      title: "Theme Numerologique Complet",
      description: "Decouvrez votre chemin de vie, votre annee personnelle, vos defis et vos potentiels caches. La numerologie humaniste, avec sa dimension psychologique, revele vos mecanismes profonds et vous donne les cles pour mieux vous comprendre.",
      price: "100\u20ac",
      duration: "75 min",
      category: "numerology",
      imageUrl: "https://images.unsplash.com/photo-1515511856132-758f69165150?auto=format&fit=crop&q=80"
    });

    await storage.createService({
      title: "Compatibilite de Couple",
      description: "Analysez la compatibilite numerologique de votre couple. Comprenez comment vos nombres interagissent, ou se trouvent vos forces communes et quels sont les points de vigilance pour une relation durable.",
      price: "110\u20ac",
      duration: "60 min",
      category: "numerology",
      imageUrl: "https://images.unsplash.com/photo-1620215984620-8c2900976269?auto=format&fit=crop&q=80"
    });

    await storage.createService({
      title: "Tirage de Tarot",
      description: "Si vous le souhaitez, en complement de la numerologie, je propose un tirage de tarot pour eclairer une situation specifique, une question ou un choix important. Un outil intuitif au service de votre reflexion.",
      price: "70\u20ac",
      duration: "45 min",
      category: "cartomancy",
      imageUrl: "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80"
    });

    await storage.createService({
      title: "Suivi Personnalise (3 seances)",
      description: "Un accompagnement sur la duree pour travailler en profondeur vos problematiques relationnelles. Trois seances de numerologie humaniste avec un suivi entre chaque rendez-vous pour ancrer les prises de conscience.",
      price: "300\u20ac",
      duration: "3 x 75 min",
      category: "coaching",
      imageUrl: "https://images.unsplash.com/photo-1505535162959-9bbcb4ab22d6?auto=format&fit=crop&q=80"
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      name: "Sophie et Marc L.",
      content: "Philippe a su mettre des mots sur ce que nous ressentions sans pouvoir l'exprimer. La lecture de nos chemins de vie respectifs nous a permis de comprendre pourquoi nous bloquions sur certains sujets. Depuis, notre communication a completement change.",
      rating: 5,
      role: "Coaching Conjugal"
    });

    await storage.createTestimonial({
      name: "Catherine D.",
      content: "J'etais sceptique sur la numerologie, mais l'approche de Philippe est tellement ancree dans la psychologie que c'est devenu un veritable outil de comprehension de ma famille. Les dynamiques entre mes enfants et moi sont bien plus claires maintenant.",
      rating: 5,
      role: "Coaching Familial"
    });

    await storage.createTestimonial({
      name: "Laurent et Nathalie B.",
      content: "Nous etions au bord de la separation. Le theme numerologique de couple que Philippe a realise nous a ouvert les yeux sur nos modes de fonctionnement complementaires. Un grand merci pour cette approche bienveillante et eclairante.",
      rating: 5,
      role: "Compatibilite de Couple"
    });
  }
}
