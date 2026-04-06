import { useState, useEffect } from 'react';

export default function PuxadorInfinito() {
    const [dados, setDados] = useState([]);

    useEffect(() => {
        fetch('https://api.banco.com/dados')
            .then((res) => res.json())
            .then((info) => setDados(info));
    }, []); // ✅ CORREÇÃO: A vírgula e os colchetes vazios salvam o servidor! Trava ativada.

    return <div>{dados.length}</div>;
}
