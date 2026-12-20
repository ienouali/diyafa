export type Lang = 'fr' | 'ar' | 'en';
export type Text = Record<Lang, string>;

export interface Choice {id: string; label: Text; extra?: number}
export interface OptionGroup {id: string; label: Text; choices: Choice[]}
export interface Dish {
    id: string;
    category: CategoryId;
    name: Text;
    description: Text;
    price: number;
    vegetarian?: boolean;
    options?: OptionGroup[];
}

export const CATEGORIES = [
    {id: 'starters', label: {fr: 'Entrées', ar: 'المقبلات', en: 'Starters'}},
    {id: 'mains', label: {fr: 'Plats', ar: 'الأطباق', en: 'Mains'}},
    {id: 'sweets', label: {fr: 'Douceurs', ar: 'الحلويات', en: 'Sweets'}},
    {id: 'drinks', label: {fr: 'Boissons', ar: 'المشروبات', en: 'Drinks'}},
] as const satisfies readonly {id: string; label: Text}[];
export type CategoryId = (typeof CATEGORIES)[number]['id'];

const SPICE: OptionGroup = {
    id: 'spice',
    label: {fr: 'Piment', ar: 'الحار', en: 'Spice'},
    choices: [
        {id: 'mild', label: {fr: 'Doux', ar: 'بدون حار', en: 'Mild'}},
        {id: 'medium', label: {fr: 'Relevé', ar: 'حار قليلا', en: 'Medium'}},
        {id: 'hot', label: {fr: 'Piquant', ar: 'حار', en: 'Hot'}},
    ],
};
const SUGAR: OptionGroup = {
    id: 'sugar',
    label: {fr: 'Sucre', ar: 'السكر', en: 'Sugar'},
    choices: [
        {id: 'regular', label: {fr: 'Sucré', ar: 'بالسكر', en: 'Sweet'}},
        {id: 'less', label: {fr: 'Peu sucré', ar: 'سكر قليل', en: 'Less sweet'}},
        {id: 'none', label: {fr: 'Sans sucre', ar: 'بدون سكر', en: 'No sugar'}},
    ],
};

