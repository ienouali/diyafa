import {useEffect, useState} from 'react';
import {CATEGORIES, DISHES, type CategoryId, type Dish} from '../menu';
import {LANGS, MESSAGES, price} from '../i18n';
import {newId, totalOf, useCalls, useCart, useLang, useOrders, useSoldOut, useTypedTable, type Call} from '../store';
import {isFramed, kitchenPath} from '../paths';
import CartSheet from '../components/CartSheet';
import DishArt from '../components/DishArt';
import DishSheet from '../components/DishSheet';
import InstallButton from '../components/InstallButton';
import OrderTracker from '../components/OrderTracker';

/** The QR code on each table opens /menu?table=N. */
function tableFromUrl() {
    const value = Number(new URLSearchParams(location.search).get('table'));
    return Number.isInteger(value) && value >= 1 && value <= 99 ? value : null;
}
const URL_TABLE = tableFromUrl();

function useOnline() {
    const [online, setOnline] = useState(navigator.onLine);
    useEffect(() => {
        const update = () => setOnline(navigator.onLine);
        addEventListener('online', update);
        addEventListener('offline', update);
        return () => {
            removeEventListener('online', update);
            removeEventListener('offline', update);
        };
    }, []);
    return online;
}

/** Category currently under the sticky bar. */
function useActiveCategory() {
    const [active, setActive] = useState<CategoryId>('starters');
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id as CategoryId)),
            {rootMargin: '-25% 0px -70% 0px'},
        );
        CATEGORIES.forEach(({id}) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        // At the very top no section is under the bar yet.
        const onScroll = () => scrollY < 40 && setActive('starters');
        addEventListener('scroll', onScroll, {passive: true});
        return () => {
            observer.disconnect();
            removeEventListener('scroll', onScroll);
        };
    }, []);
    return active;
}

