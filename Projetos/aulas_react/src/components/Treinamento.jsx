import React, { useState } from 'react';

// ============================================
// ESTILOS DO COMPONENTE - DESIGN MODERNO
// ============================================

const styles = {
    // Layout principal
    container: {
        padding: '32px 20px',
        maxWidth: '900px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        margin: '0 auto'
    },

    // Headers e títulos
    header: {
        color: '#fff',
        fontWeight: '700',
        marginBottom: '24px',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)',
        letterSpacing: '0.5px'
    },
    headerMain: {
        fontSize: '32px',
        marginBottom: '32px'
    },
    headerSub: {
        fontSize: '20px',
        marginTop: '28px',
        marginBottom: '16px',
        color: '#e8e8ff'
    },

    // Seção de treinamento
    treinamentoSection: {
        background: '#fff',
        borderRadius: '16px',
        padding: '28px',
        marginBottom: '24px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        border: 'none'
    },
    treinamentoTitle: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#667eea',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    treinamentoRow: {
        display: 'flex',
        gap: '12px',
        marginBottom: '16px',
        flexWrap: 'wrap'
    },

    // Inputs e formulários
    form: {
        display: 'flex',
        gap: '12px',
        marginBottom: '20px',
        background: '#fff',
        borderRadius: '16px',
        padding: '20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        flexWrap: 'wrap'
    },
    input: {
        flex: 1,
        minWidth: '200px',
        padding: '12px 16px',
        fontSize: '15px',
        borderRadius: '10px',
        border: '2px solid #e0e0e0',
        fontFamily: 'inherit',
        transition: 'all 0.3s ease',
        outlineColor: 'transparent'
    },
    inputFocus: {
        border: '2px solid #667eea',
        boxShadow: '0 0 0 4px rgba(102, 126, 234, 0.1)',
        background: '#f8f9ff'
    },
    select: {
        flex: 1,
        minWidth: '150px',
        padding: '12px 16px',
        fontSize: '15px',
        borderRadius: '10px',
        border: '2px solid #e0e0e0',
        fontFamily: 'inherit',
        transition: 'all 0.3s ease',
        background: '#fff',
        cursor: 'pointer'
    },

    // Botões
    addButton: {
        padding: '12px 24px',
        borderRadius: '10px',
        border: 'none',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
        fontSize: '15px',
        minWidth: '140px',
        flex: '0 1 auto'
    },
    addButtonHover: {
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)'
    },
    clearButton: {
        padding: '12px 24px',
        borderRadius: '10px',
        border: 'none',
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        color: '#fff',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(245, 87, 108, 0.4)',
        fontSize: '15px',
        minWidth: '140px',
        flex: '0 1 auto'
    },
    clearButtonHover: {
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 20px rgba(245, 87, 108, 0.6)'
    },
    courseButton: {
        padding: '12px 24px',
        borderRadius: '10px',
        border: 'none',
        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        color: '#333',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(250, 112, 154, 0.3)',
        fontSize: '14px',
        width: '100%',
        marginTop: '12px'
    },

    // Imagens
    photoPreview: {
        width: '100px',
        height: '100px',
        borderRadius: '12px',
        objectFit: 'cover',
        border: '3px solid #667eea',
        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
    },
    photoSmall: {
        width: '70px',
        height: '70px',
        borderRadius: '10px',
        objectFit: 'cover',
        border: '2px solid #667eea',
        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.2)'
    },
    certificateSmall: {
        width: '60px',
        height: '60px',
        borderRadius: '8px',
        objectFit: 'cover',
        border: '2px solid #4169E1',
        boxShadow: '0 2px 8px rgba(65, 105, 225, 0.3)'
    },

    // Lista de presença
    list: {
        listStyle: 'none',
        padding: '0',
        margin: '0',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px',
        borderRadius: '12px',
        background: '#fff',
        border: '2px solid #e8e8f0',
        gap: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        animation: 'slideIn 0.3s ease'
    },
    itemHover: {
        borderColor: '#667eea',
        boxShadow: '0 6px 16px rgba(102, 126, 234, 0.2)'
    },
    itemContent: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        flex: '1'
    },
    itemInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    itemText: {
        color: '#333',
        fontWeight: '600',
        fontSize: '16px'
    },
    itemCurso: {
        color: '#888',
        fontSize: '13px',
        fontStyle: 'italic'
    },
    itemIndex: {
        fontWeight: '700',
        color: '#fff',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '50%',
        width: '36px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '36px',
        fontSize: '16px',
        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
    },
    removeBtn: {
        background: 'transparent',
        border: 'none',
        color: '#f5576c',
        cursor: 'pointer',
        fontSize: '20px',
        fontWeight: 'bold',
        transition: 'all 0.2s ease',
        padding: '4px 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '32px'
    },
    removeBtnHover: {
        color: '#d63447',
        transform: 'scale(1.2)'
    },

    // Estados vazios
    empty: {
        color: '#e8e8ff',
        fontStyle: 'italic',
        textAlign: 'center',
        padding: '40px 20px',
        fontSize: '16px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        borderRadius: '12px',
        border: '2px dashed rgba(255,255,255,0.3)'
    },

    // Mensagem de sucesso
    successMessage: {
        color: '#fff',
        fontWeight: '600',
        fontSize: '15px',
        textAlign: 'center',
        marginBottom: '16px',
        padding: '14px 20px',
        background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(132, 250, 176, 0.3)',
        animation: 'slideDown 0.3s ease'
    },

    // Label styling
    label: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flex: '1',
        minWidth: '220px'
    },
    labelText: {
        fontSize: '14px',
        color: '#333',
        fontWeight: '600',
        whiteSpace: 'nowrap'
    },

    // Preview container
    previewContainer: {
        display: 'flex',
        gap: '24px',
        marginTop: '20px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        padding: '20px',
        background: 'linear-gradient(135deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)',
        borderRadius: '12px'
    },
    previewItem: {
        textAlign: 'center'
    },
    previewLabel: {
        fontSize: '12px',
        color: '#667eea',
        marginBottom: '8px',
        fontWeight: '600'
    }
};

