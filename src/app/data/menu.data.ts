export interface MenuItem {
  id: string;
  name: string;
  urduName?: string;
  category: 'premier-pizza' | 'regular-pizza' | 'deals' | 'midnight-deals' | 'burgers' | 'rolls-wraps' | 'pastas-sandwiches' | 'chicken' | 'loaded-fries' | 'platters' | 'starters' | 'ice-cream-shakes' | 'chocolate-shakes' | 'fresh-shakes' | 'ice-cream' | 'fruit-juices' | 'mocktails' | 'sauces';
  description?: string;
  ingredients?: string;
  price?: number; // for single price items
  prices?: Record<string, number>; // e.g. { small: 550, medium: 1100, large: 1550, family: 2300 }
  sizeOptions?: { label: string; key: string; price: number; description?: string }[];
  isSpecialPromo?: boolean;
  badge?: string;
  image: string;
  dealNumber?: number;
  includes?: string[];
  customizable?: boolean;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
}

export interface BranchLocation {
  id: string;
  name: string;
  urduName?: string;
  area: string;
  address: string;
  phones: string[];
  whatsapp: string;
  timing: string;
  mapsQuery: string;
  deliveryTime: string;
}

export interface CartItem {
  cartId: string;
  itemId: string;
  name: string;
  urduName?: string;
  image: string;
  category: string;
  selectedSize?: string;
  selectedSizeLabel?: string;
  basePrice: number;
  crustOption?: string;
  crustPrice?: number;
  extraToppingsPrice?: number;
  extraCheesePrice?: number;
  addonsList: string[];
  unitPrice: number;
  quantity: number;
  specialInstructions?: string;
}

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'kharian',
    name: 'Pizza Chef — Kharian',
    urduName: 'کھاریاں برانچ',
    area: 'Kharian',
    address: 'Bashir & Sons Plaza, Near Govt. Asghar Degree College for Women - Kharian',
    phones: ['0328 9595 004', '053 7600 006'],
    whatsapp: '923289595004',
    timing: '12:00 PM – 2:00 AM (Midnight Deals 9 PM – Close)',
    mapsQuery: 'Govt Asghar Degree College for Women Kharian',
    deliveryTime: '30-45 mins'
  },
  {
    id: 'kotla',
    name: 'Pizza Chef — Kotla Road',
    urduName: 'کوٹلہ روڈ برانچ',
    area: 'Kotla Road',
    address: 'Bakri Petrol Pump, Manglia Road Gulyana',
    phones: ['0316 7993 004', '0309 7333 004'],
    whatsapp: '923167993004',
    timing: '12:00 PM – 2:00 AM (Midnight Deals 9 PM – Close)',
    mapsQuery: 'Bakri Petrol Pump Manglia Road Gulyana',
    deliveryTime: '30-40 mins'
  },
  {
    id: 'gulyana',
    name: 'Pizza Chef — Gulyana',
    urduName: 'گلیانہ برانچ',
    area: 'Gulyana',
    address: 'Near Bank Al-Habib, Kotla Road Gulyana',
    phones: ['053 7578 253', '0316 7993 005', '0309 7333 005'],
    whatsapp: '923167993005',
    timing: '12:00 PM – 2:00 AM (Midnight Deals 9 PM – Close)',
    mapsQuery: 'Bank Al Habib Kotla Road Gulyana',
    deliveryTime: '25-40 mins'
  }
];

