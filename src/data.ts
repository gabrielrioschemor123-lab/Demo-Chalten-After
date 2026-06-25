import { Product, Category } from "./types";

export const CATEGORIES: Category[] = [
  { id: "desayuno-merienda", name: "Desayuno y Merienda", iconName: "Coffee" },
  { id: "para-picar", name: "Para Picar", iconName: "Utensils" },
  { id: "carnes", name: "Carnes al Sous Vide", iconName: "Flame" },
  { id: "pastas", name: "Pastas", iconName: "Soup" },
  { id: "milanesas", name: "Milanesas", iconName: "ChefHat" },
  { id: "pollo", name: "Pollo & Supremas", iconName: "Drumstick" },
  { id: "sandwichs", name: "Sándwiches", iconName: "Sandwich" },
  { id: "burguers", name: "Burgers", iconName: "Beef" },
  { id: "ensaladas", name: "Ensaladas", iconName: "Apple" },
  { id: "pizzas-caseras", name: "Pizzas Caseras", iconName: "Pizza" },
  { id: "pizzas-integrales", name: "Pizzas Integrales", iconName: "Sprout" },
  { id: "bebidas-sin-alcohol", name: "Bebidas sin Alcohol", iconName: "CupSoda" },
  { id: "mocktails", name: "Mocktails & Licuados", iconName: "GlassWater" },
  { id: "cervezas", name: "Cervezas", iconName: "Beer" },
  { id: "vinos-espumantes", name: "Vinos y Espumantes", iconName: "Wine" },
  { id: "cocktails-directos", name: "Cocktails Directos", iconName: "GlassWater" },
  { id: "cocktails-clasicos-autor", name: "Cocktails Clásicos y Autor", iconName: "Sparkles" },
  { id: "whiskies-medidas", name: "Whiskies y Medidas", iconName: "Sparkles" },
  { id: "postres", name: "Postres", iconName: "Cake" }
];

