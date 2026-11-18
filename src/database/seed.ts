import { Category, Product, Store, database } from '@/database';

type CategorySeed = { key: string; name: string; sort: number };
type ProductSeed = {
  name: string;
  subtitle: string;
  description: string;
  price: number;
  rating: number;
  ratingCount: number;
  type: 'hot' | 'ice' | 'both';
  category: string;
  isPromo?: boolean;
};

const CATEGORIES: CategorySeed[] = [
  { key: 'espresso', name: 'Espresso', sort: 1 },
  { key: 'cappuccino', name: 'Cappuccino', sort: 2 },
  { key: 'latte', name: 'Latte', sort: 3 },
  { key: 'gelado', name: 'Gelados', sort: 4 },
  { key: 'especial', name: 'Especiais', sort: 5 },
];

const PRODUCTS: ProductSeed[] = [
  {
    name: 'Café Mocha',
    subtitle: 'Espuma cremosa',
    description:
      'Espresso encorpado com chocolate meio amargo e leite vaporizado, finalizado com uma espuma aveludada.',
    price: 16.9,
    rating: 4.8,
    ratingCount: 230,
    type: 'both',
    category: 'latte',
    isPromo: true,
  },
  {
    name: 'Flat White',
    subtitle: 'Espresso duplo',
    description:
      'Dose dupla de espresso com microespuma de leite sedosa, equilibrado e intenso.',
    price: 14.5,
    rating: 4.7,
    ratingCount: 180,
    type: 'hot',
    category: 'espresso',
  },
  {
    name: 'Cappuccino Clássico',
    subtitle: 'Canela opcional',
    description:
      'A combinação tradicional de espresso, leite vaporizado e bastante espuma.',
    price: 13.9,
    rating: 4.6,
    ratingCount: 142,
    type: 'hot',
    category: 'cappuccino',
  },
  {
    name: 'Espresso Curto',
    subtitle: 'Intenso',
    description: 'Shot puro de espresso, aromático e com crema dourada.',
    price: 8.5,
    rating: 4.5,
    ratingCount: 98,
    type: 'hot',
    category: 'espresso',
  },
  {
    name: 'Latte Baunilha',
    subtitle: 'Toque de baunilha',
    description:
      'Latte suave com calda de baunilha artesanal e leite cremoso.',
    price: 15.9,
    rating: 4.7,
    ratingCount: 165,
    type: 'both',
    category: 'latte',
  },
  {
    name: 'Cold Brew',
    subtitle: 'Extração 18h',
    description:
      'Café extraído a frio por 18 horas, encorpado, doce e refrescante.',
    price: 17.5,
    rating: 4.9,
    ratingCount: 210,
    type: 'ice',
    category: 'gelado',
    isPromo: true,
  },
  {
    name: 'Affogato',
    subtitle: 'Com sorvete',
    description: 'Espresso quente derramado sobre uma bola de sorvete de creme.',
    price: 19.9,
    rating: 4.8,
    ratingCount: 120,
    type: 'ice',
    category: 'especial',
  },
  {
    name: 'Macchiato Caramelo',
    subtitle: 'Caramelo salgado',
    description:
      'Camadas de leite vaporizado, espresso e um fio de caramelo salgado.',
    price: 16.5,
    rating: 4.6,
    ratingCount: 134,
    type: 'both',
    category: 'especial',
  },
];

const STORES = [
  {
    name: 'Grão Centro',
    address: 'Rua Rio de Janeiro, 100, Centro, Santa Helena',
    phone: '(45) 3254-1200',
    hours: 'Seg a Sáb, 08h às 20h',
    latitude: -24.8615858,
    longitude: -54.3311034,
  },
  {
    name: 'Grão Rio Grande do Sul',
    address: 'Av. Rio Grande do Sul, 450, Centro, Santa Helena',
    phone: '(45) 3254-1250',
    hours: 'Todos os dias, 08h às 22h',
    latitude: -24.858686,
    longitude: -54.3365257,
  },
  {
    name: 'Grão Vila Celeste',
    address: 'Rua Santos Dumont, 220, Vila Celeste, Santa Helena',
    phone: '(45) 3254-1280',
    hours: 'Seg a Dom, 09h às 19h',
    latitude: -24.9686762,
    longitude: -54.3920126,
  },
] as const;

export async function seedIfEmpty(): Promise<void> {
  const [productCount, storeCount] = await Promise.all([
    database.get<Product>('products').query().fetchCount(),
    database.get<Store>('stores').query().fetchCount(),
  ]);
  if (productCount > 0 && storeCount > 0) return;

  await database.write(async () => {
    const builders: Array<Category | Product | Store> = [];

    if (productCount === 0) {
      const catByKey: Record<string, Category> = {};
      const categoryBuilders = CATEGORIES.map((c) =>
        database.get<Category>('categories').prepareCreate((row) => {
          row.name = c.name;
          row.slug = c.key;
          row.sort = c.sort;
        }),
      );
      categoryBuilders.forEach((row, i) => {
        catByKey[CATEGORIES[i].key] = row;
      });

      const productBuilders = PRODUCTS.map((p) =>
        database.get<Product>('products').prepareCreate((row) => {
          row.name = p.name;
          row.subtitle = p.subtitle;
          row.description = p.description;
          row.price = p.price;
          row.rating = p.rating;
          row.ratingCount = p.ratingCount;
          row.type = p.type;
          row.categoryId = catByKey[p.category].id;
          row.isPromo = p.isPromo ?? false;
          row.createdAt = new Date();
        }),
      );
      builders.push(...categoryBuilders, ...productBuilders);
    }

    if (storeCount === 0) {
      const storeBuilders = STORES.map((store) =>
        database.get<Store>('stores').prepareCreate((row) => {
          row.name = store.name;
          row.address = store.address;
          row.phone = store.phone;
          row.hours = store.hours;
          row.latitude = store.latitude;
          row.longitude = store.longitude;
          row.active = true;
          row.createdAt = new Date();
        }),
      );
      builders.push(...storeBuilders);
    }

    if (builders.length > 0) await database.batch(...builders);
  });
}
