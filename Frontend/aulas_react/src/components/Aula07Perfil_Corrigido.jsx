import React, { useState } from 'react';

const Aula07Perfil_Corrigido = ({ foto, nome = 'Usuário' }) => {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            border: "1px solid #ccc",
            padding: 20,
            width: 220,
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
        }}>
            <Avatar foto={foto} />
            <InfoUsuario nome={nome} />
            <BotaoSeguir />
        </div>
    )
}

export const Avatar = ({ foto }) => {
    return (
        <img src={foto} alt="Avatar" style={{ width: 100, height: 100, borderRadius: '50%' }} />
    )
}


export const InfoUsuario = ({ nome }) => {
    return (
        <h3>{nome}</h3>
    )
}


export const BotaoSeguir = () => {
    const [seguindo, setSeguindo] = useState(false);

    return (
        <button onClick={() => setSeguindo(s => !s)} style={{
            backgroundColor: seguindo === false ? "#007bff" : "#dc3545",
            color: '#fff',
            border: 'none',
            padding: '10px 16px',
            borderRadius: 8,
            cursor: 'pointer'
        }}>
            {seguindo === false ? "Seguir" : "Deixar de seguir"}
        </button>
    )
}

export default Aula07Perfil_Corrigido;