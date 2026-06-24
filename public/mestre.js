async function verificarAcesso() {

    const resposta =
        await fetch(
            "/api/verificar-mestre-logado"
        );

    const dados =
        await resposta.json();

    if (!dados.autorizado) {

        window.location.href = "/";

    }

}

async function criarJogador() {

    const usuario =
        document.getElementById("novoUsuario").value;

    const senha =
        document.getElementById("novaSenha").value;

    const resposta =
        await fetch("/api/criar-jogador", {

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

    carregarUsuarios();
}

async function carregarUsuarios() {

    const resposta =
        await fetch("/api/usuarios");

    const usuarios =
        await resposta.json();

    const lista =
        document.getElementById("listaUsuarios");

    lista.innerHTML = "";

    usuarios.forEach(usuario => {

        lista.innerHTML += `

    <div class="usuario-card">

        <div>

            <strong>
                ${usuario.usuario}
            </strong>

            <br>

            ${usuario.tipo}

        </div>

        <button
            onclick="excluirUsuario('${usuario.usuario}')">

            Excluir

        </button>

    </div>

`;

    });

}

async function logout() {

    await fetch("/api/logout", {
        method: "POST"
    });

    window.location.href = "/";

}

async function excluirUsuario(nome) {

    const confirmar =
        confirm(
            `Excluir ${nome}?`
        );

    if (!confirmar) return;

    await fetch(
        `/api/usuario/${nome}`,
        {
            method: "DELETE"
        }
    );

    carregarUsuarios();

}

verificarAcesso();
carregarUsuarios();