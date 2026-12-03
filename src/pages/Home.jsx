
import React, { useState } from "react";

import {
  Link
} from "react-router-dom";

import {
  motion,
  AnimatePresence
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock3,
  Flame,
  Heart,
  Leaf,
  Pizza,
  Sparkles,
  Star,
  Truck,
  Utensils,
  Award,
  ChefHat
} from "lucide-react";

import Card from "../components/Card";

import { useStore } from "../App";

/* =========================================
   HOME PAGE PRODUCT DATA
========================================= */

const featuredProducts = [
  {
    id: 101,
    name: "Margherita Classica",
    subtitle: "The Italian original",
    description:
      "San Marzano tomato sauce, creamy mozzarella, fresh basil and extra virgin olive oil.",
    price: 68000,
    rating: 4.9,
    reviews: 128,
    category: "CLASSIC",
    badge: "bestseller",
    weight: "420 g",
    preparationTime: "15–20 min",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&auto=format&fit=crop&q=85"
  },
  {
    id: 102,
    name: "Truffle Mushroom",
    subtitle: "A little luxury",
    description:
      "Roasted mushrooms, mozzarella, parmesan, aromatic truffle cream and fresh herbs.",
    price: 89000,
    rating: 4.9,
    reviews: 96,
    category: "SIGNATURE",
    badge: "special",
    weight: "460 g",
    preparationTime: "18–22 min",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&auto=format&fit=crop&q=85"
  },
  {
    id: 103,
    name: "Pepperoni Royale",
    subtitle: "A timeless favourite",
    description:
      "Spicy pepperoni, mozzarella, slow-cooked tomato sauce and our signature dough.",
    price: 79000,
    rating: 4.8,
    reviews: 214,
    category: "FAVOURITE",
    badge: "popular",
    weight: "450 g",
    preparationTime: "15–20 min",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900&auto=format&fit=crop&q=85"
  },
  {
    id: 104,
    name: "Four Cheese",
    subtitle: "For cheese lovers",
    description:
      "Mozzarella, parmesan, gorgonzola and ricotta on a delicate Italian base.",
    price: 85000,
    rating: 4.9,
    reviews: 87,
    category: "CHEESE",
    badge: "new",
    weight: "440 g",
    preparationTime: "16–20 min",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900&auto=format&fit=crop&q=85"
  }
];

/* =========================================
   HERO FLOATING ELEMENTS
========================================= */

const floatingLabels = [
  {
    text: "100% FRESH",
    className: "hero-floating-one"
  },
  {
    text: "ITALIAN SOUL",
    className: "hero-floating-two"
  },
  {
    text: "BAKED WITH LOVE",
    className: "hero-floating-three"
  }
];

/* =========================================
   HERO DECORATION
========================================= */