// ============================================
// COMPONENTES SECUNDÁRIOS
// ============================================

const PessoaItem = ({ nome, nomeCurso, fotoUrl, fotoCertificado, index, onRemove }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <li
            style={{
                ...styles.item,
                ...(isHovered && styles.itemHover)
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={styles.itemContent}>
                <div style={styles.itemIndex}>{index + 1}</div>
                {fotoUrl && <img src={fotoUrl} alt={nome} style={styles.photoSmall} />}
                {fotoCertificado && <img src={fotoCertificado} alt="Certificado" style={styles.certificateSmall} title="Certificado" />}
                <div style={styles.itemInfo}>
                    <div style={styles.itemText}>{nome}</div>
                    {nomeCurso && <div style={styles.itemCurso}>📚 {nomeCurso}</div>}
                </div>
            </div>
            <button
                aria-label={`Remover ${nome}`}
                style={styles.removeBtn}
                onClick={onRemove}
                onMouseEnter={(e) => {
                    e.target.style.color = '#d63447';
                    e.target.style.transform = 'scale(1.2)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.color = '#f5576c';
                    e.target.style.transform = 'scale(1)';
                }}
            >
                ✕
            </button>
        </li>
    );
};

const SecaoTreinamento = ({ nomeCurso, setNomeCurso, fotoUrl, setFotoUrl, fotoCertificado, setFotoCertificado, onLimpar }) => {
    const imagensDisponiveis = [
        { id: 1, nome: 'Nino', src: 'https://i.pinimg.com/736x/6a/b3/f0/6ab3f0f88c6cb2da858cbdf090b3417e.jpg' },
        { id: 2, nome: 'Kabrinha', src: 'https://i.pinimg.com/474x/f1/94/eb/f194eb15af68b8003d455992cbd38145.jpg' },
        { id: 3, nome: 'Cachorro Charradão', src: 'https://i.pinimg.com/736x/7c/12/c7/7c12c787cc1cc534780d4c3cf2e77157.jpg' },
        { id: 4, nome: 'Avatar 2', src: 'https://i.pravatar.cc/80?img=2' },
        { id: 5, nome: 'Avatar 3', src: 'https://i.pravatar.cc/80?img=3' },
        { id: 6, nome: 'Avatar 4', src: 'https://i.pravatar.cc/80?img=4' },
        { id: 7, nome: 'Avatar 5', src: 'https://i.pravatar.cc/80?img=5' },
    ];

    const certificadosDisponiveis = [
        { id: 1, nome: 'Certificado 1', src: 'https://via.placeholder.com/100/4169E1/FFFFFF?text=CERT+1' },
        { id: 2, nome: 'Certificado 2', src: 'https://via.placeholder.com/100/1E90FF/FFFFFF?text=CERT+2' },
        { id: 3, nome: 'Certificado 3', src: 'https://via.placeholder.com/100/0047AB/FFFFFF?text=CERT+3' },
        { id: 4, nome: 'Certificado 4', src: 'https://via.placeholder.com/100/00008B/FFFFFF?text=CERT+4' },
    ];

    return (
        <div style={styles.treinamentoSection}>
            <div style={styles.treinamentoTitle}>📋 Informações do Treinamento</div>

            <div style={styles.treinamentoRow}>
                <input
                    placeholder="Nome do curso"
                    value={nomeCurso}
                    onChange={(e) => setNomeCurso(e.target.value)}
                    style={{ ...styles.input, flex: 1 }}
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => {
                        e.target.style.border = '2px solid #e0e0e0';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = '#fff';
                    }}
                />
            </div>

            <div style={styles.treinamentoRow}>
                <label style={styles.label}>
                    <span style={styles.labelText}>📷 Foto:</span>
                    <select
                        onChange={(e) => setFotoUrl(e.target.value)}
                        value={fotoUrl}
                        style={{ ...styles.select, flex: 1 }}
                    >
                        <option value="">Selecione uma imagem</option>
                        {imagensDisponiveis.map((img) => (
                            <option key={img.id} value={img.src}>
                                {img.nome}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div style={styles.treinamentoRow}>
                <label style={styles.label}>
                    <span style={styles.labelText}>📜 Certificado:</span>
                    <select
                        onChange={(e) => setFotoCertificado(e.target.value)}
                        value={fotoCertificado}
                        style={{ ...styles.select, flex: 1 }}
                    >
                        <option value="">Selecione um certificado</option>
                        {certificadosDisponiveis.map((cert) => (
                            <option key={cert.id} value={cert.src}>
                                {cert.nome}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            {(fotoUrl || fotoCertificado) && (
                <div style={styles.previewContainer}>
                    {fotoUrl && (
                        <div style={styles.previewItem}>
                            <div style={styles.previewLabel}>Foto do Participante</div>
                            <img src={fotoUrl} alt="Foto do treinamento" style={styles.photoPreview} />
                        </div>
                    )}
                    {fotoCertificado && (
                        <div style={styles.previewItem}>
                            <div style={styles.previewLabel}>Certificado</div>
                            <img src={fotoCertificado} alt="Certificado" style={styles.photoPreview} />
                        </div>
                    )}
                </div>
            )}

            {(nomeCurso || fotoUrl || fotoCertificado) && (
                <button onClick={onLimpar} style={styles.courseButton}>
                    🗑️ Limpar Informações do Curso
                </button>
            )}
        </div>
    );
};

const FormPresenca = ({ nome, setNome, onAdicionar, onLimpar }) => {
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            onAdicionar();
        }
    };

    return (
        <div style={styles.form}>
            <input
                placeholder="Digite o nome da pessoa"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                onKeyPress={handleKeyPress}
                style={styles.input}
                onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={(e) => {
                    e.target.style.border = '2px solid #e0e0e0';
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = '#fff';
                }}
            />
            <button onClick={onAdicionar} style={styles.addButton}>
                ➕ Adicionar
            </button>
            <button onClick={onLimpar} style={styles.clearButton}>
                🗑️ Limpar
            </button>
        </div>
    );
};

const ListaPresenca = ({ listaPresenca, onRemover }) => (
    <>
        {listaPresenca.length === 0 ? (
            <div style={styles.empty}>
                📭 Nenhuma pessoa adicionada ainda. Comece a adicionar participantes!
            </div>
        ) : (
            <ul style={styles.list}>
                {listaPresenca.map((p, i) => (
                    <PessoaItem
                        key={p.id}
                        nome={p.nome}
                        nomeCurso={p.nomeCurso}
                        fotoUrl={p.fotoUrl}
                        fotoCertificado={p.fotoCertificado}
                        index={i}
                        onRemove={() => onRemover(p.id)}
                    />
                ))}
            </ul>
        )}
    </>
);

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

const Treinamento = () => {
    const [listaPresenca, setListaPresenca] = useState([]);
    const [nome, setNome] = useState('');
    const [nomeCurso, setNomeCurso] = useState('');
    const [fotoUrl, setFotoUrl] = useState('');
    const [fotoCertificado, setFotoCertificado] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleAdicionar = () => {
        const valor = nome.trim();
        if (!valor) return;
        setListaPresenca(prev => [...prev, {
            id: Date.now(),
            nome: valor,
            nomeCurso: nomeCurso || 'Sem curso',
            fotoUrl: fotoUrl,
            fotoCertificado: fotoCertificado
        }]);
        setNome('');
        setSuccessMessage('✅ Participante adicionado com sucesso!');
        setTimeout(() => setSuccessMessage(''), 2500);
    };

    const handleLimparLista = () => {
        setListaPresenca([]);
    };

    const handleRemover = (id) => {
        setListaPresenca(prev => prev.filter(p => p.id !== id));
    };

    const handleLimparCurso = () => {
        setNomeCurso('');
        setFotoUrl('');
        setFotoCertificado('');
    };

    return (
        <div style={styles.container}>
            <style>{`
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-15px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                input:focus, select:focus {
                    outline: none;
                }
            `}</style>

            <h1 style={{ ...styles.header, ...styles.headerMain }}>
                🎓 Gestão de Treinamento
            </h1>

            <SecaoTreinamento
                nomeCurso={nomeCurso}
                setNomeCurso={setNomeCurso}
                fotoUrl={fotoUrl}
                setFotoUrl={setFotoUrl}
                fotoCertificado={fotoCertificado}
                setFotoCertificado={setFotoCertificado}
                onLimpar={handleLimparCurso}
            />

            <h2 style={{ ...styles.header, ...styles.headerSub }}>
                👥 Lista de Presença ({listaPresenca.length})
            </h2>

            <FormPresenca
                nome={nome}
                setNome={setNome}
                onAdicionar={handleAdicionar}
                onLimpar={handleLimparLista}
            />

            {successMessage && (
                <div style={styles.successMessage}>
                    {successMessage}
                </div>
            )}

            <ListaPresenca
                listaPresenca={listaPresenca}
                onRemover={handleRemover}
            />
        </div>
    );
};

export default Treinamento;