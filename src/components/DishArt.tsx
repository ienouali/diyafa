import {memo, type ReactNode} from 'react';

/** Dishes drawn as plates seen from above. Positions are seeded so they never move between renders. */
function scatter(count: number, radius: number, seed: number) {
    // Golden-angle spiral with a little jitter: even, but not mechanical.
    return Array.from({length: count}, (_, i) => {
        const r = radius * Math.sqrt((i + 0.6) / count);
        const a = i * 2.399963 + seed;
        const jitter = Math.sin(i * 12.9898 + seed * 78.233) * 3;
        return {x: 100 + Math.cos(a) * r + jitter, y: 100 + Math.sin(a) * r - jitter, a: (a * 180) / Math.PI, i};
    });
}
const ring = (count: number, radius: number, offset = 0) =>
    Array.from({length: count}, (_, i) => {
        const a = (i / count) * Math.PI * 2 + offset;
        return {x: 100 + Math.cos(a) * radius, y: 100 + Math.sin(a) * radius, a: (a * 180) / Math.PI, i};
    });

function Plate({children, color = '#2438c9', inner = '#fff'}: {children: ReactNode; color?: string; inner?: string}) {
    return (
        <>
            <circle cx="100" cy="104" r="94" fill="#0d1440" opacity=".13"/>
            <circle cx="100" cy="100" r="94" fill="#fff"/>
            <circle cx="100" cy="100" r="91" fill="none" stroke={color} strokeWidth="2.5"/>
            {ring(24, 82).map(({x, y, a, i}) => (
                <rect key={i} x={x - 5} y={y - 5} width="10" height="10" fill={i % 2 ? color : 'none'} stroke={color} strokeWidth="1.5" transform={`rotate(${a + 45} ${x} ${y})`}/>
            ))}
            <circle cx="100" cy="100" r="71" fill={inner} stroke={color} strokeWidth="1.5"/>
            {children}
        </>
    );
}

const Leaf = ({x, y, a, size = 1, fill = '#2f8f4e'}: {x: number; y: number; a: number; size?: number; fill?: string}) => (
    <path d="M0 0C5-8 15-8 20 0C15 8 5 8 0 0Z" fill={fill} transform={`translate(${x} ${y}) rotate(${a}) scale(${size})`}/>
);
const Bean = ({x, y, a}: {x: number; y: number; a: number}) => (
    <path d="M-9 2C-10-6 -3-8 1-5C4-3 5-3 7-5C11-6 12 2 7 5C2 9 -8 9 -9 2Z" fill="#fbeecb" stroke="#d9b878" strokeWidth="1.2" transform={`translate(${x} ${y}) rotate(${a})`}/>
);
const Bowl = ({fill}: {fill: string}) => <circle cx="100" cy="100" r="63" fill={fill}/>;