export const PIZZA_CHEF_MENU: MenuItem[] = [
  // ================= PREMIER FLAVORS =================
  {
    id: 'prem-chicken-crust',
    name: 'Chicken Crust Pizza',
    urduName: 'چکن کرسٹ پیزا',
    category: 'premier-pizza',
    description: 'Special sauce, special creamy chicken, cheese, capsicum, olives, sweet corn, special sauce, tomato with stuffed chicken crust.',
    ingredients: 'Special Sauce, Special Creamy Chicken, Cheese, Capsicum, Olives, Sweet Corn, Tomato',
    prices: { medium: 1450, large: 2000, family: 2700 },
    sizeOptions: [
      { label: 'Medium (10")', key: 'medium', price: 1450 },
      { label: 'Large (13")', key: 'large', price: 2000 },
      { label: 'Family (17")', key: 'family', price: 2700 }
    ],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    badge: 'Premier Signature',
    popular: true,
    customizable: true
  },
  {
    id: 'prem-behari-kabab',
    name: 'Behari Kabab Pizza',
    urduName: 'بہاری کباب پیزا',
    category: 'premier-pizza',
    description: 'Special sauce, tender chicken chunks, mozzarella cheese, fragrant leaves of lemon, spiced behari kabab, fresh mint & ginger.',
    ingredients: 'Special Sauce, Chicken, Cheese, Leaves of Lemon, Kabab, Mint & Ginjer',
    prices: { small: 700, medium: 1450, large: 2000, family: 2750 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 700 },
      { label: 'Medium (10")', key: 'medium', price: 1450 },
      { label: 'Large (13")', key: 'large', price: 2000 },
      { label: 'Family (17")', key: 'family', price: 2750 }
    ],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    badge: 'Kabab Special',
    popular: true,
    spicy: true,
    customizable: true
  },
  {
    id: 'prem-crown-crust',
    name: 'Crown Crust Pizza',
    urduName: 'کراؤن کرسٹ پیزا',
    category: 'premier-pizza',
    description: 'Iconic royal crown crust filled with succulent koftas, special sauce, chicken, melted cheese, tomato, black olives, sweet corn, capsicum and lots of rich sauce.',
    ingredients: 'Special Sauce, Chicken, Cheese, Kofta, Tomato, Black Olives, Sweet Corn, Capsicum, Lot of Sauce',
    prices: { medium: 1300, large: 1800, family: 2700 },
    sizeOptions: [
      { label: 'Medium (10")', key: 'medium', price: 1300 },
      { label: 'Large (13")', key: 'large', price: 1800 },
      { label: 'Family (17")', key: 'family', price: 2700 }
    ],
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    badge: 'Royal Crown',
    popular: true,
    customizable: true
  },
  {
    id: 'prem-malai-boti',
    name: 'Sp. Malai Boti Pizza',
    urduName: 'سپیشل ملائی بوٹی پیزا',
    category: 'premier-pizza',
    description: 'Melt-in-mouth creamy Malai Boti chicken pieces, rich cheese, special chef sauce, ripe tomatoes, sliced black olives and juicy sweet corn.',
    ingredients: 'Malai Boti Chicken, Cheese, Special Sauce, Tomato, Olives, Sweet Corn',
    prices: { small: 700, medium: 1250, large: 1800, family: 2700 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 700 },
      { label: 'Medium (10")', key: 'medium', price: 1250 },
      { label: 'Large (13")', key: 'large', price: 1800 },
      { label: 'Family (17")', key: 'family', price: 2700 }
    ],
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    badge: 'Creamy Hit',
    popular: true,
    customizable: true
  },
  {
    id: 'prem-creamy-melt',
    name: 'Creamy Melt Pizza',
    urduName: 'کریمی میلٹ پیزا',
    category: 'premier-pizza',
    description: 'Signature dip sauce, seasoned chicken, blanket of mozzarella cheese, crisp capsicum, diced onion, and an abundance of melted gourmet sauce.',
    ingredients: 'Dip Sauce, Chicken, Cheese, Capsicum, Onion, Lot of Sauce',
    prices: { small: 600, medium: 1200, large: 1700, family: 2450 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 600 },
      { label: 'Medium (10")', key: 'medium', price: 1200 },
      { label: 'Large (13")', key: 'large', price: 1700 },
      { label: 'Family (17")', key: 'family', price: 2450 }
    ],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    badge: 'Super Saucy',
    customizable: true
  },
  {
    id: 'prem-cheesy-mughalai',
    name: 'Cheesy Mughalai Pizza',
    urduName: 'چیزی مغلائی پیزا',
    category: 'premier-pizza',
    description: 'Special imperial sauce, Mughalai marinated chicken cubes, loaded cheese, onions, and spicy tangy jalapenos.',
    ingredients: 'Special Sauce, Mughalai Chicken, Cheese, Onion, Jalpino',
    prices: { small: 650, medium: 1250, large: 1800, family: 2800 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 650 },
      { label: 'Medium (10")', key: 'medium', price: 1250 },
      { label: 'Large (13")', key: 'large', price: 1800 },
      { label: 'Family (17")', key: 'family', price: 2800 }
    ],
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80',
    badge: 'Mughalai Style',
    spicy: true,
    customizable: true
  },
  {
    id: 'prem-peri-peri',
    name: 'Peri Peri Pizza',
    urduName: 'پیری پیری پیزا',
    category: 'premier-pizza',
    description: 'Fiery peri peri sauce, grilled peri chicken breast, heavy mozzarella, sliced onions and spicy peppers.',
    ingredients: 'Peri Peri Sauce, Chicken, Cheese, Onion, Special Chicken',
    prices: { small: 600, medium: 1300, large: 1850, family: 2700 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 600 },
      { label: 'Medium (10")', key: 'medium', price: 1300 },
      { label: 'Large (13")', key: 'large', price: 1850 },
      { label: 'Family (17")', key: 'family', price: 2700 }
    ],
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    badge: 'Spicy Kick',
    spicy: true,
    customizable: true
  },
  {
    id: 'prem-chef-special',
    name: 'Chef Special Pizza',
    urduName: 'شیف سپیشل پیزا',
    category: 'premier-pizza',
    description: 'House masterpiece! Special sauce, creamy marinated chicken, juicy kabab, 100% pure cheese, capsicum, onion, tomato, olives, sweet corn, and savory beef sausage.',
    ingredients: 'Special Sauce, Special Creamy Chicken, Kabab, Cheese, Capsicum, Onion, Tomato, Olives, Sweet Corn, Beef Sausage',
    prices: { small: 650, medium: 1300, large: 1750, family: 2550 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 650 },
      { label: 'Medium (10")', key: 'medium', price: 1300 },
      { label: 'Large (13")', key: 'large', price: 1750 },
      { label: 'Family (17")', key: 'family', price: 2550 }
    ],
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80',
    badge: "Chef's Best Choice",
    popular: true,
    customizable: true
  },

  // ================= SPECIAL PROMOTIONS =================
  {
    id: 'promo-double-beast',
    name: 'Double Beast Pizza',
    urduName: 'ڈبل بیسٹ پیزا',
    category: 'premier-pizza',
    description: 'Loaded rectangular square-crust pizza loaded with double layers of smoked chicken, veggies, cheese & criss-cross creamy swirl drizzle.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80',
    badge: 'Special Beast Offer — Rs. 1499',
    isSpecialPromo: true,
    popular: true,
    customizable: true
  },
  {
    id: 'promo-mighty-combo',
    name: 'Mighty Combo Delight!',
    urduName: 'مائٹی کمبو ڈیلائٹ',
    category: 'deals',
    description: 'Gigantic mighty zinger burger drenched in melted cheese and special chef secret sauce, served with hot crispy fries and cold chilled Pepsi drink.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    badge: 'Special Combo — Rs. 750',
    isSpecialPromo: true,
    popular: true,
    includes: ['Mighty Burger (Double Patty & Cheese)', 'Hot Golden Fries', 'Cold Pepsi Drink']
  },

  // ================= REGULAR FLAVORS =================
  {
    id: 'reg-chicken-tikka',
    name: 'Chicken Tikka Pizza',
    urduName: 'چکن تکہ پیزا',
    category: 'regular-pizza',
    description: 'Classic rich pizza sauce, traditional spiced BBQ chicken tikka chunks, melted mozzarella cheese, and sweet crisp onions.',
    ingredients: 'Pizza Sauce, Chicken Tikka, Cheese, Onion',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },
  {
    id: 'reg-chicken-fajita',
    name: 'Chicken Fajita Pizza',
    urduName: 'چکن فجیتہ پیزا',
    category: 'regular-pizza',
    description: 'Pizza sauce, spicy Mexican-style fajita chicken, mozzarella cheese, crisp green capsicum, and onions.',
    ingredients: 'Pizza Sauce, Spicy Fajita Chicken, Cheese, Capsicum, Onion',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },
  {
    id: 'reg-hot-spicy',
    name: 'Hot & Spicy Pizza',
    urduName: 'ہاٹ اینڈ سپائسی پیزا',
    category: 'regular-pizza',
    description: 'Fiery pizza sauce, diced onions, hot spiced chicken, gooey cheese, and pickled jalapenos.',
    ingredients: 'Pizza Sauce, Onion, Spicy Chicken, Cheese, Jalapeno',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    spicy: true,
    customizable: true
  },
  {
    id: 'reg-chicken-achari',
    name: 'Chicken Achari Pizza',
    urduName: 'چکن اچاری پیزا',
    category: 'regular-pizza',
    description: 'Tangy pickle-infused achari sauce, diced onions, cheese, ripe tomatoes, and spicy achari chicken.',
    ingredients: 'Pizza Sauce, Onion, Cheese, Tomato, Achari Chicken',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    spicy: true,
    customizable: true
  },
  {
    id: 'reg-chicken-tandoori',
    name: 'Chicken Tandoori Pizza',
    urduName: 'چکن تندوری پیزا',
    category: 'regular-pizza',
    description: 'Clay-oven style tandoori spiced chicken cubes, pizza sauce, onion, cheese, and fresh tomatoes.',
    ingredients: 'Pizza Sauce, Onion, Chicken, Cheese, Tomato, Tandoori Chicken',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'reg-chicken-lover',
    name: 'Chicken Lover Pizza',
    urduName: 'چکن لور پیزا',
    category: 'regular-pizza',
    description: 'For real meat lovers! Double layer tender chicken, pizza sauce, diced onion, rich cheese, black olives, and golden sweet corn.',
    ingredients: 'Pizza Sauce, Onion, Double Layer Chicken, Cheese, Olive, Sweet Corn',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },
  {
    id: 'reg-sausages-pepperoni',
    name: 'Sausages / Peproni Pizza',
    urduName: 'ساسیج / پیپرونی پیزا',
    category: 'regular-pizza',
    description: 'Zesty pizza sauce, sliced onions, savory meat sausages / spicy pepperoni slices, and golden baked cheese.',
    ingredients: 'Pizza Sauce, Onion, Sausages/Peproni, Cheese',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'reg-super-supreme',
    name: 'Super Supereme Pizza',
    urduName: 'سپر سپریم پیزا',
    category: 'regular-pizza',
    description: 'Everything you love! Pizza sauce, onion, seasoned chicken, loaded mozzarella, diced tomato, capsicum, and olives.',
    ingredients: 'Pizza Sauce, Onion, Chicken, Cheese, Tomato, Capsicum, Olive',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },
  {
    id: 'reg-shahi-pizza',
    name: 'Shahi Pizza',
    urduName: 'شاہی پیزا',
    category: 'regular-pizza',
    description: 'Royal aromatic spices, special Shahi chicken, gooey cheese, jalapenos, and lots of special signature sauce.',
    ingredients: 'Pizza Sauce, Special Shahi Chicken, Cheese, Jalapeno, Lot of Special Sauce',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'reg-cheese-lover',
    name: 'Cheese Lover Pizza',
    urduName: 'چیزی لور پیزا',
    category: 'regular-pizza',
    description: 'Pure dairy indulgence! Thick layer of pizza sauce covered under heaps of stretchable golden mozzarella and cheddar cheese.',
    ingredients: 'Pizza Sauce, Lots of Cheese',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=800&q=80',
    vegetarian: true,
    customizable: true
  },
  {
    id: 'reg-vegetable-pizza',
    name: 'Vegetable Pizza',
    urduName: 'ویجیٹیبل پیزا',
    category: 'regular-pizza',
    description: 'Fresh farm veggies! Pizza sauce, cheese, onions, bell capsicum, fries, juicy tomatoes, black olives, sweet corn, and tangy jalapeno.',
    ingredients: 'Pizza Sauce, Cheese, Onion, Capsicum, Fries, Tomatoes, Black Olive, Sweet Corn, Jalapeno',
    prices: { small: 550, medium: 1100, large: 1550, family: 2300 },
    sizeOptions: [
      { label: 'Small (8")', key: 'small', price: 550 },
      { label: 'Medium (10")', key: 'medium', price: 1100 },
      { label: 'Large (13")', key: 'large', price: 1550 },
      { label: 'Family (17")', key: 'family', price: 2300 }
    ],
    image: 'https://images.unsplash.com/photo-1576458088443-04a19bb13da6?auto=format&fit=crop&w=800&q=80',
    vegetarian: true,
    customizable: true
  },

  // ================= DEALS (1 to 11) =================
  {
    id: 'deal-1',
    name: 'Deal 1',
    dealNumber: 1,
    category: 'deals',
    description: '1 Chicken Burger, 1 Regular Fries, 1 Regular Drink',
    price: 430,
    includes: ['1 Chicken Burger', '1 Reg. Fries', '1 Reg Drink'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-2',
    name: 'Deal 2',
    dealNumber: 2,
    category: 'deals',
    description: '1 Crispy Zinger Burger, 1 Regular Fries, 1 Regular Drink',
    price: 580,
    includes: ['1 Zinger Burger', '1 Reg. Fries', '1 Reg Drink'],
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-3',
    name: 'Deal 3',
    dealNumber: 3,
    category: 'deals',
    description: '1 Crispy Paratha Roll, 1 Regular Fries, 1 Regular Drink',
    price: 600,
    includes: ['1 Paratha Roll', '1 Reg. Fries', '1 Reg Drink'],
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'deal-4',
    name: 'Deal 4',
    dealNumber: 4,
    category: 'deals',
    description: '2 Zinger Burgers, 1 Large Fries, 1 Half Ltr Drink',
    price: 1100,
    includes: ['2 Zinger Burgers', '1 Large Fries', '1 Half Ltr Drink (500ml)'],
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-5',
    name: 'Deal 5',
    dealNumber: 5,
    category: 'deals',
    description: '5 Zinger Burgers, 1 Family Fries, 1.5 Ltr Drink',
    price: 2600,
    includes: ['5 Zinger Burgers', '1 Family Fries', '1.5 Ltr Drink'],
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-6',
    name: 'Deal 6',
    dealNumber: 6,
    category: 'deals',
    description: '2 Small Pizzas (Choice of Flavors), 1 Ltr Drink',
    price: 1300,
    includes: ['2 Small Pizzas (8")', '1 Ltr Cold Drink'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'deal-7',
    name: 'Deal 7',
    dealNumber: 7,
    category: 'deals',
    description: '2 Medium Pizzas (Choice of Flavors), 1.5 Ltr Drink',
    price: 2500,
    includes: ['2 Medium Pizzas (10")', '1.5 Ltr Cold Drink'],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-8',
    name: 'Deal 8',
    dealNumber: 8,
    category: 'deals',
    description: '2 Large Pizzas (Choice of Flavors), 1.5 Ltr Drink',
    price: 3200,
    includes: ['2 Large Pizzas (13")', '1.5 Ltr Cold Drink'],
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-9',
    name: 'Deal 9',
    dealNumber: 9,
    category: 'deals',
    description: '2 Family Pizzas (Choice of Flavors), 2 1.5 Ltr Drinks',
    price: 4700,
    includes: ['2 Family Pizzas (17")', '2 x 1.5 Ltr Cold Drinks'],
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'deal-10-family-festival',
    name: 'Deal 10 — Family Festival',
    dealNumber: 10,
    category: 'deals',
    description: '1 Large Pizza, 1 Medium Pizza, 10 Pcs Hot Wings, 2 Large Fries, 2 Chicken Burgers, 2 Zinger Burgers, 2 1.5 Ltr Drinks.',
    price: 5200,
    badge: 'Mega Feast — Rs. 5200',
    includes: [
      '1 Large Pizza (13")',
      '1 Medium Pizza (10")',
      '10 Pcs Hot Wings',
      '2 Large Fries',
      '2 Chicken Burgers',
      '2 Zinger Burgers',
      '2 x 1.5 Ltr Cold Drinks'
    ],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'deal-11-birthday-deal',
    name: 'Deal 11 — Birthday Deal',
    dealNumber: 11,
    category: 'deals',
    description: '1 Large Pizza, 1 Medium Pizza, 10 Pcs Nuggets, 10 Pcs Wings, 2 Chicken Burgers, 2 Zinger Burgers, 1 Pound Cake, Family Fries, 2 x 1.5 Ltr Drinks.',
    price: 6400,
    badge: 'Celebration Deal — Rs. 6400',
    includes: [
      '1 Large Pizza (13")',
      '1 Medium Pizza (10")',
      '10 Pcs Chicken Nuggets',
      '10 Pcs Wings',
      '2 Chicken Burgers',
      '2 Zinger Burgers',
      '1 Pound Celebration Cake',
      '1 Family Bucket Fries',
      '2 x 1.5 Ltr Cold Drinks'
    ],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= MIDNIGHT DEALS (9:00 PM to Till Closing) =================
  {
    id: 'midnight-2-small',
    name: 'Midnight Deal — 2 Small Pizzas',
    category: 'midnight-deals',
    description: '2 Fresh 8" Small Pizzas baked to perfection. Available 9:00 PM till closing.',
    price: 1100,
    badge: '9 PM till Close',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'midnight-2-medium',
    name: 'Midnight Deal — 2 Medium Pizzas',
    category: 'midnight-deals',
    description: '2 Fresh 10" Medium Pizzas with rich toppings. Available 9:00 PM till closing.',
    price: 2100,
    badge: '9 PM till Close',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'midnight-2-large',
    name: 'Midnight Deal — 2 Large Pizzas',
    category: 'midnight-deals',
    description: '2 Hot 13" Large Pizzas with gooey cheese and meat. Available 9:00 PM till closing.',
    price: 2800,
    badge: '9 PM till Close',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'midnight-2-xlarge',
    name: 'Midnight Deal — 2 X-Large Pizzas',
    category: 'midnight-deals',
    description: '2 Giant 17" Extra Large Family Pizzas for late night parties. Available 9:00 PM till closing.',
    price: 4500,
    badge: '9 PM till Close',
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80'
  },

  // ================= BURGERS =================
  {
    id: 'burger-chicken',
    name: 'Chicken Burger',
    urduName: 'چکن برگر',
    category: 'burgers',
    description: 'Juicy golden chicken patty, fresh lettuce, tomato, and creamy mayonnaise on toasted sesame bun.',
    price: 300,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'burger-zinger',
    name: 'Zinger Burger',
    urduName: 'زنگر برگر',
    category: 'burgers',
    description: 'Crispy deep-fried spicy breast fillet, crunchy iceberg lettuce, and zesty secret sauce.',
    price: 430,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    popular: true,
    spicy: true,
    customizable: true
  },
  {
    id: 'burger-mighty-thunder',
    name: 'Mighty Thunder Burger',
    urduName: 'مائٹی تھنڈر برگر',
    category: 'burgers',
    description: 'Double crunchy zinger fillets stacked high with extra sauce, cheese, and fresh greens.',
    price: 600,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },
  {
    id: 'burger-chicken-tower',
    name: 'Chicken Tower',
    urduName: 'چکن ٹاور',
    category: 'burgers',
    description: 'Tall stacked burger with crispy chicken patty, hash/onion rings, melted cheese, and gourmet dressing.',
    price: 600,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'burger-stacker',
    name: 'Stacker Burger',
    urduName: 'سٹیکر برگر',
    category: 'burgers',
    description: 'Loaded multi-tier crispy chicken burger with melted cheddar cheese slice and smoky barbecue sauce.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'burger-grill-fries',
    name: 'Grill Burger with Fries',
    urduName: 'گرل برگر بمعہ فرائز',
    category: 'burgers',
    description: 'Flame-grilled marinated chicken steak patty with herbs, served with a basket of hot salted fries.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },

  // ================= ROLLS & WRAPS =================
  {
    id: 'roll-zinger-paratha',
    name: 'Zinger Paratha Roll',
    urduName: 'زنگر پراٹھا رول',
    category: 'rolls-wraps',
    description: 'Crispy fried zinger strips wrapped in a hot, flaky golden paratha with garlic mayo sauce.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    popular: true,
    customizable: true
  },
  {
    id: 'roll-kabab',
    name: 'Kabab Roll',
    urduName: 'کباب رول',
    category: 'rolls-wraps',
    description: 'Charcoal-grilled minced chicken kabab wrapped in warm paratha with onions and mint sauce.',
    price: 400,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },
  {
    id: 'roll-spin-4pc',
    name: 'Spin Roll (4Pc with Dip)',
    urduName: 'سپن رول',
    category: 'rolls-wraps',
    description: '4 pieces of crispy fried filled pastry rolls served with Chef special savory dipping sauce.',
    price: 600,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'roll-behari-4pc',
    name: 'Behari Roll (4Pc with Dip)',
    urduName: 'بہاری رول',
    category: 'rolls-wraps',
    description: '4 pieces of spiced Behari spiced chicken rolls, wrapped and crisped, served with creamy dip sauce.',
    price: 650,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'wrap-grill',
    name: 'Grill Wrap',
    urduName: 'گرل ریپ',
    category: 'rolls-wraps',
    description: 'Soft tortilla toasted on grill loaded with grilled chicken chunks, cheese, lettuce, and smoky sauce.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
    customizable: true
  },

  // ================= PASTAS & SANDWICHES =================
  {
    id: 'pasta-chef-special',
    name: 'Chef Special Pasta (Large)',
    urduName: 'شیف سپیشل پاستہ',
    category: 'pastas-sandwiches',
    description: 'Al dente pasta tossed in rich cheesy white & red creamy sauce, chicken chunks, mushrooms, and baked cheese crust.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1621996346565-e3adc644d9fa?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'pasta-crunchy',
    name: 'Crunchy Pasta (Large)',
    urduName: 'کرنچی پاستہ',
    category: 'pastas-sandwiches',
    description: 'Baked creamy pasta topped with extra crispy chicken popcorn pieces and molten cheddar cheese.',
    price: 800,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'sandwich-mexican',
    name: 'Mexican Sandwich',
    urduName: 'میکسیکین سینڈوچ',
    category: 'pastas-sandwiches',
    description: 'Toasted multi-layer bread loaded with spicy shredded chicken, jalapenos, cheese, and salsa mayo.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sandwich-special',
    name: 'Special Sandwich',
    urduName: 'سپیشل سینڈوچ',
    category: 'pastas-sandwiches',
    description: 'Club style sandwich with grilled chicken breast, egg, cheese slice, lettuce, cucumber, and fries on side.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= CHICKEN PIECES & BROAST =================
  {
    id: 'chicken-piece-1',
    name: '1 Chicken Piece',
    urduName: 'چکن پیس 1 عدد',
    category: 'chicken',
    description: '1 piece of golden crispy, juicy fried broast chicken.',
    price: 210,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'chicken-piece-5',
    name: '5 Chicken Piece',
    urduName: 'چکن پیس 5 عدد',
    category: 'chicken',
    description: '5 pieces of deep-fried crispy fried chicken bucket.',
    price: 950,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= LOADED FRIES =================
  {
    id: 'fries-mayo',
    name: 'Mayo Fries',
    urduName: 'مایو فرائز',
    category: 'loaded-fries',
    description: 'Hot crisp potato fries smothered with garlic mayo dressing and seasonings.',
    price: 600,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fries-cheese',
    name: 'Cheese Fries',
    urduName: 'چیز فرائز',
    category: 'loaded-fries',
    description: 'Loaded fries drenched in melted warm cheddar cheese sauce with herbs.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= PLATTERS =================
  {
    id: 'platter-standard',
    name: 'Plater',
    urduName: 'پلیٹر',
    category: 'platters',
    description: 'Spin Roll 4pcs, Baked Wings 6pcs, Regular Fries, Dip Sauce.',
    price: 1050,
    includes: ['Spin Roll (4 Pcs)', 'Baked Wings (6 Pcs)', 'Regular Golden Fries', '1 Dip Sauce'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'platter-special',
    name: 'Special Plater',
    urduName: 'سپیشل پلیٹر',
    category: 'platters',
    description: 'Behari Roll 4pcs, Baked Wings 6pcs, Regular Fries, Special Sauce, Dip Sauce.',
    price: 1150,
    includes: ['Behari Roll (4 Pcs)', 'Baked Wings (6 Pcs)', 'Regular Golden Fries', '1 Special Sauce', '1 Dip Sauce'],
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'platter-broast-combo',
    name: 'Broast Combo',
    urduName: 'بروسٹ کمبو',
    category: 'platters',
    description: 'Chicken Piece 6pcs, Dip Sauce 2pcs, Dinner Roll 2pcs.',
    price: 1300,
    includes: ['Fried Chicken Pieces (6 Pcs)', 'Dip Sauces (2 Pcs)', 'Soft Dinner Rolls (2 Pcs)'],
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= STARTERS & WINGS =================
  {
    id: 'starter-fries',
    name: 'French Fries',
    urduName: 'فرینچ فرائز',
    category: 'starters',
    description: 'Classic crisp golden fries seasoned with chef spice blend.',
    prices: { large: 200, family: 400 },
    sizeOptions: [
      { label: 'Large', key: 'large', price: 200 },
      { label: 'Family', key: 'family', price: 400 }
    ],
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'starter-nuggets',
    name: 'Nuggets',
    urduName: 'نگٹس',
    category: 'starters',
    description: 'Tender minced chicken breast nuggets in crunchy golden coating.',
    prices: { '5pcs': 250, '10pcs': 500 },
    sizeOptions: [
      { label: '5 Pcs', key: '5pcs', price: 250 },
      { label: '10 Pcs', key: '10pcs', price: 500 }
    ],
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'starter-hot-wings',
    name: 'Hot Wings',
    urduName: 'ہاٹ ونگز',
    category: 'starters',
    description: 'Spicy seasoned crispy fried chicken wings.',
    prices: { '5pcs': 350, '10pcs': 700 },
    sizeOptions: [
      { label: '5 Pcs', key: '5pcs', price: 350 },
      { label: '10 Pcs', key: '10pcs', price: 700 }
    ],
    image: 'https://images.unsplash.com/photo-1527477321007-438647826377?auto=format&fit=crop&w=800&q=80',
    spicy: true
  },
  {
    id: 'starter-bake-wings',
    name: 'Bake Wings',
    urduName: 'بیک ونگز',
    category: 'starters',
    description: 'Oven-baked tender juicy chicken wings with savory herbs.',
    prices: { '5pcs': 350, '10pcs': 700 },
    sizeOptions: [
      { label: '5 Pcs', key: '5pcs', price: 350 },
      { label: '10 Pcs', key: '10pcs', price: 700 }
    ],
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'starter-bbq-wings',
    name: 'Bar B Q Wings (10pcs)',
    urduName: 'بار بی کیو ونگز',
    category: 'starters',
    description: '10 juicy baked wings glazed in smoky barbecue glaze.',
    price: 700,
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'starter-honey-wings',
    name: 'Honey Wings (10pcs)',
    urduName: 'ہنی ونگز',
    category: 'starters',
    description: '10 crispy chicken wings tossed in sweet and savory honey chili glaze.',
    price: 850,
    image: 'https://images.unsplash.com/photo-1527477321007-438647826377?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= SAUCES =================
  {
    id: 'sauce-dip',
    name: 'Dip Sauce',
    urduName: 'ڈپ ساس',
    category: 'sauces',
    description: 'Creamy house garlic herb dipping sauce.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sauce-special',
    name: 'Special Sauce',
    urduName: 'سپیشل ساس',
    category: 'sauces',
    description: 'Secret chef recipe tangy savory burger & pizza sauce.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sauce-cheesy-mughalai',
    name: 'Cheesy Mughalai Sauce',
    urduName: 'چیزی مغلائی ساس',
    category: 'sauces',
    description: 'Rich creamy cheese sauce infused with Mughalai herbs.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sauce-peri-peri',
    name: 'Peri Peri Sauce',
    urduName: 'پیری پیری ساس',
    category: 'sauces',
    description: 'Spicy chili citrus peri peri sauce.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80',
    spicy: true
  },

  // ================= ICE CREAM SHAKES (Large Rs 450) =================
  {
    id: 'ic-shake-chocolate',
    name: 'Chocolate Ice Cream Shake (Large)',
    urduName: 'چاکلیٹ شیک',
    category: 'ice-cream-shakes',
    description: 'Thick rich chocolate ice cream blended with cold whole milk.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-kulfa',
    name: 'Kulfa Ice Cream Shake (Large)',
    urduName: 'قلفہ شیک',
    category: 'ice-cream-shakes',
    description: 'Traditional Pakistani royal Kulfa ice cream shake with cardamom & nuts.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-mango',
    name: 'Mango Ice Cream Shake (Large)',
    urduName: 'مینگو شیک',
    category: 'ice-cream-shakes',
    description: 'Sweet rich mango ice cream blended into a luscious frosty shake.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-strawberry',
    name: 'Strawberry Ice Cream Shake (Large)',
    urduName: 'اسٹرابری شیک',
    category: 'ice-cream-shakes',
    description: 'Pink strawberry ice cream blended with fresh milk.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-vanilla',
    name: 'Vanilla Ice Cream Shake (Large)',
    urduName: 'ونیلا شیک',
    category: 'ice-cream-shakes',
    description: 'Smooth Madagascar vanilla bean ice cream shake.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-coconut',
    name: 'Coconut Ice Cream Shake (Large)',
    urduName: 'کوکونٹ شیک',
    category: 'ice-cream-shakes',
    description: 'Tropical coconut flavored ice cream shake.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-pista',
    name: 'Pista Ice Cream Shake (Large)',
    urduName: 'پستہ شیک',
    category: 'ice-cream-shakes',
    description: 'Aromatic pistachio nut ice cream shake.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-tutti-fruity',
    name: 'Tutti Fruity Ice Cream Shake (Large)',
    urduName: 'ٹوٹی فروٹی شیک',
    category: 'ice-cream-shakes',
    description: 'Fruity colorful ice cream shake loaded with candied fruit bits.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-shake-cold-coffee',
    name: 'Cold Coffee (Large)',
    urduName: 'کولڈ کافی',
    category: 'ice-cream-shakes',
    description: 'Espresso chilled coffee blended with creamy vanilla ice cream.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= CHOCOLATE SHAKES (Rs 500) =================
  {
    id: 'choc-oreo',
    name: 'Oreo Shake',
    urduName: 'اوریو شیک',
    category: 'chocolate-shakes',
    description: 'Crushed Oreo cookies blended with chocolate sauce and milk.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'choc-kitkat',
    name: 'Kitkot Shake',
    urduName: 'کٹ کیٹ شیک',
    category: 'chocolate-shakes',
    description: 'Crispy Kitkat wafer fingers blended into a smooth chocolate shake.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'choc-ferrero',
    name: 'Ferrero Shake',
    urduName: 'فراروو شیک',
    category: 'chocolate-shakes',
    description: 'Hazelnut chocolate Ferrero Rocher rich indulgence shake.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'choc-bounty',
    name: 'Bounty Shake',
    urduName: 'باؤنٹی شیک',
    category: 'chocolate-shakes',
    description: 'Coconut chocolate Bounty bar blended with chilled milk.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'choc-snickers',
    name: 'Snikers Shake',
    urduName: 'سنیکرز شیک',
    category: 'chocolate-shakes',
    description: 'Caramel, roasted peanuts and nougat Snickers bar shake.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'choc-dairy-milk',
    name: 'Dairy Milk Shake',
    urduName: 'ڈیری ملک شیک',
    category: 'chocolate-shakes',
    description: 'Pure Cadbury Dairy Milk chocolate blended velvety smooth.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= FRESH MILK SHAKES =================
  {
    id: 'fms-apple',
    name: 'Fresh Apple Shake (Large)',
    urduName: 'سیب شیک',
    category: 'fresh-shakes',
    description: 'Crisp fresh apples blended with creamy fresh milk.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fms-banana',
    name: 'Fresh Banana Shake (Large)',
    urduName: 'کیلا شیک',
    category: 'fresh-shakes',
    description: 'Sweet ripe bananas whipped with milk.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'fms-mango',
    name: 'Fresh Mango Shake (Large)',
    urduName: 'آم شیک',
    category: 'fresh-shakes',
    description: 'Fresh pulpy mangoes blended with milk.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'fms-peach',
    name: 'Fresh Peach Shake (Large)',
    urduName: 'آڑو شیک',
    category: 'fresh-shakes',
    description: 'Fresh ripe peaches blended with milk.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fms-strawberry',
    name: 'Fresh Strawberry Shake (Large)',
    urduName: 'اسٹرابری شیک',
    category: 'fresh-shakes',
    description: 'Fresh farm strawberries blended with milk.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fms-pineapple',
    name: 'Fresh Pineapple Shake (Large)',
    urduName: 'پائن ایپل شیک',
    category: 'fresh-shakes',
    description: 'Juicy pineapple chunks blended with milk.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fms-date-kulfa',
    name: 'Date & Kulfa Shake (Large)',
    urduName: 'کھجور اور قلفہ شیک',
    category: 'fresh-shakes',
    description: 'Nutritious rich dates (Khajoor) and Kulfa ice cream shake with nuts.',
    price: 400,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= ICE CREAM (2 Scoop / 3 Scoop) =================
  {
    id: 'ic-chocolate',
    name: 'Chocolate Ice Cream',
    urduName: 'چاکلیٹ آئس کریم',
    category: 'ice-cream',
    description: 'Rich dark chocolate scoops.',
    prices: { '2scoop': 300, '3scoop': 350 },
    sizeOptions: [
      { label: '2 Scoops', key: '2scoop', price: 300 },
      { label: '3 Scoops', key: '3scoop', price: 350 }
    ],
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-kulfa',
    name: 'Kulfa Ice Cream',
    urduName: 'قلفہ آئس کریم',
    category: 'ice-cream',
    description: 'Traditional Desi Kulfa flavor with pistachio and cardamom.',
    prices: { '2scoop': 300, '3scoop': 350 },
    sizeOptions: [
      { label: '2 Scoops', key: '2scoop', price: 300 },
      { label: '3 Scoops', key: '3scoop', price: 350 }
    ],
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'ic-mango',
    name: 'Mango Ice Cream',
    urduName: 'مینگو آئس کریم',
    category: 'ice-cream',
    description: 'Sweet royal mango flavored scoops.',
    prices: { '2scoop': 300, '3scoop': 350 },
    sizeOptions: [
      { label: '2 Scoops', key: '2scoop', price: 300 },
      { label: '3 Scoops', key: '3scoop', price: 350 }
    ],
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-strawberry',
    name: 'Strawberry Ice Cream',
    urduName: 'اسٹرابری آئس کریم',
    category: 'ice-cream',
    description: 'Refreshing sweet strawberry scoops.',
    prices: { '2scoop': 300, '3scoop': 350 },
    sizeOptions: [
      { label: '2 Scoops', key: '2scoop', price: 300 },
      { label: '3 Scoops', key: '3scoop', price: 350 }
    ],
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-vanilla',
    name: 'Vanilla Ice Cream',
    urduName: 'ونیلا آئس کریم',
    category: 'ice-cream',
    description: 'Classic creamy vanilla.',
    prices: { '2scoop': 300, '3scoop': 350 },
    sizeOptions: [
      { label: '2 Scoops', key: '2scoop', price: 300 },
      { label: '3 Scoops', key: '3scoop', price: 350 }
    ],
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-pista',
    name: 'Pista Ice Cream',
    urduName: 'پستہ آئس کریم',
    category: 'ice-cream',
    description: 'Authentic roasted pistachio flavor.',
    prices: { '2scoop': 300, '3scoop': 350 },
    sizeOptions: [
      { label: '2 Scoops', key: '2scoop', price: 300 },
      { label: '3 Scoops', key: '3scoop', price: 350 }
    ],
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ic-special-3scoop',
    name: 'Special 3Scoop Ice Cream',
    urduName: 'سپیشل 3 سکوپ آئس کریم',
    category: 'ice-cream',
    description: 'Chef signature sundae with 3 assorted scoops, wafer roll, nuts, cherries and chocolate drizzle.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= FRESH FRUIT JUICES (Seasonal) =================
  {
    id: 'juice-pineapple',
    name: 'Pineapple Juice',
    urduName: 'انناس جوس',
    category: 'fruit-juices',
    description: '100% freshly pressed tropical pineapple juice.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-peach',
    name: 'Peach Juice',
    urduName: 'آڑو جوس',
    category: 'fruit-juices',
    description: 'Fresh sweet seasonal peach nectar.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-mango',
    name: 'Mango Juice',
    urduName: 'آم جوس',
    category: 'fruit-juices',
    description: 'Sweet golden mango pulp pressed fresh.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'juice-strawberry',
    name: 'Strawberry Juice',
    urduName: 'اسٹرابری جوس',
    category: 'fruit-juices',
    description: 'Fresh tart and sweet strawberry cooler.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-carrot',
    name: 'Carrot Juice',
    urduName: 'گاجر جوس',
    category: 'fruit-juices',
    description: 'Pure nutrient-rich sweet red carrot juice.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-orange',
    name: 'Orange Juice',
    urduName: 'مالٹا جوس',
    category: 'fruit-juices',
    description: 'Freshly squeezed citrus Malta orange juice.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-musami',
    name: 'Musami Juice',
    urduName: 'موسمی جوس',
    category: 'fruit-juices',
    description: 'Sweet lime Musami juice fresh with black salt.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-falsa',
    name: 'Falsa Juice',
    urduName: 'فالسہ جوس',
    category: 'fruit-juices',
    description: 'Pakistani seasonal Falsa berry cooler with black salt.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'juice-apple',
    name: 'Apple Juice',
    urduName: 'سیب جوس',
    category: 'fruit-juices',
    description: 'Freshly pressed crisp apple juice.',
    price: 400,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'juice-pomegranate',
    name: 'Pomegranate Juice',
    urduName: 'انار جوس',
    category: 'fruit-juices',
    description: '100% pure ruby red freshly extracted pomegranate (Anar) juice.',
    price: 600,
    image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=800&q=80',
    popular: true
  },

  // ================= MOCKTAILS =================
  {
    id: 'mocktail-mint-margeeta',
    name: 'Mint Margeeta (Large)',
    urduName: 'منٹ مارگریٹا',
    category: 'mocktails',
    description: 'Fresh mint leaves crushed with lemon, soda, ice and black rock salt.',
    price: 300,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'mocktail-fruit-punch',
    name: 'Fruit Punch (Large)',
    urduName: 'فروٹ پنچ',
    category: 'mocktails',
    description: 'Tropical mixed fruit blend with grenadine syrup and fizz.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mocktail-pina-colada',
    name: 'Pina Colada (Large)',
    urduName: 'پینا کولاڈا',
    category: 'mocktails',
    description: 'Creamy coconut cream shaken with sweet pineapple juice and crushed ice.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'mocktail-frozen-colada',
    name: 'Forzen Colada (Large)',
    urduName: 'فروزن کولاڈا',
    category: 'mocktails',
    description: 'Frosty icy blended Colada with extra coconut ice cream creaminess.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mocktail-mexican-sunrise',
    name: 'Mexicon Sun Rise (Large)',
    urduName: 'میکسیکن سن رائز',
    category: 'mocktails',
    description: 'Layered vibrant cocktail with citrus juice, grenadine and lemon spritz.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    popular: true
  }
];

export const CATEGORIES_LIST = [
  { id: 'all', label: 'All Items', icon: 'restaurant_menu' },
  { id: 'deals', label: 'Deals & Combos', icon: 'local_offer' },
  { id: 'premier-pizza', label: 'Premier Pizzas', icon: 'local_pizza' },
  { id: 'regular-pizza', label: 'Regular Pizzas', icon: 'local_pizza' },
  { id: 'midnight-deals', label: 'Midnight Deals', icon: 'nights_stay' },
  { id: 'burgers', label: 'Burgers', icon: 'lunch_dining' },
  { id: 'rolls-wraps', label: 'Rolls & Wraps', icon: 'kebab_dining' },
  { id: 'pastas-sandwiches', label: 'Pastas & Sandwiches', icon: 'dinner_dining' },
  { id: 'chicken', label: 'Fried Chicken', icon: 'set_meal' },
  { id: 'loaded-fries', label: 'Loaded Fries', icon: 'fastfood' },
  { id: 'platters', label: 'Platters', icon: 'tapas' },
  { id: 'starters', label: 'Starters & Wings', icon: 'egg' },
  { id: 'ice-cream-shakes', label: 'Ice Cream Shakes', icon: 'local_bar' },
  { id: 'chocolate-shakes', label: 'Chocolate Shakes', icon: 'icecream' },
  { id: 'fresh-shakes', label: 'Fresh Milk Shakes', icon: 'local_cafe' },
  { id: 'ice-cream', label: 'Ice Cream Scoops', icon: 'icecream' },
  { id: 'fruit-juices', label: 'Fresh Fruit Juices', icon: 'emoji_food_beverage' },
  { id: 'mocktails', label: 'Mocktails', icon: 'wine_bar' },
  { id: 'sauces', label: 'Extra Sauces', icon: 'soup_kitchen' }
];

export type FastFoodCategoryKey = 'burgers' | 'pizza' | 'chicken' | 'sides' | 'drinks' | 'deals' | 'all';

export interface FastFoodCategoryItem {
  key: FastFoodCategoryKey;
  label: string;
  urduLabel: string;
  emoji: string;
  icon: string;
  tagline: string;
  description: string;
  image: string;
  itemCountLabel: string;
}

export const FAST_FOOD_CATEGORIES: FastFoodCategoryItem[] = [
  {
    key: 'burgers',
    label: 'Burgers',
    urduLabel: 'برگرز',
    emoji: '🍔',
    icon: 'lunch_dining',
    tagline: 'Crispy & Gourmet',
    description: 'Crispy Zinger, Mighty Thunder, Chicken Tower & Stacker Burgers.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    itemCountLabel: '6 Varieties'
  },
  {
    key: 'pizza',
    label: 'Pizza',
    urduLabel: 'پیزا',
    emoji: '🍕',
    icon: 'local_pizza',
    tagline: 'Artisanal & Stuffed Crust',
    description: 'Premier Chicken Crust, Crown Crust, Tikka, Fajita & Malai Boti.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    itemCountLabel: '20+ Pizzas'
  },
  {
    key: 'chicken',
    label: 'Chicken',
    urduLabel: 'فرائیڈ چکن و ونگز',
    emoji: '🍗',
    icon: 'set_meal',
    tagline: 'Crispy Broast & Wings',
    description: 'Crispy Fried Broast, 5 Pcs Chicken, Hot Wings & BBQ Glazed Wings.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    itemCountLabel: '7 Specials'
  },
  {
    key: 'sides',
    label: 'Sides & Platters',
    urduLabel: 'سائیڈز اور پلیٹرز',
    emoji: '🍟',
    icon: 'fastfood',
    tagline: 'Loaded Fries & Pastas',
    description: 'Mayo Cheese Fries, Feast Platters, Paratha Rolls, Wraps & Pastas.',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80',
    itemCountLabel: '15+ Items'
  },
  {
    key: 'drinks',
    label: 'Drinks & Shakes',
    urduLabel: 'شیکس اور مشروبات',
    emoji: '🥤',
    icon: 'local_bar',
    tagline: 'Gourmet Shakes & Juices',
    description: 'Ice Cream Shakes, Oreo & Kitkat Shakes, Fresh Fruit Juices & Mocktails.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    itemCountLabel: '30+ Beverages'
  },
  {
    key: 'deals',
    label: 'Special Deals',
    urduLabel: 'اسپیشل ڈیلز',
    emoji: '⭐',
    icon: 'stars',
    tagline: 'Mega Value Combos',
    description: 'Value Deals 1 to 11, Midnight Savings Pair, & Family Feast Boxes.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    itemCountLabel: '15 Combos'
  }
];

export function mapItemToFastFoodCategory(item: MenuItem): FastFoodCategoryKey {
  switch (item.category) {
    case 'burgers':
      return 'burgers';
    case 'premier-pizza':
    case 'regular-pizza':
      return 'pizza';
    case 'chicken':
      return 'chicken';
    case 'loaded-fries':
    case 'rolls-wraps':
    case 'pastas-sandwiches':
    case 'platters':
    case 'starters':
    case 'sauces':
      return 'sides';
    case 'ice-cream-shakes':
    case 'chocolate-shakes':
    case 'fresh-shakes':
    case 'ice-cream':
    case 'fruit-juices':
    case 'mocktails':
      return 'drinks';
    case 'deals':
    case 'midnight-deals':
      return 'deals';
    default:
      return 'sides';
  }
}

export const FEATURED_SIGNATURE_ITEMS: {
  id: string;
  badge: string;
  categoryTag: string;
}[] = [
  { id: 'prem-chicken-crust', badge: 'Chef Signature', categoryTag: 'Premier Pizza' },
  { id: 'burger-zinger', badge: 'Best Seller', categoryTag: 'Burgers' },
  { id: 'platter-special', badge: 'Mega Feast', categoryTag: 'Platters' },
  { id: 'deal-2', badge: 'Hot Value Deal', categoryTag: 'Special Deals' },
  { id: 'starter-hot-wings', badge: 'Spicy Favorite', categoryTag: 'Chicken' },
  { id: 'fries-mayo', badge: 'Crowd Favorite', categoryTag: 'Loaded Sides' },
  { id: 'choc-oreo', badge: 'Gourmet Shake', categoryTag: 'Drinks' },
  { id: 'burger-mighty-thunder', badge: 'Monster Double', categoryTag: 'Burgers' }
];

