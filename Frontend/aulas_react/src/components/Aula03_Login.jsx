const Aula03_Login = () => {
  return (
    <div style={estilos.loginConteudo}>
      <img src="https://i.pinimg.com/736x/4f/2b/b0/4f2bb0739d05308900177e5bf6afd6c5.jpg" alt="" style={estilos.logo} />
      <h2>Login</h2>
      <div style={estilos.grupoInput}>
        <label style={estilos.label}>Email</label>
        <input type="text" placeholder="Digite seu email" style={estilos.input} />
      </div>
      <div style={estilos.grupoInput}>
        <label style={estilos.label}>Senha</label>
        <input type="password" placeholder="Digite sua senha" style={estilos.input} />
      </div>
      <button style={estilos.botao}>Entrar</button>
    </div>
  )
}

/** @type {{ [key: string]: import('react').CSSProperties }} */
const estilos = {
  loginConteudo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '400px',
    margin: '50px auto',
    backgroundColor: '#fff',
    padding: '40px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    borderRadius: '12px',
    gap: '20px',
    boxSizing: 'border-box'
  },
  logo: {
    height: '100px',
    width: '100px',
    objectFit: 'cover',
    borderRadius: '10%',
    marginBottom: '10px',
  },
  label: {
    display: 'block',
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#333',
    fontSize: '14px',
  },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  grupoInput: {
    width: '100%',
    marginBottom: '10px',
  },
  botao: {
    width: '100%',
    padding: '14px',
    backgroundColor: "#ff0000",
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    marginTop: '10px',
    transition: 'background-color 0.3s',
    boxSizing: 'border-box',
  }
}

export default Aula03_Login
