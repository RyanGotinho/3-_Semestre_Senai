/** @type {{ [key: string]: import('react').CSSProperties }} */

const estilos = {
  tituloModulo: {
    color: 'purple',
    fontWeight: 'bold'
  },
  descricaoModulo: {
    fontStyle: 'italic'
  },
  fundo : {
    backgroundColor: '#f3f3f3',
    minHeight: '100vh'
  }, 
  conteudo: {
    margin: '0 auto',
    padding: '24px',
    maxWidth: '1200px'
  },
  lista_aulas: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  cardAula: {
    backgroundColor: 'white',
    padding: '16px',
    borderRadius: '8px',
    width: '100%',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  }
};

export { estilos }; 