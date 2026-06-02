import { contarItens } from "../utils/carrinho";
import { adicionarItem } from "../utils/carrinho";
import { aplicarDesconto } from "../utils/carrinho";

describe("Descrição", () => {
    //Setup: criar as variaveis do teste

    test("Teste da função adicionarItem", () =>{

        const produto = [
            { nome: "X-Bentão", preco: 10 },
        ];

        const carrinho = [];

        const resultado = adicionarItem(carrinho, produto);
        expect(resultado).toEqual([produto]);
    });

    test("Teste da função contarItens", () =>{
        const carrinhoBase = [
            { nome: "X-Burger", preco: 10 },
            { nome: "X-Burger", preco: 10 },
            { nome: "X-Burger", preco: 10 },
            { nome: "X-Burger", preco: 10 },
        ];

        const total = contarItens(carrinhoBase, "X-Burger")
        expect(total).toBe(4)
    });

    test.each`
        carrinho                                                                                                | total      | totalEsperado
        ${[]}                                                                                                   | ${0}       | ${0}
        ${[{nome: "X-Burger", preco: 10}]}                                                                      | ${10}      | ${9}
        ${[{nome: "X-Burger", preco: 10}, {nome: "Batata Frita", preco: 5}]}                                    | ${15}      | ${13.50}
        ${[{nome: "X-Burger", preco: 10}, {nome: "Batata Frita", preco: 5}, {nome: "Refrigerante", preco: 7}]}  | ${22}      | ${19.80}
    `("Teste da função aplicarDesconto", ({ carrinho, total, totalEsperado }) =>{
        
        const desconto = aplicarDesconto(total, 10)

        expect(desconto).toBe(totalEsperado)
    });
})