import { useState } from 'react';

export default function Mural() {
    const [tweets, setTweets] = useState(['Estudando muito!']);
    const [novoTweet] = useState('React é show');

    const enviarTweet = () => {
        // ✅ CORREÇÃO: Criamos um array novo, despejamos os tweets antigos e adicionamos o novo no final!
        setTweets([...tweets, novoTweet]);

        // Dica extra de manutenção: Se você quisesse que o tweet mais novo aparecesse no topo da lista,
        // era só inverter a ordem: setTweets([novoTweet, ...tweets]);
    };

    return <button onClick={enviarTweet}>Postar</button>;
}
