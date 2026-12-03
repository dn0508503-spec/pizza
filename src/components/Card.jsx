
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Star,
  Clock3,
  Plus,
  Check,
  Eye,
  Flame,
  Leaf,
  X,
} from "lucide-react";
import { useStore } from "../App";

const formatPrice = (price) =>
  new Intl.NumberFormat("ru-RU").format(price) + " сум";

const sizes = [
  { name: "Small", label: "25 cm", multiplier: 0.85 },
  { name: "Medium", label: "30 cm", multiplier: 1 },
  { name: "Large", label: "35 cm", multiplier: 1.25 },
];

function ProductQuickView({ product, onClose }) {
  const { addToCart, toggleFavorite, isFavorite, showToast } = useStore();
  const [size, setSize] = useState("Medium");
  const [quantity, setQuantity] = useState(1);

  const selectedSize = sizes.find((item) => item.name === size);
  const totalPrice = Math.round(
    product.price * selectedSize.multiplier * quantity
  );

  const favorite = isFavorite(product.id);

  const handleAdd = () => {
    const item = {
      ...product,
      price: Math.round(product.price * selectedSize.multiplier),
    };

    for (let index = 0; index < quantity; index += 1) {
      addToCart(item, size);
    }

    showToast(`${product.name} added to your cart`);
    onClose();
  };

  return (
    <motion.div
      className="dc-card-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="dc-card-modal"
        initial={{ opacity: 0, scale: 0.94, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.28 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="dc-card-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={19} />
        </button>

        <div className="dc-card-modal-image">
          <img src={product.image} alt={product.name} />
          {product.badge && (
            <span className="dc-card-badge">{product.badge}</span>
          )}
        </div>

        <div className="dc-card-modal-content">
          <span className="dc-card-kicker">
            {product.subtitle || "Made fresh for you"}
          </span>

          <h2>{product.name}</h2>

          <div className="dc-card-modal-rating">
            <Star size={15} fill="currentColor" />
            <strong>{Number(product.rating || 4.8).toFixed(1)}</strong>
            <span>
              {product.reviews || 0} reviews
            </span>
          </div>

          <p className="dc-card-modal-description">
            {product.description}
          </p>

          <div className="dc-card-modal-meta">
            {product.weight && <span>{product.weight}</span>}
            {product.preparationTime && (
              <span>
                <Clock3 size={13} />
                {product.preparationTime}
              </span>
            )}
            {product.spicy && (
              <span>
                <Flame size={13} />
                Spicy
              </span>
            )}
            {product.vegetarian && (
              <span>
                <Leaf size={13} />
                Vegetarian
              </span>
            )}
          </div>

          <div className="dc-card-size-title">
            <strong>Choose your size</strong>
            <span>{selectedSize.label}</span>
          </div>

          <div className="dc-card-size-list">
            {sizes.map((item) => (
              <button
                key={item.name}
                className={size === item.name ? "selected" : ""}
                onClick={() => setSize(item.name)}
              >
                <strong>{item.name}</strong>
                <span>{item.label}</span>
                {size === item.name && <Check size={14} />}
              </button>
            ))}
          </div>

          <div className="dc-card-modal-actions">
            <div className="dc-card-quantity">
              <button
                onClick={() =>
                  setQuantity((value) => Math.max(1, value - 1))
                }
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity((value) => value + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              className={`dc-card-heart ${favorite ? "active" : ""}`}
              onClick={() => toggleFavorite(product)}
              aria-label="Add to favorites"
            >
              <Heart
                size={19}
                fill={favorite ? "currentColor" : "none"}
              />
            </button>

            <button className="dc-card-modal-add" onClick={handleAdd}>
              <ShoppingBag size={17} />
              <span>Add to cart</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Card({ product, index = 0 }) {
  const {
    addToCart,
    toggleFavorite,
    isFavorite,
    showToast,
  } = useStore();

  const [quickView, setQuickView] = useState(false);
  const [added, setAdded] = useState(false);

  const favorite = isFavorite(product.id);

  const handleAdd = () => {
    addToCart(product, "Medium");
    setAdded(true);
    showToast(`${product.name} added to your cart`);

    window.setTimeout(() => {
      setAdded(false);
    }, 1300);
  };

  const handleFavorite = () => {
    toggleFavorite(product);
  };

  return (
    <>
      <motion.article
        className="dc-product-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 0.5,
          delay: Math.min(index * 0.08, 0.3),
        }}
        whileHover={{ y: -7 }}
      >
        <div
          className="dc-product-image"
          onClick={() => setQuickView(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              setQuickView(true);
            }
          }}
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />

          <div className="dc-product-image-shade" />

          {product.badge && (
            <span className="dc-card-badge">
              {product.badge}
            </span>
          )}

          <button
            className={`dc-product-favorite ${favorite ? "active" : ""}`}
            onClick={(event) => {
              event.stopPropagation();
              handleFavorite();
            }}
            aria-label="Toggle favorite"
          >
            <Heart
              size={18}
              fill={favorite ? "currentColor" : "none"}
            />
          </button>

          <button
            className="dc-product-view"
            onClick={(event) => {
              event.stopPropagation();
              setQuickView(true);
            }}
          >
            <Eye size={15} />
            Quick view
          </button>
        </div>

        <div className="dc-product-body">
          <div className="dc-product-title-row">
            <div>
              <span className="dc-product-subtitle">
                {product.subtitle || "Freshly baked"}
              </span>
              <h3>{product.name}</h3>
            </div>

            <div className="dc-product-rating">
              <Star size={13} fill="currentColor" />
              <span>
                {Number(product.rating || 4.8).toFixed(1)}
              </span>
            </div>
          </div>

          <p className="dc-product-description">
            {product.description}
          </p>

          <div className="dc-product-information">
            {product.weight && <span>{product.weight}</span>}
            {product.preparationTime && (
              <span>
                <Clock3 size={12} />
                {product.preparationTime}
              </span>
            )}
          </div>

          <div className="dc-product-footer">
            <div className="dc-product-price">
              <span>Starting from</span>
              <strong>{formatPrice(product.price)}</strong>
            </div>

            <motion.button
              className={`dc-product-add ${added ? "added" : ""}`}
              onClick={handleAdd}
              whileTap={{ scale: 0.9 }}
              aria-label={`Add ${product.name} to cart`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="check"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                  >
                    <Check size={19} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="plus"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                  >
                    <Plus size={19} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {quickView && (
          <ProductQuickView
            product={product}
            onClose={() => setQuickView(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
