import { use } from "react";

const Aula09_listaNome = () => {
    // VARIAVEL DE ESTADO
    const [listaPresenca, SetListaPresenca] = useState([]);
    const [nome, setNome] = useState('');

    function botaoAdicionar() {
        const novaLista = [...listaPresenca, nome];
        SetListaPresenca(novaLista);
        // Armazenando localmente nosso contador
        localStorage.setItem('valorListaPresenca', JSON.stringify(novaLista));

    }
}

useEffect(() => { 
    const listaSalva = localStorage.getItem('valorListaPresenca') || '[]';
    SetListaPresenca(JSON.parse(listaSalva));
}, []);

function botaoLimpar() {
    SetListaPresenca([]);
    localStorage.removeItem('valorListaPresenca');
    // localStorage.clear(valorListaPresenca);
    // localStorage.removeItem('valorListaPresenca');
}


