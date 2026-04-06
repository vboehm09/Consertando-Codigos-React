export default function PainelAlunos() {
    const alunos = [
        { id: 1, nome: 'Felipe' },
        { id: 2, nome: 'Ana' },
    ];

    return (
        <ul>
            {/* ✅ CORREÇÃO: Acessamos a propriedade ".nome" do objeto em vez de tentar renderizar o objeto inteiro! */}
            {alunos.map((aluno) => (
                <li key={aluno.id}> {aluno.nome} </li>
            ))}
        </ul>
    );
}
