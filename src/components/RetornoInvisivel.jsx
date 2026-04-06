export default function ListaInvisivel() {
    const compras = ['Ovo', 'Leite', 'Pão'];

    return (
        <ul>
            {/* ✅ CORREÇÃO: Trocamos as chaves {} por parênteses () para o retorno implícito! */}
            {/* Também adicionamos o index como 'key' (chave única) que o React exige em listas. */}
            {compras.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );
}