export const PRODUCTS: Product[] = [
  // --- DESAYUNO Y MERIENDA ---
  {
    id: "de-campo",
    name: "De Campo",
    description: "Infusión (café con leche, te o lagrima) jugo de naranja, tostadas en pan de campo, queso crema o manteca y dulce de leche o mermelada.",
    price: 9000,
    category: "desayuno-merienda",
    subcategory: "Desayunos - Meriendas",
    tags: ["Tostadas", "Jugo Naranja"],
    popular: true,
    image: "https://i.postimg.cc/pdXvnV1F/190f84b3-e286-4a55-9298-bf9c741319f1.jpg"
  },
  {
    id: "proteico",
    name: "Proteico",
    description: "Infusión (café con leche, te o lagrima) jugo de naranja, tostadas de pan de masa madre con semillas, mermelada casera, queso crema, huevo revuelto, yogurt con granola, frutas de estación, frutos secos y medialunas.",
    price: 35000,
    category: "desayuno-merienda",
    subcategory: "Desayunos - Meriendas",
    tags: ["Masa Madre", "Huevo Revuelto", "Frutas", "Yogurt"],
    popular: true,
    image: "https://i.postimg.cc/pd1whfF1/1811184495597904740.jpg"
  },
  {
    id: "brunch",
    name: "Brunch",
    description: "Infusión caliente (café con leche, te o lagrima) o licuado, huevo revuelto, tostadas de pan de masa madre integral, queso crema, jamón natural, miel, medialunas y jugo de naranja.",
    price: 28000,
    category: "desayuno-merienda",
    subcategory: "Desayunos - Meriendas",
    tags: ["Jamón", "Miel", "Masa Madre"],
    popular: false,
    image: "https://i.postimg.cc/HsZ9C6D3/7274145d-d851-4fa1-9909-c9a34cb483f2.jpg"
  },
  {
    id: "cheesecake",
    name: "Cheesecake con Frutos Rojos",
    description: "",
    price: 8800,
    category: "desayuno-merienda",
    subcategory: "Tortas - Tartas",
    tags: ["Frutos Rojos", "Dulce"],
    image: "https://i.postimg.cc/x1L8PdRc/10778229402219929308.jpg"
  },
  {
    id: "apple-crumble",
    name: "Crumble De Manzana Y Canela",
    description: "",
    price: 9000,
    category: "desayuno-merienda",
    subcategory: "Tortas - Tartas",
    tags: ["Manzana", "Canela"],
    image: "https://i.postimg.cc/DzMzvbfx/008c1380-2746-4f95-a5f5-1b818a0704b9.jpg"
  },
  {
    id: "brownie",
    name: "Brownie",
    description: "Brownie americano de chocolate semi-amargo y nueces.",
    price: 7500,
    category: "desayuno-merienda",
    subcategory: "Tortas - Tartas",
    tags: ["Chocolate", "Nueces"],
    image: "https://i.postimg.cc/4NWRRRxq/watermarked-img-18177624741480521185.jpg"
  },
  {
    id: "medialuna-dulce",
    name: "Medialuna Dulce",
    description: "",
    price: 1600,
    category: "desayuno-merienda",
    subcategory: "Platitos Ricos",
    tags: ["Clásico", "Medialuna"],
    image: "https://i.postimg.cc/DzsNZ9n9/e2559e89-7779-4abd-ae83-abdba174ec3c.jpg"
  },
  {
    id: "bowl",
    name: "Bowl",
    description: "Yogurt, granola, semillas y frutas de estación",
    price: 8000,
    category: "desayuno-merienda",
    subcategory: "Platitos Ricos",
    tags: ["Yogurt", "Granola", "Frutas"],
    image: "https://i.postimg.cc/MZs9W61P/87323251-cf52-47dc-be00-bcbd12e0c6d7.jpg"
  },
  {
    id: "te-caliente",
    name: "Té",
    description: "",
    price: 3000,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Infusiones"],
    image: "https://i.postimg.cc/NMjRVXCc/4d5691e7-3304-47cd-8dd6-a330ca98a437.jpg"
  },
  {
    id: "cafe-chico",
    name: "Café Chico",
    description: "",
    price: 3200,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Espresso"]
  },
  {
    id: "cafe-mediano",
    name: "Café Mediano",
    description: "Negro, cortado, con crema o lágrima.",
    price: 3600,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Espresso", "Cortado"]
  },
  {
    id: "cafe-doble-rec",
    name: "Café Doble",
    description: "Negro, cortado o lágrima.",
    price: 5000,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Doble Shot"]
  },
  {
    id: "cafe-con-leche-item",
    name: "Café Con Leche",
    description: "",
    price: 5000,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Clásico", "Leche"]
  },
  {
    id: "submarino-caliente",
    name: "Submarino",
    description: "",
    price: 6000,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Chocolate"]
  },
  {
    id: "capuccino-rec",
    name: "Capuccino",
    description: "",
    price: 6000,
    category: "desayuno-merienda",
    subcategory: "Tés y Cafés",
    tags: ["Espuma", "Chocolate", "Canela"]
  },

  // --- PARA PICAR ---
  {
    id: "tabla-after-pican",
    name: "Tabla After Pican 4 Comen 2",
    description: "Tabla caliente contiene: rabas, langostinos rebozados, milanesas de carne/pollo, aceitunas, papas fritas, pollo frito, tequeños de Guanare, pan de la casa y aderezos.",
    price: 77000,
    category: "para-picar",
    subcategory: "Picadas",
    badge: "Abundante",
    tags: ["Caliente", "Rabas", "Tequeños", "Papas Fritas"],
    popular: true
  },
  {
    id: "tabla-pampeana-x4",
    name: "Tabla Pampeana X4",
    description: "Chorizo seco - Queso Pategrás – Queso Azul – Queso Dambo – Bondiola – Jamón Crudo – Jamón Cocido natural – Salame picado fino y grueso - Aceitunas.",
    price: 60000,
    category: "para-picar",
    subcategory: "Picadas",
    tags: ["Fiambres", "Quesos", "Chorizo Seco"]
  },
  {
    id: "tabla-pampeana-x2",
    name: "Tabla Pampeana X2",
    description: "Chorizo seco - Queso Pategrás – Queso Azul – Queso Dambo – Bondiola – Jamón Crudo – Jamón Cocido natural – Salame picado fino y grueso - Aceitunas.",
    price: 45000,
    category: "para-picar",
    subcategory: "Picadas",
    tags: ["Fiambres", "Quesos", "Chorizo Seco"]
  },
  {
    id: "papas-americana-item",
    name: "Papas Americana",
    description: "Papas con cheddar, panceta y verdeo.",
    price: 15000,
    category: "para-picar",
    subcategory: "Papas",
    tags: ["Cheddar", "Panceta", "Verdeo"],
    popular: true
  },
  {
    id: "papas-gramajo-item",
    name: "Papas Gramajo",
    description: "Papas con huevo revuelto, jamón cocido, pimiento y cebolla.",
    price: 13500,
    category: "para-picar",
    subcategory: "Papas",
    tags: ["Huevo Revuelto", "Jamón Cocido"]
  },
  {
    id: "papas-provenzal-item",
    name: "Papas Provenzal",
    description: "Papas fritas salteadas en manteca provenzal.",
    price: 12000,
    category: "para-picar",
    subcategory: "Papas",
    tags: ["Manteca", "Provenzal"]
  },
  {
    id: "rabas-para-picar",
    name: "Rabas",
    description: "Anillas de calamar tiernas con rebozado crujiente y limón.",
    price: 26500,
    category: "para-picar",
    subcategory: "Rebozados",
    tags: ["Calamares", "Frito"],
    popular: true
  },
  {
    id: "bastones-mozzarella",
    name: "Bastones De Mozzarella",
    description: "Bastones crujientes rellenos de mozzarella fundida.",
    price: 14500,
    category: "para-picar",
    subcategory: "Rebozados",
    tags: ["Queso Mozzarella", "Frito"]
  },
  {
    id: "tortilla-de-papa-item",
    name: "Tortilla De Papa",
    description: "Papa, cebolla, huevo, perejil, rúcula, jamón crudo y alioli.",
    price: 12000,
    category: "para-picar",
    subcategory: "Tortillas",
    tags: ["Española", "Alioli", "Jamón Crudo"]
  },

  // --- CARNES AL SOUS VIDE ---
  {
    id: "bife-de-chorizo",
    name: "Bife De Chorizo",
    description: "COCINADO AL SOUS VIDE, ACOMPAÑADO DE PAPAS NOISETTE Y UNA SALSA DEMI-GLACE",
    price: 35000,
    category: "carnes",
    tags: ["Sous Vide", "Bife", "Recomendado"],
    popular: true
  },
  {
    id: "matambre-a-la-pizza",
    name: "Matambre A La Pizza",
    description: "Acompañado de unas papas doble coccion",
    price: 25000,
    category: "carnes",
    tags: ["Matambre", "Papas"]
  },
  {
    id: "vacio-al-plato",
    name: "Vacio Al Plato",
    description: "Sale con puré de papa. Todas nuestras carnes se cocinan al sous vidé, técnica de cocina al vacío.",
    price: 33000,
    category: "carnes",
    tags: ["Vacío", "Puré"]
  },
  {
    id: "bondiola-al-plato",
    name: "Bondiola Al Plato",
    description: "Sale con puré de batata y tomates asados. Todas nuestras carnes se cocinan al sous vidé, técnica de cocina al vacío.",
    price: 31000,
    category: "carnes",
    tags: ["Bondiola", "Puré Batata"]
  },
  {
    id: "pollo-grille",
    name: "Pollo Grille",
    description: "PECHUGA DE POLLO A LA PLANCHA, ACOMPAÑADO CON PURE, FRITAS O ENSALADA MIXTA",
    price: 27000,
    category: "carnes",
    tags: ["Pollo", "Saludable"]
  },

  // --- PASTAS ---
  {
    id: "noquis-papa",
    name: "Ñoquis de papa",
    description: "Ñoquis de papa caseros",
    price: 14000,
    category: "pastas",
    subcategory: "Ñoquis"
  },
  {
    id: "sorrentinos-osobuco-malbec",
    name: "Sorrentinos De Osobuco Al Malbec",
    description: "Sorrentinos de osobuco al malbec caseros.",
    price: 20000,
    category: "pastas",
    subcategory: "Sorrentinos"
  },
  {
    id: "sorrentinos-vacio-braseado",
    name: "Sorrentinos De VacÍo Braseado",
    description: "Sorrentinos de vacío braseado caseros.",
    price: 20000,
    category: "pastas",
    subcategory: "Sorrentinos"
  },
  {
    id: "sorrentinos-bondiola-barbacoa",
    name: "Sorrentinos De Bondiola Barbacoa",
    description: "Sorrentinos de bondiola y barbacoa caseros.",
    price: 20000,
    category: "pastas",
    subcategory: "Sorrentinos"
  },
  {
    id: "sorrentinos-jamon-mozzarella",
    name: "Sorrentinos De Jamon Y Mozzarella",
    description: "Sorrentinos de jamon y mozzarella caseros.",
    price: 20000,
    category: "pastas",
    subcategory: "Sorrentinos"
  },
  {
    id: "sorrentinos-batata-roquefort",
    name: "Sorrentinos De Batata Y Roquefort",
    description: "Sorrentinos de batata y roquefort caseros.",
    price: 17000,
    category: "pastas",
    subcategory: "Sorrentinos"
  },
  // Pastas S/TACC
  {
    id: "sorrentinos-stacc-jamon-mozzarella",
    name: "Sorrentinos S/tacc De Jamon Y Mozzarella",
    description: "Sorrentinos aptos para celíacos.",
    price: 21000,
    category: "pastas",
    subcategory: "Pastas s/tacc"
  },
  {
    id: "sorrentinos-stacc-verdura-queso",
    name: "Sorrentinos S/tacc De Verdura Y Queso",
    description: "Sorrentinos aptos para celíacos.",
    price: 21000,
    category: "pastas",
    subcategory: "Pastas s/tacc"
  },
  {
    id: "sorrentinos-stacc-calabaza-mozzarella",
    name: "Sorrentinos S/tacc De Calabaza Y Mozzarella",
    description: "Sorrentinos aptos para celíacos.",
    price: 21000,
    category: "pastas",
    subcategory: "Pastas s/tacc"
  },
  {
    id: "noquis-stacc",
    name: "Ñoquis S/tacc",
    description: "Ñoquis de papa aptos para celíacos.",
    price: 15000,
    category: "pastas",
    subcategory: "Pastas s/tacc"
  },
  // Salsas
  { id: "salsa-pesto", name: "Pesto", description: "Salsa al pesto: nuez, albahaca, queso rallado, ajo.", price: 6500, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-bolognesa", name: "Bolognesa", description: "Salsa bolognesa: carne, cebolla, tomate y morrón.", price: 6200, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-hongos", name: "Hongos", description: "Salsa de hongos: verdeo, champiñones, crema, leche y manteca.", price: 6900, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-parisienne", name: "Parisienne", description: "Salsa parisienne: pollo, jamón, champiñones, salsa blanca y parmesano.", price: 6500, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-fileto", name: "Fileto", description: "Salsa de tomate clásica.", price: 4500, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-crema", name: "Crema", description: "Crema de leche condimentada.", price: 5200, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-mixta", name: "Mixta", description: "Salsa fileto y crema.", price: 6500, category: "pastas", subcategory: "Salsas" },
  { id: "salsa-gloton", name: "Salsa Del Gloton", description: "CONTIENE CREMA DE LECHE, JAMON CRUDO Y PUERRO", price: 5500, category: "pastas", subcategory: "Salsas" },

  // --- MILANESAS (Ternera) ---
  {
    id: "mila-ensalada",
    name: "Milanesa Con Ensalada",
    description: "Milanesa de ternera tierna con ensalada mixta.",
    price: 26500,
    category: "milanesas"
  },
  {
    id: "mila-fritas",
    name: "Milanesa C/ Papas Fritas",
    description: "Milanesa de ternera tierna con papas fritas crocantes.",
    price: 26500,
    category: "milanesas"
  },
  {
    id: "mila-napolitana",
    name: "Milanesa Napolitana",
    description: "Milanesa napolitana (jamón, queso, tomate) acompañada con guarnición de papas fritas.",
    price: 30000,
    category: "milanesas",
    popular: true
  },
  {
    id: "mila-a-caballo",
    name: "Milanesa A Caballo",
    description: "Milanesa de nalga acompañada de 2 huevos fritos con guarnición de papas fritas.",
    price: 28000,
    category: "milanesas"
  },
  {
    id: "mila-4quesos",
    name: "Milanesa 4 Quesos",
    description: "Milanesa de nalga, a los 4 quesos con verdeo. Acompañada de papas fritas",
    price: 28500,
    category: "milanesas"
  },
  {
    id: "mila-fugazzeta",
    name: "Milanesa Fugazzeta",
    description: "Milanesa de nalga con muzzarella y cebolla salteada, acompañada de papas fritas.",
    price: 27500,
    category: "milanesas"
  },
  {
    id: "mila-capresse",
    name: "Milanesa Capresse",
    description: "Milanesa de nalga con muzzarella, albahaca y tomates, acompañada de papas fritas.",
    price: 28500,
    category: "milanesas"
  },
  {
    id: "mila-chalten",
    name: "Milanesa Chalten",
    description: "Milanesa de nalga con cebolla, bacón, cheddar y huevo frito acompañada de papas fritas.",
    price: 35500,
    category: "milanesas",
    popular: true
  },
  {
    id: "mila-pampeana-xl",
    name: "Milanesa Pampeana (xl)",
    description: "Milanesa de nalga (XL) con cheddar, bacon, cebolla y huevo fritos. Acompañada de papas fritas",
    price: 75000,
    category: "milanesas"
  },

  // --- POLLO ---
  { id: "suprema-ensalada", name: "Suprema Con Ensalada", price: 24500, category: "pollo" },
  { id: "suprema-fritas", name: "Suprema Con Fritas", price: 24500, category: "pollo" },
  { id: "suprema-napolitana", name: "Suprema Napolitana", price: 28500, category: "pollo" },
  { id: "suprema-a-caballo", name: "Suprema A Caballo", price: 26000, category: "pollo" },
  { id: "suprema-4quesos", name: "Suprema 4 Quesos", price: 26500, category: "pollo" },
  { id: "suprema-fugazzetta", name: "Suprema Fugazzetta", price: 25500, category: "pollo" },
  { id: "suprema-capresse", name: "Suprema Capresse", price: 26500, category: "pollo" },
  { id: "suprema-chalten", name: "Suprema Chalten", price: 30000, category: "pollo", popular: true },
  { id: "suprema-pampeana-xl", name: "Suprema Pampeana Xl", price: 63000, category: "pollo" },

  // --- SÁNDWICHES ---
  {
    id: "lomito-completo",
    name: "Lomito Completo",
    description: "Pan francés - Lomo, jamón, queso, tomate, lechuga, huevo a la plancha y chiminesa. Guarnición: papas fritas.",
    price: 31000,
    category: "sandwichs",
    subcategory: "Sandwich",
    popular: true
  },
  {
    id: "sandwich-milanesa",
    name: "Sandwich De Milanesa",
    description: "Pan francés - milanesa - tomate - lechuga - queso - jamón - huevo.",
    price: 28000,
    category: "sandwichs",
    subcategory: "Sandwich"
  },
  {
    id: "sandwich-bondiola",
    name: "Sandwich Bondiola",
    description: "Pan de viena - Bondiola a la Barbacoa - Ensalada de coleslaw - Morrón - Queso dambo - Guarnición: papas fritas.",
    price: 26500,
    category: "sandwichs",
    subcategory: "Sandwich"
  },
  {
    id: "sandwich-vacio",
    name: "Sandwich Vacio",
    description: "Pan de queso - Vacío - Lechuga - Tomate - Cebolla - Pimientos - Queso - Guarnición: papas fritas.",
    price: 29000,
    category: "sandwichs",
    subcategory: "Sandwich",
    popular: true
  },
  {
    id: "sandwich-vegetariano",
    name: "Sandwich Vegetariano",
    description: "Pan francés - Berenjena, zuccini, cebolla y pimientos a la plancha - Rúcula - Lactonesa de rúcula - Guarnición: papas fritas.",
    price: 20000,
    category: "sandwichs",
    subcategory: "Sandwich"
  },

  // --- BURGERS ---
  {
    id: "burger-gran-canon",
    name: "Burger Gran CaÑon",
    description: "Blend de carne, cheddar, cebolla caramelizada, panceta a la plancha, pepinillos. Guarnición: papas fritas.",
    price: 23000,
    category: "burguers",
    subcategory: "Burger",
    popular: true
  },
  {
    id: "burger-aconcagua",
    name: "Burger Aconcagua",
    description: "Doble medallón de blend de carne, provolone en laminas, tomates cherries confitados, cebolla y pimientos a la plancha, y huevo frito. Guarnición: papas fritas.",
    price: 27500,
    category: "burguers",
    subcategory: "Burger"
  },
  {
    id: "burger-shasta",
    name: "Burger Shasta",
    description: "Blend de carne, guacamole (crema de palta, tomates y cebolla asados), cebolla morada encurtida, chiles en vinagre. Guarnición: papas fritas.",
    price: 23000,
    category: "burguers",
    subcategory: "Burger"
  },
  {
    id: "burger-champaqui",
    name: "Burger Champaqui",
    description: "Blend de carne, jamón y queso, tomate, lechuga, huevo frito y mayonesa de finas hierbas. Guarnición: papas fritas.",
    price: 23000,
    category: "burguers",
    subcategory: "Burger"
  },
  {
    id: "burger-chalten-main",
    name: "Burger Chalten",
    description: "Blend de carne, tomate, cebolla caramelizada, panceta en lamina, cheddar y huevo frito. Guarnición: papas fritas.",
    price: 23000,
    category: "burguers",
    subcategory: "Burger",
    popular: true
  },
  {
    id: "burger-nanda-devi",
    name: "Burger Nanda Devi",
    description: "Hamburguesa veggie, lactonesa de rúcula, rúcula, tomates y cebollas asadas. Guarnición: papas fritas.",
    price: 19000,
    category: "burguers",
    subcategory: "Burger"
  },

  // --- ENSALADAS ---
  {
    id: "ensalada-chichen-itza",
    name: "Ensalada Chichen Itza",
    description: "Mix de hojas verdes, peras asadas, queso azul, nueces.",
    price: 20000,
    category: "ensaladas"
  },
  {
    id: "ensalada-aconcagua",
    name: "Ensalada Aconcagua",
    description: "Hojas de rúcula, tomates cherrys, parmesano, olivas y palta",
    price: 20000,
    category: "ensaladas",
    popular: true
  },
  {
    id: "ensalada-chalten-premium",
    name: "Ensalada Chalten",
    description: "Mix de hojas, croutons, tomates cherrys, arroz yamani, mayonesa láctea de jengibre, langostinos crocantes, huevo mollet y semillas",
    price: 26900,
    category: "ensaladas"
  },
  {
    id: "ensalada-caesar",
    name: "Ensalada Caesar",
    description: "Lechuga, croutons, pollo, escamas de parmesano y aderezo caesar",
    price: 23000,
    category: "ensaladas"
  },

  // --- PIZZAS CASERAS ---
  { id: "pizza-criolla", name: "Pizza Criolla", description: "Mozzarella con salsa criolla.", price: 29000, category: "pizzas-caseras" },
  { id: "pizza-criolla-12", name: "1/2 Pizza Criolla", price: 15000, category: "pizzas-caseras" },
  { id: "pizza-especial", name: "Pizza Especial", description: "MOZARELLA JAMON Y MORRONES ASADOS", price: 30000, category: "pizzas-caseras" },
  { id: "pizza-especial-12", name: "1/2 Especial", description: "MOZARELLA JAMON Y MORRONES ASADOS", price: 16000, category: "pizzas-caseras" },
  { id: "pizza-mozzarella", name: "Pizza Mozzarella", description: "MOZZARELLA - OREGANO - ACEITUNAS VERDES", price: 28000, category: "pizzas-caseras", popular: true },
  { id: "pizza-mozzarella-12", name: "1/2 Pizza Mozzarella", description: "MOZZARELLA - OREGANO - ACEITUNAS VERDES", price: 15000, category: "pizzas-caseras" },
  { id: "pizza-jyq", name: "Pizza Jyq", description: "JAMON Y QUESOS - OREGANO - ACEITUNAS VERDES", price: 29000, category: "pizzas-caseras" },
  { id: "pizza-jyq-12", name: "1/2 Pizza Jyq", description: "JAMON Y QUESOS - OREGANO - ACEITUNAS VERDES", price: 15000, category: "pizzas-caseras" },
  { id: "pizza-fugazeta", name: "Pizza Fugazeta", description: "Muzzarella, cebolla cocida y olivas.", price: 29000, category: "pizzas-caseras" },
  { id: "pizza-fugazeta-12", name: "1/2 Pizza Fugazeta", description: "Muzzarella, cebolla cocida y olivas.", price: 15500, category: "pizzas-caseras" },
  { id: "pizza-capresse", name: "Pizza Capresse", description: "MOZZARELLA - TOMATE - ALBAHACA - ACEITUNAS", price: 34000, category: "pizzas-caseras" },
  { id: "pizza-capresse-12", name: "1/2 Pizza Capresse", description: "MOZZARELLA - TOMATE- ALBAHACA - ACEITUNAS", price: 18000, category: "pizzas-caseras" },
  { id: "pizza-napolitana", name: "Pizza Napolitana", description: "MOZZARELLA - TOMATE - AJO - ACEITUNAS VERDES", price: 30000, category: "pizzas-caseras" },
  { id: "pizza-napolitana-12", name: "1/2 Pizza Napolitana", description: "MOZZARELLA - TOMATE - AJO - ACEITUNAS VERDES", price: 16000, category: "pizzas-caseras" },
  { id: "pizza-palmitos", name: "Pizza Palmitos", description: "PALMITOS - JAMON - MOZZARELLA - SALSA GOLF - ACEITUNAS VERDES", price: 40000, category: "pizzas-caseras" },
  { id: "pizza-palmitos-12", name: "1/2 Pizza Palmitos", description: "PALMITOS - JAMON - MOZZARELLA - SALSA GOLF - ACEITUNAS VERDES", price: 21000, category: "pizzas-caseras" },
  { id: "pizza-4quesos", name: "Pizza 4 Quesos", description: "MOZZARELLA - ROQUEFORT - SARDO - PROVOLONE - ACEITUNAS NEGRAS", price: 33000, category: "pizzas-caseras" },
  { id: "pizza-4quesos-12", name: "1/2 Pizza 4 Quesos", description: "MOZZARELLA - ROQUEFORT - SARDO - PROVOLONE - ACEITUNAS NEGRAS", price: 17500, category: "pizzas-caseras" },
  { id: "pizza-hawaiana", name: "Pizza Hawaiana", description: "ANANA - MOZZARELLA - JAMÒN - AZUCAR NEGRA - OREGANO - CEREZA", price: 38000, category: "pizzas-caseras" },
  { id: "pizza-hawaiana-12", name: "1/2 Pizza Hawaiana", description: "ANANA - MOZZARELLA - JAMÒN - AZUCAR NEGRA - OREGANO - CEREZA", price: 20000, category: "pizzas-caseras" },
  { id: "pizza-prosiutto", name: "Pizza Prosiutto", description: "MOZZARELLA - RUCULA - ACEITUNAS - PARMESANO - JAMON CRUDO", price: 39000, category: "pizzas-caseras" },
  { id: "pizza-prosiutto-12", name: "Pizza Prosiutto 1/2", description: "MOZZARELLA - RUCULA - ACEITUNAS - PARMESANO - JAMON CRUDO", price: 20000, category: "pizzas-caseras" },
  { id: "pizza-bacon", name: "Pizza Bacon", description: "MOZZARELLA - VERDEO - PANCETA - PARMEZANO - ACEITUNAS - ACEITE DE OLIVA", price: 33000, category: "pizzas-caseras" },
  { id: "pizza-bacon-12", name: "Pizza Bacon 1/2", description: "MOZZARELLA - VERDEO - PANCETA - PARMEZANO - ACEITUNAS- ACEITE DE OLIVA", price: 17500, category: "pizzas-caseras" },
  { id: "pizza-calabresa", name: "Pizza Calabresa", description: "Muzzarella, chorizo colorado y ajies en vinagre", price: 34000, category: "pizzas-caseras" },
  { id: "pizza-calabresa-12", name: "1/2 Pizza Calabresa", description: "Muzzarella, chorizo colorado y ajíes en vinagre.", price: 18000, category: "pizzas-caseras" },
  { id: "pizza-anchoas", name: "Pizza Anchoas", description: "Muzzarella, anchoas y verdeo.", price: 33000, category: "pizzas-caseras" },
  { id: "pizza-anchoas-12", name: "1/2 Pizza Anchoas", price: 17500, category: "pizzas-caseras" },
  { id: "pizza-americana", name: "Pizza Americana", description: "Muzzarella, panceta, huevo frito y verdeo con oliva.", price: 36000, category: "pizzas-caseras" },
  { id: "pizza-americana-12", name: "1/2 Pizza Americana", description: "Muzzarella, panceta, huevo frito y verdeo con oliva.", price: 19000, category: "pizzas-caseras" },
  { id: "pizza-champignon", name: "Pizza Champignon", description: "Muzzarella, panceta, champignones y cherrys frescos con oliva.", price: 36000, category: "pizzas-caseras" },
  { id: "pizza-champignon-12", name: "1/2 Pizza Champignon", description: "Muzzarella, panceta, champignones y cherrys frescos con oliva.", price: 19000, category: "pizzas-caseras" },
  { id: "pizza-vegetariana", name: "Pizza Vegetariana", description: "Muzzarella, cherry fresco, zucchini, berenjena, morrón y zanahoria.", price: 30000, category: "pizzas-caseras" },
  { id: "pizza-vegetariana-12", name: "1/2 Pizza Vegetariana", description: "Muzzarella, cherry fresco, zucchini, berenjena, morrón y zanahoria.", price: 16000, category: "pizzas-caseras" },

  // --- PIZZAS INTEGRALES CASERAS ---
  { id: "p-int-mozzarella", name: "1/2 Mozarella Integral", description: "MOZZARELLA - OREGANO - ACEITUNAS VERDES", price: 16000, category: "pizzas-integrales" },
  { id: "p-int-jyq", name: "1/2 Jyq Integral", description: "JAMON Y QUESOS - OREGANO - ACEITUNAS VERDES", price: 17000, category: "pizzas-integrales" },
  { id: "p-int-fugazeta", name: "1/2 Fugazzetta Integral", description: "Muzzarella, cebolla cocida y olivas.", price: 16000, category: "pizzas-integrales" },
  { id: "p-int-capresse", name: "1/2 Capresse Integral", description: "MOZZARELLA - CHERRYS - ALBAHACA - ACEITUNAS NEGRAS", price: 19000, category: "pizzas-integrales" },
  { id: "p-int-napolitana", name: "1/2 Napolitana Integral", description: "MOZZARELLA - TOMATE - AJO - ACEITUNAS VERDES", price: 17000, category: "pizzas-integrales" },
  { id: "p-int-palmitos", name: "1/2 Palmitos Integral", description: "PALMITOS - JAMON - MOZZARELLA - SALSA GOLF - ACEITUNAS VERDES", price: 22000, category: "pizzas-integrales" },
  { id: "p-int-hawaiana", name: "1/2 Hawaiana Integral", description: "ANANA - MOZZARELLA -JAMON- AZUCAR NEGRA - OREGANO - CEREZA", price: 21000, category: "pizzas-integrales" },
  { id: "p-int-4quesos", name: "1/2 4 Quesos Integral", description: "MOZZARELLA - ROQUEFORT - SARDO - PROVOLONE - ACEITUNAS NEGRAS", price: 18000, category: "pizzas-integrales" },
  { id: "p-int-bacon", name: "1/2 Bacon Integral", description: "MOZZARELLA - VERDEO - PANCETA - PARMEZANO - ACEITUNAS NEGRAS", price: 18000, category: "pizzas-integrales" },
  { id: "p-int-prosciutto", name: "1/2 Prosciutto Integral", description: "MOZZARELLA - RUCULA - ACEITUNAS NEGRAS - PARMESANO - JAMON CRUDO", price: 21000, category: "pizzas-integrales" },
  { id: "p-int-calabresa", name: "1/2 Calabresa Integral", description: "Muzzarella, chorizo colorado y ajíes o pepinos en vinagre.", price: 19000, category: "pizzas-integrales" },
  { id: "p-int-anchoas", name: "1/2 Anchoas Integral", description: "Muzzarella, anchoas y verdeo", price: 18000, category: "pizzas-integrales" },
  { id: "p-int-champignon", name: "1/2 Champignon Integral", description: "Muzzarella, panceta, champignones y cherrys frescos con oliva.", price: 19500, category: "pizzas-integrales" },
  { id: "p-int-vegetariana", name: "1/2 Vegetariana Integral", description: "Muzzarella, cherry fresco, zucchini, berenjena, morrón y zanahoria.", price: 17000, category: "pizzas-integrales" },
  { id: "p-int-americana", name: "1/2 Americana Integral", description: "Muzzarella, panceta, huevo frito y verdeo con oliva.", price: 19500, category: "pizzas-integrales" },
  { id: "p-int-especial", name: "1/2 Especial Integral", description: "MOZARELLA JAMON Y MORRONES ASADOS", price: 17000, category: "pizzas-integrales" },
  { id: "p-int-criolla", name: "1/2 Criolla Integral", price: 16000, category: "pizzas-integrales" },

  // --- BEBIDAS SIN ALCOHOL ---
  { id: "expr-naranja", name: "Exprimido De Naranja", price: 6000, category: "bebidas-sin-alcohol" },
  { id: "expr-pomelo", name: "Exprimido De Pomelo", price: 6000, category: "bebidas-sin-alcohol" },
  { id: "agua-gas", name: "Agua Con O Sin Gas", price: 5000, category: "bebidas-sin-alcohol" },
  {
    id: "gaseosa-lata",
    name: "Gaseosa Lata",
    description: "COCA, COCA ZERO, SPRITE, FANTA, POMELO, TÓNICA ó GINGER ALE",
    price: 5000,
    category: "bebidas-sin-alcohol"
  },
  {
    id: "agua-saborizada",
    name: "Agua Saborizada",
    description: "AQUARIUS POMELO, NARANJA, MANZANA o PERA",
    price: 5000,
    category: "bebidas-sin-alcohol"
  },
  { id: "speed-energy", name: "Speed", price: 5000, category: "bebidas-sin-alcohol" },

  // --- MOCKTAILS & LICUADOS ---
  {
    id: "licuado-water",
    name: "Licuado",
    description: "FRUTILLA, FRUTOS ROJOS o NARANJA-MARACUYÁ AL AGUA",
    price: 9000,
    category: "mocktails"
  },
  { id: "limonada-rojos", name: "Limonada De Frutos Rojos", price: 7500, category: "mocktails" },
  { id: "limonada-menta-jengibre", name: "Limonada", description: "LIMONADA DE MENTA Y JENGIBRE", price: 7500, category: "mocktails", popular: true },
  { id: "mocktail-1", name: "#1", description: "JUGO LIMA-LIMÒN, PIÑA, ALMIBAR JENGIBRE", price: 7500, category: "mocktails" },
  { id: "mocktail-2", name: "#2", description: "PEPINO, JUGO LIMA-LIMÒN, ALMIBAR, SODA", price: 7500, category: "mocktails" },
  { id: "mocktail-3", name: "#3", description: "ALMIBAR FRUTOS ROJOS, JUGO LIMÒN, TÈ VERDE, SODA", price: 7500, category: "mocktails" },
  { id: "mocktail-4", name: "#4", description: "JUGO DE NARANJA, POMELO Y LIMON, ALMIBAR JENGIBRE", price: 7500, category: "mocktails" },

  // --- CERVEZAS ---
  { id: "patagonia-710", name: "Patagonia 710cc", description: "24/7, AMBER LAGER o VERA IPA", price: 14000, category: "cervezas", subcategory: "Botellas" },
  { id: "corona-710", name: "Corona 710cc", price: 14000, category: "cervezas", subcategory: "Botellas" },
  { id: "corona-0", name: "Corona 0% Porron", price: 8500, category: "cervezas", subcategory: "Botellas" },
  { id: "stella-710", name: "Stella 710cc", price: 15000, category: "cervezas", subcategory: "Botellas" },
  { id: "corona-porron", name: "Corona Porron 330cc", price: 8500, category: "cervezas", subcategory: "Botellas" },
  { id: "pinta-varias", name: "Pintas Varias", price: 6000, category: "cervezas", subcategory: "Tiradas", popular: true },
  { id: "media-pinta-varias", name: "Media Pinta Varias", price: 4000, category: "cervezas", subcategory: "Tiradas" },

  // --- VINOS Y ESPUMANTES ---
  { id: "cordero-piel-lobo", name: "Cordero Con Piel De Lobo", price: 18000, category: "vinos-espumantes" },
  { id: "copa-vino-malbec", name: "Copa De Vino", description: "MALBEC", price: 9000, category: "vinos-espumantes" },
  { id: "santa-julia-malbec", name: "Santa Julia Malbec", price: 18000, category: "vinos-espumantes" },
  { id: "champagne-baronb", name: "Champagne Baron B", price: 65000, category: "vinos-espumantes" },
  { id: "desierto-sauvignon", name: "Desierto 25 Sauvignon Blanc", price: 28000, category: "vinos-espumantes" },
  { id: "perdices-mix", name: "Las Perdices Mal-cab-sauv.blanc", price: 21000, category: "vinos-espumantes" },
  { id: "desierto-malbec", name: "Desierto 25 Malbec", price: 29000, category: "vinos-espumantes" },
  { id: "trumpeter-tinto", name: "Trumpeter Tinto", price: 25000, category: "vinos-espumantes" },
  { id: "santa-julia-dulce", name: "Santa Julia Blanco/tinto Dulce", price: 21000, category: "vinos-espumantes" },
  { id: "champ-mumm", name: "Champ Mumm", price: 26000, category: "vinos-espumantes" },
  { id: "champagne-chandon", name: "Champagne Chandon", price: 46000, category: "vinos-espumantes" },
  { id: "cosecha-tardia", name: "Cosecha Tardia Blanco Dulce", price: 16500, category: "vinos-espumantes" },
  { id: "espumante-lois", name: "Espumante Lois RosÉ Malbec", price: 30000, category: "vinos-espumantes" },

  // --- COCKTAILS DIRECTOS ---
  { id: "gin-tanqueray", name: "Gin Tanqueray", price: 11500, category: "cocktails-directos" },
  { id: "gin-andina", name: "Gin Andina", price: 8000, category: "cocktails-directos" },
  { id: "whisky-coca", name: "Whisky & Coca", price: 10000, category: "cocktails-directos" },
  { id: "piscola", name: "Piscola", price: 7500, category: "cocktails-directos" },
  { id: "vodka-andina-speed", name: "Vodka Andina + Speed", description: "ANTARTICA O NARCISO NEGRO +SPEED", price: 8000, category: "cocktails-directos" },
  { id: "fernet-branca", name: "Fernet", price: 10000, category: "cocktails-directos" },
  { id: "gancia-item", name: "Gancia", price: 9000, category: "cocktails-directos" },
  { id: "campari-item", name: "Campari", price: 10000, category: "cocktails-directos" },
  { id: "cuba-libre", name: "Cuba Libre", price: 9500, category: "cocktails-directos" },
  { id: "gin-bombay", name: "Gin Bombay", price: 12000, category: "cocktails-directos" },
  { id: "gin-apostoles", name: "Gin Apostoles", price: 8000, category: "cocktails-directos" },
  { id: "gin-bulldog", name: "Gin Bulldog", price: 14000, category: "cocktails-directos" },
  { id: "gin-heredero", name: "Gin Heredero", price: 7000, category: "cocktails-directos" },
  { id: "gin-beefeater", name: "Gin Beefeater", price: 10000, category: "cocktails-directos" },
  { id: "vodka-sky-jugo", name: "Vodka Sky C/jugo", price: 8500, category: "cocktails-directos" },
  { id: "vodka-sky-speed", name: "Vodka Sky C/ Speed", price: 9000, category: "cocktails-directos" },
  { id: "vodka-absolut-jugo", name: "Vodka Absolut C/jugo", price: 10000, category: "cocktails-directos" },
  { id: "vodka-absolut-speed", name: "Vodka Absolut C/ Speed", price: 10500, category: "cocktails-directos" },
  { id: "whisky-speed", name: "Whisky Con Speed", price: 10000, category: "cocktails-directos" },
  { id: "jagger-speed", name: "Jagger Con Speed", price: 12000, category: "cocktails-directos" },

  // --- COCKTAILS CLÁSICOS Y AUTOR ---
  {
    id: "mercedario",
    name: "Mercedario",
    description: "Vodka, jugo de naranja, jugo de limón, jugo de arándanos",
    price: 8000,
    category: "cocktails-clasicos-autor",
    subcategory: "Autor",
    popular: true
  },
  {
    id: "el-bonito",
    name: "El Bonito",
    description: "ron blanco, absolut vainilla, jugo de lima-limón, almíbar",
    price: 8000,
    category: "cocktails-clasicos-autor",
    subcategory: "Autor"
  },
  {
    id: "ristop",
    name: "Ristop",
    description: "Medida de Baileys con helado de americana",
    price: 10000,
    category: "cocktails-clasicos-autor",
    subcategory: "Autor"
  },
  {
    id: "siete-colores",
    name: "Siete Colores",
    description: "SMIRNOFF APPLE – APEROL – VODKA FRUTOS ROJOS - ALMIBAR FRUTOS ROJOS – JUGO DE LIMON – JUGO DE NARANJA",
    price: 8000,
    category: "cocktails-clasicos-autor",
    subcategory: "Autor"
  },
  {
    id: "chalten-autor",
    name: "Chalten",
    description: "Ron dorado, malibu, frutos rojos, piña y limón.",
    price: 8000,
    category: "cocktails-clasicos-autor",
    subcategory: "Autor",
    popular: true
  },

  { id: "caipijagger", name: "Caipijagger", price: 8000, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  { id: "caipirinha", name: "Caipirinha", price: 8500, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  { id: "caipiroska", name: "Caipiroska", price: 7500, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  {
    id: "redcaipi",
    name: "Redcaipi",
    description: "vodka raspberry, lima, limón y almíbar frutos rojos",
    price: 7000,
    category: "cocktails-clasicos-autor",
    subcategory: "Clásicos"
  },
  {
    id: "daikiri-frozen",
    name: "Daikiri Frozen",
    description: "FRUTILLA/FRUTOS ROJOS/NARANJA-MARACUYÁ",
    price: 12000,
    category: "cocktails-clasicos-autor",
    subcategory: "Clásicos"
  },
  { id: "aperol-spritz", name: "Aperol Spritz", price: 9500, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  { id: "cynar-julep", name: "Cynar Julep", price: 8500, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  {
    id: "mojito",
    name: "Mojito",
    description: "CLÁSICO/FRUTOS ROJOS/MARACUYÁ/MALIBÚ",
    price: 9500,
    category: "cocktails-clasicos-autor",
    subcategory: "Clásicos"
  },
  {
    id: "pisco-punch",
    name: "Pisco Punch",
    description: "pisco, ananá, limón y almíbar",
    price: 7500,
    category: "cocktails-clasicos-autor",
    subcategory: "Clásicos"
  },
  { id: "negroni", name: "Negroni", price: 10000, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  { id: "old-fashioned", name: "Old Fashioned", price: 10000, category: "cocktails-clasicos-autor", subcategory: "Clásicos" },
  {
    id: "vermouth-rosso",
    name: "Vermouth Rosso",
    description: "CON SODA O TÓNICA",
    price: 8000,
    category: "cocktails-clasicos-autor",
    subcategory: "Clásicos"
  },

  // --- WHISKIES Y MEDIDAS ---
  { id: "whisky-jb", name: "Whisky J&b", price: 8000, category: "whiskies-medidas" },
  { id: "tequila-jose-cuervo", name: "Tequila Jose Cuervo Plata/oro", price: 9000, category: "whiskies-medidas" },
  { id: "baileys-medida", name: "Baileys Medida", price: 10000, category: "whiskies-medidas" },
  { id: "whisky-jack-daniels", name: "Whisky Jack Daniels", price: 15000, category: "whiskies-medidas", popular: true },
  { id: "whisky-jw-red", name: "Whisky Jonnhie Walker Red", price: 11000, category: "whiskies-medidas" },
  { id: "whisky-jw-black", name: "Whisky Jonnhie Walker Black", price: 13000, category: "whiskies-medidas" },
  { id: "whisky-jim-beam", name: "Whisky Jim Beam", price: 13000, category: "whiskies-medidas" },

  // --- POSTRES ---
  {
    id: "flan-vainilla",
    name: "Flan De Vainilla",
    description: "Flan casero de vainilla. (Adicional de crema o dulce de leche $100)",
    price: 8000,
    category: "postres"
  },
  { id: "ensalada-fruta", name: "Ensalada De Fruta", price: 4500, category: "postres" },
  {
    id: "copa-goofy",
    name: "Copa Goofy",
    description: "ENSALADA DE FRUTA CON BOCHA DE HELADO A ELECCION (FRUTILLA, DULCE DE LECHE, AMERICANA, CHOCOLATE)",
    price: 8000,
    category: "postres"
  },
  {
    id: "crumble-chalten-postre",
    name: "Crumble Chalten",
    description: "CRUMBLE DE MANZANA Y CANELA CON UNA BOCHA DE AMAERICANA Y FRUTOS ROJOS",
    price: 10000,
    category: "postres",
    popular: true
  },
  {
    id: "copa-tiramisu",
    name: "Copa TiramisÚ",
    description: "CREMA HELADA AL OPORTO CON YEMA DE HUEVO Y CACAO, CON MERENGUE ITALIANO",
    price: 8000,
    category: "postres"
  },
  { id: "copa-lemon-champ", name: "Copa Lemon Champ", description: "HELADO DE LIMÓN Y ESPUMANTE", price: 8000, category: "postres" },
  { id: "copa-don-pedro", name: "Copa Don Pedro", description: "CREMA HELADA CON NUECES Y WHISKY ESCOCÉS", price: 8500, category: "postres" },
  {
    id: "copa-chiara",
    name: "Copa Chiara",
    description: "HELADO DE DULCE DE LECHE Y BANANA SPLIT, CON CEREZA Y CHARLOTTE",
    price: 8000,
    category: "postres"
  },
  {
    id: "copa-coctel-frutas",
    name: "Copa CÓctel De Frutas",
    description: "CREMA HELADA CON FRUTAS Y SALSA DE FRUTILLA",
    price: 7000,
    category: "postres"
  },
  {
    id: "copa-chalten-postre",
    name: "Copa Chalten",
    description: "CREMA - FRUTOS ROJOS - HELADO DE CHOCOLATE Y AMERICANA - NUECES",
    price: 7000,
    category: "postres"
  },
  { id: "chocotorta-postre", name: "Chocotorta", description: "CREMA - DDL - CHOCOLINAS", price: 8800, category: "postres", popular: true },
  { id: "bochas-helado", name: "Bochas De Helado", description: "FRUTILLA - DDL - CHOCOLATE - AMERICANA", price: 4000, category: "postres" },
  {
    id: "brownie-chalten-postre",
    name: "Brownie Chalten",
    description: "Brownie húmedo, con helado de Americana, salsa de chocolate y Crema Chantilly.",
    price: 9000,
    category: "postres"
  }
];
