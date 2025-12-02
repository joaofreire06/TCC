/**
 * =========================================
 * SISTEMA DE AUTENTICAÇÃO - Eco Trace
 * =========================================
 * 
 * Este arquivo gerencia:
 * - Registro de novos usuários
 * - Login e logout
 * - Persistência de dados com localStorage
 * - Validação de credenciais
 * - Gerenciamento de perfil e configurações
 * 
 * Armazenamento:
 * - 'ecotrace_users': Array com todos os usuários cadastrados
 * - 'ecotrace_currentUser': Usuário atualmente logado
 */

class AuthSystem {
    /**
     * Constructor - Inicializa o sistema de autenticação
     * Carrega o usuário logado do localStorage (se existir)
     */
    constructor() {
        this.currentUser = this.loadUser();
    }

    /**
     * registerUser(userData)
     * Função: Registrar novo usuário
     * 
     * Parâmetros:
     * - userData: Objeto com email, password, apelido, país, idade, etc
     * 
     * Processo:
     * 1. Busca todos os usuários existentes no localStorage
     * 2. Verifica se o email já está cadastrado
     * 3. Se não existir, cria um novo usuário com:
     *    - ID único (baseado no timestamp)
     *    - Data de criação
     * 4. Salva o novo usuário na lista
     * 5. Persiste tudo no localStorage
     * 
     * Retorna: { success: true/false, message: string }
     */
    registerUser(userData) {
        const users = this.getAllUsers();
        
        // Verificar se email já existe
        if (users.some(u => u.email === userData.email)) {
            return { success: false, message: "Email já registrado!" };
        }

        // Criar ID único para o usuário (timestamp em milissegundos)
        userData.id = Date.now().toString();
        userData.createdAt = new Date().toISOString();

        // Salvar usuário no localStorage em formato JSON
        users.push(userData);
        localStorage.setItem('ecotrace_users', JSON.stringify(users));

        // ✅ IMPORTANTE: NÃO fazer login automático
        // Usuário deve fazer login manualmente na página de login
        // Isso por questões de segurança e UX

        return { success: true, message: "Conta criada com sucesso!" };
    }

    /**
     * userExists(email)
     * Função: Verificar se um email já está cadastrado
     * 
     * Parâmetro:
     * - email: String com o email a verificar
     * 
     * Retorna: true se existe, false caso contrário
     */
    userExists(email) {
        const users = this.getAllUsers();
        return users.some(u => u.email === email);
    }

    /**
     * validateCredentials(email, password)
     * Função: Validar se email e senha combinam
     * 
     * Parâmetros:
     * - email: Email do usuário
     * - password: Senha do usuário
     * 
     * Retorna: { success: true/false, user: usuário encontrado ou undefined }
     */
    validateCredentials(email, password) {
        const users = this.getAllUsers();
        const user = users.find(u => u.email === email && u.password === password);
        return user ? { success: true, user } : { success: false };
    }

    /**
     * loginUser(email, password)
     * Função: Fazer login do usuário
     * 
     * Processo:
     * 1. Verifica se o email está cadastrado
     *    - Se não, retorna error code "NOT_REGISTERED"
     * 2. Verifica se a senha está correta
     *    - Se não, retorna error code "INVALID_PASSWORD"
     * 3. Se tudo OK, salva o usuário no localStorage como "logado"
     * 4. Atualiza a variável interna this.currentUser
     * 
     * Retorna: 
     * - { success: true, user: userData } se login OK
     * - { success: false, code: "NOT_REGISTERED"|"INVALID_PASSWORD", message: string }
     */
    loginUser(email, password) {
        const users = this.getAllUsers();
        
        // PASSO 1: Verificar se o email se cadastrou
        const userExists = users.some(u => u.email === email);
        if (!userExists) {
            return { success: false, message: "Este email não está cadastrado. Por favor, crie uma conta.", code: "NOT_REGISTERED" };
        }

        // PASSO 2: Verificar se a senha está correta
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            return { success: false, message: "Senha incorreta para este email.", code: "INVALID_PASSWORD" };
        }

        // PASSO 3: Salvar usuário como "logado" no localStorage
        localStorage.setItem('ecotrace_currentUser', JSON.stringify(user));
        this.currentUser = user;

