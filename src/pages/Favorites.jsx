
import React from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  ShoppingCart,
  ArrowRight,
  ArrowLeft,
  Trash2,
  Star,
  Sparkles,
  Plus,
  Check,
  UtensilsCrossed,
  Flame,
} from "lucide-react";
import { useStore } from "../App";

const formatPrice = (price) =>
  new Intl.NumberFormat("ru-RU").format(Number(price) || 0) + " сум";

function FavoriteCard({ product, index, onRemove, onAdd }) {
  const [added, setAdded] = React.useState(false);

  const image = product.image || product.img;
  const price = Number(product.price) || 0;

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1300);
  };

  return (
    <motion.article
      layout
      className="dc-favorite-card"
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: 20 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        layout: { duration: 0.3 },
      }}
    >
      <div className="dc-favorite-image">
        {image ? (
          <img src={image} alt={product.name} />
        ) : (
          <div className="dc-favorite-image-placeholder">
            <UtensilsCrossed size={42} />
          </div>
        )}

        <div className="dc-favorite-image-overlay" />

        <span className="dc-favorite-badge">
          <Heart size={11} fill="currentColor" />
          YOUR FAVORITE
        </span>

        <button
          type="button"
          className="dc-favorite-remove"
          onClick={() => onRemove(product.id)}
          aria-label="Удалить из избранного"
          title="Удалить из избранного"
        >
          <Heart size={19} fill="currentColor" />
        </button>

        {product.badge && (
          <span className="dc-favorite-product-badge">
            {product.badge}
          </span>
        )}
      </div>

      <div className="dc-favorite-content">
        <div className="dc-favorite-meta">
          <span>{product.category || "SIGNATURE PIZZA"}</span>
          {product.rating && (
            <span className="dc-favorite-rating">
              <Star size={12} fill="currentColor" />
              {product.rating}
            </span>
          )}
        </div>

        <h3>{product.name || "DOUGH & CO. Pizza"}</h3>

        <p>
          {product.subtitle ||
            product.description ||
            "Неповторимый вкус, приготовленный с любовью."}
        </p>

        <div className="dc-favorite-bottom">
          <div>
            <span className="dc-favorite-price-label">PRICE</span>
            <strong>{formatPrice(price)}</strong>
          </div>

          <button
            type="button"
            className={`dc-favorite-add ${added ? "added" : ""}`}
            onClick={handleAdd}
          >
            {added ? (
              <>
                <Check size={17} />
                <span>Добавлено</span>
              </>
            ) : (
              <>
                <ShoppingCart size={17} />
                <span>В корзину</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function EmptyFavorites() {
  return (
    <motion.div
      className="dc-favorites-empty"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <motion.div
        className="dc-favorites-empty-heart"
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Heart size={55} strokeWidth={1.2} />
        <Sparkles size={18} className="dc-favorites-sparkle" />
      </motion.div>

      <span className="eyebrow">A LITTLE LOVE GOES A LONG WAY</span>

      <h2>
        Пока здесь
        <br />
        <span>нет любимчиков.</span>
      </h2>

      <p>
        Сохраняйте пиццы, которые вам понравились,
        <br />
        и возвращайтесь к ним в любое время.
      </p>

      <Link to="/menu" className="btn btn-primary dc-favorites-empty-button">
        Найти любимую пиццу
        <ArrowRight size={17} />
      </Link>

      <div className="dc-favorites-empty-caption">
        <span>MADE FOR PIZZA LOVERS</span>
      </div>
    </motion.div>
  );
}

export default function Favorites() {
  const {
    favorites,
    toggleFavorite,
    removeFavorite,
    addToCart,
    showToast,
  } = useStore();

  const favoriteItems = Array.isArray(favorites) ? favorites : [];

  const handleRemove = (id) => {
    if (removeFavorite) {
      removeFavorite(id);
    } else if (toggleFavorite) {
      const product = favoriteItems.find((item) => item.id === id);
      if (product) toggleFavorite(product);
    }

    showToast?.("Удалено из избранного", "info");
  };

  const handleAdd = (product) => {
    addToCart?.(product, "Medium");
    showToast?.(`${product.name} добавлена в корзину`, "success");
  };

  const clearAll = () => {
    favoriteItems.forEach((product) => {
      if (removeFavorite) {
        removeFavorite(product.id);
      } else {
        toggleFavorite?.(product);
      }
    });

    showToast?.("Избранное очищено", "info");
  };

  return (
    <div className="dc-favorites-page">
      <div className="container">
        <motion.header
          className="dc-favorites-header"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="dc-favorites-header-text">
            <span className="eyebrow">
              A COLLECTION OF YOUR CRAVINGS
            </span>

            <h1>
              В самое <span>сердце.</span>
            </h1>

            <p>
              Ваши любимые вкусы теперь всегда под рукой.
              <br />
              Выбирайте, добавляйте и наслаждайтесь.
            </p>
          </div>

          <motion.div
            className="dc-favorites-header-art"
            animate={{ y: [0, -9, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="dc-favorites-art-circle">
              <Heart size={44} strokeWidth={1.1} />
            </div>
            <span>MADE WITH LOVE</span>
            <div className="dc-favorites-art-small">
              <Sparkles size={18} />
            </div>
          </motion.div>
        </motion.header>

        <div className="dc-favorites-toolbar">
          <div className="dc-favorites-count">
            <span className="dc-favorites-count-icon">
              <Heart size={17} fill="currentColor" />
            </span>

            <div>
              <strong>{favoriteItems.length} любимых</strong>
              <small>Ваша личная коллекция</small>
            </div>
          </div>

          {favoriteItems.length > 0 && (
            <button
              type="button"
              className="dc-favorites-clear"
              onClick={clearAll}
            >
              <Trash2 size={15} />
              Очистить список
            </button>
          )}
        </div>

        {favoriteItems.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <>
            <div className="dc-favorites-intro">
              <div>
                <span className="eyebrow">SAVED JUST FOR YOU</span>
                <h2>Ваша коллекция.</h2>
              </div>

              <span className="dc-favorites-intro-number">
                {String(favoriteItems.length).padStart(2, "0")}
              </span>
            </div>

            <motion.div
              className="dc-favorites-grid"
              layout
            >
              <AnimatePresence mode="popLayout">
                {favoriteItems.map((product, index) => (
                  <FavoriteCard
                    key={product.id}
                    product={product}
                    index={index}
                    onRemove={handleRemove}
                    onAdd={handleAdd}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            <motion.div
              className="dc-favorites-bottom-banner"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="dc-favorites-banner-icon">
                <Flame size={27} />
              </div>

              <div>
                <span className="eyebrow">SOMETHING NEW?</span>
                <h3>Попробуйте что-нибудь необычное.</h3>
                <p>
                  В нашем меню есть ещё много вкусов,
                  которые могут стать вашими любимыми.
                </p>
              </div>

              <Link to="/menu" className="dc-favorites-banner-link">
                Всё меню <ArrowRight size={17} />
              </Link>
            </motion.div>
          </>
        )}

        <div className="dc-favorites-footer-link">
          <Link to="/menu">
            <ArrowLeft size={15} />
            Вернуться в меню
          </Link>

          <span>DOUGH & CO. — GOOD FOOD, GOOD MOOD.</span>
        </div>
      </div>
    </div>
  );
}
