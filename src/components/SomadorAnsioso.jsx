import { useState } from 'react';

export default function DepositoDuplo() {
    const [, setDinheiro] = useState(0);

    const transferir = () => {
        // ✅ CORREÇÃO: Passando uma callback, o React injeta o "valorAntigo" real da fila de atualizações.
        // A primeira roda (0 => 0 + 100). A segunda pega o resultado da primeira (100 => 100 + 100).
        setDinheiro((valorAntigo) => valorAntigo + 100);
        setDinheiro((valorAntigo) => valorAntigo + 100);
    };

    return <button onClick={transferir}>Depositar R$ 200,00</button>;
}
