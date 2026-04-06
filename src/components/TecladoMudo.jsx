import { useState } from 'react';

export default function BuscaSegura() {
    const [termo, setTermo] = useState('');

    return (
        <div>
            <input
                type="text"
                // Fios conectados com sucesso!
                value={termo}
                onChange={(evento) => setTermo(evento.target.value)}
            />
        </div>
    );
}
