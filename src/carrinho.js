const carrinhoCompras = document.getElementById("carrinho-compras");
const etiqueta= document.getElementById("etiqueta");
let carrinho= JSON.parse(localStorage.getItem("carrinho"))||[];

let atualizarIconeCarrinho = () => {

    let icone = document.getElementById("quantidadeCarrinho");

    let total = carrinho
        .map((x) => x.quantidade)
        .reduce((x, y) => x + y, 0);

    icone.innerHTML = total;
};
atualizarIconeCarrinho();

let geraItensCarrinho = () => {

    if (carrinho.length !== 0){

        carrinhoCompras.innerHTML = carrinho.map((item) => {

            let {id, quantidade} = item;

            let produto = produtosLoja.find((produto) => produto.id === id) || {};

            let {img, preco, nome} = produto;

            return `
            <div class="item-carrinho">
            
            <img width="100" src="${img}"/>

                <div class="detalhes">

                    <div class="titulo-preco-x">

                    <h4 class="titulo-preco">
                    <p>${nome}</p>
                    <p class="preco-item-carrinho">${preco}</p>
                    </h4>

                    <i onclick="removerItem(${id})" class="bi bi-x-lg"></i>

                    </div>

                     <div class="botoes-carrinho">

                      <div class="botoes">

                        <i onclick="diminuir(${id})" class="bi bi-dash-lg"></i>

                        <div id="${id}" class="quantidade">${quantidade}</div>

                        <i onclick="aumentar(${id})" class="bi bi-plus-lg"></i>

                      </div>

                     </div>

                     <h3>R$ ${quantidade * preco}</h3>

                </div>

            </div>
            `

        }).join("");
        

    } else{

        carrinhoCompras.innerHTML = "";

        etiqueta.innerHTML = `
        
        <h2 class="vazio">Carrinho Vazio</h2>
        <a href="index.html">
        <button class="botao-loja">Voltar para loja</button>
        </a>
        `;
    }
    
}

geraItensCarrinho()



let aumentar = (id)=>{
    console.log()
    let itemSelecionado= id;
    let itemNoCarrinho= carrinho.find((item) => item.id === itemSelecionado);
    if(!itemNoCarrinho) carrinho.push({id:itemSelecionado,quantidade:1});
    else itemNoCarrinho.quantidade +=1;
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    geraItensCarrinho();
    atualizarItencarrinho(itemSelecionado);

}
let diminuir=(id)=>{


    let itemSelecionado = id;
    let itemNoCarrinho = carrinho.find((item) => item.id === itemSelecionado);
    if (!itemNoCarrinho || itemNoCarrinho.quantidade === 0) return;
    itemNoCarrinho.quantidade -= 1;
    carrinho = carrinho.filter((item) => item.quantidade !== 0);
     geraItensCarrinho();
   atualizarItencarrinho(itemSelecionado);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

}
let atualizarItencarrinho= (id)=>{
let itemAtualizado = carrinho.find((item)=> item.id == id);
if (!itemAtualizado) return;
document.getElementById(id).innerHTML = itemAtualizado.quantidade;
atualizarIconeCarrinho();
calcularTotal();

}
let removerItem = (id) => {
    console.log()
    carrinho = carrinho.filter((item) => item.id !== id);
    atualizarIconeCarrinho();
    geraItensCarrinho();
    calcularTotal();
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
};

let calcularTotal = ()=> {
    if(carrinho.length !== 0){
       let total = carrinho.map((item)=>{
            let{id, quantidade}=item;
            let produto= produtosLoja.find((p) => p.id ===id);
            return produto.preco*quantidade;

        }).reduce((acumulo ,valor)=> acumulo + valor,0);
        etiqueta.innerHTML= `
        <h2 class="vazio">Total:${total}</h2>
        <button class="checkout">Finalizar Compra</button>
        <button onclick="limparCarrinho()" class="removerTudo">Limpar Carrinho</button>
        
        `;
    }
    
}
calcularTotal();

let limparCarrinho= ()=>{
    carrinho = [];
    geraItensCarrinho();
    atualizarIconeCarrinho();
    localStorage.setItem("carrinho",JSON.stringify(carrinho));
}