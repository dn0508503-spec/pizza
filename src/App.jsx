
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Locations from "./pages/Locations";

import {
  ShoppingBag,
  Heart,
  CheckCircle2,
  AlertCircle,
  X
} from "lucide-react";

/* =========================================
   DOUGH & CO. GLOBAL CONTEXT
========================================= */

const StoreContext = createContext(null);

export const useStore = () => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      "useStore must be used inside StoreProvider"
    );
  }

  return context;
};

/* =========================================
   TRANSLATIONS
========================================= */


 
const translations = {
  en: {
    // Navigation
    home: "Home",
    menu: "Menu",
    favorites: "Favorites",
    cart: "Your Cart",
    locations: "Locations",
    explore: "Explore Menu",
    add: "Add to Cart",
    checkout: "Checkout",
    emptyCart: "Your cart is waiting",
    emptyFavorites: "Nothing saved yet",
    total: "Total",
    delivery: "Delivery",
    freeDelivery: "Free delivery",
    search: "Search pizza...",
    popular: "Popular Pizzas",
    new: "New Arrivals",
    all: "All Pizzas",
    viewAll: "View All",
    remove: "Remove",
    quantity: "Quantity",
    continue: "Continue Shopping",
    orderSuccess: "Order placed successfully!",
    language: "Language",

    // Header
    brandCaption: "AUTHENTIC PIZZA CULTURE",
    switchLight: "Switch to light theme",
    switchDark: "Switch to dark theme",
    lightMode: "LIGHT",
    darkMode: "DARK",
    selectLanguage: "SELECT LANGUAGE",
    close: "Close",
    exploreBrand: "EXPLORE DOUGH & CO.",
    brandSignature: "MADE WITH PASSION. SERVED WITH LOVE.",
    openMenu: "Open navigation menu",

    // Home - Hero
    homeEyebrow: "CRAFTED WITH ITALIAN SOUL",
    homeDescription: "We believe every great day deserves a great pizza. Hand-stretched dough, fresh ingredients and a little Italian magic in every bite.",
    exploreMenu: "EXPLORE MENU",
    findUs: "FIND US",
    heroReview: "MADE FOR PEOPLE WHO LOVE GOOD FOOD",
    scrollDiscover: "SCROLL TO DISCOVER",

    // Home - Marquee
    freshDough: "FRESH DOUGH",
    realIngredients: "REAL INGREDIENTS",
    italianPassion: "ITALIAN PASSION",
    goodTimes: "GOOD TIMES",

    // Home - Featured
    crowdFavourites: "THE CROWD FAVOURITES",
    notJustPizza: "Not just pizza.",
    experience: "An experience.",
    featuredDescription: "A few of our most-loved creations. Made fresh, served hot and always worth sharing.",
    viewFullMenu: "VIEW FULL MENU",
    discoverAllPizzas: "DISCOVER ALL PIZZAS",

    // Home - Benefits
    difference: "THE DOUGH & CO. DIFFERENCE",
    goodPizza: "Good pizza.",
    noShortcuts: "No shortcuts.",
    benefitsDescription: "The little details make the biggest difference. Here's what goes into every pizza.",
    madeByHand: "MADE BY HAND",
    madeByHandDesc: "Our dough is carefully prepared and stretched by hand for that perfect texture.",
    freshIngredients: "FRESH INGREDIENTS",
    freshIngredientsDesc: "We choose quality ingredients and prepare every pizza fresh to order.",
    ovenBaked: "OVEN BAKED",
    ovenBakedDesc: "Every pizza is baked until the crust is golden and the cheese is beautifully melted.",
    madeWithLove: "MADE WITH LOVE",
    madeWithLoveDesc: "We put care into every detail, from the first stretch of dough to the final slice.",

    // Home - Story
    ourStory: "OUR LITTLE STORY",
    loveStory: "A love story",
    withPizza: "with pizza.",
    storyText1: "DOUGH & CO. started with one simple idea: pizza should be more than just food. It should bring people together, create memories and make ordinary moments feel special.",
    storyText2: "We care about the dough, the ingredients, the oven and every little detail that makes a great pizza truly unforgettable.",
    tastePassion: "TASTE OUR PASSION",

    // Home - Experience
    madeToOrder: "MADE TO ORDER",
    minPreparation: "MIN PREPARATION",
    deliveryService: "DELIVERY SERVICE",
    everySlice: "IN EVERY SLICE",

    // Home - Final CTA
    nextPizza: "YOUR NEXT FAVOURITE PIZZA IS HERE",
    oneMoreSlice: "ONE MORE",
    slice: "SLICE?",
    appetiteText: "You bring the appetite. We'll take care of the pizza.",
    orderPizza: "ORDER YOUR PIZZA",

    // Footer
    footerExplore: "EXPLORE",
    footerFindWay: "Find your way.",
    footerSayHello: "SAY HELLO",
    footerTalkPizza: "Let's talk pizza.",
    footerCall: "CALL US",
    footerEmail: "EMAIL",
    footerCity: "OUR CITY",
    footerComeHungry: "COME HUNGRY",
    footerWaiting: "We're waiting.",
    footerOpeningHours: "OPENING HOURS",
    footerWeekdays: "Monday — Friday",
    footerWeekend: "Saturday — Sunday",
    footerFreshPizza: "FRESH PIZZA EVERY DAY",
    footerLastSlice: "THE LAST SLICE",
    footerGoodFood: "GOOD FOOD.",
    footerGoodMood: "GOOD MOOD.",
    footerDiscover: "DISCOVER OUR MENU",
    footerMadeWith: "MADE WITH",
    footerRights: "ALL RIGHTS RESERVED.",
    backToTop: "Back to top"
  },

  ru: {
    // Navigation
    home: "Главная",
    menu: "Меню",
    favorites: "Избранное",
    cart: "Корзина",
    locations: "Рестораны",
    explore: "Открыть меню",
    add: "В корзину",
    checkout: "Оформить заказ",
    emptyCart: "Ваша корзина пока пуста",
    emptyFavorites: "Здесь пока ничего нет",
    total: "Итого",
    delivery: "Доставка",
    freeDelivery: "Бесплатная доставка",
    search: "Найти пиццу...",
    popular: "Популярные пиццы",
    new: "Новинки",
    all: "Все пиццы",
    viewAll: "Смотреть все",
    remove: "Удалить",
    quantity: "Количество",
    continue: "Продолжить покупки",
    orderSuccess: "Заказ успешно оформлен!",
    language: "Язык",

    // Header
    brandCaption: "КУЛЬТУРА НАСТОЯЩЕЙ ПИЦЦЫ",
    switchLight: "Включить светлую тему",
    switchDark: "Включить тёмную тему",
    lightMode: "СВЕТЛАЯ",
    darkMode: "ТЁМНАЯ",
    selectLanguage: "ВЫБЕРИТЕ ЯЗЫК",
    close: "Закрыть",
    exploreBrand: "ОТКРОЙТЕ DOUGH & CO.",
    brandSignature: "СДЕЛАНО С ЛЮБОВЬЮ. ПОДАЁТСЯ С ДУШОЙ.",
    openMenu: "Открыть меню навигации",

    // Home - Hero
    homeEyebrow: "С ИТАЛЬЯНСКОЙ ДУШОЙ",
    homeDescription: "Мы верим, что каждый прекрасный день заслуживает вкусной пиццы. Тесто ручной работы, свежие ингредиенты и немного итальянского волшебства в каждом кусочке.",
    exploreMenu: "ОТКРЫТЬ МЕНЮ",
    findUs: "НАЙТИ НАС",
    heroReview: "ДЛЯ ТЕХ, КТО ЛЮБИТ ВКУСНУЮ ЕДУ",
    scrollDiscover: "ЛИСТАЙТЕ НИЖЕ",

    // Home - Marquee
    freshDough: "СВЕЖЕЕ ТЕСТО",
    realIngredients: "НАТУРАЛЬНЫЕ ИНГРЕДИЕНТЫ",
    italianPassion: "ИТАЛЬЯНСКАЯ СТРАСТЬ",
    goodTimes: "ХОРОШИЕ МОМЕНТЫ",

    // Home - Featured
    crowdFavourites: "ЛЮБИМЦЫ НАШИХ ГОСТЕЙ",
    notJustPizza: "Это больше, чем пицца.",
    experience: "Это впечатление.",
    featuredDescription: "Наши самые любимые пиццы. Всегда свежие, горячие и созданные для того, чтобы делиться ими.",
    viewFullMenu: "СМОТРЕТЬ ВСЁ МЕНЮ",
    discoverAllPizzas: "ОТКРЫТЬ ВСЕ ПИЦЦЫ",

    // Home - Benefits
    difference: "ОСОБЕННОСТЬ DOUGH & CO.",
    goodPizza: "Вкусная пицца.",
    noShortcuts: "Без компромиссов.",
    benefitsDescription: "Именно детали создают разницу. Вот что делает нашу пиццу особенной.",
    madeByHand: "СДЕЛАНО ВРУЧНУЮ",
    madeByHandDesc: "Наше тесто тщательно готовится и растягивается вручную для идеальной текстуры.",
    freshIngredients: "СВЕЖИЕ ИНГРЕДИЕНТЫ",
    freshIngredientsDesc: "Мы выбираем качественные продукты и готовим каждую пиццу непосредственно перед подачей.",
    ovenBaked: "ИЗ ПЕЧИ",
    ovenBakedDesc: "Каждая пицца выпекается до золотистой корочки и идеально расплавленного сыра.",
    madeWithLove: "С ЛЮБОВЬЮ",
    madeWithLoveDesc: "Мы заботимся о каждой детали — от приготовления теста до последнего кусочка.",

    // Home - Story
    ourStory: "НАША ИСТОРИЯ",
    loveStory: "История любви",
    withPizza: "к пицце.",
    storyText1: "DOUGH & CO. началась с простой идеи: пицца должна быть чем-то большим, чем просто еда. Она должна объединять людей, создавать воспоминания и делать обычные моменты особенными.",
    storyText2: "Мы заботимся о тесте, ингредиентах, печи и каждой детали, которая делает пиццу по-настоящему незабываемой.",
    tastePassion: "ПОПРОБУЙТЕ НАШУ СТРАСТЬ",

    // Home - Experience
    madeToOrder: "ГОТОВИМ ПО ЗАКАЗУ",
    minPreparation: "МИНУТ НА ПРИГОТОВЛЕНИЕ",
    deliveryService: "СЛУЖБА ДОСТАВКИ",
    everySlice: "В КАЖДОМ КУСОЧКЕ",

    // Home - Final CTA
    nextPizza: "ВАША СЛЕДУЮЩАЯ ЛЮБИМАЯ ПИЦЦА УЖЕ ЗДЕСЬ",
    oneMoreSlice: "ЕЩЁ ОДИН",
    slice: "КУСОЧЕК?",
    appetiteText: "Вы приносите аппетит. О пицце позаботимся мы.",
    orderPizza: "ЗАКАЗАТЬ ПИЦЦУ",

    // Footer
    footerExplore: "ОБЗОР",
    footerFindWay: "Выбирайте свой путь.",
    footerSayHello: "СВЯЖИТЕСЬ С НАМИ",
    footerTalkPizza: "Давайте поговорим о пицце.",
    footerCall: "ПОЗВОНИТЕ НАМ",
    footerEmail: "ЭЛЕКТРОННАЯ ПОЧТА",
    footerCity: "НАШ ГОРОД",
    footerComeHungry: "ПРИХОДИТЕ ГОЛОДНЫМИ",
    footerWaiting: "Мы вас ждём.",
    footerOpeningHours: "ЧАСЫ РАБОТЫ",
    footerWeekdays: "Понедельник — пятница",
    footerWeekend: "Суббота — воскресенье",
    footerFreshPizza: "СВЕЖАЯ ПИЦЦА КАЖДЫЙ ДЕНЬ",
    footerLastSlice: "ПОСЛЕДНИЙ КУСОЧЕК",
    footerGoodFood: "ВКУСНАЯ ЕДА.",
    footerGoodMood: "ОТЛИЧНОЕ НАСТРОЕНИЕ.",
    footerDiscover: "ОТКРЫТЬ НАШЕ МЕНЮ",
    footerMadeWith: "СДЕЛАНО С",
    footerRights: "ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
    backToTop: "Наверх"
  },

  uz: {
    // Navigation
    home: "Bosh sahifa",
    menu: "Menyu",
    favorites: "Sevimlilar",
    cart: "Savat",
    locations: "Restoranlar",
    explore: "Menyuni ko'rish",
    add: "Savatga qo'shish",
    checkout: "Buyurtma berish",
    emptyCart: "Savatingiz hozircha bo'sh",
    emptyFavorites: "Hozircha saqlangan mahsulot yo'q",
    total: "Jami",
    delivery: "Yetkazib berish",
    freeDelivery: "Bepul yetkazib berish",
    search: "Pitsa qidirish...",
    popular: "Mashhur pitsalar",
    new: "Yangi mahsulotlar",
    all: "Barcha pitsalar",
    viewAll: "Barchasini ko'rish",
    remove: "O'chirish",
    quantity: "Miqdor",
    continue: "Xaridni davom ettirish",
    orderSuccess: "Buyurtma muvaffaqiyatli qabul qilindi!",
    language: "Til",

    // Header
    brandCaption: "HAQIQIY PITSA MADANIYATI",
    switchLight: "Yorug' mavzuga o'tish",
    switchDark: "Qorong'i mavzuga o'tish",
    lightMode: "YORUG'",
    darkMode: "QORONG'I",
    selectLanguage: "TILNI TANLANG",
    close: "Yopish",
    exploreBrand: "DOUGH & CO. BILAN TANISHING",
    brandSignature: "MEHR BILAN TAYYORLANGAN.",
    openMenu: "Navigatsiya menyusini ochish",

    // Home - Hero
    homeEyebrow: "ITALIYA RUHI BILAN TAYYORLANGAN",
    homeDescription: "Biz har bir ajoyib kun mazali pitsaga loyiq deb ishonamiz. Qo'lda tayyorlangan xamir, yangi masalliqlar va har bir luqmada italyan sehri.",
    exploreMenu: "MENYUNI KO'RISH",
    findUs: "BIZNI TOPING",
    heroReview: "MAZALI TAOMNI SEVUVCHILAR UCHUN",
    scrollDiscover: "KO'PROQ KO'RISH UCHUN PASTGA SURING",

    // Home - Marquee
    freshDough: "YANGI XAMIR",
    realIngredients: "TABIIY MASALLIQLAR",
    italianPassion: "ITALIYANCHA ISHTIYOQ",
    goodTimes: "YOQIMLI LAHZALAR",

    // Home - Featured
    crowdFavourites: "MEHMONLARIMIZ SEVIMLILARI",
    notJustPizza: "Bu shunchaki pitsa emas.",
    experience: "Bu haqiqiy taassurot.",
    featuredDescription: "Eng sevimli pitsalarimiz. Har doim yangi, issiq va baham ko'rishga arziydi.",
    viewFullMenu: "TO'LIQ MENYUNI KO'RISH",
    discoverAllPizzas: "BARCHA PITSALARNI KO'RISH",

    // Home - Benefits
    difference: "DOUGH & CO. FARQI",
    goodPizza: "Mazali pitsa.",
    noShortcuts: "Murosasiz sifat.",
    benefitsDescription: "Kichik detallar katta farq yaratadi. Har bir pitsamizning siri shunda.",
    madeByHand: "QO'LDA TAYYORLANADI",
    madeByHandDesc: "Xamirimiz mukammal tuzilishga ega bo'lishi uchun qo'lda tayyorlanadi va yoyiladi.",
    freshIngredients: "YANGI MASALLIQLAR",
    freshIngredientsDesc: "Biz sifatli masalliqlarni tanlaymiz va har bir pitsani buyurtma asosida tayyorlaymiz.",
    ovenBaked: "PECHDA PISHIRILADI",
    ovenBakedDesc: "Har bir pitsa tillarang qobiq va erigan pishloqqacha pishiriladi.",
    madeWithLove: "MEHR BILAN",
    madeWithLoveDesc: "Xamir tayyorlashdan tortib oxirgi bo'lakkacha har bir detalga e'tibor beramiz.",

    // Home - Story
    ourStory: "BIZNING HIKOYA",
    loveStory: "Pitsaga bo'lgan",
    withPizza: "muhabbat tarixi.",
    storyText1: "DOUGH & CO. oddiy bir g'oyadan boshlangan: pitsa shunchaki taom emas, balki odamlarni birlashtiradigan, xotiralar yaratadigan va oddiy lahzalarni o'zgacha qiladigan taom bo'lishi kerak.",
    storyText2: "Biz xamir, masalliqlar, pech va pitsani unutilmas qiladigan har bir mayda detalga e'tibor beramiz.",
    tastePassion: "BIZNING MAHORATIMIZNI TATIB KO'RING",

    // Home - Experience
    madeToOrder: "BUYURTMA ASOSIDA",
    minPreparation: "DAQIQADA TAYYOR",
    deliveryService: "YETKAZIB BERISH",
    everySlice: "HAR BIR BO'LAKDA",

    // Home - Final CTA
    nextPizza: "SIZNING NAVBATDAGI SEVIMLI PITSANGIZ SHU YERDA",
    oneMoreSlice: "YANA BIR",
    slice: "BO'LAKMI?",
    appetiteText: "Ishtahangizni olib keling. Pitsa haqida biz qayg'uramiz.",
    orderPizza: "PITSAGA BUYURTMA BERISH",

    // Footer
    footerExplore: "KO'RIB CHIQISH",
    footerFindWay: "O'zingizga kerakli bo'limni tanlang.",
    footerSayHello: "BIZ BILAN BOG'LANING",
    footerTalkPizza: "Pitsa haqida suhbatlashamiz.",
    footerCall: "QO'NG'IROQ QILING",
    footerEmail: "ELEKTRON POCHTA",
    footerCity: "SHAHRIMIZ",
    footerComeHungry: "ISHTAHA BILAN KELING",
    footerWaiting: "Sizni kutamiz.",
    footerOpeningHours: "ISH VAQTI",
    footerWeekdays: "Dushanba — Juma",
    footerWeekend: "Shanba — Yakshanba",
    footerFreshPizza: "HAR KUNI YANGI PITSA",
    footerLastSlice: "SO'NGGI BO'LAK",
    footerGoodFood: "MAZALI TAOM.",
    footerGoodMood: "AJOYIB KAYFIYAT.",
    footerDiscover: "MENYUMIZNI KO'RING",
    footerMadeWith: "BILAN YARATILDI",
    footerRights: "BARCHA HUQUQLAR HIMOYALANGAN.",
    backToTop: "Yuqoriga"
  },

  it: {
    // Navigation
    home: "Home",
    menu: "Menu",
    favorites: "Preferiti",
    cart: "Carrello",
    locations: "Ristoranti",
    explore: "Esplora il Menu",
    add: "Aggiungi al Carrello",
    checkout: "Procedi all'ordine",
    emptyCart: "Il tuo carrello è vuoto",
    emptyFavorites: "Nessun prodotto salvato",
    total: "Totale",
    delivery: "Consegna",
    freeDelivery: "Consegna gratuita",
    search: "Cerca pizza...",
    popular: "Pizze Popolari",
    new: "Novità",
    all: "Tutte le Pizze",
    viewAll: "Vedi Tutto",
    remove: "Rimuovi",
    quantity: "Quantità",
    continue: "Continua gli acquisti",
    orderSuccess: "Ordine effettuato con successo!",
    language: "Lingua",

    // Header
    brandCaption: "CULTURA DELLA PIZZA AUTENTICA",
    switchLight: "Attiva il tema chiaro",
    switchDark: "Attiva il tema scuro",
    lightMode: "CHIARO",
    darkMode: "SCURO",
    selectLanguage: "SELEZIONA LA LINGUA",
    close: "Chiudi",
    exploreBrand: "SCOPRI DOUGH & CO.",
    brandSignature: "CREATO CON PASSIONE. SERVITO CON AMORE.",
    openMenu: "Apri il menu di navigazione",

    // Home - Hero
    homeEyebrow: "CREATO CON ANIMA ITALIANA",
    homeDescription: "Crediamo che ogni bella giornata meriti una buona pizza. Impasto steso a mano, ingredienti freschi e un pizzico di magia italiana in ogni morso.",
    exploreMenu: "SCOPRI IL MENU",
    findUs: "DOVE SIAMO",
    heroReview: "CREATO PER CHI AMA IL BUON CIBO",
    scrollDiscover: "SCORRI PER SCOPRIRE",

    // Home - Marquee
    freshDough: "IMPASTO FRESCO",
    realIngredients: "INGREDIENTI VERI",
    italianPassion: "PASSIONE ITALIANA",
    goodTimes: "BEI MOMENTI",

    // Home - Featured
    crowdFavourites: "LE PREFERITE DI TUTTI",
    notJustPizza: "Non è solo pizza.",
    experience: "È un'esperienza.",
    featuredDescription: "Alcune delle nostre creazioni più amate. Fresche, calde e perfette da condividere.",
    viewFullMenu: "VEDI TUTTO IL MENU",
    discoverAllPizzas: "SCOPRI TUTTE LE PIZZE",

    // Home - Benefits
    difference: "LA DIFFERENZA DOUGH & CO.",
    goodPizza: "Buona pizza.",
    noShortcuts: "Nessuna scorciatoia.",
    benefitsDescription: "Sono i piccoli dettagli a fare la differenza. Ecco cosa rende speciale ogni pizza.",
    madeByHand: "FATTA A MANO",
    madeByHandDesc: "Il nostro impasto viene preparato e steso a mano per ottenere una consistenza perfetta.",
    freshIngredients: "INGREDIENTI FRESCHI",
    freshIngredientsDesc: "Scegliamo ingredienti di qualità e prepariamo ogni pizza al momento.",
    ovenBaked: "COTTA AL FORNO",
    ovenBakedDesc: "Ogni pizza viene cotta fino a ottenere una crosta dorata e formaggio perfettamente fuso.",
    madeWithLove: "FATTA CON AMORE",
    madeWithLoveDesc: "Curiamo ogni dettaglio, dalla preparazione dell'impasto fino all'ultima fetta.",

    // Home - Story
    ourStory: "LA NOSTRA STORIA",
    loveStory: "Una storia d'amore",
    withPizza: "con la pizza.",
    storyText1: "DOUGH & CO. è nata da un'idea semplice: la pizza deve essere più di un semplice cibo. Deve unire le persone, creare ricordi e rendere speciali i momenti quotidiani.",
    storyText2: "Ci prendiamo cura dell'impasto, degli ingredienti, del forno e di ogni piccolo dettaglio che rende una pizza davvero indimenticabile.",
    tastePassion: "ASSAPORA LA NOSTRA PASSIONE",

    // Home - Experience
    madeToOrder: "PREPARATA SU ORDINAZIONE",
    minPreparation: "MIN DI PREPARAZIONE",
    deliveryService: "SERVIZIO DI CONSEGNA",
    everySlice: "IN OGNI FETTA",

    // Home - Final CTA
    nextPizza: "LA TUA PROSSIMA PIZZA PREFERITA È QUI",
    oneMoreSlice: "UN'ALTRA",
    slice: "FETTA?",
    appetiteText: "Tu porta l'appetito. Alla pizza pensiamo noi.",
    orderPizza: "ORDINA LA TUA PIZZA",

    // Footer
    footerExplore: "ESPLORA",
    footerFindWay: "Trova la tua strada.",
    footerSayHello: "CONTATTACI",
    footerTalkPizza: "Parliamo di pizza.",
    footerCall: "CHIAMACI",
    footerEmail: "EMAIL",
    footerCity: "LA NOSTRA CITTÀ",
    footerComeHungry: "VIENI AFFAMATO",
    footerWaiting: "Ti aspettiamo.",
    footerOpeningHours: "ORARI DI APERTURA",
    footerWeekdays: "Lunedì — Venerdì",
    footerWeekend: "Sabato — Domenica",
    footerFreshPizza: "PIZZA FRESCA OGNI GIORNO",
    footerLastSlice: "L'ULTIMA FETTA",
    footerGoodFood: "BUON CIBO.",
    footerGoodMood: "BUON UMORE.",
    footerDiscover: "SCOPRI IL NOSTRO MENU",
    footerMadeWith: "FATTO CON",
    footerRights: "TUTTI I DIRITTI RISERVATI.",
    backToTop: "Torna su"
  }
};


