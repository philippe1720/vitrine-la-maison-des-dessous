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
      title: "Lecture Complète du Thème Numérologique",
      description: "Découvrez votre chemin de vie, vos défis et vos potentiels cachés à travers une analyse complète de votre date de naissance et de vos prénoms. Une séance approfondie pour éclairer votre destinée.",
      price: "120€",
      duration: "90 min",
      category: "numerology",
      imageUrl: "https://images.unsplash.com/photo-1515511856132-758f69165150?auto=format&fit=crop&q=80"
    });
    
    await storage.createService({
      title: "Tirage Tarot Guidance",
      description: "Une séance de cartomancie pour répondre à vos questions du moment. Que ce soit pour l'amour, le travail ou un choix difficile, les cartes vous guideront vers la clarté.",
      price: "80€",
      duration: "60 min",
      category: "cartomancy",
      imageUrl: "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80"
    });

    await storage.createService({
      title: "Coaching Spirituel Mensuel",
      description: "Un accompagnement personnalisé sur un mois pour travailler sur vos blocages et aligner vos actions avec votre mission d'âme. Inclut 2 séances et un suivi.",
      price: "250€",
      duration: "1 mois",
      category: "coaching",
      imageUrl: "https://images.unsplash.com/photo-1505535162959-9bbcb4ab22d6?auto=format&fit=crop&q=80"
    });

    await storage.createService({
      title: "Numérologie de Couple",
      description: "Analysez la compatibilité de vos chemins de vie. Comprenez les forces de votre relation et les défis à surmonter ensemble.",
      price: "150€",
      duration: "90 min",
      category: "numerology",
      imageUrl: "https://images.unsplash.com/photo-1620215984620-8c2900976269?auto=format&fit=crop&q=80"
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      name: "Sophie L.",
      content: "La lecture de mon thème a été une révélation. J'ai enfin compris pourquoi je répétais certains schémas. Merci pour cette bienveillance !",
      rating: 5,
      role: "Cliente Numérologie"
    });

    await storage.createTestimonial({
      name: "Marc D.",
      content: "J'étais sceptique, mais le tirage a mis le doigt exactement sur ma situation professionnelle actuelle. Les conseils m'ont beaucoup aidé.",
      rating: 5,
      role: "Client Cartomancie"
    });

    await storage.createTestimonial({
      name: "Julie A.",
      content: "Une approche douce et très professionnelle. Je me sens beaucoup plus sereine face à l'avenir après notre séance.",
      rating: 4,
      role: "Cliente Coaching"
    });
  }
}
