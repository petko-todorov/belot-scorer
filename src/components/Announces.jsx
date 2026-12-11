import { useState } from 'react';

const TYPES = [
    { key: 'belot', label: 'Белоти' },
    { key: 'terca', label: 'Терци' },
    { key: 'fifty', label: '50' },
    { key: 'hundred', label: '100' },
    { key: 'kare', label: 'Каре' },
];

const getCount = (game, team, key) => game.announces?.[team]?.[key] ?? 0;

export const AnnounceSummary = ({ game }) => (
    <div className="py-1 text-xl text-center">
        {TYPES.map(({ key, label }) => (
            <div key={key} className="relative grid grid-cols-2">
                <span>{getCount(game, 'us', key)}</span>
                <span>{getCount(game, 'them', key)}</span>
                <span className="absolute left-1/2 -translate-x-1/2">
                    {label}
                </span>
            </div>
        ))}
    </div>
);

export const AnnounceInput = ({ game, onAnnounce }) => {
    const [open, setOpen] = useState(false);

    const renderCell = (team, key) => (
        <span className="flex justify-center gap-1">
            <button
                type="button"
                className="text-stone-700 mr-2"
                onClick={() => onAnnounce(game.gameNumber, team, key, -1)}
            >
                -
            </button>
            <span className="w-14 border-2 border-stone-400 rounded-lg">
                {getCount(game, team, key)}
            </span>
            <button
                type="button"
                className="text-stone-700 ml-2"
                onClick={() => onAnnounce(game.gameNumber, team, key, 1)}
            >
                +
            </button>
        </span>
    );

    return (
        <div className="shrink-0 border-t-2 border-stone-400 text-2xl text-center">
            <button
                type="button"
                className="w-full py-2"
                onClick={() => setOpen(!open)}
            >
                Анонси {open ? '▼' : '▲'}
            </button>

            {open &&
                TYPES.map(({ key, label }) => (
                    <div
                        key={key}
                        className="grid grid-cols-[1fr_5rem_1fr] items-center py-1"
                    >
                        {renderCell('us', key)}
                        <span>{label}</span>
                        {renderCell('them', key)}
                    </div>
                ))}
        </div>
    );
};

export default AnnounceInput;

