export default function Page(){
    //return Acomodacao()
    const regra = <h1>Idade maior que 18</h1>
    const nome = "Rogério dos Santos"
    const lista = [
        <h1>Rogério</h1>,
        <h1>Rosane</h1>,
        <h1>Agnes</h1>

    ]
    let salario = 7920
    let bonus = 600

    const usuario = {
        nome:"Rogerio",
        idade: "57"

    }

    function MeuBotao(){
        return(
            <button>Clique</button>
        )
    }
   
    return(
        <div>
          olá {lista[1]}
          renda {salario + bonus}
          Dados do usuario: {usuario.nome}
          { MeuBotao() }
        </div>
    )
}