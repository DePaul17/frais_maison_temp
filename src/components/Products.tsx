import { useState } from "react";
import ProductCard from "./ProductCard";

import vegetablesHero from "@/assets/vegetables.jpg";
import fruitsHero from "@/assets/fruits.jpg";
import tomateImage from "@/assets/produits/tomate.jpg";
import carotteImage from "@/assets/produits/carotte.jpg";
import saladeImage from "@/assets/produits/salade.jpg";
import poivronImage from "@/assets/produits/poivron.jpg";
import pommeImage from "@/assets/produits/pomme.jpg";
import orangeImage from "@/assets/produits/orange.jpg";
import fraiseImage from "@/assets/produits/fraise.jpg";
import raisinImage from "@/assets/produits/raisin.jpg";

const heroCategories = [
  {
    id: "legumes",
    title: "Légumes Frais",
    description:
      "Une large sélection de légumes de saison : tomates juteuses, salades croquantes, carottes sucrées, poivrons colorés. Tous cultivés sans pesticides.",
    image: vegetablesHero,
    badge: "Bio"
  },
  {
    id: "fruits",
    title: "Fruits de Saison",
    description:
      "Des fruits gorgés de saveur : pommes croquantes, oranges juteuses, fraises parfumées, raisins sucrés. Cueillis à maturité pour une fraîcheur optimale.",
    image: fruitsHero,
    badge: "Local"
  }
];

const productsByCategory = {
  legumes: [
    {
      title: "Tomates Bio",
      image: tomateImage,
      description: "Tomates juteuses et parfumées, cultivées en plein champ.",
      price: "3,99€/kg",
      badge: "Bio"
    },
    {
      title: "Carottes Nouvelles",
      image: carotteImage,
      description: "Carottes croquantes et sucrées, récoltées à maturité.",
      price: "2,49€/kg",
      badge: "Local"
    },
    {
      title: "Salade Verte",
      image: saladeImage,
      description: "Salade fraîche et croquante pour vos salades d'été.",
      price: "1,99€/pièce",
      badge: "Bio"
    },
    {
      title: "Poivrons Colorés",
      image: poivronImage,
      description: "Poivrons rouges, jaunes et verts, riches en vitamine C.",
      price: "4,50€/kg"
    }
  ],
  fruits: [
    {
      title: "Pommes Golden",
      image: pommeImage,
      description: "Pommes juteuses à la chair ferme et légèrement acidulée.",
      price: "2,99€/kg",
      badge: "Local"
    },
    {
      title: "Oranges Navel",
      image: orangeImage,
      description: "Oranges juteuses et sucrées, riches en vitamine C.",
      price: "3,20€/kg",
      badge: "Bio"
    },
    {
      title: "Fraises Gariguettes",
      image: fraiseImage,
      description: "Fraises parfumées et sucrées, récoltées à la main.",
      price: "5,90€/barquette",
      badge: "Coup de cœur"
    },
    {
      title: "Raisin Chasselas",
      image: raisinImage,
      description: "Grappes de raisin blanc juteux et sucré, sans pépins.",
      price: "4,75€/kg"
    }
  ]
} as const;

type CategoryKey = keyof typeof productsByCategory;

const Products = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("legumes");
  const activeHero = heroCategories.find((card) => card.id === activeCategory) ?? heroCategories[0];
  const displayedProducts = productsByCategory[activeCategory];

  return (
    <section id="products" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nos Produits
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre sélection de produits frais, cultivés avec soin et récoltés
            au meilleur moment pour garantir qualité et saveur.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {heroCategories.map((card) => (
            <button
              key={card.id}
              onClick={() => setActiveCategory(card.id as CategoryKey)}
              className={`text-left rounded-3xl border border-border overflow-hidden shadow-soft transition-all duration-300 bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group ${
                activeCategory === card.id ? "ring-2 ring-primary" : "hover:-translate-y-1"
              }`}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {card.badge && (
                  <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full shadow-soft">
                    {card.badge}
                  </span>
                )}
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-2xl font-bold text-foreground">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.description}</p>
                <span className="inline-flex items-center gap-2 text-primary font-semibold">
                  {activeCategory === card.id ? "Produits affichés" : "Voir les produits"}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.25 12a.75.75 0 0 1 .75-.75h10.19l-3.22-3.22a.75.75 0 0 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06-1.06l3.22-3.22H6a.75.75 0 0 1-.75-.75Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-2">
              {activeHero.badge}
            </p>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {activeHero.title}
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {activeHero.description}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product.title} {...product} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
