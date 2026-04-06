import { useState } from 'react';

export default function AtualizaOcupacao() {
    const [form, setForm] = useState({ nome: 'Jonas', empresa: '' });

    const alterarEmpresa = () => {
        // ✅ CORREÇÃO: O ...form copia todas as propriedades antigas (nome: "Jonas")
        // e só depois atualizamos a propriedade desejada (empresa: "SENAI").
        setForm({ ...form, empresa: 'SENAI' });
    };

    return <button onClick={alterarEmpresa}>Mudar Empresa</button>;
}
