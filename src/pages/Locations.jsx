import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  Clock3,
  Phone,
  Navigation,
  ArrowUpRight,
  ArrowRight,
  Bike,
  ShoppingBag,
  Search,
  X,
  Utensils,
  CalendarDays,
  ChevronDown,
  Store,
  Sparkles,
  Heart,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { useStore } from "../App";

const locations = [
  {
    id: 1,
    name: "DOUGH & CO. Chilonzor",
    district: "Чиланзар",
    address: "Чиланзарский район, Ташкент, Узбекистан",
    description:
      "Уютное пространство для встреч с друзьями, семейных ужинов и любимой пиццы.",
    hours: "Ежедневно, 10:00–23:00",
    phone: "+998 71 200 20 20",
    deliveryTime: "25–35 мин",
    pickupTime: "15–20 мин",
    services: ["Доставка", "Самовывоз", "Зал"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Современный уютный интерьер ресторана",
    tag: "Для встреч",
    color: "lavender",
    mapQuery: "Chilonzor, Tashkent, Uzbekistan",
  },
  {
    id: 2,
    name: "DOUGH & CO. Yunusobod",
    district: "Юнусабад",
    address: "Юнусабадский район, Ташкент, Узбекистан",
    description:
      "Современная атмосфера, свежая пицца из печи и место для небольшого перерыва.",
    hours: "Ежедневно, 10:00–23:00",
    phone: "+998 71 200 20 21",
    deliveryTime: "30–40 мин",
    pickupTime: "15–20 мин",
    services: ["Доставка", "Самовывоз", "Зал"],
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Интерьер пиццерии с деревянной мебелью",
    tag: "Атмосфера",
    color: "peach",
    mapQuery: "Yunusabad, Tashkent, Uzbekistan",
  },
  {
    id: 3,
    name: "DOUGH & CO. Mirzo Ulugbek",
    district: "Мирзо-Улугбек",
    address: "Мирзо-Улугбекский район, Ташкент, Узбекистан",
    description:
      "Любимое место для вкусного обеда, спокойного вечера и горячей пиццы.",
    hours: "Ежедневно, 10:00–23:00",
    phone: "+998 71 200 20 22",
    deliveryTime: "25–40 мин",
    pickupTime: "15–25 мин",
    services: ["Доставка", "Самовывоз", "Зал"],
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Стильный зал ресторана",
    tag: "Для семьи",
    color: "rose",
    mapQuery: "Mirzo Ulugbek, Tashkent, Uzbekistan",
  },
];

const filters = ["Все филиалы", "Доставка", "Самовывоз", "Зал"];

function LocationCard({ location, index, onSelect, selected }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.mapQuery
  )}`;

  return (
    <motion.article
      className={`dc-location-card ${selected ? "is-selected" : ""}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -7 }}
    >
      <div className="dc-location-card-image">
        <img src={location.image} alt={location.imageAlt} loading="lazy" />

        <span className="dc-location-tag">
          <Sparkles size={13} />
          {location.tag}
        </span>

        <span className="dc-location-number">
          0{location.id}
        </span>

        <button
          type="button"
          className="dc-location-image-button"
          onClick={() => onSelect(location)}
          aria-label={`Подробнее о филиале ${location.name}`}
        >
          <ArrowUpRight size={21} />
        </button>
      </div>

      <div className="dc-location-card-content">
        <div className="dc-location-card-heading">
          <div>
            <span className="dc-location-district">
              {location.district}
            </span>
            <h3>{location.name}</h3>
          </div>

          <span className="dc-location-pin">
            <MapPin size={18} />
          </span>
        </div>

        <p className="dc-location-description">
          {location.description}
        </p>

        <div className="dc-location-info">
          <div className="dc-location-info-row">
            <MapPin size={16} />
            <span>{location.address}</span>
          </div>

          <div className="dc-location-info-row">
            <Clock3 size={16} />
            <span>{location.hours}</span>
          </div>

          <div className="dc-location-info-row">
            <Phone size={16} />
            <a href={`tel:${location.phone.replaceAll(" ", "")}`}>
              {location.phone}
            </a>
          </div>
        </div>

        <div className="dc-location-service-list">
          {location.services.map((service) => (
            <span key={service}>
              {service === "Доставка" && <Bike size={13} />}
              {service === "Самовывоз" && <ShoppingBag size={13} />}
              {service === "Зал" && <Utensils size={13} />}
              {service}
            </span>
          ))}
        </div>

        <div className="dc-location-card-bottom">
          <div className="dc-location-times">
            <span>
              <Bike size={14} />
              {location.deliveryTime}
            </span>
            <span>
              <ShoppingBag size={14} />
              {location.pickupTime}
            </span>
          </div>

          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="dc-location-directions"
          >
            Маршрут
            <Navigation size={15} />
          </a>
        </div>

        <button
          type="button"
          className="dc-location-details-button"
          onClick={() => onSelect(location)}
        >
          Подробнее о филиале
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.article>
  );
}

