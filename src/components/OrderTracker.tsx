import type {Lang} from '../menu';
import {price, type Messages} from '../i18n';
import {totalOf, type Order, type Status} from '../store';

const STEPS: Status[] = ['new', 'cooking', 'ready'];

export default function OrderTracker({orders, lang, t}: {orders: Order[]; lang: Lang; t: Messages}) {
    return (
        <div aria-live="polite" className="space-y-3">
            {orders.map((order) => {
                const reached = STEPS.indexOf(order.status);
                return (
                    <section key={order.id} className="rounded-2xl bg-white p-4 ring-1 ring-line">
                        <div className="flex justify-between gap-3 text-sm text-soft">
                            <span>{t.order} {order.number}</span>
                            <span className="tabular-nums">{price(totalOf(order.lines), lang)}</span>
                        </div>
                        <p className="text-xl font-extrabold">{t.status[order.status]}</p>
                        <div className="mt-3 flex gap-1.5" aria-hidden="true">
                            {STEPS.map((step, i) => <span key={step} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${i <= reached ? 'bg-saffron' : 'bg-line'}`}/>)}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
