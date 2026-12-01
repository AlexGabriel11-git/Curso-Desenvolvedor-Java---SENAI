console.log("OFICINA GEEK: JavaScript conectado!");

const produtos = document.querySelectorAll(".produto-card");
// const: cria uma variável que não será reatribuída.
// produtos: nome que escolhemos para guardar os elementos.
// document: representa a página HTML.
// querySelectorAll: procura todos os elementos que correspondem ao seletor.
// ".produto-card": procura todos os elementos que possuem essa classe.

const categorias = document.querySelectorAll("[data-filtro]");
// categorias: nome da variável que vai guardar os cards das categorias.
// .categoria-card: classe que identifica os quatro cards no HTML.
// querySelectorAll: seleciona todos eles, não apenas o primeiro.

categorias.forEach(categoria => {
    categoria.addEventListener("click", (evento) => {
        evento.preventDefault();

        const filtro = categoria.getAttribute("data-filtro");

        produtos.forEach(produto => {
            const categoriaProduto = produto.getAttribute("data-categoria");

            produto.classList.toggle("oculto", filtro !== "todos" && filtro !== categoriaProduto);

        });

    });


});
// categorias: nossa lista com os quatro cards.
// forEach: percorre cada elemento da lista.
// categoria: representa cada card durante essa repetição.
// =>: indica uma função que será executada para cada categoria.

// addEventListener: permite observar uma ação.
// "click": indica que estamos esperando um clique do visitante.
// () =>: define o que será executado depois do clique.

// const filtro: cria uma variável chamada filtro.
// getAttribute: pega o valor de um atributo HTML.
// "data-filtro": busca o atributo que colocamos nos cards das categorias.

// categoriaProduto: guarda a categoria de cada produto.
// getAttribute: busca um atributo do HTML.
// "data-categoria": é o atributo que adicionamos nos produtos.


// CONECTAR OS BOTÕES DE COMPRA

produtos.forEach(produto => {

    const botao = produto.querySelector("button");

    botao.addEventListener("click", () => {

        const imagem = produto.querySelector("img").getAttribute("src");
        const nome = produto.querySelector("h3").textContent.trim();
        const preco = produto.querySelector(".preco").textContent.trim();

        const parametros = new URLSearchParams({
            imagem: imagem,
            nome: nome,
            preco: preco
        });

        window.location.href = "pagamento.html?" + parametros.toString();

    });

});



// RECEBER OS DADOS DO PRODUTO NA TELA DE PAGAMENTO

const parametrosRecebidos = new URLSearchParams(window.location.search);

const imagemRecebida = parametrosRecebidos.get("imagem");
const nomeRecebido = parametrosRecebidos.get("nome");
const precoRecebido = parametrosRecebidos.get("preco");

if (imagemRecebida && nomeRecebido && precoRecebido) {

    document.querySelector("#imagem-produto").src = imagemRecebida;

    document.querySelector("#nome-produto").textContent = nomeRecebido;

    document.querySelector("#preco-produto").textContent = precoRecebido;

    document.querySelector("#total-compra").textContent = precoRecebido;

}


// FINALIZAR PEDIDO

const botaoFinalizar = document.querySelector("#btn-finalizar");

if (botaoFinalizar) {

    botaoFinalizar.addEventListener("click", () => {

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const telefone = document.querySelector("#telefone").value.trim();

        const pagamento = document.querySelector(
            'input[name="pagamento"]:checked'
        ).value;

        if (!nome || !email || !telefone) {
            alert("Preencha todos os seus dados!");
            return;
        }

        alert(
            "PEDIDO REALIZADO COM SUCESSO!\n\n" +
            "Cliente: " + nome +
            "\nPagamento: " + pagamento.toUpperCase() +
            "\n\nObrigado por comprar na Oficina Geek!"
        );

    });

}