function LocationDetails({ location, onClose }) {
  if (!location) return null;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.mapQuery
  )}`;

  return (
    <motion.div
      className="dc-location-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="dc-location-modal"
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.97 }}
        transition={{ duration: 0.3 }}
      >
        <button
          type="button"
          className="dc-location-modal-close"
          onClick={onClose}
          aria-label="Закрыть"
        >
          <X size={20} />
        </button>

        <div className="dc-location-modal-image">
          <img src={location.image} alt={location.imageAlt} />
          <span>{location.district}</span>
        </div>

        <div className="dc-location-modal-body">
          <span className="dc-location-overline">
            DOUGH & CO. / OUR LOCATIONS
          </span>

          <h2>{location.name}</h2>
          <p>{location.description}</p>

          <div className="dc-location-modal-details">
            <div>
              <MapPin size={18} />
              <section>
                <strong>Адрес</strong>
                <span>{location.address}</span>
              </section>
            </div>

            <div>
              <Clock3 size={18} />
              <section>
                <strong>Время работы</strong>
                <span>{location.hours}</span>
              </section>
            </div>

            <div>
              <Phone size={18} />
              <section>
                <strong>Телефон</strong>
                <a href={`tel:${location.phone.replaceAll(" ", "")}`}>
                  {location.phone}
                </a>
              </section>
            </div>

            <div>
              <Bike size={18} />
              <section>
                <strong>Доставка</strong>
                <span>{location.deliveryTime}</span>
              </section>
            </div>
          </div>

          <div className="dc-location-modal-actions">
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="dc-location-primary-action"
            >
              Построить маршрут
              <ExternalLink size={16} />
            </a>

            <a
              href={`tel:${location.phone.replaceAll(" ", "")}`}
              className="dc-location-secondary-action"
            >
              <Phone size={16} />
              Позвонить
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Locations() {
  const { showToast } = useStore();

  const [activeFilter, setActiveFilter] = useState("Все филиалы");
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const filteredLocations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return locations.filter((location) => {
      const matchesSearch =
        !normalizedSearch ||
        location.name.toLowerCase().includes(normalizedSearch) ||
        location.district.toLowerCase().includes(normalizedSearch) ||
        location.address.toLowerCase().includes(normalizedSearch);

      const matchesFilter =
        activeFilter === "Все филиалы" ||
        location.services.includes(activeFilter);

      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, search]);

  const visibleLocations = showAll
    ? filteredLocations
    : filteredLocations.slice(0, 3);

  const handleContact = () => {
    showToast?.("Свяжитесь с нами по телефону филиала", "info");
  };

  return (
    <main className="dc-locations-page">
      {/* HERO */}
      <section className="dc-locations-hero">
        <div className="dc-locations-hero-decoration dc-locations-decoration-one" />
        <div className="dc-locations-hero-decoration dc-locations-decoration-two" />

        <div className="dc-locations-hero-content">
          <motion.div
            className="dc-locations-breadcrumb"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Наши филиалы</span>
          </motion.div>

          <motion.span
            className="dc-location-overline"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <MapPin size={15} />
            FIND YOUR DOUGH & CO.
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7 }}
          >
            Вкусная пицца.
            <br />
            <em>Совсем рядом.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
          >
            Выбирайте удобный филиал, приходите к нам в гости
            или заказывайте любимую пиццу домой.
          </motion.p>

          <motion.div
            className="dc-locations-hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38 }}
          >
            <a href="#all-locations" className="dc-locations-main-button">
              Найти филиал
              <ArrowDownIcon />
            </a>

            <Link to="/menu" className="dc-locations-text-button">
              Посмотреть меню
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="dc-locations-hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div>
              <strong>03</strong>
              <span>Примера филиалов</span>
            </div>
            <div>
              <strong>7/7</strong>
              <span>Работаем ежедневно</span>
            </div>
            <div>
              <strong>25+</strong>
              <span>Минут до доставки</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="dc-locations-hero-visual"
          initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
        >
          <div className="dc-locations-hero-photo">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1300&q=90"
              alt="Интерьер ресторана DOUGH & CO."
            />
          </div>

          <motion.div
            className="dc-locations-floating-note"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="dc-locations-note-icon">
              <Heart size={18} fill="currentColor" />
            </span>
            <div>
              <strong>Made with love</strong>
              <span>Каждый день для вас</span>
            </div>
          </motion.div>

          <div className="dc-locations-photo-caption">
            <span>01 / OUR SPACE</span>
            <strong>Come hungry. Leave happy.</strong>
          </div>
        </motion.div>
      </section>

      {/* QUICK BENEFITS */}
      <section className="dc-locations-benefits">
        <div className="dc-locations-benefit">
          <span><Bike size={21} /></span>
          <div>
            <strong>Быстрая доставка</strong>
            <p>Горячая пицца прямо к двери</p>
          </div>
        </div>

        <div className="dc-locations-benefit">
          <span><ShoppingBag size={21} /></span>
          <div>
            <strong>Удобный самовывоз</strong>
            <p>Заберите заказ без ожидания</p>
          </div>
        </div>

        <div className="dc-locations-benefit">
          <span><Utensils size={21} /></span>
          <div>
            <strong>Уютный зал</strong>
            <p>Приходите провести время вместе</p>
          </div>
        </div>
      </section>

      {/* LOCATIONS LIST */}
      <section className="dc-locations-list-section" id="all-locations">
        <div className="dc-locations-section-heading">
          <div>
            <span className="dc-location-overline">
              <Store size={15} />
              OUR RESTAURANTS
            </span>
            <h2>
              Найдите свой
              <br />
              <em>DOUGH & CO.</em>
            </h2>
          </div>

          <p>
            Каждый филиал — это свежая пицца, приятная атмосфера
            и внимание к деталям.
          </p>
        </div>

        <div className="dc-locations-toolbar">
          <div className="dc-locations-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Поиск по району или филиалу..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Очистить поиск"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="dc-locations-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {visibleLocations.length > 0 ? (
            <motion.div
              className="dc-locations-grid"
              key={`${activeFilter}-${search}-${showAll}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {visibleLocations.map((location, index) => (
                <LocationCard
                  key={location.id}
                  location={location}
                  index={index}
                  selected={selectedLocation?.id === location.id}
                  onSelect={setSelectedLocation}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="dc-locations-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span><Search size={28} /></span>
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить поисковый запрос или фильтр.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("Все филиалы");
                }}
              >
                Сбросить фильтры
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredLocations.length > 3 && (
          <button
            type="button"
            className="dc-locations-show-more"
            onClick={() => setShowAll((current) => !current)}
          >
            {showAll ? "Свернуть" : "Показать все филиалы"}
            <ChevronDown
              size={17}
              className={showAll ? "rotated" : ""}
            />
          </button>
        )}
      </section>

      {/* MAP / FIND US */}
      <section className="dc-locations-map-section">
        <div className="dc-locations-map-copy">
          <span className="dc-location-overline">
            <Navigation size={15} />
            COME VISIT US
          </span>

          <h2>
            Встретимся
            <br />
            <em>за пиццей?</em>
          </h2>

          <p>
            Выберите филиал, постройте маршрут и загляните к нам.
            Будем рады видеть вас!
          </p>

          <div className="dc-locations-map-details">
            <div>
              <CalendarDays size={19} />
              <span>
                <strong>Каждый день</strong>
                10:00 — 23:00
              </span>
            </div>

            <div>
              <MessageCircle size={19} />
              <span>
                <strong>Есть вопросы?</strong>
                Позвоните в выбранный филиал
              </span>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Tashkent%2C%20Uzbekistan"
            target="_blank"
            rel="noreferrer"
            className="dc-locations-map-button"
          >
            Открыть карту
            <ExternalLink size={16} />
          </a>
        </div>

        <div className="dc-locations-map-visual">
          <div className="dc-locations-map-image">
            <img
              src="https://images.unsplash.com/photo-1524666041070-9e8767e6ec2a?auto=format&fit=crop&w=1200&q=85"
              alt="Карта города и улиц"
            />

            <div className="dc-locations-map-overlay">
              <motion.div
                className="dc-locations-map-marker marker-one"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <MapPin size={23} fill="currentColor" />
                <span>Chilonzor</span>
              </motion.div>

              <motion.div
                className="dc-locations-map-marker marker-two"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.4 }}
              >
                <MapPin size={23} fill="currentColor" />
                <span>Yunusobod</span>
              </motion.div>

              <motion.div
                className="dc-locations-map-marker marker-three"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
              >
                <MapPin size={23} fill="currentColor" />
                <span>Mirzo Ulugbek</span>
              </motion.div>
            </div>

            <div className="dc-locations-map-label">
              <span className="dc-locations-map-label-dot" />
              <div>
                <strong>DOUGH & CO.</strong>
                <span>Tashkent, Uzbekistan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="dc-locations-final-cta">
        <div className="dc-locations-cta-decoration" />
        <div className="dc-locations-cta-content">
          <span>YOUR TABLE IS WAITING</span>
          <h2>
            Хорошая пицца.
            <br />
            <em>Хорошая компания.</em>
          </h2>
          <p>Выберите любимую пиццу и сделайте сегодняшний день вкуснее.</p>

          <div className="dc-locations-cta-actions">
            <Link to="/menu">
              Открыть меню
              <ArrowUpRight size={18} />
            </Link>
            <button type="button" onClick={handleContact}>
              <Phone size={17} />
              Связаться с нами
            </button>
          </div>
        </div>

        <div className="dc-locations-cta-image">
          <img
            src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1000&q=85"
            alt="Свежая пицца на столе"
          />
        </div>
      </section>

      <AnimatePresence>
        {selectedLocation && (
          <LocationDetails
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowRight size={17} className="dc-location-arrow-down" />;
}