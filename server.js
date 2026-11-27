const express = require("express")
const session = require("express-session")
const db = require("./db")

const app = express()

app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}))

const session = require("express-session")
app.use(session({
    secret: 'cr7',
    resave: false, 
    saveUninitialized: false
}))

// LOGIN

app.get("/", (req, res) => {
    res.render('login')
})

app.post("/login", (req, res) => {
    const{email, senha} = req.body;

    const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";

    db.query(sql, {email, senha}, (erro, resultado) => {
        if(erro){
            console.log(erro)
            return res.send("Erro no banco");

        }

        if(resultado.lenght === 0){
            return res.send("login invvalido")
        }

        res.redirect("/principal")
    });
});

// principal

app.get("/principal", (req, res) =>{
    if(!req.session.usuario){
        return res.redirect("/");
    }

    res.render("principal", {
        nome:req.sessionID.usuario,
    });
});

// LOGOUT
app.get("/logout", (req, res) => {
        req.session.destroy()
    
    res.redirect('/')
})

// TUTores


//LISTAR
app.get("/tutores", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
    }

    const busca = req.query.busca || "";
    const sql = "SELECT * FROM tutores WHERE nome LIKE ?";

    db.query(sql, ["%" + busca + "%"], (erro, resultado) => {
        if (erro){
            return res.send("erro ao buscar tutores");

        }
        res.render("tutores",{tutores: resultado});
    });
});

// CRIAR
app.get("/tutores/cadastrar", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
    }
 const { nome, cpf, telegone } = req.body;

 const sql = "INSERT INTO tutores(nome, cpf, telefone) VALUES (?, ?, ?)";

 db.query(sql, [nome, cpf, telefone], (erro) => {
    if(erro){
        console.log(erro)
        return res.send("ERRO AO CRIAR TUTOR")
    }
    res.redirect("/tutores")
 })

});

// EDITAR 
app.get("/tutores/editar", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
    }

    const id = req.params.id

    const sql = "UPDATE tutores SET nome =?, cpf = ?, telefone = ? WHERE id = ?";

    db.query(sql, [nome, cpf, telefone, id], (erro) => {
        if(erro) {
            return res.send("ERRO")
        }
        res.redirect("/tutores")
    })



});

//DELETAR

app.get("/tutores/excluir/:id", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
    }

const id = req.params.id

const sql = "DELETE FROM tutores WHERE id = ?"

db.query(sql, [id], (erro) => {
    return res.send("erro", { erro, mensagem: "Erro ao listar os usuários"})
},
res.redirect("/tutores")
)
});

// PETS 
// CADASTRAR
app.get("/pets", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
    }
 
 const sql = `SELECT pets.*, tutores.nome AS tutor FROM pets
 JOIN tutores ON pets.tutor = tutores.id;`

 db.query(sql, (erro, pets) =>{
    if(erro) return res.send("ERRO");
    db.query("SELECT * FROM tutores", (erro, tutores) =>{
        if(erro) return res.send ("erro ao listar tutores")

            res.render("pets", {pets, tutores});
    });
 });
});

app.post("/pets/cadastrar", (req, res) =>{
    if(!req.session.usuario){
        return res.redirect("/");
}
const {nome, especie, raca, tutor} = req.body;

const sql= `INSERT INTO pets(nome, especie, raca, tutor) VALUES (?, ?, ?, ?);`

db.query(sql, [nome, especie, raca, tutor], (erro) => {
    if(erro) return res.send ("erro ao cadastrar");

    res.redirect("/pets")
        
})
})

// AGENDAMENTOS
// LISTAR

app.get("/agendamentos", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
}

const sql =`
SELECT agendamentos*,
pets.nome AS pet,
pets.especie, 
pets.raca,
tutores.id,
tutores.nome AS tutor,
tutores.cpf
tutores.telefone
FROM agendamentos
JOIN pets on agendamentos.pet_id =pets.id
JOIN tutores ON pets.tutor_id = tutores.id
order by data_agendamento ASC
;`

db.query(sql, (erro, agendamentos) =>{
    if(erro) return res.send("erro ao listar agendamentos");
    db.query("SELECT * FROM pets", (erro, pets) => {
        if(erro)return res.send("erro ao listar");

        res.render("agendamentos", {agendamentos, pets});
    })
})
})

app.get("/agendamentos/cadastrar", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/");
}
const{pet_id, servico, data_agendamento} = req.body;

const sql = `
INSERT INTO agendamentos (pet_id, servico, data_agendamento) VALUES(?, ?, ?);
`
db.query(sql, [pet_id, servico, data_agendamento], (erro) => {
    if(erro) return res.send("erro ao agendar");
    res.redirect("/agendamentos")
})
})

app.listen(3000, () =>{
    console.log("servidor rodando em `Link: http://localhost:${port}`);")
})



