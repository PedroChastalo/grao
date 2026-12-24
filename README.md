# Grão

Aplicativo de cafeteria desenvolvido como projeto acadêmico em React Native. O cliente pode explorar o cardápio, salvar favoritos e montar um pedido para entrega, retirada ou consumo na mesa. A área administrativa permite gerenciar lojas, categorias e produtos.

**React Native · Expo · TypeScript · WatermelonDB · TanStack Query**

## Por que o pedido guarda o preço do produto?

Imagine que um café custava R$ 8 quando o pedido foi feito e passou a custar R$ 10. O histórico precisa continuar mostrando R$ 8. Por isso, cada item guarda o nome, o tamanho, o preço unitário e a quantidade escolhida, além da referência ao produto.

A [criação do pedido](src/database/actions/orders.ts) calcula o subtotal, aplica a taxa de entrega e o desconto e impede que o total fique negativo. Em seguida, grava os itens e o selo de fidelidade em lote no banco local.

## Explorar o código

| Fluxo | Onde começar |
| --- | --- |
| Montar o pedido e revisar os itens | [Carrinho](src/scenes/cart) e [pedidos](src/scenes/order) |
| Consultar e editar o cardápio | [Catálogo](src/database/actions/catalog.ts) e [administração](src/database/actions/admin.ts) |
| Explorar cafés quentes e gelados | [Serviço de cafés](src/services/coffee.service.ts) e [tela Descobrir](src/scenes/discover) |
| Entender a persistência no dispositivo | [Modelos](src/database/models) e [migrações](src/database/migrations) |

O histórico usa o banco do dispositivo. A aba de descoberta consulta a Sample APIs e depende de rede para buscar novos resultados.

## Executar em desenvolvimento

Use Node.js 22, Bun e um ambiente nativo configurado para Android ou iOS. A integração com WatermelonDB requer uma compilação nativa. Os [patches](patches) são aplicados no pós-instalação.

```sh
bun install
bun run android
```

Para iOS, use `bun run ios` em um Mac com Xcode e CocoaPods. Depois da primeira compilação, use `bun run start` para iniciar o servidor do Expo.

## Testar o fluxo principal

Faça um pedido com dois itens e confira o desconto, a entrega e o total. Abra o histórico, altere o preço de um produto na área administrativa e confira o mesmo pedido novamente. O valor original deve permanecer no histórico.
