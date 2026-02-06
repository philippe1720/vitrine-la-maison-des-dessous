import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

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