const ART: Record<string, ReactNode> = {
    harira: (
        <Plate><Bowl fill="#c9502a"/><circle cx="100" cy="100" r="54" fill="#d9622f"/>
            {scatter(13, 46, 1).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="6.5" fill="#f2cf86"/>)}
            {scatter(16, 48, 4).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="3" fill="#7d3a1d"/>)}
            {scatter(8, 40, 2.4).map((p) => <Leaf key={p.i} {...p} size={0.55}/>)}
        </Plate>
    ),
    zaalouk: (
        <Plate color="#0f7a5c"><path d="M48 92C50 60 84 46 112 52C146 58 158 92 148 120C138 150 96 156 70 142C52 132 46 112 48 92Z" fill="#8f3b24"/>
            <path d="M62 96C70 76 96 70 118 78M66 118C84 104 112 104 134 116M90 136C104 128 118 130 128 134" fill="none" stroke="#b85a36" strokeWidth="7" strokeLinecap="round"/>
            {scatter(7, 34, 3).map((p) => <Leaf key={p.i} {...p} size={0.7}/>)}
            <circle cx="86" cy="92" r="5" fill="#e9c24a"/><circle cx="118" cy="104" r="7" fill="#e9c24a"/><circle cx="98" cy="122" r="4" fill="#e9c24a"/>
        </Plate>
    ),
    salade: (
        <Plate color="#0f7a5c">
            {scatter(60, 58, 1.2).map((p) => <rect key={p.i} x={p.x - 6} y={p.y - 6} width="12" height="12" rx="2.5" fill={['#dc3b26', '#8cc152', '#dc3b26', '#f3ecf7'][p.i % 4]} transform={`rotate(${p.a} ${p.x} ${p.y})`}/>)}
            {scatter(9, 48, 5).map((p) => <Leaf key={p.i} {...p} size={0.6}/>)}
        </Plate>
    ),
    briouates: (
        <Plate>
            {ring(5, 37, -Math.PI / 2).map((p) => (
                <g key={p.i} transform={`translate(${p.x} ${p.y}) rotate(${p.a + 90})`}>
                    <path d="M0-25L23 17H-23Z" fill="#e0a03c" stroke="#b87420" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M0-12L11 11M-8 4L3 12" stroke="#f6cd7c" strokeWidth="3" strokeLinecap="round"/>
                </g>
            ))}
            <circle cx="100" cy="100" r="17" fill="#fff" stroke="#2438c9" strokeWidth="1.5"/><circle cx="100" cy="100" r="13" fill="#cf2f1d"/>
        </Plate>
    ),
    loubia: (
        <Plate><Bowl fill="#b93a1c"/><circle cx="100" cy="100" r="56" fill="#cf4a24"/>
            {scatter(24, 48, 0.8).map((p) => <Bean key={p.i} {...p}/>)}
            {scatter(6, 36, 2).map((p) => <Leaf key={p.i} {...p} size={0.6}/>)}
        </Plate>
    ),
    'tajine-poulet': (
        <Plate color="#b5761b"><Bowl fill="#d79a2b"/><circle cx="100" cy="100" r="55" fill="#e8b23f"/>
            <path d="M66 92C64 70 92 62 108 74C120 84 112 104 94 110C78 114 67 106 66 92Z" fill="#b8692a"/><path d="M76 88C80 78 94 76 102 82" stroke="#dd9550" strokeWidth="5" strokeLinecap="round" fill="none"/>
            <path d="M102 122C106 106 132 102 140 116C146 130 128 144 114 140C104 138 100 132 102 122Z" fill="#a95c22"/><path d="M112 120C118 113 126 113 131 117" stroke="#d58a45" strokeWidth="4" strokeLinecap="round" fill="none"/>
            {[[128, 84, 20], [72, 128, 190]].map(([x, y, a]) => <path key={x} d="M-17 0A17 17 0 0 1 17 0Z" fill="#f9dc4f" stroke="#d8ad1e" strokeWidth="3" transform={`translate(${x} ${y}) rotate(${a})`}/>)}
            {[[60, 108], [94, 130], [118, 62], [146, 100], [88, 60]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="7.5" ry="6" fill="#6f8f2f"/>)}
            {scatter(6, 46, 3.3).map((p) => <Leaf key={p.i} {...p} size={0.5}/>)}
        </Plate>
    ),
    'tajine-kefta': (
        <Plate color="#b5761b"><Bowl fill="#b4341a"/><circle cx="100" cy="100" r="55" fill="#cc4423"/>
            {ring(8, 42, 0.3).map((p) => <g key={p.i}><circle cx={p.x} cy={p.y} r="11.5" fill="#6d3a20"/><circle cx={p.x - 3} cy={p.y - 3} r="4" fill="#93562f"/></g>)}
            <path d="M74 94C74 78 98 74 106 84C114 94 104 112 90 110C80 110 73 104 74 94Z" fill="#fffaf0"/><circle cx="90" cy="94" r="9" fill="#f6ae1c"/>
            <path d="M102 112C104 100 124 98 128 110C130 122 116 130 108 126C102 122 100 118 102 112Z" fill="#fffaf0"/><circle cx="115" cy="113" r="7.5" fill="#f6ae1c"/>
            {scatter(6, 46, 1.9).map((p) => <Leaf key={p.i} {...p} size={0.5}/>)}
        </Plate>
    ),
    couscous: (
        <Plate><circle cx="100" cy="100" r="62" fill="#f1d486"/>
            {scatter(90, 60, 0.4).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="2" fill={p.i % 2 ? '#e0b95a' : '#fbebb8'}/>)}
            {ring(7, 34, 0.2).map((p) => <rect key={p.i} x={p.x - 19} y={p.y - 7} width="38" height="14" rx="7" fill={['#ee7b22', '#5f9a3c', '#f3b52c', '#e9e2c0', '#8a3d74', '#ee7b22', '#5f9a3c'][p.i]} transform={`rotate(${p.a} ${p.x} ${p.y})`}/>)}
            {scatter(9, 18, 2).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="5" fill="#e6bd6b" stroke="#c99a3f"/>)}
        </Plate>
    ),
    brochettes: (
        <Plate>
            {[68, 89, 110, 131].map((y, i) => (
                <g key={y} transform={`rotate(-18 100 100)`}>
                    <path d={`M34 ${y}H166`} stroke="#8a93a6" strokeWidth="2.5" strokeLinecap="round"/>
                    {[0, 1, 2, 3].map((n) => <rect key={n} x={55 + n * 23 + (i % 2) * 3} y={y - 8} width="20" height="16" rx="6" fill={n % 2 ? '#8a4a24' : '#73391a'}/>)}
                    {[0, 1, 2, 3].map((n) => <path key={n} d={`M${61 + n * 23 + (i % 2) * 3} ${y - 5}l5 10`} stroke="#3f1d0d" strokeWidth="2" strokeLinecap="round"/>)}
                </g>
            ))}
            <circle cx="140" cy="140" r="13" fill="#dc3b26"/><path d="M132 140h16M140 132v16" stroke="#f48a6f" strokeWidth="2.5"/>
            <Leaf x={52} y={60} a={-30}/><Leaf x={56} y={64} a={20}/>
        </Plate>
    ),
    pastilla: (
        <Plate><circle cx="100" cy="100" r="54" fill="#dd9a3a"/><circle cx="100" cy="100" r="49" fill="#fdf6e6"/>
            <g stroke="#a3592a" strokeWidth="3.5">{[-30, -10, 10, 30].map((d) => { const h = Math.sqrt(47 * 47 - d * d); return <g key={d}><path d={`M${100 - h} ${100 + d}H${100 + h}`} transform="rotate(45 100 100)"/><path d={`M${100 - h} ${100 + d}H${100 + h}`} transform="rotate(-45 100 100)"/></g>; })}</g>
            {ring(6, 14).map((p) => <ellipse key={p.i} cx={p.x} cy={p.y} rx="9" ry="4.5" fill="#c98544" stroke="#fdf6e6" strokeWidth="1.5" transform={`rotate(${p.a} ${p.x} ${p.y})`}/>)}
        </Plate>
    ),
    orange: (
        <Plate color="#d9731a">
            {[...ring(6, 37), {x: 100, y: 100, a: 0, i: 6}].map((p) => (
                <g key={p.i}><circle cx={p.x} cy={p.y} r="21" fill="#f08a1d"/><circle cx={p.x} cy={p.y} r="18" fill="#ffd79a"/>
                    {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0-2L6-14A15 15 0 0 0 -6-14Z" fill="#f9a13a" transform={`translate(${p.x} ${p.y}) rotate(${a})`}/>)}
                </g>
            ))}
            {scatter(34, 56, 2).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="1.5" fill="#8a4a20"/>)}
            <Leaf x={96} y={98} a={-50} size={0.8}/><Leaf x={100} y={100} a={20} size={0.8}/>
        </Plate>
    ),
    gazelle: (
        <Plate color="#d9731a">
            {[[94, 70, -14], [101, 104, -14], [108, 138, -14]].map(([x, y, a]) => (
                <g key={y} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-36 14C-30-22 30-22 36 14C20-2 -20-2 -36 14Z" fill="#f4dcae" stroke="#cf9f57" strokeWidth="2" strokeLinejoin="round"/>
                    {[-16, -5, 6, 17].map((d) => <circle key={d} cx={d} cy={-6 + Math.abs(d) * 0.15} r="1.6" fill="#c08a43"/>)}</g>
            ))}
            {scatter(18, 54, 1).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="1.3" fill="#e3c48e"/>)}
        </Plate>
    ),
    msemen: (
        <Plate color="#d9731a">
            <rect x="58" y="62" width="76" height="76" rx="8" fill="#d99a45" transform="rotate(-14 96 100)"/><rect x="66" y="64" width="72" height="72" rx="8" fill="#ecc070" transform="rotate(8 102 100)"/>
            <g fill="#b5702c" opacity=".75" transform="rotate(8 102 100)"><circle cx="84" cy="82" r="5"/><circle cx="116" cy="90" r="7"/><circle cx="90" cy="114" r="6"/><circle cx="122" cy="120" r="4"/></g>
            <path d="M78 76C96 84 88 98 106 100C124 102 112 118 128 126" fill="none" stroke="#f6a313" strokeWidth="8" strokeLinecap="round"/><rect x="95" y="86" width="17" height="15" rx="3" fill="#fff3b8"/>
        </Plate>
    ),
    the: (
        <Plate color="#0f7a5c"><circle cx="100" cy="100" r="48" fill="#fff" stroke="#d2a23a" strokeWidth="4"/>
            {ring(16, 43).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="2.4" fill="#0f7a5c"/>)}
            <circle cx="100" cy="100" r="37" fill="#c98a1c"/><circle cx="100" cy="100" r="31" fill="#dda02c"/>
            {[-100, -50, 0, 60, 130, 190].map((a) => <Leaf key={a} x={100} y={102} a={a} size={1.15} fill={a % 20 ? '#2f8f4e' : '#3fa760'}/>)}
        </Plate>
    ),
    nouss: (
        <Plate><circle cx="100" cy="100" r="46" fill="#fff" stroke="#c9d0dc" strokeWidth="3"/><rect x="142" y="92" width="26" height="16" rx="8" fill="#fff" stroke="#c9d0dc" strokeWidth="3"/>
            <circle cx="100" cy="100" r="38" fill="#8a5330"/><path d="M100 62A38 38 0 0 1 100 138A19 19 0 0 1 100 100A19 19 0 0 0 100 62Z" fill="#f3e0c4"/>
            <circle cx="104" cy="81" r="5" fill="#8a5330"/><circle cx="96" cy="119" r="5" fill="#f3e0c4"/>
        </Plate>
    ),
    'jus-orange': (
        <Plate color="#d9731a"><circle cx="100" cy="100" r="46" fill="#fff" stroke="#e5c08f" strokeWidth="3"/><circle cx="100" cy="100" r="39" fill="#f79a1f"/><circle cx="100" cy="100" r="31" fill="#ffb03b"/>
            {scatter(9, 26, 2).map((p) => <circle key={p.i} cx={p.x} cy={p.y} r="2.5" fill="#ffd58f"/>)}
            <circle cx="140" cy="68" r="19" fill="#f08a1d"/><circle cx="140" cy="68" r="15.5" fill="#ffd79a"/>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0-2L5-12A13 13 0 0 0 -5-12Z" fill="#f9a13a" transform={`translate(140 68) rotate(${a})`}/>)}
        </Plate>
    ),
    avocat: (
        <Plate color="#0f7a5c"><circle cx="100" cy="100" r="46" fill="#fff" stroke="#bcd3a5" strokeWidth="3"/><circle cx="100" cy="100" r="39" fill="#9fc267"/>
            <path d="M100 74A26 26 0 1 1 74 100A17 17 0 1 0 100 88" fill="none" stroke="#c9e09b" strokeWidth="7" strokeLinecap="round"/>
            {[[84, 82, 30], [120, 92, -40], [106, 122, 80]].map(([x, y, a]) => <ellipse key={x} cx={x} cy={y} rx="9" ry="5" fill="#c98544" transform={`rotate(${a} ${x} ${y})`}/>)}
        </Plate>
    ),
};

export default memo(function DishArt({id, className}: {id: string; className?: string}) {
    return <svg viewBox="0 0 200 200" className={className} aria-hidden="true">{ART[id]}</svg>;
});
