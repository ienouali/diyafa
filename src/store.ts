import {getDefaultStorage, useStorage, useStorageReducer} from '@storage-persist/react';
import {dishById, type Lang} from './menu';

// Everything lives in this browser. The menu and the kitchen are separate pages
// that stay in sync through storage events, so the demo needs no server.

export interface Line {
    key: string;
    dishId: string;
    quantity: number;
    /** Choice id per option group. */
    choices: Record<string, string>;
    note: string;
}
export type Status = 'new' | 'cooking' | 'ready' | 'served';
export interface Order {id: string; number: number; table: number; lines: Line[]; status: Status; at: number}
export interface Call {id: string; table: number; type: 'waiter' | 'bill'}

/** crypto.randomUUID needs HTTPS, which a phone testing over Wi-Fi doesn't have. */
export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const SIX_HOURS = 6 * 60 * 60;
const NEXT: Record<Status, Status> = {new: 'cooking', cooking: 'ready', ready: 'served', served: 'served'};

export const unitPrice = (line: Pick<Line, 'dishId' | 'choices'>) => {
    const dish = dishById.get(line.dishId);
    if (!dish) return 0;
    return (dish.options ?? []).reduce(
        (sum, group) => sum + (group.choices.find((c) => c.id === line.choices[group.id])?.extra ?? 0),
        dish.price,
    );
};
export const totalOf = (lines: Line[]) => lines.reduce((sum, line) => sum + unitPrice(line) * line.quantity, 0);

type CartAction =
    | {type: 'add'; line: Omit<Line, 'key'>}
    | {type: 'quantity'; key: string; quantity: number}
    | {type: 'clear'};

function cartReducer(cart: Line[], action: CartAction): Line[] {
    if (action.type === 'clear') return [];
    if (action.type === 'quantity') {
        return action.quantity < 1
            ? cart.filter((line) => line.key !== action.key)
            : cart.map((line) => (line.key === action.key ? {...line, quantity: action.quantity} : line));
    }
    const {dishId, choices, note, quantity} = action.line;
    const key = JSON.stringify([dishId, choices, note]);
    return cart.some((line) => line.key === key)
        ? cart.map((line) => (line.key === key ? {...line, quantity: line.quantity + quantity} : line))
        : [...cart, {...action.line, key}];
}

type OrderAction = {type: 'send'; table: number; lines: Line[]} | {type: 'next'; id: string};

const line = (dishId: string, quantity: number, choices: Record<string, string> = {}, note = ''): Line =>
    ({key: dishId, dishId, quantity, choices, note});
const minutesAgo = (minutes: number) => Date.now() - minutes * 60_000;

/** So the kitchen isn't empty on the first visit. */
const SAMPLE_ORDERS: Order[] = [
    {id: 'sample-1', number: 41, table: 3, status: 'cooking', at: minutesAgo(9), lines: [line('tajine-kefta', 2, {spice: 'medium'}), line('the', 1, {size: 'pot', sugar: 'less'})]},
    {id: 'sample-2', number: 42, table: 12, status: 'new', at: minutesAgo(2), lines: [line('couscous', 1), line('salade', 1, {}, 'Sans oignons'), line('jus-orange', 2)]},
];

function orderReducer(orders: Order[], action: OrderAction): Order[] {
    if (action.type === 'next') {
        return orders.map((order) => (order.id === action.id ? {...order, status: NEXT[order.status]} : order));
    }
    const number = Math.max(40, ...orders.map((order) => order.number)) + 1;
    return [...orders, {id: newId(), number, table: action.table, lines: action.lines, status: 'new', at: Date.now()}];
}

export const useCart = () => useStorageReducer<Line[], CartAction>('diyafa_cart', cartReducer, [], {ttl: SIX_HOURS});
export const useOrders = () => useStorageReducer<Order[], OrderAction>('diyafa_orders', orderReducer, SAMPLE_ORDERS, {ttl: SIX_HOURS});
export const useCalls = () => useStorage<Call[]>('diyafa_calls', [], {ttl: SIX_HOURS});
export const useSoldOut = () => useStorage<string[]>('diyafa_sold_out', [], {ttl: SIX_HOURS});
/** Only used when the page wasn't opened from a table's QR code. */
export const useTypedTable = () => useStorage<number | null>('diyafa_table', null, {ttl: 3 * 60 * 60});
export const useLang = () => useStorage<Lang>('diyafa_lang', 'fr');

export const clearDemo = () =>
    Promise.all(['diyafa_cart', 'diyafa_orders', 'diyafa_calls', 'diyafa_sold_out', 'diyafa_table'].map((key) => getDefaultStorage().remove(key)));
