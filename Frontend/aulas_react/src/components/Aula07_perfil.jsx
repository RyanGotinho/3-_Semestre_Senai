
import { useState } from 'react';

const Aula07_perfil = () => {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');

    const realizarLogin = () => {
        if (email === 'senai@senai.br' && senha === '123') {
            setMensagem('Login bem-sucedido!');
        } else {
            setMensagem('Email ou senha incorretos');
        }
    };

    return (
        <div style={Estilos.container}>
            <div style={Estilos.card}>
                <img
                    style={Estilos.imagem}
                    src="https://i.pinimg.com/736x/47/15/22/4715223819fbddd33250fe9781735fb9.jpg"
                    alt="Avatar"
                />

                <h1 style={Estilos.titulo}>Login</h1>

                <div style={{ width: '100%', marginBottom: '10px', textAlign: 'left' }}>
                    <label>E-mail</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={Estilos.input}
                        placeholder="Ex: senai@senai.br"
                    />
                </div>

                <div style={{ width: '100%', marginBottom: '20px', textAlign: 'left' }}>
                    <label>Senha</label>
                    <input
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        style={Estilos.input}
                        placeholder="Digite sua senha"
                    />
                </div>

                {mensagem && <p style={Estilos.mensagem}>{mensagem}</p>}

                <button style={Estilos.botao} onClick={realizarLogin}>Entrar</button>
            </div>
        </div>
    );
};

const Estilos = {
    container: {
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        minHeight: '80vh', backgroundColor: '#ffffff', padding: '20px'
    },
    card: {
        display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px',
        backgroundColor: '#5f5f5f', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        width: '100%', maxWidth: '350px'
    },
    imagem: { width: '80px', height: '80px', borderRadius: '50%', marginBottom: '20px', objectFit: 'cover' },
    titulo: { margin: '0 0 25px 0', color: '#0d00ff', fontSize: '24px' },
    input: {
        width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px',
        border: '1px solid #676767', boxSizing: 'border-box'
    },
    botao: {
        width: '100%', padding: '12px', borderRadius: '8px', border: 'none',
        backgroundColor: '#1603aa91', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
    },
    mensagem: {
        color: '#fff',fontSize: '14px',
        marginBottom: '15px', textAlign: 'center',fontWeight: '500'
    }
};

export default Aula07_perfil;