function FloatingLabels() {
  return (
    <>
      {floatingLabels.map((item, index) => (
        <motion.div
          key={item.text}
          className={`hero-floating-label ${item.className}`}
          animate={{
            y: [0, -12, 0],
            rotate: [0, index % 2 ? 3 : -3, 0]
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Sparkles size={13} />
          {item.text}
        </motion.div>
      ))}
    </>
  );
}

/* =========================================
   HERO SECTION
========================================= */

function HeroSection() {
  const [imageReady, setImageReady] =
    useState(false);

  return (
    <section className="home-hero">

      <div className="home-hero-background">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-grid-pattern" />
      </div>

      <div className="home-hero-container">

        <div className="home-hero-copy">

          <motion.div
            className="hero-eyebrow"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7
            }}
          >
            <span className="hero-eyebrow-line" />

            <span>
              CRAFTED WITH ITALIAN SOUL
            </span>

            <span className="hero-eyebrow-line" />
          </motion.div>

          <motion.h1
            className="home-hero-title"
            initial={{
              opacity: 0,
              y: 45
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              delay: 0.15
            }}
          >
            LIFE IS
            <br />

            <span className="hero-title-highlight">
              TOO SHORT
            </span>

            <br />

            FOR BAD
            <br />

            <span className="hero-title-italic">
              PIZZA.
            </span>
          </motion.h1>

          <motion.p
            className="home-hero-description"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.4
            }}
          >
            We believe every great day deserves
            a great pizza. Hand-stretched dough,
            fresh ingredients and a little Italian
            magic in every bite.
          </motion.p>

          <motion.div
            className="home-hero-buttons"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.55
            }}
          >
            <Link
              to="/menu"
              className="hero-primary-button"
            >
              EXPLORE MENU

              <span>
                <ArrowUpRight size={19} />
              </span>
            </Link>

            <Link
              to="/locations"
              className="hero-secondary-button"
            >
              FIND US

              <ArrowRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="hero-review"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 0.9
            }}
          >
            <div className="hero-review-stars">
              {[1, 2, 3, 4, 5].map(item => (
                <Star
                  key={item}
                  size={13}
                  fill="currentColor"
                />
              ))}
            </div>

            <span>
              MADE FOR PEOPLE WHO LOVE GOOD FOOD
            </span>
          </motion.div>

        </div>

        <motion.div
          className="home-hero-visual"
          initial={{
            opacity: 0,
            scale: 0.8,
            rotate: 8
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0
          }}
          transition={{
            duration: 1.1,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="hero-image-ring" />

          <motion.div
            className="hero-image-main"
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200&auto=format&fit=crop&q=90"
              alt="Freshly baked Italian pizza"
              onLoad={() => setImageReady(true)}
            />

            {!imageReady && (
              <div className="hero-image-placeholder">
                DOUGH & CO.
              </div>
            )}
          </motion.div>

          <FloatingLabels />

          <motion.div
            className="hero-round-stamp"
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="hero-stamp-circle"
                  d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                />
              </defs>

              <text>
                <textPath href="#hero-stamp-circle">
                  DOUGH & CO. • AUTHENTIC PIZZA •
                </textPath>
              </text>
            </svg>

            <Pizza size={30} />
          </motion.div>

          <div className="hero-image-caption">
            <span>01 / 04</span>
            <span>THE ART OF PIZZA</span>
          </div>

        </motion.div>

      </div>

      <div className="hero-bottom-note">
        <span>SCROLL TO DISCOVER</span>

        <motion.div
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity
          }}
        >
          <ChevronRight size={17} />
        </motion.div>
      </div>

    </section>
  );
}

/* =========================================
   BRAND MARQUEE
========================================= */