export const DISHES: Dish[] = [
    {
        id: 'harira', category: 'starters', price: 18,
        name: {fr: 'Harira', ar: 'حريرة', en: 'Harira'},
        description: {fr: 'Soupe de tomate, pois chiches et lentilles, servie avec des dattes', ar: 'شوربة الطماطم والحمص والعدس، تقدم مع التمر', en: 'Tomato, chickpea and lentil soup, served with dates'},
    },
    {
        id: 'zaalouk', category: 'starters', price: 22, vegetarian: true,
        name: {fr: 'Zaalouk', ar: 'زعلوك', en: 'Zaalouk'},
        description: {fr: 'Aubergines et tomates fondantes, ail et cumin', ar: 'باذنجان وطماطم مع الثوم والكمون', en: 'Slow-cooked aubergine and tomato, garlic and cumin'},
    },
    {
        id: 'salade', category: 'starters', price: 20, vegetarian: true,
        name: {fr: 'Salade marocaine', ar: 'سلطة مغربية', en: 'Moroccan salad'},
        description: {fr: 'Tomate, concombre, oignon et coriandre, coupés fin', ar: 'طماطم وخيار وبصل وقزبر مقطعة ناعما', en: 'Finely chopped tomato, cucumber, onion and coriander'},
    },
    {
        id: 'briouates', category: 'starters', price: 32,
        name: {fr: 'Briouates au fromage et kefta', ar: 'بريوات بالجبن والكفتة', en: 'Cheese and kefta briouates'},
        description: {fr: 'Cinq triangles croustillants, sauce harissa', ar: 'خمس قطع مقرمشة مع صلصة الهريسة', en: 'Five crisp triangles with harissa sauce'},
    },
    {
        id: 'loubia', category: 'mains', price: 28, vegetarian: true,
        name: {fr: 'Loubia de la maison', ar: 'لوبيا الدار', en: 'House loubia'},
        description: {fr: 'Haricots blancs mijotés à la tomate et au paprika, pain chaud', ar: 'فاصوليا بيضاء بالطماطم والتحميرة مع خبز ساخن', en: 'White beans simmered in tomato and paprika, warm bread'},
        options: [SPICE],
    },
    {
        id: 'tajine-poulet', category: 'mains', price: 55,
        name: {fr: 'Tajine de poulet au citron', ar: 'طاجين الدجاج بالحامض', en: 'Chicken tagine with lemon'},
        description: {fr: 'Citron confit, olives vertes et gingembre', ar: 'حامض مصير وزيتون أخضر وزنجبيل', en: 'Preserved lemon, green olives and ginger'},
    },
    {
        id: 'tajine-kefta', category: 'mains', price: 50,
        name: {fr: 'Tajine de kefta aux œufs', ar: 'طاجين الكفتة بالبيض', en: 'Kefta tagine with eggs'},
        description: {fr: 'Boulettes de bœuf, sauce tomate et œufs coulants', ar: 'كويرات لحم البقر بصلصة الطماطم والبيض', en: 'Beef meatballs, tomato sauce and soft eggs'},
        options: [SPICE],
    },
    {
        id: 'couscous', category: 'mains', price: 55, vegetarian: true,
        name: {fr: 'Couscous aux sept légumes', ar: 'كسكس بسبع خضار', en: 'Seven-vegetable couscous'},
        description: {fr: 'Semoule roulée, légumes de saison, bouillon à part', ar: 'كسكس مفتول وخضر الموسم والمرق على حدة', en: 'Hand-rolled semolina, seasonal vegetables, broth on the side'},
    },
    {
        id: 'brochettes', category: 'mains', price: 48,
        name: {fr: 'Brochettes au charbon', ar: 'قطبان على الفحم', en: 'Charcoal skewers'},
        description: {fr: 'Quatre brochettes, tomate grillée et oignons', ar: 'أربعة قطبان مع الطماطم المشوية والبصل', en: 'Four skewers, grilled tomato and onions'},
        options: [
            {
                id: 'meat',
                label: {fr: 'Viande', ar: 'اللحم', en: 'Meat'},
                choices: [
                    {id: 'kefta', label: {fr: 'Kefta', ar: 'كفتة', en: 'Kefta'}},
                    {id: 'chicken', label: {fr: 'Poulet', ar: 'دجاج', en: 'Chicken'}},
                    {id: 'mixed', label: {fr: 'Mixte', ar: 'مشكل', en: 'Mixed'}, extra: 7},
                ],
            },
            SPICE,
        ],
    },
    {
        id: 'pastilla', category: 'mains', price: 45,
        name: {fr: 'Pastilla au poulet', ar: 'بسطيلة بالدجاج', en: 'Chicken pastilla'},
        description: {fr: 'Feuilletage fin, amandes grillées, sucre glace et cannelle', ar: 'ورقة رقيقة ولوز محمر وسكر وقرفة', en: 'Thin crisp pastry, toasted almonds, icing sugar and cinnamon'},
    },
    {
        id: 'orange', category: 'sweets', price: 18, vegetarian: true,
        name: {fr: 'Oranges à la cannelle', ar: 'برتقال بالقرفة', en: 'Oranges with cinnamon'},
        description: {fr: 'Fines tranches, eau de fleur d’oranger', ar: 'شرائح رقيقة مع ماء الزهر', en: 'Thin slices with orange blossom water'},
    },
    {
        id: 'gazelle', category: 'sweets', price: 20, vegetarian: true,
        name: {fr: 'Cornes de gazelle', ar: 'كعب الغزال', en: 'Gazelle horns'},
        description: {fr: 'Trois pièces à la pâte d’amande', ar: 'ثلاث قطع بعجينة اللوز', en: 'Three almond-paste pastries'},
    },
    {
        id: 'msemen', category: 'sweets', price: 12, vegetarian: true,
        name: {fr: 'Msemen au miel', ar: 'مسمن بالعسل', en: 'Msemen with honey'},
        description: {fr: 'Crêpe feuilletée à la poêle, beurre et miel', ar: 'مسمن ساخن بالزبدة والعسل', en: 'Flaky pan-fried flatbread, butter and honey'},
    },
    {
        id: 'the', category: 'drinks', price: 10, vegetarian: true,
        name: {fr: 'Thé à la menthe', ar: 'أتاي بالنعناع', en: 'Mint tea'},
        description: {fr: 'Thé vert et menthe fraîche', ar: 'شاي أخضر بالنعناع الطري', en: 'Green tea and fresh mint'},
        options: [
            {
                id: 'size',
                label: {fr: 'Format', ar: 'الحجم', en: 'Size'},
                choices: [
                    {id: 'glass', label: {fr: 'Verre', ar: 'كأس', en: 'Glass'}},
                    {id: 'pot', label: {fr: 'Théière', ar: 'براد', en: 'Pot'}, extra: 15},
                ],
            },
            SUGAR,
        ],
    },
    {
        id: 'nouss', category: 'drinks', price: 14, vegetarian: true,
        name: {fr: 'Nouss-nouss', ar: 'نص نص', en: 'Nouss-nouss'},
        description: {fr: 'Moitié café, moitié lait', ar: 'نصف قهوة ونصف حليب', en: 'Half coffee, half milk'},
    },
    {
        id: 'jus-orange', category: 'drinks', price: 15, vegetarian: true,
        name: {fr: 'Jus d’orange pressé', ar: 'عصير البرتقال', en: 'Fresh orange juice'},
        description: {fr: 'Pressé à la commande', ar: 'يعصر عند الطلب', en: 'Squeezed to order'},
    },
    {
        id: 'avocat', category: 'drinks', price: 22, vegetarian: true,
        name: {fr: 'Jus d’avocat', ar: 'عصير الأفوكادو', en: 'Avocado shake'},
        description: {fr: 'Avocat, lait et amandes', ar: 'أفوكادو وحليب ولوز', en: 'Avocado, milk and almonds'},
    },
];

export const dishById = new Map(DISHES.map((dish) => [dish.id, dish]));
