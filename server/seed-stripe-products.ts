import { getUncachableStripeClient } from './stripeClient';

async function createProducts() {
  const stripe = await getUncachableStripeClient();

  const existingProducts = await stripe.products.search({ query: "active:'true'" });
  if (existingProducts.data.length > 0) {
    console.log('Products already exist, skipping seed.');
    console.log('Existing products:', existingProducts.data.map(p => p.name).join(', '));
    return;
  }

  const productsToCreate = [
    {
      name: "Coaching Conjugal par la Numerologie",
      description: "Un accompagnement personnalise pour les couples. Analyse des chemins de vie, compatibilites et zones de friction pour construire une relation harmonieuse.",
      metadata: { category: "coaching", duration: "90 min" },
      priceAmount: 12000,
    },
    {
      name: "Coaching Familial Numerologique",
      description: "Explorez les dynamiques de votre famille a travers la lecture des nombres de chaque membre pour des liens plus forts.",
      metadata: { category: "coaching", duration: "2h" },
      priceAmount: 14000,
    },
    {
      name: "Theme Numerologique Complet",
      description: "Decouvrez votre chemin de vie, votre annee personnelle, vos defis et vos potentiels caches avec la numerologie humaniste.",
      metadata: { category: "numerology", duration: "75 min" },
      priceAmount: 10000,
    },
    {
      name: "Compatibilite de Couple",
      description: "Analysez la compatibilite numerologique de votre couple pour comprendre vos forces et points de vigilance.",
      metadata: { category: "numerology", duration: "60 min" },
      priceAmount: 11000,
    },
    {
      name: "Tirage de Tarot",
      description: "En complement de la numerologie, un tirage de tarot pour eclairer une situation specifique ou un choix important.",
      metadata: { category: "cartomancy", duration: "45 min" },
      priceAmount: 7000,
    },
    {
      name: "Suivi Personnalise (3 seances)",
      description: "Un accompagnement sur la duree : trois seances de numerologie humaniste avec suivi entre les rendez-vous.",
      metadata: { category: "coaching", duration: "3 x 75 min" },
      priceAmount: 30000,
    },
  ];

  for (const item of productsToCreate) {
    const product = await stripe.products.create({
      name: item.name,
      description: item.description,
      metadata: item.metadata,
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: item.priceAmount,
      currency: 'eur',
    });

    console.log(`Created: ${product.name} (${product.id}) - Price: ${price.id} (${item.priceAmount / 100} EUR)`);
  }

  console.log('All products created successfully!');
}

createProducts().catch(console.error);
