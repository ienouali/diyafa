import {useEffect, useState} from 'react';
import {DISHES, dishById} from '../menu';
import {useCalls, useOrders, useSoldOut, type Order, type Status} from '../store';
import {isFramed, menuPath} from '../paths';
import {choiceLabels} from '../components/CartSheet';

if (isFramed) document.documentElement.classList.add('see-through');

const COLUMNS: {status: Status; title: string; action: string; accent: string}[] = [
    {status: 'new', title: 'Nouvelles', action: 'Commencer', accent: 'bg-saffron text-ink'},
    {status: 'cooking', title: 'En préparation', action: 'C’est prêt', accent: 'bg-[#a9d0e8] text-ink'},
    {status: 'ready', title: 'À servir', action: 'Servie', accent: 'bg-[#5fd3a6] text-ink'},
];

function useNow() {
    const [now, setNow] = useState(Date.now);
    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 15_000);
        return () => clearInterval(timer);
    }, []);
    return now;
}

function Ticket({order, now, action, accent, onNext}: {order: Order; now: number; action: string; accent: string; onNext: () => void}) {
    const minutes = Math.max(0, Math.floor((now - order.at) / 60_000));
    return (
        <li className="rounded-xl bg-white p-4 text-ink">
            <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl font-extrabold">Table {order.table}</h3>
                <span className={`text-sm tabular-nums ${minutes >= 15 ? 'font-bold text-harissa' : 'text-soft'}`}>{minutes < 1 ? 'à l’instant' : `${minutes} min`}</span>
            </div>
            <p className="text-sm text-soft">Commande {order.number}</p>
            <ul className="my-3 space-y-2">
                {order.lines.map((line) => (
                    <li key={line.key} className="flex gap-2 leading-tight">
                        <strong className="tabular-nums">{line.quantity}×</strong>
                        <div>
                            <strong>{dishById.get(line.dishId)?.name.fr}</strong>
                            <span className="block text-sm text-soft">{choiceLabels(line, 'fr')}</span>
                            {line.note && <span className="block text-sm font-bold text-harissa">{line.note}</span>}
                        </div>
                    </li>
                ))}
            </ul>
            <button type="button" onClick={onNext} className={`min-h-12 w-full rounded-lg font-extrabold hover:brightness-95 ${accent}`}>{action}</button>
        </li>
    );
}

export default function KitchenPage() {
    const [orders, dispatch] = useOrders();
    const [calls, setCalls] = useCalls();
    const [soldOut, setSoldOut] = useSoldOut();
    const now = useNow();

    useEffect(() => {
        document.title = 'Cuisine | Diyafa (démo)';
    }, []);

    const toggle = (id: string) => setSoldOut((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

    return (
        <div className={`min-h-dvh p-4 text-white md:p-6 ${isFramed ? '' : 'zellige'}`}>
            <header className="flex items-center justify-between gap-4">
                <h1 className="text-3xl font-extrabold">Cuisine</h1>
                {isFramed ? <span className="text-sm text-white/90">Diyafa, démo</span> : <a href={menuPath(7)} className="py-2 underline underline-offset-4">Voir le menu (démo)</a>}
            </header>

            <div aria-live="polite">
                {calls.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {calls.map((call) => (
                            <li key={call.id} className="flex items-center gap-3 rounded-full bg-harissa py-1 pe-1 ps-4">
                                <span><strong>Table {call.table}</strong> {call.type === 'bill' ? 'demande l’addition' : 'appelle le serveur'}</span>
                                <button type="button" onClick={() => setCalls((prev) => prev.filter((item) => item.id !== call.id))} className="min-h-10 rounded-full bg-white px-4 font-bold text-ink">Fait</button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
                {COLUMNS.map(({status, title, action, accent}) => {
                    const items = orders.filter((order) => order.status === status);
                    return (
                        <section key={status} aria-labelledby={status} className={`rounded-2xl p-3 ${isFramed ? 'bg-white/10 ring-1 ring-white/15' : 'glass'}`}>
                            <h2 id={status} className="mb-3 flex justify-between px-1 font-bold"><span>{title}</span><span className="tabular-nums">{items.length}</span></h2>
                            {items.length === 0 ? <p className="px-1 pb-3 text-sm text-white/90">Rien pour le moment</p> : (
                                <ul className="space-y-3">
                                    {items.map((order) => <Ticket key={order.id} order={order} now={now} action={action} accent={accent} onNext={() => dispatch({type: 'next', id: order.id})}/>)}
                                </ul>
                            )}
                        </section>
                    );
                })}
            </div>

            <section aria-labelledby="stock" className={`mt-6 ${isFramed ? '' : 'glass rounded-2xl p-4'}`}>
                <h2 id="stock" className="text-xl font-bold">Plats du jour</h2>
                <p className="mb-3 text-sm text-white/90">Touchez un plat épuisé : il est aussitôt retiré du menu des clients.</p>
                <div className="flex flex-wrap gap-2">
                    {DISHES.map((dish) => {
                        const out = soldOut.includes(dish.id);
                        return (
                            <button key={dish.id} type="button" aria-pressed={out} onClick={() => toggle(dish.id)} className="min-h-11 rounded-full px-4 text-sm font-medium ring-1 ring-white/35 aria-pressed:bg-harissa aria-pressed:ring-harissa">
                                {dish.name.fr}{out && ' · épuisé'}
                            </button>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
