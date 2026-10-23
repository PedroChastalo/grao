# Roteiro do pitch — Grão (±90 segundos)

## 0:00 – 0:10 · Abertura
"Esse é o **Grão**, um app de cafeteria que fiz em React Native com Expo.
A ideia é pedir um café em poucos toques, do login até acompanhar a entrega no mapa."

## 0:10 – 0:25 · Login e catálogo
- Abrir o app → mostrar o **onboarding**.
- Entrar com **Face ID / digital** (login biométrico real).
- Mostrar a **Home**: busca, categorias e a grade de cafés (tudo vindo do banco local).

## 0:25 – 0:45 · Fazer um pedido (núcleo)
- Abrir um café → escolher o **tamanho**, tocar no coração para **favoritar**, adicionar ao carrinho.
- Ir ao **carrinho**: alternar entrega/retirada, aplicar cupom, escolher pagamento.
- **Finalizar** → o pedido é gravado no banco relacional.

## 0:45 – 1:05 · Hardware
- Mostrar o **acompanhamento com o mapa** (geolocalização) e a linha do tempo de status.
- Voltar à Home e abrir o **scanner de QR da mesa** (câmera).

## 1:05 – 1:20 · API externa e extras
- Abrir a aba **Descobrir**: lista de cafés vinda de uma **API externa** (com loading e erro tratados).
- Mostrar rapidamente **tema claro/escuro**, **favoritos** e **cartão de fidelidade**.

## 1:20 – 1:30 · Fecho técnico
"Por baixo: Expo, React Navigation, **WatermelonDB** para o banco relacional,
**AsyncStorage** para preferências, **React Query + axios** para a API e os
sensores de **câmera e GPS**. Todos os requisitos do trabalho, em um app só."

---

### Dicas de gravação
- Grave a tela do aparelho/emulador e narre por cima.
- Deixe o app já com alguns pedidos no histórico antes de gravar.
- Mostre o mapa com a localização já permitida (evita o popup no meio do vídeo).
