import type {Messages} from '../i18n';

export default function Stepper({value, min = 1, onChange, t}: {value: number; min?: number; onChange: (value: number) => void; t: Messages}) {
    const button = 'grid size-11 place-items-center rounded-full bg-tile text-xl font-bold disabled:opacity-35';
    return (
        <div className="flex items-center gap-1" role="group" aria-label={t.quantity}>
            <button type="button" className={button} aria-label={t.less} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
            <output className="w-8 text-center font-bold tabular-nums">{value}</output>
            <button type="button" className={button} aria-label={t.more} disabled={value >= 20} onClick={() => onChange(value + 1)}>+</button>
        </div>
    );
}
