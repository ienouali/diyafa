import {useState} from 'react';
import type {Dish, Lang} from '../menu';
import {price, type Messages} from '../i18n';
import {unitPrice, type Line} from '../store';
import DishArt from './DishArt';
import Sheet from './Sheet';
import Stepper from './Stepper';

type Props = {dish: Dish; lang: Lang; t: Messages; soldOut: boolean; onClose: () => void; onAdd: (line: Omit<Line, 'key'>) => void};

export default function DishSheet({dish, lang, t, soldOut, onClose, onAdd}: Props) {
    const [choices, setChoices] = useState<Record<string, string>>(
        () => Object.fromEntries((dish.options ?? []).map((group) => [group.id, group.choices[0].id])),
    );
    const [note, setNote] = useState('');
    const [quantity, setQuantity] = useState(1);
    const total = unitPrice({dishId: dish.id, choices}) * quantity;

    return (
        <Sheet label={dish.name[lang]} closeLabel={t.close} onClose={onClose}>
            <DishArt id={dish.id} className="mx-auto size-52"/>
            <h2 className="mt-3 text-2xl font-extrabold">{dish.name[lang]}</h2>
            <p className="mt-1 text-soft">{dish.description[lang]}</p>

            {dish.options?.map((group) => (
                <fieldset key={group.id} className="mt-5">
                    <legend className="mb-2 font-bold">{group.label[lang]}</legend>
                    <div className="flex flex-wrap gap-2">
                        {group.choices.map((choice) => (
                            <label key={choice.id} className="cursor-pointer rounded-full px-4 py-2.5 ring-1 ring-line has-checked:bg-brand has-checked:text-white has-checked:ring-brand has-focus-visible:outline-3 has-focus-visible:outline-saffron">
                                <input
                                    type="radio"
                                    className="sr-only"
                                    name={group.id}
                                    checked={choices[group.id] === choice.id}
                                    onChange={() => setChoices((prev) => ({...prev, [group.id]: choice.id}))}
                                />
                                {choice.label[lang]}
                                {choice.extra ? <span className="opacity-75"> +{price(choice.extra, lang)}</span> : null}
                            </label>
                        ))}
                    </div>
                </fieldset>
            ))}

            <label className="mt-5 block font-bold">
                {t.note}
                <input
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    maxLength={80}
                    placeholder={t.notePlaceholder}
                    className="mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base font-normal placeholder:text-soft"
                />
            </label>

            <div className="mt-6 flex items-center gap-4">
                <Stepper value={quantity} onChange={setQuantity} t={t}/>
                <button
                    type="button"
                    disabled={soldOut}
                    onClick={() => onAdd({dishId: dish.id, quantity, choices, note: note.trim()})}
                    className="flex min-h-13 flex-1 items-center justify-between gap-3 rounded-full bg-brand px-6 font-bold text-white hover:bg-deep disabled:bg-soft"
                >
                    <span>{soldOut ? t.soldOut : t.add}</span>
                    {!soldOut && <span className="tabular-nums">{price(total, lang)}</span>}
                </button>
            </div>
        </Sheet>
    );
}
