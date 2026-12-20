import {lazy, StrictMode, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import './styles.css';
import {route} from './paths';
import MenuPage from './pages/MenuPage';

const KitchenPage = lazy(() => import('./pages/KitchenPage'));
const ShowcasePage = lazy(() => import('./pages/ShowcasePage'));

registerSW({immediate: true});

// On a computer the home page shows the customer's phone and the kitchen side by side.
const showcase = route === '' && matchMedia('(min-width: 1024px)').matches;

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Suspense>{route === '/cuisine' ? <KitchenPage/> : showcase ? <ShowcasePage/> : <MenuPage/>}</Suspense>
    </StrictMode>,
);
