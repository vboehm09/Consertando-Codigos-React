export default function ListagemAntiga() {
    const itens = ['Espada', 'Escudo', 'Poção'];

    return (
        <ul>
            {/* ✅ CORREÇÃO: Usando a expressão .map() para iterar e retornar os elementos */}
            {itens.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );
}