export default function MenuPage() {
    const [lang, setLang] = useLang();
    const t = MESSAGES[lang];
    const [cart, dispatchCart] = useCart();
    const [orders, dispatchOrder] = useOrders();
    const [calls, setCalls] = useCalls();
    const [soldOut] = useSoldOut();
    const [typedTable, setTypedTable] = useTypedTable();
    const table = URL_TABLE ?? typedTable;
    const [vegetarian, setVegetarian] = useState(false);
    const [dish, setDish] = useState<Dish | null>(null);
    const [cartOpen, setCartOpen] = useState(false);
    const online = useOnline();
    const active = useActiveCategory();

    const count = cart.reduce((sum, line) => sum + line.quantity, 0);
    // The kitchen's sample orders belong to other guests.
    const openOrders = orders.filter((order) => order.table === table && order.status !== 'served' && !order.id.startsWith('sample-'));

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }, [lang]);

    const call = (type: Call['type']) =>
        table && setCalls((prev) => [...prev, {id: newId(), table, type}]);
    const add = (item: Dish) => (item.options ? setDish(item) : dispatchCart({type: 'add', line: {dishId: item.id, quantity: 1, choices: {}, note: ''}}));

    return (
        <div className="mx-auto max-w-2xl pb-32">
            <header className="zellige px-5 pb-6 pt-4 text-white">
                <div className="flex items-center justify-between gap-3">
                    {table ? <span className="rounded-full bg-saffron px-3 py-1 text-sm font-bold text-ink">{t.table} {table}</span> : <span/>}
                    <div className="flex rounded-full bg-deep p-1" role="group" aria-label={t.language}>
                        {LANGS.map(({id, label, name}) => (
                            <button key={id} type="button" lang={id} aria-label={name} aria-pressed={lang === id} onClick={() => setLang(id)} className="h-9 min-w-11 rounded-full px-2 text-sm font-bold aria-pressed:bg-white aria-pressed:text-brand">
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                        <h1 className="text-6xl font-extrabold leading-none tracking-tight">{lang === 'ar' ? 'ضيافة' : 'Diyafa'}</h1>
                        <p className="mt-2">{t.tagline} <span className="ms-1 rounded-md bg-deep px-1.5 py-0.5 text-sm">{t.demo}</span></p>
                    </div>
                    <DishArt id="loubia" className="-mb-10 size-20 shrink-0 min-[360px]:-mb-12 min-[360px]:size-28"/>
                </div>
            </header>

            {!online && <p role="status" className="bg-ink px-5 py-2 text-center text-sm text-white">{t.offline}</p>}

            <nav aria-label={t.categories} className="no-scrollbar sticky top-0 z-10 flex gap-1 overflow-x-auto border-b border-line bg-tile px-3 pt-3">
                {CATEGORIES.map(({id, label}) => (
                    <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} className="shrink-0 border-b-4 border-transparent px-3 pb-2.5 pt-2 font-bold text-soft aria-[current]:border-brand aria-[current]:text-ink">
                        {label[lang]}
                    </a>
                ))}
            </nav>

            <main className="px-5">
                {openOrders.length > 0 && <div className="pt-5"><OrderTracker orders={openOrders} lang={lang} t={t}/></div>}

                <label className="mt-5 flex min-h-11 w-fit cursor-pointer items-center gap-3 font-medium">
                    <input type="checkbox" className="size-5 accent-brand" checked={vegetarian} onChange={(event) => setVegetarian(event.target.checked)}/>
                    {t.vegetarianOnly}
                </label>

                {CATEGORIES.map(({id, label}) => (
                    <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pt-5">
                        <h2 id={`${id}-title`} className="text-3xl font-extrabold">{label[lang]}</h2>
                        <ul className="mt-2 divide-y divide-line">
                            {DISHES.filter((item) => item.category === id && (!vegetarian || item.vegetarian)).map((item) => {
                                const out = soldOut.includes(item.id);
                                const hasExtra = item.options?.some((group) => group.choices.some((choice) => choice.extra));
                                return (
                                    <li key={item.id} className="relative flex items-center gap-4 py-4">
                                        <DishArt id={item.id} className={`size-24 shrink-0 ${out ? 'opacity-40 grayscale' : ''}`}/>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-lg font-bold leading-tight">
                                                <button type="button" onClick={() => setDish(item)} className="text-start after:absolute after:inset-0">{item.name[lang]}</button>
                                            </h3>
                                            <p className="mt-1 text-sm leading-snug text-soft">{item.description[lang]}</p>
                                            <p className="mt-1.5 font-bold tabular-nums">
                                                {out ? <span className="text-harissa">{t.soldOut}</span> : <>{hasExtra && <span className="font-normal text-soft">{t.from} </span>}{price(item.price, lang)}</>}
                                                {item.vegetarian && <span className="ms-2 text-sm font-medium text-[#0b6b50]">{t.vegetarian}</span>}
                                            </p>
                                        </div>
                                        {!out && (
                                            <button type="button" onClick={() => add(item)} aria-label={`${t.add} ${item.name[lang]}`} className="relative grid size-12 shrink-0 place-items-center rounded-full bg-brand text-2xl font-bold text-white hover:bg-deep active:scale-95">
                                                <span aria-hidden="true">+</span>
                                            </button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                ))}

                <div className="mt-8 space-y-3">
                    {table && <div className="grid grid-cols-2 gap-3">
                        {(['waiter', 'bill'] as const).map((type) => {
                            const pending = calls.some((item) => item.table === table && item.type === type);
                            return (
                                <button key={type} type="button" disabled={pending} onClick={() => call(type)} className="min-h-14 rounded-2xl bg-white px-3 py-2 font-bold ring-1 ring-line disabled:text-soft">
                                    {pending ? t.called : type === 'waiter' ? t.callWaiter : t.askBill}
                                </button>
                            );
                        })}
                    </div>}
                    <InstallButton t={t}/>
                    {!isFramed && <p className="pt-2 text-center"><a href={kitchenPath} className="inline-block py-2 underline underline-offset-4">{t.kitchen} ({t.demo})</a></p>}
                </div>
            </main>

            {count > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-2xl p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                    <button type="button" onClick={() => setCartOpen(true)} className="flex min-h-15 w-full items-center gap-3 rounded-full bg-ink px-3 text-white shadow-xl">
                        <span className="grid size-9 place-items-center rounded-full bg-saffron font-extrabold text-ink tabular-nums">{count}</span>
                        <span className="flex-1 text-start font-bold">{t.viewOrder}</span>
                        <span className="pe-3 font-bold tabular-nums">{price(totalOf(cart), lang)}</span>
                    </button>
                </div>
            )}

            {dish && (
                <DishSheet
                    dish={dish}
                    lang={lang}
                    t={t}
                    soldOut={soldOut.includes(dish.id)}
                    onClose={() => setDish(null)}
                    onAdd={(line) => {
                        dispatchCart({type: 'add', line});
                        setDish(null);
                    }}
                />
            )}
            {cartOpen && (
                <CartSheet
                    cart={cart}
                    soldOut={soldOut}
                    table={table}
                    onTable={URL_TABLE ? undefined : setTypedTable}
                    lang={lang}
                    t={t}
                    onQuantity={(key, quantity) => dispatchCart({type: 'quantity', key, quantity})}
                    onClose={() => setCartOpen(false)}
                    onSend={() => {
                        if (!table) return;
                        dispatchOrder({type: 'send', table, lines: cart});
                        dispatchCart({type: 'clear'});
                        setCartOpen(false);
                        scrollTo({top: 0});
                    }}
                />
            )}
        </div>
    );
}
