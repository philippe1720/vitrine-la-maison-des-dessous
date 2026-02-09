import { useEffect } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function CGV() {
  useEffect(() => {
    document.title = "Conditions Generales de Vente | Les Portes du Temps 888";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Conditions Generales de Vente de Les Portes du Temps 888 — Philippe Niard, coaching conjugal et familial par la numerologie humaniste.");
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = "Conditions Generales de Vente de Les Portes du Temps 888 — Philippe Niard, coaching conjugal et familial par la numerologie humaniste.";
      document.head.appendChild(meta);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement("meta");
    ogTitle.setAttribute("property", "og:title");
    ogTitle.setAttribute("content", "CGV | Les Portes du Temps 888");
    if (!ogTitle.parentNode) document.head.appendChild(ogTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]') || document.createElement("meta");
    ogDesc.setAttribute("property", "og:description");
    ogDesc.setAttribute("content", "Conditions Generales de Vente — coaching conjugal, familial, numerologie humaniste et cartomancie.");
    if (!ogDesc.parentNode) document.head.appendChild(ogDesc);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32"
      >
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8" data-testid="text-cgv-title">
          Conditions Generales de Vente
        </h1>
        <p className="text-muted-foreground text-sm mb-12">
          En vigueur au {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        </p>

        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 1 — Objet</h2>
            <p>
              Les presentes Conditions Generales de Vente (CGV) regissent les relations contractuelles entre Philippe Niard, 
              exerçant sous le nom commercial « Les Portes du Temps 888 », et toute personne physique souhaitant 
              beneficier de ses prestations de coaching en relations conjugales et familiales, de numerologie humaniste 
              et de cartomancie (ci-apres « le Client »).
            </p>
            <p className="mt-2">
              Toute reservation implique l'acceptation sans reserve des presentes CGV.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 2 — Prestations proposees</h2>
            <p>Les prestations proposees sont les suivantes :</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Coaching Conjugal — 120 euros (90 min)</li>
              <li>Coaching Familial Numerologique — 140 euros (2h)</li>
              <li>Theme Numerologique Complet — 120 euros (75 min)</li>
              <li>Numerologie Personnalisee — 50 euros (60 min)</li>
              <li>Consultation Cartomancie 60 min — 50 euros</li>
              <li>Consultation Cartomancie 30 min — 30 euros</li>
            </ul>
            <p className="mt-2">
              Les consultations se deroulent en visioconference ou en presentiel, selon les disponibilites et la localisation du Client.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 3 — Tarifs et paiement</h2>
            <p>
              Les prix des prestations sont indiques en euros TTC. Le paiement s'effectue en ligne via la plateforme 
              securisee Stripe au moment de la reservation. Le paiement integral est du avant la realisation de la prestation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 4 — Reservation et prise de rendez-vous</h2>
            <p>
              La reservation s'effectue en ligne via le site internet. Le Client choisit le service souhaite, 
              la date et le creneau horaire, puis procede au paiement. Une confirmation de reservation 
              est envoyee par email.
            </p>
            <p className="mt-2">
              La reservation n'est definitive qu'apres reception du paiement integral.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 5 — Annulation et report</h2>
            <p>
              Toute annulation doit etre notifiee par email a loulouniard17@gmail.com.
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Annulation plus de 48h avant le rendez-vous : remboursement integral.</li>
              <li>Annulation entre 24h et 48h avant le rendez-vous : remboursement de 50% du montant.</li>
              <li>Annulation moins de 24h avant le rendez-vous ou absence sans prevenir : aucun remboursement.</li>
            </ul>
            <p className="mt-2">
              Le praticien se reserve le droit de reporter un rendez-vous en cas de force majeure, 
              en proposant un nouveau creneau au Client.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 6 — Droit de retractation</h2>
            <p>
              Conformement a l'article L.221-28 du Code de la consommation, le droit de retractation 
              ne s'applique pas aux prestations de services pleinement executees avant la fin du delai 
              de retractation et dont l'execution a commence avec l'accord du consommateur.
            </p>
            <p className="mt-2">
              Pour toute reservation dont la date est au-dela du delai de retractation de 14 jours, 
              le Client peut exercer son droit de retractation dans ce delai par email.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 7 — Responsabilite</h2>
            <p>
              Les prestations de coaching, de numerologie et de cartomancie ont une vocation 
              d'accompagnement personnel et de developpement. Elles ne se substituent en aucun cas 
              a un suivi medical, psychologique ou juridique.
            </p>
            <p className="mt-2">
              Philippe Niard ne saurait etre tenu responsable de l'usage que le Client fait des informations 
              et conseils delivres lors des consultations.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 8 — Confidentialite</h2>
            <p>
              Le praticien s'engage a respecter la confidentialite de toutes les informations partagees 
              par le Client lors des seances. Aucune information personnelle ne sera divulguee a des tiers 
              sans le consentement prealable du Client, sauf obligation legale.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 9 — Protection des donnees personnelles</h2>
            <p>
              Les donnees personnelles collectees (nom, email, telephone) sont utilisees exclusivement 
              pour la gestion des rendez-vous et la communication avec le Client. Elles ne sont ni cedes, 
              ni vendues a des tiers.
            </p>
            <p className="mt-2">
              Conformement au Reglement General sur la Protection des Donnees (RGPD), le Client dispose 
              d'un droit d'acces, de rectification et de suppression de ses donnees personnelles. 
              Pour exercer ce droit, contactez : loulouniard17@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 10 — Propriete intellectuelle</h2>
            <p>
              L'ensemble du contenu du site (textes, images, graphismes, logo) est la propriete exclusive 
              de Philippe Niard / Les Portes du Temps 888 et est protege par les lois relatives a la propriete 
              intellectuelle. Toute reproduction non autorisee est interdite.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 11 — Droit applicable et litiges</h2>
            <p>
              Les presentes CGV sont soumises au droit français. En cas de litige, les parties 
              s'engagent a rechercher une solution amiable avant tout recours contentieux. 
              A defaut, les tribunaux competents seront ceux du lieu de domicile du praticien.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Article 12 — Contact</h2>
            <p>
              Pour toute question relative aux presentes CGV, vous pouvez contacter :
            </p>
            <div className="mt-2 space-y-1">
              <p>Philippe Niard — Les Portes du Temps 888</p>
              <p>Email : loulouniard17@gmail.com</p>
              <p>Telephone : 06 59 74 70 88</p>
            </div>
          </section>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
}
