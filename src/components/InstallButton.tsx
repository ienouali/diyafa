import {useEffect, useState} from 'react';
import type {Messages} from '../i18n';
import {isFramed} from '../paths';

interface InstallPromptEvent extends Event {prompt(): Promise<void>}

// iPhone has no install prompt, so we explain the Share menu instead.
const isIos = /iPhone|iPad/.test(navigator.userAgent);
const isInstalled = matchMedia('(display-mode: standalone)').matches || 'standalone' in navigator && navigator.standalone === true;

export default function InstallButton({t}: {t: Messages}) {
    const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        const onPrompt = (event: Event) => {
            event.preventDefault();
            setPrompt(event as InstallPromptEvent);
        };
        const onInstalled = () => setPrompt(null);
        addEventListener('beforeinstallprompt', onPrompt);
        addEventListener('appinstalled', onInstalled);
        return () => {
            removeEventListener('beforeinstallprompt', onPrompt);
            removeEventListener('appinstalled', onInstalled);
        };
    }, []);

    if (isInstalled || isFramed || (!prompt && !isIos)) return null;

    return (
        <div>
            <button
                type="button"
                onClick={() => (prompt ? prompt.prompt().then(() => setPrompt(null)) : setShowHelp(true))}
                className="min-h-12 w-full rounded-full px-5 font-bold ring-2 ring-ink"
            >
                {t.install}
            </button>
            {showHelp && <p role="status" className="mt-2 text-center text-sm">{t.installIos}</p>}
        </div>
    );
}
