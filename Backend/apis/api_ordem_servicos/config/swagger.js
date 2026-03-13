
const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API ordem de servicos',
        description: 'Documentação da API de ordens de serviços',
        version: '1.0.0'
    },
    servers: [
        {
            url: 'http://localhost:3000',
        }
    ],
    tags: [
        { name: "Usuarios", description: "Operações relacionadas aos usuários" },
        { name: "Departamentos", description: "Operações relacionadas aos departamentos" },
        { name: "Ordens de Serviços", description: "Operações relacionadas às ordens de serviços" }
    ],
    paths: {
        "/usuarios": {
            get: {
                tags: ["Usuarios"],
                summary: "Listar usuários",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Usuarios" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Usuarios"],
                summary: "Criar um novo usuário",
                description: "Endpoint para criar um novo usuário na base de dados",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Cadastro_Usuario" }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário criado com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Usuario_Criado" }
                            }
                        }
                    },
                    400: {
                        description: "Requisição inválida"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            }
        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: ["Usuarios"],
                summary: "Atualizar um usuário existente",
                description: "Endpoint para atualizar as informações de um usuário existente na base de dados",
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizacao_Usuario" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Usuário atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Atualizacao_Usuario" }
                            }
                        }
                    },
                    404: {
                        description: "Usuário não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            }
        },
        "/departamentos": {
            get: {
                tags: ["Departamentos"],
                summary: "Listar departamentos",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Departamentos" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Departamentos"],
                summary: "Criar um novo departamento",
                description: "Endpoint para criar um novo departamento na base de dados",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    nome: { type: "string" },
                                    descricao: { type: "string" }
                                },
                                required: ["nome", "descricao"]
                            }
                        }
                    }
                },
                responses: {
                    201: { description: "Departamento criado com sucesso" },
                    400: { description: "Requisição inválida" },
                    500: { description: "Erro interno do servidor" }
                }
            }
        },
        "/departamentos/{id_departamento}": {
            put: {
                tags: ["Departamentos"],
                summary: "Atualizar um departamento existente",
                description: "Endpoint para atualizar as informações de um departamento existente na base de dados",
                parameters: [
                    {
                        name: "id_departamento",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizacao_Departamento" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Departamento atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Atualizacao_Departamento" }
                            }
                        }
                    },
                    404: {
                        description: "Departamento não encontrado"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            }
        },
        "/ordens_servicos": {
            get: {
                tags: ["Ordens de Serviços"],
                summary: "Listar ordens de serviços",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Ordens_Servicos" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Ordens de Serviços"],
                summary: "Criar uma nova ordem de serviço",
                description: "Endpoint para criar uma nova ordem de serviço na base de dados",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    numero_ordem: { type: "integer" },
                                    titulo: { type: "string" },
                                    descricao: { type: "string" },
                                    descricao_prioridade: { type: "string" },
                                    status: { type: "string" },
                                    data: { type: "string" },
                                    id_usuario: { type: "integer" },
                                    id_departamento: { type: "integer" }
                                },
                                required: ["numero_ordem", "titulo", "descricao", "descricao_prioridade", "status", "data", "id_usuario", "id_departamento"]
                            }
                        }
                    }
                },
                responses: {
                    201: { description: "Ordem de serviço criada com sucesso" },
                    400: { description: "Requisição inválida" },
                    500: { description: "Erro interno do servidor" }
                }
            }
        },
        "/ordens_servicos/{id_ordem_servico}": {
            put: {
                tags: ["Ordens de Serviços"],
                summary: "Atualizar uma ordem de serviço existente",
                description: "Endpoint para atualizar as informações de uma ordem de serviço existente na base de dados",
                parameters: [
                    {
                        name: "id_ordem_servico",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizacao_Ordem_Servico" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Ordem de serviço atualizada com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Ordem_Servico_Atualizada" }
                            }
                        }
                    },
                    404: {
                        description: "Ordem de serviço não encontrada"
                    },
                    500: {
                        description: "Erro interno do servidor"
                    }
                }
            }
        }
    },
    components: {
        schemas: {
            Lista_Usuarios: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ryan" },
                    email: { type: "string", example: "Ryan.Freitas@example.com" }
                }
            },
            Lista_Departamentos: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "TI" }
                }
            },
            Lista_Ordens_Servicos: {
                type: "object",
                properties: {
                    numero_ordem: { type: "integer", example: 12345 },
                    titulo: { type: "string", example: "Manutenção de equipamentos" },
                    descricao: { type: "string", example: "Realizar manutenção preventiva nos equipamentos da empresa." },
                    prioridade: { type: "string", example: "Alta" },
                    status: { type: "string", example: "Em andamento" },
                    data: { type: "string", example: "2024-06-01" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamento: { type: "integer", example: 5 }
                }
            },
            Cadastro_Usuario: {
                type: "object",
                required: ["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", example: "Ryan" },
                    email: { type: "string", example: "Ryan.Freitas@example.com" },
                    senha: { type: "string", example: "senha123" }
                }
            },
            Atualizacao_Usuario: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Ryan" },
                    email: { type: "string", example: "Ryan.Freitas@example.com" },
                    senha: { type: "string", example: "senha123" }
                }
            },

            Usuario_Criado: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ryan" },
                    email: { type: "string", example: "Ryan.Freitas@example.com" }
                }
            },
            Atualizacao_Departamento: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "TI" }
                }
            },
            Atualizacao_Ordem_Servico: {
                type: "object",
                properties: {
                    numero_ordem: { type: "integer", example: 12345 },
                    titulo: { type: "string", example: "Manutenção de equipamentos" },
                    descricao: { type: "string", example: "Realizar manutenção preventiva nos equipamentos da empresa." },
                    descricao_prioridade: { type: "string", example: "Alta" },
                    status: { type: "string", example: "Em andamento" },
                    data: { type: "string", example: "2024-06-01" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamento: { type: "integer", example: 5 }
                }
            },
            Ordem_Servico_Atualizada: {
                type: "object",
                properties: {
                    numero_ordem: { type: "integer", example: 12345 },
                    titulo: { type: "string", example: "Manutenção de equipamentos" },
                    descricao: { type: "string", example: "Realizar manutenção preventiva nos equipamentos da empresa." },
                    descricao_prioridade: { type: "string", example: "Alta" },
                    status: { type: "string", example: "Em andamento" },
                    data: { type: "string", example: "2024-06-01" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamento: { type: "integer", example: 5 }
                }
            }
        }
    }
}


export default documentacao;