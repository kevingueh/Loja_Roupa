let loja = document.getElementById("loja");
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let gerarLoja = () => {

    loja.innerHTML = produtosLoja.map((produto) => {

        let { id, nome, descricao, img, preco } = produto;

        let itemCarrinho = carrinho.find((item) => item.id === id) || {};

        return `
       <div id="produto-${id}" class="item">

       <img width="220" src="${img}">

            <div class="detalhes">
            <h3>${nome}</h3>
            <p>${descricao}</p>

                <div class="preco-quantidade">

                <h2>R$${preco}</h2>

                    <div class="botoes">

                        <i onclick="diminuir(${id})" class="bi bi-dash-lg"></i>

                            <div id="${id}" class="quantidade">
                            ${itemCarrinho.quantidade === undefined ? 0 : itemCarrinho.quantidade}
                            </div>

                         <i onclick="aumentar(${id})" class="bi bi-plus-lg"></i>

                    </div>

                 </div>

            </div> 

       </div>
          `;
    }).join("");
};

gerarLoja();


let aumentar = (id) => {
     console.log("Função aumentar foi chamada");
    let itemNoCarrinho = carrinho.find(
        (item) => item.id === id
    );

    if (!itemNoCarrinho) {
        carrinho.push({ id: id, quantidade: 1 });
    } else {
        itemNoCarrinho.quantidade += 1;
    }

    atualizarQuantidade(id);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
};


let diminuir = (id) => {

    let itemNoCarrinho = carrinho.find(
        (item) => item.id === id
    );

    if (!itemNoCarrinho || itemNoCarrinho.quantidade === 0) return;

    itemNoCarrinho.quantidade -= 1;

    carrinho = carrinho.filter((item) => item.quantidade !== 0);

    atualizarQuantidade(id);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
};


let atualizarQuantidade = (id) => {

    let item = carrinho.find((x) => x.id === id);

    let elemento = document.getElementById(id);

    elemento.innerHTML = item ? item.quantidade : 0;

    atualizarIconeCarrinho();
};


let atualizarIconeCarrinho = () => {

    let icone = document.getElementById("quantidadeCarrinho");

    let total = carrinho
        .map((x) => x.quantidade)
        .reduce((x, y) => x + y, 0);

    icone.innerHTML = total;
};

atualizarIconeCarrinho();