/* =========================================
   STORAGE HELPERS
========================================= */

const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);

      return value
        ? JSON.parse(value)
        : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(value)
      );
    } catch (error) {
      console.error("Storage error:", error);
    }
  }
};

/* =========================================
   INITIAL STATE
========================================= */

const initialTheme =
  storage.get("dough-theme", "light");

const initialLanguage =
  storage.get("dough-language", "en");

const initialCart =
  storage.get("dough-cart", []);

const initialFavorites =
  storage.get("dough-favorites", []);

/* =========================================
   STORE PROVIDER
========================================= */

function StoreProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);

  const [language, setLanguage] = useState(
    initialLanguage
  );

  const [cart, setCart] = useState(initialCart);

  const [favorites, setFavorites] = useState(
    initialFavorites
  );

  const [toast, setToast] = useState(null);

  const [cartAnimation, setCartAnimation] =
    useState(false);

  const [isLoading, setIsLoading] = useState(true);

  /* =====================================
     PERSISTENT STORAGE
  ===================================== */

  useEffect(() => {
    storage.set("dough-theme", theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme =
      theme === "dark" ? "dark" : "light";
  }, [theme]);

  useEffect(() => {
    storage.set("dough-language", language);
  }, [language]);

  useEffect(() => {
    storage.set("dough-cart", cart);
  }, [cart]);

  useEffect(() => {
    storage.set("dough-favorites", favorites);
  }, [favorites]);

  /* =====================================
     LOADING
  ===================================== */

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  /* =====================================
     NOTIFICATIONS
  ===================================== */

  const showToast = useCallback(
    (message, type = "success") => {
      setToast({
        id: Date.now(),
        message,
        type
      });
    },
    []
  );

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  /* =====================================
     THEME
  ===================================== */

  const toggleTheme = useCallback(() => {
    setTheme(current =>
      current === "light" ? "dark" : "light"
    );
  }, []);

  /* =====================================
     LANGUAGE
  ===================================== */

  const changeLanguage = useCallback(nextLanguage => {
    if (translations[nextLanguage]) {
      setLanguage(nextLanguage);
    }
  }, []);

  const t = useCallback(
    key => {
      return (
        translations[language]?.[key] ||
        translations.en[key] ||
        key
      );
    },
    [language]
  );

  /* =====================================
     CART
  ===================================== */

  const addToCart = useCallback(
    (product, size = "Medium") => {
      if (!product || product.id === undefined) {
        showToast("Invalid product", "error");
        return;
      }

      const cartId = `${product.id}-${size}`;

      setCart(current => {
        const existing = current.find(
          item => item.cartId === cartId
        );

        if (existing) {
          return current.map(item =>
            item.cartId === cartId
              ? {
                  ...item,
                  quantity: item.quantity + 1
                }
              : item
          );
        }

        return [
          ...current,
          {
            ...product,
            cartId,
            selectedSize: size,
            quantity: 1
          }
        ];
      });

      setCartAnimation(true);

      window.setTimeout(() => {
        setCartAnimation(false);
      }, 650);

      showToast(
        `${product.name} added to cart`
      );
    },
    [showToast]
  );

  const removeFromCart = useCallback(id => {
    setCart(current =>
      current.filter(item => item.cartId !== id)
    );
  }, []);

  const increaseQuantity = useCallback(id => {
    setCart(current =>
      current.map(item =>
        item.cartId === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  }, []);

  const decreaseQuantity = useCallback(id => {
    setCart(current =>
      current
        .map(item =>
          item.cartId === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  /* =====================================
     FAVORITES
  ===================================== */

  const toggleFavorite = useCallback(
    product => {
      if (!product || product.id === undefined) {
        return;
      }

      const exists = favorites.some(
        item => item.id === product.id
      );

      if (exists) {
        setFavorites(current =>
          current.filter(
            item => item.id !== product.id
          )
        );

        showToast("Removed from favorites");
      } else {
        setFavorites(current => [
          ...current,
          product
        ]);

        showToast("Added to favorites");
      }
    },
    [favorites, showToast]
  );

  const isFavorite = useCallback(
    id => favorites.some(item => item.id === id),
    [favorites]
  );

  const removeFavorite = useCallback(id => {
    setFavorites(current =>
      current.filter(item => item.id !== id)
    );
  }, []);

  /* =====================================
     TOTALS
  ===================================== */

  const cartCount = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + item.price * item.quantity,
        0
      ),
    [cart]
  );

  const deliveryPrice =
    subtotal === 0 || subtotal >= 250000
      ? 0
      : 20000;

  const total = subtotal + deliveryPrice;

  /* =====================================
     CONTEXT VALUE
  ===================================== */

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      setTheme,

      language,
      changeLanguage,
      t,

      cart,
      cartCount,
      subtotal,
      deliveryPrice,
      total,

      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,

      favorites,
      toggleFavorite,
      removeFavorite,
      isFavorite,

      toast,
      showToast,
      hideToast,

      cartAnimation,
      isLoading
    }),
    [
      theme,
      toggleTheme,
      language,
      changeLanguage,
      t,
      cart,
      cartCount,
      subtotal,
      deliveryPrice,
      total,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      favorites,
      toggleFavorite,
      removeFavorite,
      isFavorite,
      toast,
      showToast,
      hideToast,
      cartAnimation,
      isLoading
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

/* =========================================
   PAGE TRANSITIONS
========================================= */

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{
          opacity: 0,
          y: 18,
          filter: "blur(8px)"
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)"
        }}
        exit={{
          opacity: 0,
          y: -12,
          filter: "blur(5px)"
        }}
        transition={{
          duration: 0.38,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/favorites"
            element={<Favorites />}
          />
          <Route
            path="/locations"
            element={<Locations />}
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

/* =========================================
   TOAST NOTIFICATION
========================================= */

function ToastContainer() {
  const { toast, hideToast } = useStore();

  if (!toast) return null;

  const Icon =
    toast.type === "error"
      ? AlertCircle
      : CheckCircle2;

  return (
    <AnimatePresence>
      <motion.div
        className={`toast-notification ${
          toast.type === "error" ? "error" : ""
        }`}
        initial={{
          opacity: 0,
          x: 60,
          scale: 0.9
        }}
        animate={{
          opacity: 1,
          x: 0,
          scale: 1
        }}
        exit={{
          opacity: 0,
          x: 60,
          scale: 0.9
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 25
        }}
      >
        <Icon size={21} />

        <span>{toast.message}</span>

        <button
          onClick={hideToast}
          aria-label="Close notification"
        >
          <X size={17} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

/* =========================================
   PRELOADER
========================================= */

function Preloader() {
  const { isLoading } = useStore();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.65 }
          }}
        >
          <motion.div
            className="preloader-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="preloader-symbol">
              D<span>&</span>C
            </div>

            <div className="preloader-name">
              DOUGH & CO.
            </div>

            <div className="preloader-line">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.75 }}
              />
            </div>

            <p>CRAFTED WITH PASSION</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================
   APPLICATION
========================================= */

function Application() {
  const { theme } = useStore();

  return (
    <div className={`app theme-${theme}`}>
      <Preloader />

      <Header />

      <main className="main-content">
        <AnimatedRoutes />
      </main>

      <Footer />

      <ToastContainer />

      <motion.button
        className="floating-cart-button"
        aria-label="Open cart"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          window.location.href = "/cart";
        }}
      >
        <ShoppingBag size={21} />
      </motion.button>
    </div>
  );
}

/* =========================================
   ROOT
========================================= */

export default function App() {
  return (
    <StoreProvider>
      <Application />
    </StoreProvider>
  );
}

