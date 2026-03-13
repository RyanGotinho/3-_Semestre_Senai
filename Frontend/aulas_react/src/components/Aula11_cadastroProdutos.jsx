import { estilos } from '../style/Estilos.jsx';
import { useState } from 'react';

const Aula11_cadastroProdutos = () => {
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [imagem, setImagem] = useState('');
    const [link, setLink] = useState('');
    const [categoria, setCategoria] = useState('');
    const [freteGratis, setFreteGratis] = useState(false);

    return (
        <div style={estilos.cardAula}>
            <h2>Cadastro de Produtos</h2>
            <hr />
            <div>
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