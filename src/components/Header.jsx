
import React, { useState, useEffect } from "react";

import {
  NavLink,
  Link,
  useLocation
} from "react-router-dom";

import {
  motion,
  AnimatePresence
} from "framer-motion";

import {
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight
} from "lucide-react";

import { useStore } from "../App";

const navigation = [
  { key: "home", path: "/" },
  { key: "menu", path: "/menu" },
  { key: "favorites", path: "/favorites" },
  { key: "locations", path: "/locations" }
];

const languages = [
  { code: "uz", label: "O'zbek", flag: "UZ" },
  { code: "ru", label: "Русский", flag: "RU" },
  { code: "en", label: "English", flag: "EN" },
  { code: "it", label: "Italiano", flag: "IT" }
];

/* LOGO */

function BrandLogo() {
  const { t } = useStore();

  return (
    <Link to="/" className="header-logo" aria-label="DOUGH & CO.">
      <motion.div
        className="logo-symbol"
        whileHover={{ rotate: -8, scale: 1.08 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <span>D</span>
        <span className="logo-ampersand">&</span>
        <span>C</span>
      </motion.div>

      <div className="logo-text">
        <span className="logo-name">
          DOUGH <span>&</span> CO.
        </span>

        <span className="logo-caption">
          {t("brandCaption")}
        </span>
      </div>
    </Link>
  );
}

/* NAVIGATION */

function NavigationLinks({ mobile = false, onNavigate }) {
  const { t } = useStore();

  return (
    <>
      {navigation.map(item => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          onClick={onNavigate}
          className={({ isActive }) =>
            `navigation-link ${isActive ? "active" : ""} ${
              mobile ? "mobile-link" : ""
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span>{t(item.key)}</span>

              {isActive && !mobile && (
                <motion.span
                  className="navigation-indicator"
                  layoutId="navigation-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                  }}
                />
              )}

              {mobile && <ArrowUpRight size={17} />}
            </>
          )}
        </NavLink>
      ))}

      <NavLink
        to="/cart"
        onClick={onNavigate}
        className={({ isActive }) =>
          `navigation-link ${isActive ? "active" : ""} ${
            mobile ? "mobile-link" : ""
          }`
        }
      >
        <span>{t("cart")}</span>
        {mobile && <ArrowUpRight size={17} />}
      </NavLink>
    </>
  );
}

/* THEME SWITCHER */

function ThemeSwitcher() {
  const { theme, toggleTheme, t } = useStore();

  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      className="theme-switcher"
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label={isDark ? t("switchLight") : t("switchDark")}
      title={isDark ? t("lightMode") : t("darkMode")}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -70, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 70, scale: 0.5 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? <Moon size={19} /> : <Sun size={19} />}
        </motion.span>
      </AnimatePresence>

      <span className="theme-switcher-label">
        {isDark ? t("darkMode") : t("lightMode")}
      </span>
    </motion.button>
  );
}

/* LANGUAGE SWITCHER */

function LanguageSwitcher() {
  const { language, changeLanguage, t } = useStore();
  const [open, setOpen] = useState(false);

  const selected =
    languages.find(item => item.code === language) || languages[2];

  return (
    <div className="language-switcher">
      <button
        type="button"
        className={`language-trigger ${open ? "opened" : ""}`}
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={t("selectLanguage")}
      >
        <span className="language-code">{selected.flag}</span>
        <ChevronDown size={14} className="language-chevron" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="language-dropdown"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <div className="language-dropdown-title">
              {t("selectLanguage")}
            </div>

            {languages.map(item => (
              <button
                type="button"
                key={item.code}
                onClick={() => {
                  changeLanguage(item.code);
                  setOpen(false);
                }}
                className={`language-option ${
                  language === item.code ? "selected" : ""
                }`}
              >
                <span className="language-option-code">
                  {item.flag}
                </span>

                <span>{item.label}</span>

                {language === item.code && (
                  <span className="language-check">✓</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* HEADER ACTIONS */

function HeaderActions({ onMenuClose }) {
  const {
    cartCount,
    favorites,
    cartAnimation,
    t
  } = useStore();

  return (
    <div className="header-actions">
      <Link
        to="/favorites"
        onClick={onMenuClose}
        className="header-action"
        aria-label={t("favorites")}
        title={t("favorites")}
      >
        <Heart size={20} />

        {favorites.length > 0 && (
          <motion.span
            key={favorites.length}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="action-count"
          >
            {favorites.length > 99 ? "99+" : favorites.length}
          </motion.span>
        )}
      </Link>

      <Link
        to="/cart"
        onClick={onMenuClose}
        className={`header-action cart-header-action ${
          cartAnimation ? "cart-bounce" : ""
        }`}
        aria-label={t("cart")}
        title={t("cart")}
      >
        <ShoppingBag size={20} />

        {cartCount > 0 && (
          <motion.span
            key={cartCount}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="action-count"
          >
            {cartCount > 99 ? "99+" : cartCount}
          </motion.span>
        )}
      </Link>
    </div>
  );
}

/* MOBILE MENU */

function MobileMenu({ open, onClose }) {
  const {
    t,
    theme,
    toggleTheme,
    language,
    changeLanguage
  } = useStore();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.aside
            className="mobile-menu-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 30
            }}
          >
            <div className="mobile-menu-top">
              <BrandLogo />

              <button
                className="mobile-close"
                onClick={onClose}
                aria-label={t("close")}
              >
                <X size={23} />
              </button>
            </div>

            <div className="mobile-menu-label">
              {t("exploreBrand")}
            </div>

            <nav className="mobile-navigation">
              <NavigationLinks
                mobile
                onNavigate={onClose}
              />
            </nav>

            <div className="mobile-menu-bottom">
              <div className="mobile-settings-title">
                {t("language")}
              </div>

              <div className="mobile-language-list">
                {languages.map(item => (
                  <button
                    type="button"
                    key={item.code}
                    onClick={() => changeLanguage(item.code)}
                    className={
                      language === item.code ? "selected" : ""
                    }
                    aria-label={item.label}
                  >
                    {item.flag}
                  </button>
                ))}
              </div>

              <button
                className="mobile-theme-button"
                onClick={toggleTheme}
              >
                {theme === "dark" ? (
                  <Sun size={19} />
                ) : (
                  <Moon size={19} />
                )}

                {theme === "dark"
                  ? t("lightMode")
                  : t("darkMode")}
              </button>

              <p className="mobile-menu-signature">
                {t("brandSignature")}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* MAIN HEADER */

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    closeMobile();
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const { t } = useStore();

  return (
    <>
      <motion.header
        className="site-header"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <div className="header-inner">
          <BrandLogo />

          <nav className="desktop-navigation">
            <NavigationLinks />
          </nav>

          <div className="header-right">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <HeaderActions />

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setMobileOpen(true)}
              aria-label={t("openMenu")}
              title={t("openMenu")}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        <div className="header-bottom-line" />
      </motion.header>

      <MobileMenu
        open={mobileOpen}
        onClose={closeMobile}
      />
    </>
  );
}
