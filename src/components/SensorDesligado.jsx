import { useState, useEffect } from 'react';

export default function BuscaAtenta() {
    const [termo, setTermo] = useState('Martelo');

    useEffect(() => {
        fetch(`https://loja.com/produtos?q=${termo}`).then(/* ... */);

        // ✅ CORREÇÃO: Adicionamos 'termo' na lista de vigilância do React!
    }, [termo]);

    return <input value={termo} onChange={(e) => setTermo(e.target.value)} />;
}
