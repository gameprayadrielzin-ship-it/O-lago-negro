const express = require("express");
const fs = require("fs");
const session = require("express-session");

const app = express();

app.use(express.json());

app.use(session({
    secret: "lago-negro-super-secreto",
    resave: false,
    saveUninitialized: false
}));

app.use(express.static("public"));


// =====================
// VERIFICAR MESTRE
// =====================

app.get("/api/verificar-mestre", (req, res) => {

    const banco = JSON.parse(
        fs.readFileSync("./database/usuarios.json")
    );

    const mestreExiste = banco.usuarios.some(
        usuario => usuario.tipo === "mestre"
    );

    res.json({
        mestreExiste
    });

});


// =====================
// CRIAR MESTRE
// =====================

app.post("/api/criar-mestre", (req, res) => {

    const banco = JSON.parse(
        fs.readFileSync("./database/usuarios.json")
    );

    const mestreExiste = banco.usuarios.some(
        usuario => usuario.tipo === "mestre"
    );

    if (mestreExiste) {

        return res.json({
            sucesso: false,
            mensagem: "Já existe um mestre."
        });

    }

    const { usuario, senha } = req.body;

    banco.usuarios.push({
        usuario,
        senha,
        tipo: "mestre"
    });

    fs.writeFileSync(
        "./database/usuarios.json",
        JSON.stringify(banco, null, 4)
    );

    res.json({
        sucesso: true,
        mensagem: "Mestre criado com sucesso!"
    });

});


// =====================
// CRIAR JOGADOR
// =====================

app.post("/api/criar-jogador", (req, res) => {

    const banco = JSON.parse(
        fs.readFileSync("./database/usuarios.json")
    );

    const { usuario, senha } = req.body;

    const usuarioExiste = banco.usuarios.some(
        u => u.usuario === usuario
    );

    if (usuarioExiste) {

        return res.json({
            sucesso: false,
            mensagem: "Esse usuário já existe."
        });

    }

    banco.usuarios.push({
        usuario,
        senha,
        tipo: "jogador"
    });

    fs.writeFileSync(
        "./database/usuarios.json",
        JSON.stringify(banco, null, 4)
    );

    res.json({
        sucesso: true,
        mensagem: "Jogador criado!"
    });

});


// =====================
// LISTAR USUÁRIOS
// =====================

app.get("/api/usuarios", (req, res) => {

    const banco = JSON.parse(
        fs.readFileSync("./database/usuarios.json")
    );

    res.json(banco.usuarios);

});


// =====================
// LOGIN
// =====================

app.post("/api/login", (req, res) => {

    const banco = JSON.parse(
        fs.readFileSync("./database/usuarios.json")
    );

    const { usuario, senha } = req.body;

    const encontrado = banco.usuarios.find(
        u =>
            u.usuario === usuario &&
            u.senha === senha
    );

    if (!encontrado) {

        return res.json({
            sucesso: false,
            mensagem: "Usuário ou senha inválidos"
        });

    }

    req.session.usuario = {
        usuario: encontrado.usuario,
        tipo: encontrado.tipo
    };

    res.json({
        sucesso: true,
        tipo: encontrado.tipo
    });

});


// =====================
// USUÁRIO LOGADO
// =====================

app.get("/api/me", (req, res) => {

    if (!req.session.usuario) {

        return res.json({
            logado: false
        });

    }

    res.json({
        logado: true,
        usuario: req.session.usuario
    });

});


// =====================
// LOGOUT
// =====================

app.post("/api/logout", (req, res) => {

    req.session.destroy(() => {

        res.json({
            sucesso: true
        });

    });

});


app.delete("/api/usuario/:nome", (req, res) => {

    const banco = JSON.parse(
        fs.readFileSync("./database/usuarios.json")
    );

    const nome = req.params.nome;

    banco.usuarios =
        banco.usuarios.filter(
            usuario =>
                usuario.usuario !== nome
        );

    fs.writeFileSync(
        "./database/usuarios.json",
        JSON.stringify(banco, null, 4)
    );

    res.json({
        sucesso: true
    });

});
// =====================
// INICIAR SERVIDOR
// =====================

app.get("/api/verificar-mestre-logado", (req, res) => {

    if (
        !req.session.usuario ||
        req.session.usuario.tipo !== "mestre"
    ) {

        return res.json({
            autorizado: false
        });

    }

    res.json({
        autorizado: true
    });

});

app.listen(3000, () => {
    console.log("Servidor iniciado!");
});