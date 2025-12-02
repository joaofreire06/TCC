// exemplos-uso-auth.js
// Exemplos de como usar o sistema de autenticação

// ===================================================
// 1. VERIFICAR SE USUÁRIO ESTÁ LOGADO
// ===================================================

if (auth.isLoggedIn()) {
    console.log("Usuário logado:", auth.currentUser);
} else {
    console.log("Usuário não logado");
}

// ===================================================
// 2. OBTER DADOS DO USUÁRIO LOGADO
// ===================================================

const usuarioAtual = auth.currentUser;
console.log("Nome:", usuarioAtual.apelido);
console.log("Email:", usuarioAtual.email);
console.log("Empresa:", usuarioAtual.company);

// ===================================================
// 3. FAZER LOGIN MANUALMENTE
// ===================================================

const resultadoLogin = auth.loginUser("admin@eco.com", "123456");

if (resultadoLogin.success) {
    console.log("Login realizado!");
    console.log("Dados do usuário:", resultadoLogin.user);
} else {
    console.log("Erro:", resultadoLogin.message);
}

// ===================================================
// 4. REGISTRAR NOVO USUÁRIO
// ===================================================

const novoUsuario = {
    apelido: "João Silva",
    email: "joao@example.com",
    password: "senha123",
    pais: "Brasil",
    idade: 30,
    idioma: "Português",
    genero: "Masculino"
};

const resultadoRegistro = auth.registerUser(novoUsuario);

if (resultadoRegistro.success) {
    console.log("Usuário registrado e já logado!");
} else {
    console.log("Erro:", resultadoRegistro.message);
}

// ===================================================
// 5. SALVAR CONFIGURAÇÕES DE EMPRESA
// ===================================================

const configEmpresa = {
    nome: "Tech Solutions LTDA",
    email: "contato@techsolutions.com.br",
    cnpj: "12.345.678/0001-90",
    numFuncionarios: 150,
    tipoIndustria: "Tecnologia",
    setorAtuacao: "Software e Consultoria"
};

const resultadoConfig = auth.saveCompanySettings(configEmpresa);

if (resultadoConfig.success) {
    console.log("Configurações salvas!");
    console.log("Dados atualizados:", auth.currentUser);
} else {
    console.log("Erro:", resultadoConfig.message);
}

// ===================================================
// 6. ATUALIZAR PERFIL DO USUÁRIO
// ===================================================

const dadosAtualizados = {
    apelido: "João S. Silva",
    pais: "Brasil",
    idade: 31
};

const resultadoUpdate = auth.updateUserProfile(dadosAtualizados);

if (resultadoUpdate.success) {
    console.log("Perfil atualizado!");
    console.log("Novo perfil:", auth.currentUser);
} else {
    console.log("Erro:", resultadoUpdate.message);
}

// ===================================================
// 7. FAZER LOGOUT
// ===================================================

auth.logoutUser();
console.log("Usuário deslogado");
console.log("Usuário atual:", auth.currentUser); // null

// ===================================================
// 8. OBTER TODOS OS USUÁRIOS (DEBUG)
// ===================================================

const todosUsuarios = auth.getAllUsers();
console.log("Total de usuários:", todosUsuarios.length);
console.log("Usuários:", todosUsuarios);

// ===================================================
// 9. CARREGAR USUÁRIO DO LOCALSTORAGE
// ===================================================

const usuarioSalvo = auth.loadUser();
if (usuarioSalvo) {
    console.log("Usuário carregado do localStorage:", usuarioSalvo);
} else {
    console.log("Nenhum usuário logado");
}

// ===================================================
// 10. INICIALIZAR COM DADOS DE TESTE
// ===================================================

auth.initTestData();
console.log("Dados de teste carregados");

// ===================================================
// EXEMPLOS DE USO EM HTML
// ===================================================

