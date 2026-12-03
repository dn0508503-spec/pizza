
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  Gift,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
  X,
  UtensilsCrossed,
  Wallet,
  Phone,
  User,
  MessageSquare,
  Store,
  Sparkles,
} from "lucide-react";
import { useStore } from "../App";

const formatPrice = (price) =>
  new Intl.NumberFormat("ru-RU").format(Math.round(price)) + " сум";

const PROMO_CODES = {
  DOUGH10: {
    discount: 10,
    type: "percent",
    description: "Скидка 10% на заказ",
  },
  PIZZA15: {
    discount: 15,
    type: "percent",
    description: "Скидка 15% на заказ",
  },
  WELCOME: {
    discount: 20000,
    type: "fixed",
    description: "Скидка 20 000 сум",
  },
  FIRSTORDER: {
    discount: 15,
    type: "percent",
    description: "Скидка 15% для новых клиентов",
  },
};

const DELIVERY_PRICE = 20000;
const FREE_DELIVERY_LIMIT = 250000;

const STEPS = [
  { number: "01", label: "Корзина" },
  { number: "02", label: "Доставка" },
  { number: "03", label: "Готово" },
];

function QuantityControl({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="dc-cart-quantity">
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Уменьшить количество"
        disabled={quantity <= 1}
      >
        <Minus size={13} />
      </button>

      <span>{quantity}</span>

      <button
        type="button"
        onClick={onIncrease}
        aria-label="Увеличить количество"
      >
        <Plus size={13} />
      </button>
    </div>
  );
}