function BrandMarquee() {
  const phrases = [
    "FRESH DOUGH",
    "REAL INGREDIENTS",
    "ITALIAN PASSION",
    "GOOD TIMES"
  ];

  return (
    <div className="home-marquee">
      <div className="home-marquee-track">
        {[1, 2, 3, 4].map(copy => (
          <div
            className="home-marquee-group"
            key={copy}
          >
            {phrases.map(phrase => (
              <span key={`${copy}-${phrase}`}>
                {phrase}

                <span className="marquee-decoration">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  centered = false
}) {
  return (
    <div
      className={`home-section-heading ${
        centered ? "centered" : ""
      }`}
    >
      <span className="home-section-eyebrow">
        <span />
        {eyebrow}
      </span>

      <h2>
        {title}

        {highlight && (
          <>
            {" "}
            <span>{highlight}</span>
          </>
        )}
      </h2>

      {description && (
        <p>{description}</p>
      )}
    </div>
  );
}

/* =========================================
   FEATURED PIZZAS
========================================= */

function FeaturedSection() {
  return (
    <section className="home-featured-section">

      <div className="home-section-container">

        <div className="featured-heading-row">

          <SectionHeading
            eyebrow="THE CROWD FAVOURITES"
            title="Not just pizza."
            highlight="An experience."
            description="A few of our most-loved creations. Made fresh, served hot and always worth sharing."
          />

          <Link
            to="/menu"
            className="featured-view-all"
          >
            VIEW FULL MENU

            <span>
              <ArrowUpRight size={17} />
            </span>
          </Link>

        </div>

        <div className="featured-product-grid">
          {featuredProducts.map((product, index) => (
            <Card
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>

        <div className="featured-mobile-link">
          <Link to="/menu">
            DISCOVER ALL PIZZAS

            <ArrowRight size={17} />
          </Link>
        </div>

      </div>

    </section>
  );
}

/* =========================================
   WHY CHOOSE US
========================================= */

const benefits = [
  {
    number: "01",
    icon: ChefHat,
    title: "MADE BY HAND",
    description:
      "Our dough is carefully prepared and stretched by hand for that perfect texture."
  },
  {
    number: "02",
    icon: Leaf,
    title: "FRESH INGREDIENTS",
    description:
      "We choose quality ingredients and prepare every pizza fresh to order."
  },
  {
    number: "03",
    icon: Flame,
    title: "OVEN BAKED",
    description:
      "Every pizza is baked until the crust is golden and the cheese is beautifully melted."
  },
  {
    number: "04",
    icon: Heart,
    title: "MADE WITH LOVE",
    description:
      "We put care into every detail, from the first stretch of dough to the final slice."
  }
];

function BenefitsSection() {
  return (
    <section className="home-benefits-section">

      <div className="home-section-container">

        <SectionHeading
          eyebrow="THE DOUGH & CO. DIFFERENCE"
          title="Good pizza."
          highlight="No shortcuts."
          description="The little details make the biggest difference. Here's what goes into every pizza."
          centered
        />

        <div className="benefits-grid">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.number}
                className="benefit-card"
                initial={{
                  opacity: 0,
                  y: 35
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true,
                  amount: 0.2
                }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6
                }}
                whileHover={{
                  y: -8
                }}
              >

                <div className="benefit-card-top">
                  <span>{benefit.number}</span>

                  <Icon size={27} />
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

                <div className="benefit-card-line" />

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

/* =========================================
   BRAND STORY
========================================= */

function StorySection() {
  return (
    <section className="home-story-section">

      <div className="home-section-container">

        <div className="story-layout">

          <motion.div
            className="story-visual"
            initial={{
              opacity: 0,
              x: -35
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
          >

            <div className="story-image-large">
              <img
                src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=1000&auto=format&fit=crop&q=85"
                alt="Fresh pizza prepared with quality ingredients"
                loading="lazy"
              />
            </div>

            <div className="story-image-small">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop&q=85"
                alt="Italian style pizza"
                loading="lazy"
              />
            </div>

            <motion.div
              className="story-round-note"
              animate={{
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity
              }}
            >
              EST. WITH
              <br />
              PASSION
            </motion.div>

          </motion.div>

          <motion.div
            className="story-copy"
            initial={{
              opacity: 0,
              x: 35
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
          >

            <SectionHeading
              eyebrow="OUR LITTLE STORY"
              title="A love story"
              highlight="with pizza."
            />

            <p className="story-paragraph">
              DOUGH & CO. started with one simple
              idea: pizza should be more than just
              food. It should bring people together,
              create memories and make ordinary
              moments feel special.
            </p>

            <p className="story-paragraph">
              We care about the dough, the ingredients,
              the oven and every little detail that
              makes a great pizza truly unforgettable.
            </p>

            <div className="story-signature">
              <span className="story-signature-line" />

              <span>
                GOOD FOOD. GOOD PEOPLE. GOOD TIMES.
              </span>
            </div>

            <Link
              to="/menu"
              className="story-button"
            >
              TASTE OUR PASSION

              <ArrowUpRight size={18} />
            </Link>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

/* =========================================
   EXPERIENCE STRIP
========================================= */

function ExperienceStrip() {
  const items = [
    {
      icon: Utensils,
      value: "FRESH",
      label: "MADE TO ORDER"
    },
    {
      icon: Clock3,
      value: "15–25",
      label: "MIN PREPARATION"
    },
    {
      icon: Truck,
      value: "FAST",
      label: "DELIVERY SERVICE"
    },
    {
      icon: Award,
      value: "QUALITY",
      label: "IN EVERY SLICE"
    }
  ];

  return (
    <section className="home-experience-section">

      <div className="home-section-container">

        <div className="experience-grid">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="experience-item"
                key={item.label}
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: index * 0.1
                }}
              >

                <div className="experience-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <strong>{item.value}</strong>

                  <span>{item.label}</span>
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

/* =========================================
   FINAL CTA
========================================= */

function FinalCTA() {
  return (
    <section className="home-final-cta">

      <div className="home-final-cta-background">
        <div className="cta-circle cta-circle-one" />
        <div className="cta-circle cta-circle-two" />
      </div>

      <motion.div
        className="home-final-cta-content"
        initial={{
          opacity: 0,
          y: 35
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 0.7
        }}
      >

        <span className="cta-eyebrow">
          YOUR NEXT FAVOURITE PIZZA IS HERE
        </span>

        <h2>
          ONE MORE
          <br />
          <span>SLICE?</span>
        </h2>

        <p>
          You bring the appetite.
          We'll take care of the pizza.
        </p>

        <Link
          to="/menu"
          className="cta-order-button"
        >
          ORDER YOUR PIZZA

          <span>
            <ArrowUpRight size={20} />
          </span>
        </Link>

      </motion.div>

      <div className="cta-decoration">
        DOUGH & CO.
      </div>

    </section>
  );
}

/* =========================================
   HOME PAGE
========================================= */

export default function Home() {
  return (
    <main className="home-page">

      <HeroSection />

      <BrandMarquee />

      <FeaturedSection />

      <BenefitsSection />

      <StorySection />

      <ExperienceStrip />

      <FinalCTA />

    </main>
  );
}