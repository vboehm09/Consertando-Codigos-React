export default function Catalogo({ produtos }) {
    return (
        <ul>
            {produtos.map((item) => (
                // ✅ CORREÇÃO: Injetando a prop 'key' obrigatória usando o ID único do item!
                <li key={item.id}>{item.nome}</li>
            ))}
        </ul>
    );
}
