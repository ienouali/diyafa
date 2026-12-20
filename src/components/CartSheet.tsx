import {dishById, type Lang} from '../menu';
import {price, type Messages} from '../i18n';
import {totalOf, unitPrice, type Line} from '../store';
import Sheet from './Sheet';
import Stepper from './Stepper';

export function choiceLabels(line: Line, lang: Lang) {
    return (dishById.get(line.dishId)?.options ?? [])
        .map((group) => group.choices.find((choice) => choice.id === line.choices[group.id])?.label[lang])
        .filter(Boolean)
        .join(', ');
}

type Props = {
    cart: Line[];
    soldOut: string[];
    table: number | null;
    /** Set when the table isn't known from a QR code. */
    onTable?: (table: number | null) => void;
    lang: Lang;
    t: Messages;
    onQuantity: (key: string, quantity: number) => void;
    onSend: () => void;
    onClose: () => void;
};

export default function CartSheet({cart, soldOut, table, onTable, lang, t, onQuantity, onSend, onClose}: Props) {
    const blocked = cart.some((line) => soldOut.includes(line.dishId));

    return (
        <Sheet label={t.yourOrder} closeLabel={t.close} onClose={onClose}>
            <h2 className="pe-12 text-2xl font-extrabold">{t.yourOrder}</h2>
            {!onTable && <p className="text-soft">{t.table} {table}</p>}

            {cart.length === 0 ? <p className="py-10 text-center text-soft">{t.emptyOrder}</p> : (
                <>
                    <ul className="mt-4 divide-y divide-line">
                        {cart.map((line) => {
                            const details = [choiceLabels(line, lang), line.note].filter(Boolean).join(' · ');
                            const out = soldOut.includes(line.dishId);
                            return (
                                <li key={line.key} className="py-4">
                                    <div className="flex justify-between gap-4 font-bold">
                                        <span>{dishById.get(line.dishId)?.name[lang]}</span>
                                        <span className="shrink-0 tabular-nums">{price(unitPrice(line) * line.quantity, lang)}</span>
                                    </div>
                                    {details && <p className="text-sm text-soft">{details}</p>}
                                    <div className="mt-2 flex items-center justify-between">
                                        {out ? <strong className="text-harissa">{t.soldOut}</strong> : <Stepper value={line.quantity} onChange={(quantity) => onQuantity(line.key, quantity)} t={t}/>}
                                        <button type="button" onClick={() => onQuantity(line.key, 0)} className="min-h-11 px-2 text-sm underline underline-offset-4">{t.remove}</button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="flex justify-between border-t-2 border-ink pt-4 text-xl font-extrabold">
                        <span>{t.total}</span><span className="tabular-nums">{price(totalOf(cart), lang)}</span>
                    </p>
                    <p className="mt-1 text-sm text-soft">{t.payNote}</p>
                    {onTable && (
                        <label className="mt-5 flex items-center justify-between gap-4 font-bold">
                            {t.askTable}
                            <input
                                type="number"
                                inputMode="numeric"
                                min={1}
                                max={99}
                                defaultValue={table ?? ''}
                                onChange={({target}) => onTable(target.value && target.validity.valid ? Number(target.value) : null)}
                                className="w-24 shrink-0 rounded-xl border border-line px-4 py-3 text-center text-lg"
                            />
                        </label>
                    )}
                    {blocked && <p role="alert" className="mt-3 text-sm font-bold text-harissa">{t.unavailable}</p>}
                    <button type="button" disabled={blocked || !table} onClick={onSend} className="mt-5 min-h-14 w-full rounded-full bg-saffron px-6 text-lg font-extrabold text-ink hover:brightness-95 disabled:bg-line">
                        {t.send}
                    </button>
                </>
            )}
        </Sheet>
    );
}
