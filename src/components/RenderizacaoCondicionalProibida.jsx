export default function PainelVip({ isVip }) {
    return (
        <div>
            <h1>Bem Vindo</h1>

            {/* ✅ CORREÇÃO: Usando o curto-circuito (&&) do React.
          Se isVip for true, o parágrafo é renderizado! */}
            {isVip && <p>Você tem acesso ao lounge secreto!</p>}
        </div>
    );
}