function CartProgress({ currentStep = 1 }) {
  return (
    <div className="dc-cart-progress">
      {STEPS.map((step, index) => {
        const active = index + 1 <= currentStep;

        return (
          <React.Fragment key={step.number}>
            <div className={`dc-cart-progress-step ${active ? "active" : ""}`}>
              <span className="dc-cart-progress-number">
                {index + 1 < currentStep ? (
                  <Check size={13} />
                ) : (
                  step.number
                )}
              </span>
              <span>{step.label}</span>
            </div>

            {index !== STEPS.length - 1 && (
              <div
                className={`dc-cart-progress-line ${
                  index + 1 < currentStep ? "active" : ""
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function EmptyCart() {
  return (
    <motion.div
      className="dc-cart-empty"
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="dc-cart-empty-icon"
        animate={{ y: [0, -10, 0], rotate: [0, -4, 4, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <ShoppingBag size={52} strokeWidth={1.2} />
        <span className="dc-cart-empty-sparkle">
          <Sparkles size={19} />
        </span>
      </motion.div>

      <span className="eyebrow">YOUR NEXT FAVORITE IS WAITING</span>

      <h2>
        Здесь пока
        <br />
        <span>пустовато.</span>
      </h2>

      <p>
        Самое время выбрать любимую пиццу.
        <br />
        Мы уже разогрели печь!
      </p>

      <Link to="/menu" className="btn btn-primary dc-cart-empty-button">
        Открыть меню <ArrowRight size={17} />
      </Link>

      <div className="dc-cart-empty-decoration">
        <span>01</span>
        <span>MADE WITH LOVE</span>
        <span>02</span>
      </div>
    </motion.div>
  );
}

function OrderSuccess({ order, onClose }) {
  return (
    <motion.div
      className="dc-order-success"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="dc-success-confetti"
        initial={{ scale: 0.3, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <div className="dc-success-circle">
          <CheckCircle2 size={58} />
        </div>
      </motion.div>

      <span className="eyebrow">ORDER CONFIRMED</span>

      <h2>
        Ура! Ваш заказ
        <br />
        <span>уже принят.</span>
      </h2>

      <p>
        Спасибо, что выбрали DOUGH & CO.
        <br />
        Мы начинаем готовить вашу пиццу!
      </p>

      <div className="dc-success-details">
        <div>
          <span>Номер заказа</span>
          <strong>{order.id}</strong>
        </div>
        <div>
          <span>Сумма заказа</span>
          <strong>{formatPrice(order.total)}</strong>
        </div>
        <div>
          <span>Получение</span>
          <strong>
            {order.deliveryType === "pickup" ? "Самовывоз" : "Доставка"}
          </strong>
        </div>
      </div>

      <div className="dc-success-note">
        <Clock3 size={17} />
        <span>
          {order.deliveryType === "pickup"
            ? "Мы сообщим, когда заказ будет готов."
            : "Ожидаемое время доставки — 35–50 минут."}
        </span>
      </div>

      <button className="btn btn-primary dc-success-button" onClick={onClose}>
        Продолжить покупки <ArrowRight size={17} />
      </button>
    </motion.div>
  );
}

function CheckoutModal({
  onClose,
  onSubmit,
  total,
  loading,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    apartment: "",
    comment: "",
    deliveryType: "delivery",
    payment: "cash",
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Введите ваше имя";
    }

    if (!form.phone.trim()) {
      nextErrors.phone = "Введите номер телефона";
    } else if (form.phone.replace(/\D/g, "").length < 9) {
      nextErrors.phone = "Проверьте номер телефона";
    }

    if (form.deliveryType === "delivery" && !form.address.trim()) {
      nextErrors.address = "Укажите адрес доставки";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    onSubmit(form);
  };

  return (
    <motion.div
      className="dc-checkout-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="dc-checkout-modal"
        initial={{ opacity: 0, y: 45, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.97 }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
      >
        <div className="dc-checkout-header">
          <div>
            <span className="eyebrow">ALMOST THERE</span>
            <h2>Оформление заказа</h2>
            <p>Остался всего один шаг до любимой пиццы.</p>
          </div>

          <button
            type="button"
            className="dc-checkout-close"
            onClick={onClose}
            aria-label="Закрыть"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="dc-checkout-form">
          <div className="dc-checkout-section">
            <div className="dc-checkout-section-title">
              <span className="dc-checkout-icon">
                <User size={17} />
              </span>
              <div>
                <strong>Ваши данные</strong>
                <small>Как к вам обращаться?</small>
              </div>
            </div>

            <div className="dc-checkout-field">
              <label>Имя и фамилия *</label>
              <input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Например, Анна Иванова"
              />
              {errors.name && (
                <span className="dc-field-error">{errors.name}</span>
              )}
            </div>

            <div className="dc-checkout-field">
              <label>Номер телефона *</label>
              <div className="dc-input-with-icon">
                <Phone size={16} />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+998 90 123 45 67"
                />
              </div>
              {errors.phone && (
                <span className="dc-field-error">{errors.phone}</span>
              )}
            </div>
          </div>

          <div className="dc-checkout-section">
            <div className="dc-checkout-section-title">
              <span className="dc-checkout-icon">
                <Truck size={17} />
              </span>
              <div>
                <strong>Способ получения</strong>
                <small>Выберите удобный вариант</small>
              </div>
            </div>

            <div className="dc-checkout-choice-grid">
              <button
                type="button"
                className={`dc-checkout-choice ${
                  form.deliveryType === "delivery" ? "selected" : ""
                }`}
                onClick={() => updateField("deliveryType", "delivery")}
              >
                <Truck size={20} />
                <span>Доставка</span>
                <small>35–50 минут</small>
                {form.deliveryType === "delivery" && (
                  <CheckCircle2 size={17} className="dc-choice-check" />
                )}
              </button>

              <button
                type="button"
                className={`dc-checkout-choice ${
                  form.deliveryType === "pickup" ? "selected" : ""
                }`}
                onClick={() => updateField("deliveryType", "pickup")}
              >
                <Store size={20} />
                <span>Самовывоз</span>
                <small>Забрать самостоятельно</small>
                {form.deliveryType === "pickup" && (
                  <CheckCircle2 size={17} className="dc-choice-check" />
                )}
              </button>
            </div>

            <AnimatePresence>
              {form.deliveryType === "delivery" && (
                <motion.div
                  className="dc-delivery-address"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="dc-checkout-field">
                    <label>Адрес доставки *</label>
                    <div className="dc-input-with-icon">
                      <MapPin size={16} />
                      <input
                        value={form.address}
                        onChange={(e) =>
                          updateField("address", e.target.value)
                        }
                        placeholder="Улица, дом, район"
                      />
                    </div>
                    {errors.address && (
                      <span className="dc-field-error">
                        {errors.address}
                      </span>
                    )}
                  </div>

                  <div className="dc-checkout-field">
                    <label>Квартира / подъезд / этаж</label>
                    <input
                      value={form.apartment}
                      onChange={(e) =>
                        updateField("apartment", e.target.value)
                      }
                      placeholder="Например, кв. 15, 2 этаж"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="dc-checkout-section">
            <div className="dc-checkout-section-title">
              <span className="dc-checkout-icon">
                <Wallet size={17} />
              </span>
              <div>
                <strong>Способ оплаты</strong>
                <small>Выберите способ оплаты заказа</small>
              </div>
            </div>

            <div className="dc-payment-options">
              <button
                type="button"
                className={`dc-payment-option ${
                  form.payment === "cash" ? "selected" : ""
                }`}
                onClick={() => updateField("payment", "cash")}
              >
                <Wallet size={19} />
                <span>Наличными</span>
                {form.payment === "cash" && <Check size={16} />}
              </button>

              <button
                type="button"
                className={`dc-payment-option ${
                  form.payment === "card" ? "selected" : ""
                }`}
                onClick={() => updateField("payment", "card")}
              >
                <CreditCard size={19} />
                <span>Картой курьеру</span>
                {form.payment === "card" && <Check size={16} />}
              </button>
            </div>
          </div>

          <div className="dc-checkout-field">
            <label>Комментарий к заказу</label>
            <div className="dc-input-with-icon dc-comment-input">
              <MessageSquare size={16} />
              <input
                value={form.comment}
                onChange={(e) => updateField("comment", e.target.value)}
                placeholder="Например, не звонить в домофон"
              />
            </div>
          </div>

          <div className="dc-checkout-submit-area">
            <div className="dc-checkout-total">
              <span>К оплате</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button
              type="submit"
              className="btn btn-primary dc-checkout-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="dc-button-loader" />
                  Отправляем...
                </>
              ) : (
                <>
                  Подтвердить заказ <ArrowRight size={18} />
                </>
              )}
            </button>

            <p>
              <ShieldCheck size={14} />
              Ваши данные используются только для оформления заказа
            </p>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

function CartItem({
  item,
  index,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const product = item.product || item;
  const image = product.image || product.img;
  const name = product.name || "Пицца DOUGH & CO.";
  const price = Number(item.price ?? product.price ?? 0);
  const quantity = item.quantity || 1;
  const size = item.selectedSize || "Medium";

  return (
    <motion.article
      className="dc-cart-item"
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -45, height: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
    >
      <div className="dc-cart-item-image">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="dc-cart-item-image-placeholder">
            <UtensilsCrossed size={35} />
          </div>
        )}
      </div>

      <div className="dc-cart-item-info">
        <div className="dc-cart-item-heading">
          <div>
            <span className="dc-cart-item-category">
              {product.category || "DOUGH & CO. PIZZA"}
            </span>
            <h3>{name}</h3>
          </div>

          <button
            type="button"
            className="dc-cart-remove-mobile"
            onClick={onRemove}
            aria-label="Удалить товар"
          >
            <Trash2 size={17} />
          </button>
        </div>

        <p className="dc-cart-item-description">
          {product.subtitle || product.description || "Приготовлено с любовью"}
        </p>

        <div className="dc-cart-item-meta">
          <span>{size}</span>
          {product.weight && <span>{product.weight}</span>}
        </div>

        <div className="dc-cart-item-bottom">
          <QuantityControl
            quantity={quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />

          <div className="dc-cart-item-price">
            {formatPrice(price * quantity)}
            {quantity > 1 && (
              <small>{formatPrice(price)} / шт.</small>
            )}
          </div>

          <button
            type="button"
            className="dc-cart-remove-desktop"
            onClick={onRemove}
            aria-label="Удалить товар"
          >
            <Trash2 size={16} />
            <span>Удалить</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const cartItems = Array.isArray(cart) ? cart : [];

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const product = item.product || item;
      const price = Number(item.price ?? product.price ?? 0);
      return sum + price * (item.quantity || 1);
    }, 0);
  }, [cartItems]);

  const discount = useMemo(() => {
    if (!promo) return 0;

    if (promo.type === "percent") {
      return Math.round((subtotal * promo.discount) / 100);
    }

    return Math.min(promo.discount, subtotal);
  }, [promo, subtotal]);

  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_LIMIT
    ? 0
    : DELIVERY_PRICE;

  const total = Math.max(0, subtotal - discount + delivery);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();

    if (!code) {
      setPromoError("Введите промокод");
      return;
    }

    const found = PROMO_CODES[code];

    if (!found) {
      setPromoError("Такого промокода не существует");
      setPromo(null);
      return;
    }

    setPromo({ ...found, code });
    setPromoError("");
    showToast?.("Промокод успешно применён!", "success");
  };

  const removePromo = () => {
    setPromo(null);
    setPromoInput("");
    setPromoError("");
  };

  const handleCheckout = () => {
    if (!cartItems.length) return;
    setCheckoutOpen(true);
  };

  const handleOrderSubmit = (form) => {
    setLoading(true);

    const order = {
      id: "DC-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      total,
      subtotal,
      discount,
      delivery,
      deliveryType: form.deliveryType,
      customer: form,
      items: cartItems,
      createdAt: new Date().toISOString(),
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem("dough-orders") || "[]"
      );

      localStorage.setItem(
        "dough-orders",
        JSON.stringify([order, ...previousOrders])
      );
    } catch (error) {
      console.error("Не удалось сохранить заказ:", error);
    }

    window.setTimeout(() => {
      setLoading(false);
      setCheckoutOpen(false);
      setSuccessOrder(order);
      clearCart?.();
      removePromo();
    }, 1000);
  };

  const closeSuccess = () => {
    setSuccessOrder(null);
  };

  if (successOrder) {
    return (
      <div className="dc-cart-page">
        <div className="container">
          <OrderSuccess order={successOrder} onClose={closeSuccess} />
        </div>
      </div>
    );
  }

  return (
    <div className="dc-cart-page">
      <div className="container">
        <motion.div
          className="dc-cart-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <span className="eyebrow">
              YOUR LITTLE PIECE OF HAPPINESS
            </span>
            <h1>
              Моя <span>корзина.</span>
            </h1>
            <p>
              {totalItems > 0
                ? `${totalItems} ${totalItems === 1 ? "позиция" : "позиций"} уже ждут вас.`
                : "Здесь собраны все ваши любимые вкусы."}
            </p>
          </div>

          <div className="dc-cart-heading-decoration">
            <ShoppingCart size={34} strokeWidth={1.2} />
            <span>{String(totalItems).padStart(2, "0")}</span>
          </div>
        </motion.div>

        <CartProgress currentStep={1} />

        {cartItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="dc-cart-layout">
            <section className="dc-cart-products">
              <div className="dc-cart-products-header">
                <div>
                  <h2>Ваш выбор</h2>
                  <span>{totalItems} товаров</span>
                </div>

                <button
                  type="button"
                  className="dc-cart-clear"
                  onClick={() => {
                    clearCart?.();
                    removePromo();
                    showToast?.("Корзина очищена", "info");
                  }}
                >
                  <Trash2 size={15} />
                  Очистить всё
                </button>
              </div>

              <div className="dc-cart-items-list">
                <AnimatePresence mode="popLayout">
                  {cartItems.map((item, index) => {
                    const cartId =
                      item.cartId ||
                      item.id + "-" + (item.selectedSize || "Medium");

                    return (
                      <CartItem
                        key={cartId}
                        item={item}
                        index={index}
                        onIncrease={() => increaseQuantity?.(cartId)}
                        onDecrease={() => decreaseQuantity?.(cartId)}
                        onRemove={() => removeFromCart?.(cartId)}
                      />
                    );
                  })}
                </AnimatePresence>
              </div>

              <Link to="/menu" className="dc-cart-back-menu">
                <ArrowLeft size={16} />
                Продолжить выбирать
              </Link>

              <div className="dc-cart-delivery-banner">
                <div className="dc-cart-delivery-icon">
                  <Gift size={23} />
                </div>

                <div>
                  <strong>
                    {subtotal >= FREE_DELIVERY_LIMIT
                      ? "Отлично! Доставка бесплатная"
                      : "Бесплатная доставка от 250 000 сум"}
                  </strong>

                  <p>
                    {subtotal >= FREE_DELIVERY_LIMIT
                      ? "Вы достигли минимальной суммы для бесплатной доставки."
                      : `Добавьте ещё ${formatPrice(
                          FREE_DELIVERY_LIMIT - subtotal
                        )}, чтобы получить бесплатную доставку.`}
                  </p>
                </div>

                <div className="dc-cart-delivery-progress">
                  <div>
                    <span
                      style={{
                        width: `${Math.min(
                          100,
                          (subtotal / FREE_DELIVERY_LIMIT) * 100
                        )}%`,
                      }}
                    />
                  </div>
                  <small>
                    {Math.min(
                      100,
                      Math.round((subtotal / FREE_DELIVERY_LIMIT) * 100)
                    )}
                    %
                  </small>
                </div>
              </div>
            </section>

            <aside className="dc-cart-summary">
              <div className="dc-cart-summary-top">
                <span className="eyebrow">THE FINAL TOUCH</span>
                <h2>Ваш заказ</h2>
                <p>Проверьте детали перед оформлением.</p>
              </div>

              <div className="dc-cart-summary-count">
                <span>
                  <ShoppingBag size={16} />
                  Товары ({totalItems})
                </span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="dc-cart-promo">
                <label>
                  <Tag size={15} />
                  Есть промокод?
                </label>

                {promo ? (
                  <div className="dc-promo-applied">
                    <div>
                      <CheckCircle2 size={17} />
                      <span>
                        <strong>{promo.code}</strong>
                        <small>{promo.description}</small>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={removePromo}
                      aria-label="Удалить промокод"
                    >
                      <X size={17} />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="dc-promo-input">
                      <input
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError("");
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") applyPromo();
                        }}
                        placeholder="Введите код"
                      />

                      <button type="button" onClick={applyPromo}>
                        Применить
                      </button>
                    </div>

                    {promoError && (
                      <span className="dc-promo-error">{promoError}</span>
                    )}

                    <div className="dc-promo-hint">
                      Попробуйте: DOUGH10, PIZZA15 или WELCOME
                    </div>
                  </>
                )}
              </div>

              <div className="dc-cart-summary-lines">
                <div>
                  <span>Стоимость товаров</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                <div>
                  <span>Доставка</span>
                  <strong className={delivery === 0 ? "free" : ""}>
                    {delivery === 0 ? "Бесплатно" : formatPrice(delivery)}
                  </strong>
                </div>

                {discount > 0 && (
                  <motion.div
                    className="dc-cart-discount-line"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span>Скидка</span>
                    <strong>− {formatPrice(discount)}</strong>
                  </motion.div>
                )}
              </div>

              <div className="dc-cart-total-line">
                <span>Итого</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <button
                type="button"
                className="btn btn-primary dc-cart-checkout"
                onClick={handleCheckout}
              >
                Перейти к оформлению
                <ArrowRight size={18} />
              </button>

              <div className="dc-cart-summary-footer">
                <div>
                  <ShieldCheck size={16} />
                  Безопасное оформление
                </div>
                <div>
                  <Clock3 size={16} />
                  Доставка 35–50 минут
                </div>
              </div>

              <div className="dc-cart-payment-icons">
                <span>UZCARD</span>
                <span>HUMO</span>
                <span>VISA</span>
                <span>MASTER CARD</span>
              </div>
            </aside>
          </div>
        )}

        <AnimatePresence>
          {checkoutOpen && (
            <CheckoutModal
              onClose={() => setCheckoutOpen(false)}
              onSubmit={handleOrderSubmit}
              total={total}
              loading={loading}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}