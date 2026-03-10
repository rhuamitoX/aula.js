
const moveis = ["Armário", "Mesa", "Cama", "Cadeira", "Poltrona", "Escrivaninha", "Televisão", "Sofá"]
const valores = [   200  ,  190  ,  300  ,    120   ,    500    ,    220        ,   1000    ,  1500]
function mostrarProdutos(){
    let contador = 0
    console.log("-----Lista de Moveis-----")
    while(contador < moveis.length){
        console.log(moveis[contador] + " - R$ " + valores[contador])
        contador = contador + 1
    console.log ("----------------------------")    
    }
}
mostrarProdutos()


function novoProduto(movel, valor){
    moveis.push(movel)
    valores.push(valor)
}
novoProduto("microondas", 300)
mostrarProdutos()

function deletaProduto(){

}