/*
<!-- Exemplo 1: Botão de Login -->
<button onclick="fazerLogin()">Fazer Login</button>

<script>
function fazerLogin() {
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    const resultado = auth.loginUser(email, senha);
    if (resultado.success) {
        alert('Bem-vindo, ' + resultado.user.apelido);
        window.location.href = 'dashboard.html';
    } else {
        alert(resultado.message);
    }
}
</script>

<!-- Exemplo 2: Exibir Nome do Usuário Logado -->
<div id="userGreeting"></div>

<script>
if (auth.isLoggedIn()) {
    document.getElementById('userGreeting').textContent = 
        'Bem-vindo, ' + auth.currentUser.apelido + '!';
}
</script>

<!-- Exemplo 3: Proteger Página -->
<script>
// No início da página
if (!auth.isLoggedIn()) {
    window.location.href = 'login.html';
}
</script>

<!-- Exemplo 4: Botão de Logout Seguro -->
<button onclick="fazerLogout()">Sair</button>

<script>
function fazerLogout() {
    if (confirm('Tem certeza que deseja sair?')) {
        auth.logoutUser();
        window.location.href = 'login.html';
    }
}
</script>

<!-- Exemplo 5: Exibir Dados da Empresa -->
<div id="companyInfo"></div>

<script>
if (auth.isLoggedIn() && auth.currentUser.company) {
    const empresa = auth.currentUser.company;
    document.getElementById('companyInfo').innerHTML = `
        <h3>${empresa.nome}</h3>
        <p>CNPJ: ${empresa.cnpj}</p>
        <p>Setor: ${empresa.setorAtuacao}</p>
        <p>Funcionários: ${empresa.numFuncionarios}</p>
    `;
}
</script>
*/

// ===================================================
// VALIDAÇÕES ÚTEIS
// ===================================================

// Validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validar CNPJ
function validarCNPJ(cnpj) {
    const regex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;
    return regex.test(cnpj);
}

// Validar senha
function validarSenha(senha) {
    return senha && senha.length >= 6;
}

// Exemplo de uso:
console.log(validarEmail("admin@eco.com")); // true
console.log(validarCNPJ("12.345.678/0001-90")); // true
console.log(validarSenha("123456")); // true

// ===================================================
// ESTRUTURA DOS DADOS SALVOS
// ===================================================

/*
// Estrutura de um usuário completo:
{
    id: "1234567890",
    email: "joao@example.com",
    password: "senha123",
    apelido: "João Silva",
    pais: "Brasil",
    idade: 30,
    idioma: "Português",
    genero: "Masculino",
    createdAt: "2024-12-02T10:30:00.000Z",
    updatedAt: "2024-12-02T10:30:00.000Z",
    company: {
        nome: "Tech Solutions LTDA",
        email: "contato@techsolutions.com.br",
        cnpj: "12.345.678/0001-90",
        numFuncionarios: 150,
        tipoIndustria: "Tecnologia",
        setorAtuacao: "Software"
    }
}

// No localStorage:
{
    ecotrace_users: [...], // Array com todos usuários
    ecotrace_currentUser: {...} // Usuário logado
}
*/

// ===================================================
// TRATAMENTO DE ERROS
// ===================================================

function tratarErros() {
    try {
        const resultado = auth.loginUser("email@invalido.com", "123");
        
        if (!resultado.success) {
            // Erro retornado pelo sistema
            console.error("Erro de autenticação:", resultado.message);
            mostrarMensagem(resultado.message, 'erro');
        }
    } catch (erro) {
        // Erro JavaScript
        console.error("Erro:", erro.message);
        mostrarMensagem("Ocorreu um erro inesperado", 'erro');
    }
}

function mostrarMensagem(mensagem, tipo) {
    const div = document.createElement('div');
    div.style.color = tipo === 'erro' ? 'red' : 'green';
    div.textContent = mensagem;
    document.body.appendChild(div);
    
    setTimeout(() => div.remove(), 3000);
}
