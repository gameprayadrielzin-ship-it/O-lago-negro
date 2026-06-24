async function iniciarSistema() {

    const resposta =
        await fetch("/api/verificar-mestre");

    const dados =
        await resposta.json();

    if (!dados.mestreExiste) {

        mostrarTelaCriarMestre();

    } else {

        mostrarTelaLogin();

    }

}

function mostrarTelaCriarMestre() {

    document.getElementById("app").innerHTML = `

        <div class="login-container">

            <h1>Primeira Configuração</h1>

            <p>Crie a conta do Mestre</p>

            <input
                id="usuario"
                placeholder="Usuário">

            <input
                id="senha"
                type="password"
                placeholder="Senha">

            <button onclick="criarMestre()">
            Criar Mestre
            </button>

        </div>

    `;
}

function mostrarTelaLogin() {

    document.getElementById("app").innerHTML = `

        <div class="login-container">

            <h1>Login</h1>

            <input
                id="usuario"
                placeholder="Usuário">

            <input
                id="senha"
                type="password"
                placeholder="Senha">

            <button onclick="fazerLogin()">
                Entrar
            </button>

        </div>

    `;
}

async function criarMestre() {

    const usuario =
        document.getElementById("usuario").value;

    const senha =
        document.getElementById("senha").value;

    const resposta =
        await fetch("/api/criar-mestre", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                usuario,
                senha
            })

        });

    const dados =
        await resposta.json();

    alert(dados.mensagem);

    if (dados.sucesso) {

        mostrarTelaLogin();

    }

}

async function fazerLogin() {

    const usuario =
        document.getElementById("usuario").value;

    const senha =
        document.getElementById("senha").value;

    const resposta =
        await fetch("/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                usuario,
                senha
            })

        });

    const dados =
        await resposta.json();

    if (!dados.sucesso) {

        alert("Usuário ou senha inválidos");

        return;
    }

    if (dados.tipo === "mestre") {

        window.location.href =
            "/painel-mestre.html";

        return;

    }

    if (dados.tipo === "jogador") {

        window.location.href =
            "/painel-jogador.html";

    }

}

iniciarSistema();