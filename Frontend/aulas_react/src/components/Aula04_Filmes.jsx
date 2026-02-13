const Aula04_Filmes = ({ img, nome, genero }) => {
    const estilos = {
        filme: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer',
        },
        imagem: {
            width: '100%',
            height: '250px',
            objectFit: 'cover',
            display: 'block',
        },
        info: {
            padding: '12px',
            textAlign: 'center',
        },
        titulo: {
            margin: '8px 0 4px',
            fontSize: '15px',
            fontWeight: 'bold',
            color: '#333',
        },
        genero: {
            margin: '0',
            fontSize: '13px',
            color: '#666',
        },
    }

    return (
        <div style={estilos.filme}>
            <img src={img} alt={nome} style={estilos.imagem}/>
            <div style={estilos.info}>
                <h3 style={estilos.titulo}>{nome}</h3>
                <p style={estilos.genero}>{genero}</p>
            </div>
        </div>
    )
}

export default Aula04_Filmes