        return { success: true, user };
    }

    /**
     * logoutUser()
     * Função: Deslogar o usuário
     * 
     * Processo:
     * 1. Remove o usuário logado do localStorage
     * 2. Limpa a variável this.currentUser
     * 
     * O usuário volta à página de login
     */
    logoutUser() {
        localStorage.removeItem('ecotrace_currentUser');
        this.currentUser = null;
    }

    /**
     * loadUser()
     * Função: Carregar o usuário logado do localStorage
     * 
     * Retorna: 
     * - Objeto do usuário se estiver logado
     * - null se não estiver logado
     * 
     * Chamado no constructor para recuperar sessão ao recarregar página
     */
    loadUser() {
        const user = localStorage.getItem('ecotrace_currentUser');
        return user ? JSON.parse(user) : null;
    }

    /**
     * isLoggedIn()
     * Função: Verificar se há um usuário logado
     * 
     * Retorna: true se logado, false caso contrário
     * 
     * Usado para proteger rotas (ex: dashboard só acessa se logado)
     */
    isLoggedIn() {
        return this.currentUser !== null;
    }

    /**
     * getAllUsers()
     * Função: Recuperar todos os usuários cadastrados
     * 
     * Lê do localStorage a chave 'ecotrace_users'
     * 
     * Retorna: Array com todos os usuários (vazio se nenhum registrado)
     */
    getAllUsers() {
        const users = localStorage.getItem('ecotrace_users');
        return users ? JSON.parse(users) : [];
    }

    /**
     * saveCompanySettings(companyData)
     * Função: Salvar/atualizar configurações da empresa (dados da Tab 2)
     * 
     * Parâmetros:
     * - companyData: Objeto com CNPJ, razão social, setor, etc
     * 
     * Processo:
     * 1. Verifica se há usuário logado
     * 2. Encontra o usuário na lista usando seu ID
     * 3. Atualiza o campo 'company' do usuário
     * 4. Salva novamente no localStorage
     * 5. Atualiza tanto o array de users quanto o currentUser
     * 
     * Retorna: { success: true/false, message: string }
     */
    saveCompanySettings(companyData) {
        if (!this.currentUser) {
            return { success: false, message: "Usuário não logado!" };
        }

        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);

        if (userIndex === -1) {
            return { success: false, message: "Usuário não encontrado!" };
        }

        // Atualizar dados da empresa e registrar data de modificação
        users[userIndex].company = companyData;
        users[userIndex].updatedAt = new Date().toISOString();

        // Persistir no localStorage e na memória
        localStorage.setItem('ecotrace_users', JSON.stringify(users));
        this.currentUser = users[userIndex];
        localStorage.setItem('ecotrace_currentUser', JSON.stringify(this.currentUser));

        return { success: true, message: "Configurações salvas com sucesso!" };
    }

    /**
     * updateUserProfile(profileData)
     * Função: Atualizar dados do perfil do usuário
     * 
     * Parâmetros:
     * - profileData: Objeto com novos dados (nome, idade, país, etc)
     * 
     * Processo similar ao saveCompanySettings, mas para dados pessoais
     * 
     * Retorna: { success: true/false, message: string }
     */
    updateUserProfile(profileData) {
        if (!this.currentUser) {
            return { success: false, message: "Usuário não logado!" };
        }

        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);

        if (userIndex === -1) {
            return { success: false, message: "Usuário não encontrado!" };
        }

        // Mesclar novos dados com dados existentes (spread operator)
        users[userIndex] = { ...users[userIndex], ...profileData };
        users[userIndex].updatedAt = new Date().toISOString();

        localStorage.setItem('ecotrace_users', JSON.stringify(users));
        this.currentUser = users[userIndex];
        localStorage.setItem('ecotrace_currentUser', JSON.stringify(this.currentUser));

        return { success: true, message: "Perfil atualizado com sucesso!" };
    }

    /**
     * initTestData()
     * Função: Criar dados de teste na primeira execução
     * 
     * Cria um usuário de teste: admin@eco.com / 123456
     * 
     * ⚠️ NOTA: Em produção, remover esta função para não expor credenciais
     * 
     * Permite testar o sistema sem precisar criar usuário manualmente
     */
    initTestData() {
        const existingUsers = this.getAllUsers();
        
        // Só criar dados de teste se não houver nenhum usuário
        if (existingUsers.length === 0) {
            const testUser = {
                id: "1",
                email: "admin@eco.com",
                password: "123456",
                apelido: "Admin Eco",
                pais: "Brasil",
                idade: 25,
                idioma: "Português",
                genero: "Outro",
                createdAt: new Date().toISOString()
            };
            localStorage.setItem('ecotrace_users', JSON.stringify([testUser]));
        }
    }
}

/**
 * ============================================
 * INICIALIZAÇÃO GLOBAL
 * ============================================
 * 
 * Cria uma instância do AuthSystem que será usada em toda a aplicação
 * Toda página que quiser usar autenticação deve chamar: auth.isLoggedIn(), auth.loginUser(), etc
 * 
 * Exemplo de uso em outras páginas:
 * 
 * // Na página de login
 * const result = auth.loginUser(email, password);
 * if (result.success) {
 *     window.location.href = 'dashboard.html';
 * }
 * 
 * // Na página dashboard (protegida)
 * if (!auth.isLoggedIn()) {
 *     window.location.href = 'login.html';
 * }
 */
const auth = new AuthSystem();
auth.initTestData();
