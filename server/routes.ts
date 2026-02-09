import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { services } from "@shared/schema";
import { eq } from "drizzle-orm";
import { api, tarotInputSchema } from "@shared/routes";
import { z } from "zod";
import { sendBookingNotification } from "./email";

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

  app.get("/api/availability", async (req, res) => {
    try {
      const dateStr = req.query.date as string;
      const serviceIdStr = req.query.serviceId as string;
      if (!dateStr || !serviceIdStr) {
        return res.status(400).json({ message: "Les parametres date et serviceId sont requis" });
      }

      const serviceId = Number(serviceIdStr);
      const service = await storage.getService(serviceId);
      if (!service) {
        return res.status(404).json({ message: "Service introuvable" });
      }

      const requestedDate = new Date(dateStr + "T00:00:00");
      const dayOfWeek = requestedDate.getDay();

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (requestedDate < today) {
        return res.json({ slots: [] });
      }

      const rules = await storage.getAvailabilityRules();
      const dayRules = rules.filter(r => r.dayOfWeek === dayOfWeek);

      if (dayRules.length === 0) {
        return res.json({ slots: [] });
      }

      const serviceDurationMinutes = parseDurationToMinutes(service.duration);

      const existingBookings = await storage.getBookingsByDate(dateStr);

      const slots: { startTime: string; endTime: string }[] = [];

      for (const rule of dayRules) {
        const [startH, startM] = rule.startTime.split(":").map(Number);
        const [endH, endM] = rule.endTime.split(":").map(Number);
        const ruleStartMinutes = startH * 60 + startM;
        const ruleEndMinutes = endH * 60 + endM;

        let cursor = ruleStartMinutes;
        while (cursor + serviceDurationMinutes <= ruleEndMinutes) {
          const slotStart = `${String(Math.floor(cursor / 60)).padStart(2, "0")}:${String(cursor % 60).padStart(2, "0")}`;
          const slotEnd = `${String(Math.floor((cursor + serviceDurationMinutes) / 60)).padStart(2, "0")}:${String((cursor + serviceDurationMinutes) % 60).padStart(2, "0")}`;

          const isBooked = existingBookings.some(b => {
            const bStart = timeToMinutes(b.startTime);
            const bEnd = timeToMinutes(b.endTime);
            return cursor < bEnd && cursor + serviceDurationMinutes > bStart;
          });

          if (!isBooked) {
            slots.push({ startTime: slotStart, endTime: slotEnd });
          }

          cursor += rule.slotDurationMinutes;
        }
      }

      res.json({ slots, service: { id: service.id, title: service.title, price: service.price, duration: service.duration } });
    } catch (err) {
      console.error("Error fetching availability:", err);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const { serviceId, clientName, clientEmail, bookingDate, startTime, endTime } = req.body;

      if (!serviceId || !clientName || !clientEmail || !bookingDate || !startTime || !endTime) {
        return res.status(400).json({ message: "Tous les champs sont requis" });
      }

      const service = await storage.getService(Number(serviceId));
      if (!service) {
        return res.status(404).json({ message: "Service introuvable" });
      }

      const existingBookings = await storage.getBookingsByDate(bookingDate);
      const newStart = timeToMinutes(startTime);
      const newEnd = timeToMinutes(endTime);
      const conflict = existingBookings.some(b => {
        const bStart = timeToMinutes(b.startTime);
        const bEnd = timeToMinutes(b.endTime);
        return newStart < bEnd && newEnd > bStart;
      });

      if (conflict) {
        return res.status(409).json({ message: "Ce creneau n'est plus disponible. Veuillez en choisir un autre." });
      }

      const booking = await storage.createBooking({
        serviceId: Number(serviceId),
        clientName,
        clientEmail,
        bookingDate,
        startTime,
        endTime,
      });

      sendBookingNotification({
        clientName,
        clientEmail,
        serviceName: service.title,
        servicePrice: service.price,
        bookingDate,
        startTime,
        endTime,
      }).catch(err => console.error("Email notification error:", err));

      res.status(201).json({
        booking,
        stripePaymentLink: service.stripePaymentLink,
      });
    } catch (err) {
      console.error("Error creating booking:", err);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  await seedDatabase();

  return httpServer;
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function parseDurationToMinutes(duration: string): number {
  const hourMatch = duration.match(/(\d+)\s*h/i);
  const minMatch = duration.match(/(\d+)\s*min/i);
  let total = 0;
  if (hourMatch) total += parseInt(hourMatch[1]) * 60;
  if (minMatch) total += parseInt(minMatch[1]);
  if (total === 0) {
    const numOnly = duration.match(/(\d+)/);
    total = numOnly ? parseInt(numOnly[1]) : 60;
  }
  return total;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      title: "Coaching Conjugal",
      description: "Un accompagnement personnalise pour les couples. Grace a la numerologie humaniste, nous analysons vos chemins de vie respectifs, vos compatibilites et vos zones de friction pour construire une relation plus harmonieuse et epanouissante.",
      price: "120 \u20ac",
      duration: "90 min",
      category: "coaching",
      imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80",
      stripePaymentLink: "https://buy.stripe.com/aFadR9bz27rfgKNdXves008",
    });

    await storage.createService({
      title: "Coaching Familial Numerologique",
      description: "Explorez les dynamiques de votre famille a travers la lecture des nombres de chaque membre. Comprenez les roles, les tensions et les forces de votre cellule familiale pour favoriser une communication plus fluide et des liens plus forts.",
      price: "140 \u20ac",
      duration: "2h",
      category: "coaching",
      imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80",
      stripePaymentLink: "https://buy.stripe.com/7sYcN5cD6fXLfGJ2eNes009",
    });

    await storage.createService({
      title: "Theme Numerologique Complet",
      description: "Decouvrez votre chemin de vie, votre annee personnelle, vos defis et vos potentiels caches. La numerologie humaniste, avec sa dimension psychologique, revele vos mecanismes profonds et vous donne les cles pour mieux vous comprendre.",
      price: "120 \u20ac",
      duration: "75 min",
      category: "numerology",
      imageUrl: "https://images.unsplash.com/photo-1515511856132-758f69165150?auto=format&fit=crop&q=80",
      stripePaymentLink: "https://buy.stripe.com/3cscO86FFfDEapG7sv",
    });

    await storage.createService({
      title: "Numerologie Personnalisee",
      description: "Un accompagnement sur mesure qui explore en profondeur votre profil numerologique. Chemin de vie, annee personnelle et cycles : tous les aspects sont analyses pour vous donner des cles concretes de comprehension et d'evolution.",
      price: "50 \u20ac",
      duration: "60 min",
      category: "numerology",
      imageUrl: "https://images.unsplash.com/photo-1620215984620-8c2900976269?auto=format&fit=crop&q=80",
      stripePaymentLink: "https://buy.stripe.com/6oEdSc1ll0IK0P628a",
    });

    await storage.createService({
      title: "Consultation Cartomancie 60 min",
      description: "Une consultation complete de cartomancie pour eclairer une situation specifique, une question ou un choix important. Un outil intuitif au service de votre reflexion et de votre cheminement personnel.",
      price: "50 \u20ac",
      duration: "60 min",
      category: "cartomancy",
      imageUrl: "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80",
      stripePaymentLink: "https://buy.stripe.com/00g3dy1llbnoeFW3cd",
    });

    await storage.createService({
      title: "Consultation Cartomancie 30 min",
      description: "Une consultation express de cartomancie pour une question precise. Ideal pour un eclairage rapide sur une situation ou un choix a faire.",
      price: "30 \u20ac",
      duration: "30 min",
      category: "cartomancy",
      imageUrl: "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80",
      stripePaymentLink: "https://buy.stripe.com/8wM4hCe871MO9lC000",
    });
  } else {
    const priceCorrections: Record<string, string> = {
      "Theme Numerologique Complet": "120 \u20ac",
      "Numerologie Personnalisee": "50 \u20ac",
      "Consultation Cartomancie 60 min": "50 \u20ac",
      "Consultation Cartomancie 30 min": "30 \u20ac",
    };
    for (const service of existingServices) {
      const correctPrice = priceCorrections[service.title];
      if (correctPrice && service.price !== correctPrice) {
        await db.update(services).set({ price: correctPrice }).where(eq(services.id, service.id));
        console.log(`Price corrected: ${service.title} ${service.price} -> ${correctPrice}`);
      }
    }
  }

  const existingRules = await storage.getAvailabilityRules();
  if (existingRules.length === 0) {
    const defaultSchedule = [
      { dayOfWeek: 1, startTime: "09:00", endTime: "12:00", slotDurationMinutes: 60 },
      { dayOfWeek: 1, startTime: "14:00", endTime: "18:00", slotDurationMinutes: 60 },
      { dayOfWeek: 2, startTime: "09:00", endTime: "12:00", slotDurationMinutes: 60 },
      { dayOfWeek: 2, startTime: "14:00", endTime: "18:00", slotDurationMinutes: 60 },
      { dayOfWeek: 3, startTime: "09:00", endTime: "12:00", slotDurationMinutes: 60 },
      { dayOfWeek: 3, startTime: "14:00", endTime: "18:00", slotDurationMinutes: 60 },
      { dayOfWeek: 4, startTime: "09:00", endTime: "12:00", slotDurationMinutes: 60 },
      { dayOfWeek: 4, startTime: "14:00", endTime: "18:00", slotDurationMinutes: 60 },
      { dayOfWeek: 5, startTime: "09:00", endTime: "12:00", slotDurationMinutes: 60 },
      { dayOfWeek: 5, startTime: "14:00", endTime: "18:00", slotDurationMinutes: 60 },
    ];
    for (const rule of defaultSchedule) {
      await storage.createAvailabilityRule(rule);
    }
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
