import { estilos } from '../style/Estilos.jsx';
import { useState } from 'react';


const Aula11_cadastroProdutos = () => {

    const [listaProdutos, setListaProdutos] = useState([
        {
            nome: "Mouse Gamer",
            preco: 150,
            linkProduto: "https://www.amazon.com.br/Mouse-Gamer-Redragon-Multiplataforma/dp/B07Z8Z5V9C/ref=sr_1_3?crid=2QG7X6K7B8L9&keywords=hot+wheels&qid=1697054414&sprefix=hot+wheels%2Caps%2C193&sr=8-3",
            linkImagem: "https://m.media-amazon.com/images/I/71n9s+q8XlL._AC_SL1500_.jpg",
            categoria: "Perifericos",
            freteGratis: true

        }
    ]);


    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [imagem, setImagem] = useState('');
    const [link, setLink] = useState('');
    const [categoria, setCategoria] = useState('');
    const [freteGratis, setFreteGratis] = useState(false);


    function botaoAdicionar() {
        const novoProduto = {
            nome: nome,
            preco: preco,
            linkProduto: link,
            linkImagem: imagem,
            categoria: categoria,
            freteGratis: freteGratis
        };

        setListaProdutos([...listaProdutos, novoProduto]);
        setListaProdutos(novaListaProdutos)
        localStorage.setItem('vetorListaProdutos', JSON.stringify(ListaProdutos));
    }

    return (
        <div style={estilos.cardAula}>
            <h2>Cadastro de Produtos</h2>
            <hr />
            <div style={{ display: 'flex', flexDirection: 'column', gap:10 }}>
                <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
                <input type="number" placeholder="Preço" value={preco} onChange={(e) => setPreco(e.target.value)} />
                <input type="text" placeholder="URL da imagem" value={imagem} onChange={(e) => setImagem(e.target.value)} />
                <input type="url" placeholder="Link do Produto" value={link} onChange={(e) => setLink(e.target.value)} />
                <select name="categoria" id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>

                    <option value="Perifericos">Periféricos</option>
                    <option value="Celulares">Celulares</option>
                    <option value="Computadores">Computadores</option>
                </select>
                <input type="checkbox" checked={freteGratis} onChange={(e) => setFreteGratis(e.target.checked)} /><span>Frete Gratis</span>
                
            </div>
        </div>
    )
}


export default Aula11_cadastroProdutos;