import {useState} from 'react';
import {QRCodeSVG} from 'qrcode.react';
import {kitchenPath, menuPath} from '../paths';
import {clearDemo} from '../store';

/** Desktop home: both sides of the restaurant, live. */
export default function ShowcasePage() {
    const [run, setRun] = useState(0);
    const url = location.origin + menuPath(7);

    return (
        <div className="zellige flex h-dvh min-h-[680px] flex-col gap-5 p-6 text-white">
            <header className="flex items-center justify-between gap-8">
                <div>
                    <h1 className="text-3xl font-extrabold">Le client commande, la cuisine reçoit.</h1>
                    <p className="mt-1">Démo : ajoutez un plat sur le téléphone, envoyez la commande, puis suivez-la à droite.</p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                    <button type="button" onClick={() => clearDemo().then(() => setRun((n) => n + 1))} className="min-h-11 rounded-full bg-deep px-5 font-bold">Recommencer</button>
                    <p className="max-w-52 text-end text-sm">Scannez pour voir le menu sur votre téléphone. Dans cette démo, ses commandes n’arrivent pas sur cet écran.</p>
                    <QRCodeSVG value={url} size={84} marginSize={2} title="QR code du menu" className="rounded-lg"/>
                </div>
            </header>
            <div className="flex min-h-0 flex-1 justify-center gap-6">
                <iframe key={`menu-${run}`} title="Menu du client" src={menuPath(7)} className="h-full w-[390px] shrink-0 rounded-[2.25rem] border-[10px] border-ink bg-tile"/>
                <div className="glass min-w-0 max-w-5xl flex-1 overflow-hidden rounded-[2rem]">
                    <iframe key={`kitchen-${run}`} title="Écran de la cuisine" src={kitchenPath} className="size-full"/>
                </div>
            </div>
        </div>
    );
}
