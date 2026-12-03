
import React from "react";

import {
  Link
} from "react-router-dom";

import {
  motion
} from "framer-motion";

import {
  Instagram,
  Facebook,
  Send,
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Clock3,
  Phone,
  Mail,
  Heart,
  ArrowRight,
  Pizza
} from "lucide-react";

import { useStore } from "../App";

/* =========================================
   FOOTER DATA
========================================= */

const footerLinks = [
  {
    label: "home",
    path: "/"
  },
  {
    label: "menu",
    path: "/menu"
  },
  {
    label: "favorites",
    path: "/favorites"
  },
  {
    label: "cart",
    path: "/cart"
  },
  {
    label: "locations",
    path: "/locations"
  }
];

/* =========================================
   SOCIAL LINKS
========================================= */

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/"
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/"
  },
  {
    name: "Telegram",
    icon: Send,
    url: "https://telegram.org/"
  }
];

/* =========================================
   BACK TO TOP
========================================= */

function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <motion.button
      type="button"
      className="footer-back-top"
      onClick={scrollToTop}
      whileHover={{
        y: -5,
        scale: 1.04
      }}
      whileTap={{
        scale: 0.92
      }}
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </motion.button>
  );
}

/* =========================================
   FOOTER BRAND
========================================= */

function FooterBrand() {
  return (
    <div className="footer-brand">
      <Link
        to="/"
        className="footer-logo"
      >
        <div className="footer-logo-symbol">
          D<span>&</span>C
        </div>

        <div className="footer-logo-name">
          DOUGH <span>&</span> CO.
        </div>
      </Link>

      <p className="footer-brand-description">
        A little Italian soul.
        A lot of passion.
        And pizza worth remembering.
      </p>

      <div className="footer-socials">
        {socialLinks.map((social, index) => {
          const Icon = social.icon;

          return (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              className="footer-social-link"
              initial={{
                opacity: 0,
                y: 12
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.1
              }}
              whileHover={{
                y: -5,
                rotate: 5
              }}
            >
              <Icon size={18} />
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================
   FOOTER NAVIGATION
========================================= */

function FooterNavigation() {
  const { t } = useStore();

  return (
    <div className="footer-column">
      <span className="footer-column-label">
        EXPLORE
      </span>

      <h3 className="footer-column-title">
        Find your way.
      </h3>

      <div className="footer-link-list">
        {footerLinks.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{
              opacity: 0,
              x: -10
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.07
            }}
          >
            <Link
              to={item.path}
              className="footer-nav-link"
            >
              <span>{t(item.label)}</span>

              <ArrowUpRight size={14} />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   FOOTER CONTACTS
========================================= */

function FooterContacts() {
  return (
    <div className="footer-column">
      <span className="footer-column-label">
        SAY HELLO
      </span>

      <h3 className="footer-column-title">
        Let's talk pizza.
      </h3>

      <div className="footer-contact-list">
        <a
          href="tel:+998901234567"
          className="footer-contact-item"
        >
          <span className="footer-contact-icon">
            <Phone size={16} />
          </span>

          <span>
            <small>CALL US</small>
            <strong>+998 90 123 45 67</strong>
          </span>
        </a>

        <a
          href="mailto:hello@doughandco.uz"
          className="footer-contact-item"
        >
          <span className="footer-contact-icon">
            <Mail size={16} />
          </span>

          <span>
            <small>EMAIL</small>
            <strong>hello@doughandco.uz</strong>
          </span>
        </a>

        <div className="footer-contact-item">
          <span className="footer-contact-icon">
            <MapPin size={16} />
          </span>

          <span>
            <small>OUR CITY</small>
            <strong>Tashkent, Uzbekistan</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   FOOTER OPENING HOURS
========================================= */

function FooterHours() {
  return (
    <div className="footer-column">
      <span className="footer-column-label">
        COME HUNGRY
      </span>

      <h3 className="footer-column-title">
        We're waiting.
      </h3>

      <div className="footer-hours-card">
        <div className="footer-hours-heading">
          <Clock3 size={17} />

          <span>OPENING HOURS</span>
        </div>

        <div className="footer-hours-row">
          <span>Monday — Friday</span>
          <strong>10:00 — 23:00</strong>
        </div>

        <div className="footer-hours-row">
          <span>Saturday — Sunday</span>
          <strong>10:00 — 00:00</strong>
        </div>

        <div className="footer-open-status">
          <span className="footer-status-dot" />
          FRESH PIZZA EVERY DAY
        </div>
      </div>
    </div>
  );
}

/* =========================================
   FOOTER BIG MESSAGE
========================================= */

function FooterMessage() {
  return (
    <div className="footer-message">
      <div className="footer-message-top">
        <span className="footer-column-label">
          THE LAST SLICE
        </span>

        <motion.div
          className="footer-pizza-icon"
          animate={{
            rotate: [0, 8, -8, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Pizza size={27} />
        </motion.div>
      </div>

      <h2>
        GOOD FOOD.
        <br />
        <span>GOOD MOOD.</span>
      </h2>

      <Link
        to="/menu"
        className="footer-menu-cta"
      >
        DISCOVER OUR MENU

        <span>
          <ArrowRight size={17} />
        </span>
      </Link>
    </div>
  );
}

/* =========================================
   MAIN FOOTER
========================================= */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-main-container">

        <FooterMessage />

        <div className="footer-content-grid">

          <FooterBrand />

          <FooterNavigation />

          <FooterContacts />

          <FooterHours />

        </div>

        <div className="footer-marquee">
          <div className="footer-marquee-track">
            {Array.from({
              length: 4
            }).map((_, index) => (
              <span key={index}>
                MADE WITH PASSION

                <span className="footer-marquee-star">
                  ✳
                </span>

                BAKED WITH LOVE

                <span className="footer-marquee-star">
                  ✳
                </span>

                SERVED FRESH

                <span className="footer-marquee-star">
                  ✳
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="footer-bottom">

          <div className="footer-copyright">
            © {year} DOUGH & CO.
            <span>ALL RIGHTS RESERVED.</span>
          </div>

          <div className="footer-made-by">
            MADE WITH

            <Heart
              size={13}
              fill="currentColor"
            />

            BY DILDORA
          </div>

          <BackToTop />

        </div>

      </div>

    </footer>
  );
}
