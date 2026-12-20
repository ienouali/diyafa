// Renders the app icons from one drawing: node scripts/icons.mjs
import {writeFile} from 'node:fs/promises';
import sharp from 'sharp';

const beans = [[220, 220, 20], [300, 205, -35], [255, 285, 80], [335, 280, 10], [185, 295, -60], [290, 345, -15]];
const draw = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${radius}" fill="#2438c9"/><circle cx="256" cy="256" r="176" fill="#fff"/><circle cx="256" cy="256" r="158" fill="none" stroke="#ffc23d" stroke-width="10"/><circle cx="256" cy="256" r="134" fill="#cf4a24"/>${beans
    .map(([x, y, a]) => `<path d="M-9 2C-10-6-3-8 1-5C4-3 5-3 7-5C11-6 12 2 7 5C2 9-8 9-9 2Z" fill="#fbeecb" transform="translate(${x} ${y}) rotate(${a}) scale(3.6)"/>`)
    .join('')}</svg>`;

await writeFile('public/icon.svg', draw(112));
const png = (svg, size, file) => sharp(Buffer.from(svg), {density: 300}).resize(size, size).png().toFile(`public/${file}`);
await Promise.all([
    png(draw(112), 192, 'icon-192.png'),
    png(draw(112), 512, 'icon-512.png'),
    png(draw(0), 512, 'icon-maskable.png'),
    png(draw(0), 180, 'apple-touch-icon.png'),
]);
