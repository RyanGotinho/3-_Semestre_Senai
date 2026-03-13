import { Pool } from 'pg';

const BD = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'db_ordem_servicos',
    port: 5432,
    user: 'postgres',
    password: 'admin',
});
// const BD = new Pool({
//     user: 'postgres',
//     host: 'db.dppcptaztnzswtyqoovn.supabase.co',
//     database: 'postgres',
//     port: 5432,
//     user: 'postgres',
//     password: 'bancodedadossenai',
// });

const testarConexao = async () => {
    try {
        const cliente = await BD.connect();
        console.log('Conexão realizada com sucesso');
        cliente.release(); //libera a conexão

        
    }
    catch (error) {
        console.error('Erro ao conectar ao banco de dados', error.message);
        
    }
}

export { BD, testarConexao };