export default function AlertaPerigoso() {
    const dispararMisseis = () => alert('💥 Mísseis lançados!');

    return (
        <div>
            <h2>Painel de Controle</h2>
            {/* ✅ CORREÇÃO: Passamos apenas a referência da função, sem os parênteses () */}
            <button onClick={dispararMisseis}>ATIRAR</button>
        </div>
    );
}
