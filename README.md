# Simulador de Cores para Parede (v1)

Aplicação web desenvolvida em **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** e **Jest** que permite ao usuário enviar a foto de um ambiente (ou usar um ambiente de exemplo), selecionar áreas de parede e testar cores de um catálogo em tempo real preservando **luz e sombras originais**. O projeto também conta com uma calculadora estimativa de rendimento de tinta.

---

## 🎯 Objetivo da v1 e Decisões Arquiteturais

A versão 1 nasceu a partir da refatoração de um protótipo monolítico em HTML/JS puro. O principal objetivo foi **desestruturar o código em camadas bem definidas** para que o projeto possa evoluir para uma **v2 com backend, banco de dados e IA** sem exigir reescrita da interface ou das regras de negócio.

### Por que essas escolhas?

1. **Separação de Responsabilidades (Clean Architecture simplificada)**
   * **UI (`components/`)**: apenas exibe dados e dispara eventos. Não contém algoritmos pesados de imagem nem regras de negócio.
   * **Estado e Orquestração (`hooks/`)**: encapsulam o ciclo de vida do canvas, favoritos e interações do usuário.
   * **Regras Puras (`utils/`)**: funções matemáticas e de processamento de imagem sem dependência do DOM/React. São rápidas, previsíveis e fáceis de testar unitariamente.
   * **Camada de Dados e Serviços (`data/` e `services/`)**: isolam a origem dos dados. Hoje retornam dados em memória (`INITIAL_COLORS`), mas amanhã podem fazer chamadas `fetch`/`axios` para uma API REST ou GraphQL sem alterar nenhum componente.

2. **Next.js (App Router) + TypeScript**
   * Mesmo sem backend na v1, usar Next.js facilita adicionar **API Routes**, autenticação e SSR/ISR na v2.
   * O TypeScript garante contratos claros entre dados, hooks e componentes (`PaintColor`, `RGB`, `ToolMode`, `PaintEstimate`).

3. **Tailwind CSS v4**
   * Estilização utilitária direta nos componentes com variáveis CSS (`--bg`, `--panel`, `--ink`, `--mute`, `--line`, `--btn`, `--btnt`) para suporte automático a **tema claro e escuro**.

4. **Jest + Testing Library**
   * Garante segurança na refatoração e na evolução dos algoritmos (conversão de cor, cálculo de tinta e seleção por Flood Fill) e no comportamento de componentes críticos.

5. **Processamento de Imagem no Cliente (Canvas API)**
   * Na v1, toda a seleção de área e mistura de cor preservando luminosidade ocorre no navegador, eliminando custos de servidor e garantindo resposta instantânea.

---

## 🗂️ Estrutura de Pastas

```text
simulador-cores/
├── jest.config.ts
├── jest.setup.ts
├── package.json
├── tsconfig.json
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── CanvasStage.tsx
    │   ├── ColorCatalog.tsx
    │   ├── ControlBar.tsx
    │   ├── FavoritesBar.tsx
    │   ├── Header.tsx
    │   ├── PaintCalculator.tsx
    │   └── SimulatorApp.tsx
    ├── data/
    │   └── colors.ts
    ├── hooks/
    │   ├── useColorSimulator.ts
    │   └── useFavorites.ts
    ├── services/
    │   └── colorCatalogService.ts
    ├── types/
    │   └── simulator.ts
    ├── utils/
    │   ├── color.ts
    │   ├── demoRoom.ts
    │   ├── floodFill.ts
    │   └── paintCalculator.ts
    └── __tests__/
        ├── components/
        │   └── PaintCalculator.test.tsx
        └── utils/
            ├── color.test.ts
            ├── floodFill.test.ts
            └── paintCalculator.test.ts
```

---

## 📄 Documentação Detalhada por Arquivo

### Raiz e Configuração
* **`jest.config.ts`**: configura o Jest integrado ao Next.js (`next/jest.js`), define o ambiente `jsdom` para testes de componentes React e mapeia o alias `@/` para `src/`.
* **`jest.setup.ts`**: importa `@testing-library/jest-dom` para habilitar matchers como `toBeInTheDocument()` e `toHaveTextContent()`.

---

### `src/app/` (Rotas e Layout Global)
* **`globals.css`**: importa o Tailwind CSS v4 (`@import "tailwindcss";`), define as variáveis semânticas de cor para modo claro e escuro (`prefers-color-scheme: dark`) e mapeia as fontes no bloco `@theme inline`.
* **`layout.tsx`**: layout raiz da aplicação. Carrega as fontes `Bricolage_Grotesque` (títulos) e `DM_Sans` (corpo) via `next/font/google`, define `lang="pt-BR"` e os metadados de SEO.
* **`page.tsx`**: página inicial (Server Component). Apenas renderiza `<Header />` e `<SimulatorApp />`, mantendo o peso de JavaScript cliente isolado.

---

### `src/types/` (Contratos TypeScript)
* **`simulator.ts`**: centraliza todos os tipos e interfaces do domínio:
  * `ColorFamily`: `"Neutras" | "Quentes" | "Frias"`
  * `FamilyFilter`: `"Todas" | ColorFamily`
  * `ToolMode`: `"add" | "del"`
  * `PaintColor`: modelo de uma cor do catálogo (`id`, `name`, `code`, `hex`, `family`)
  * `RGB`: representação numérica de cor (`r`, `g`, `b`)
  * `PaintEstimate`: resultado do cálculo de tinta (`areaM2`, `liters`, `coats`, `yieldPerLiter`)

---

### `src/data/` e `src/services/` (Dados e Abstração)
* **`src/data/colors.ts`**: contém `COLOR_FAMILIES` e `INITIAL_COLORS` (catálogo estático da v1).
* **`src/services/colorCatalogService.ts`**: camada de acesso ao catálogo. Expõe `getAll()` e `filterByFamily(family)`. Quando o backend existir na v2, basta substituir a implementação interna deste arquivo por chamadas HTTP sem impactar os componentes.

---

### `src/utils/` (Funções Puras)
* **`color.ts`**:
  * `hexToRgb(hex)`: converte códigos hexadecimais (ex.: `#c0654a`) para objeto `{ r, g, b }`, lançando erro explícito para formatos inválidos.
* **`paintCalculator.ts`**:
  * `DEFAULT_YIELD_M2_PER_LITER`: constante padrão de rendimento (`10 m²/L`).
  * `calculatePaintEstimate(width, height, coats, yieldPerLiter)`: calcula a área total e arredonda a estimativa de litros para cima na primeira casa decimal, protegendo contra entradas negativas.
  * `formatNumberBR(value, decimals)`: formata números no padrão brasileiro (vírgula decimal).
* **`floodFill.ts`**:
  * `applyFloodFillMask(...)`: algoritmo iterativo (pilha/stack) de preenchimento por inundação (*Flood Fill*). Calcula a média de cor/luminosidade numa vizinhança `5x5` do ponto clicado e expande a máscara (`0` ou `1`) respeitando a tolerância de cor e luz.
  * `buildTintedLayer(...)`: gera uma camada RGBA com a cor escolhida preservando a luminosidade relativa de cada pixel da foto original (mantendo sombras e pontos de luz realistas).
* **`demoRoom.ts`**:
  * `generateDemoRoomDataUrl()`: desenha proceduralmente em um canvas auxiliar uma sala de exemplo (parede com degradê, teto, piso, janela e sofá) e retorna uma Data URL para que o usuário teste o simulador mesmo sem enviar uma foto.

---

### `src/hooks/` (Gerenciamento de Estado e Lógica de UI)
* **`useFavorites.ts`**: controla a lista de `favoriteIds` com `toggleFavorite` e `isFavorite`. Preparado para ser conectado ao `localStorage` ou API de usuário na v2.
* **`useColorSimulator.ts`**: coração interativo da v1. Gerencia:
  * Referências do canvas (`canvasRef`), imagem original (`originalDataRef`) e máscara binária (`maskRef`).
  * Estados de ferramenta (`mode`, `tolerance`, `alpha`, `showOriginal`, `hasImage`, `dimensions`).
  * Funções de carga de imagem (`handleFileChange`, `loadDemoRoom`), clique no canvas (`handleCanvasClick`), limpeza (`clearSelection`), renderização com leve suavização (`blur(0.7px)`) e download (`downloadImage`).

---

### `src/components/` (Interface de Usuário)
* **`Header.tsx`**: cabeçalho institucional com título e descrição do simulador.
* **`SimulatorApp.tsx`**: componente client orquestrador. Conecta os serviços, hooks e distribui props entre `CanvasStage` e a barra lateral (`ColorCatalog`, `FavoritesBar`, `PaintCalculator`).
* **`CanvasStage.tsx`**: área principal de visualização. Exibe o estado vazio (upload de foto ou botão de ambiente de exemplo) e, após carregar a imagem, exibe o `<canvas>` e o `<ControlBar />`.
* **`ControlBar.tsx`**: barra de ferramentas exibida quando há imagem carregada. Contém botões de modo (**Pintar área** / **Remover área**), **Limpar seleção**, **Ver original** (pressionar e segurar), sliders de **Precisão da seleção** e **Intensidade**, além de **Trocar foto** e **Baixar imagem**.
* **`ColorCatalog.tsx`**: mostra o card da cor atual, os filtros por família (`Todas`, `Neutras`, `Quentes`, `Frias`) e a grade de amostras com botão de favoritar (`♥`/`♡`).
* **`FavoritesBar.tsx`**: lista horizontal de atalhos rápidos para as cores favoritadas pelo usuário.
* **`PaintCalculator.tsx`**: formulário interativo de largura, altura e demãos que exibe a área em `m²` e a quantidade estimada de litros de tinta.

---

### `src/__tests__/` (Testes Automatizados)
* **`utils/color.test.ts`**: valida conversão `hexToRgb` e tratamento de erro para strings inválidas.
* **`utils/paintCalculator.test.ts`**: testa cálculo de área/litros, proteção contra valores negativos e formatação BR.
* **`utils/floodFill.test.ts`**: testa a propagação da máscara em uma matriz de pixels garantindo respeito a bordas de alto contraste.
* **`components/PaintCalculator.test.tsx`**: testa a renderização inicial padrão (`4 x 2,7 x 2 demãos`) e a atualização dinâmica ao digitar nova largura.

---

## ▶️ Como Rodar o Projeto

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar em modo de desenvolvimento
```bash
npm run dev
```
Acesse **[http://localhost:3000](http://localhost:3000)**.

### 3. Build de produção
```bash
npm run build
npm run start
```

### 4. Executar os testes com Jest
```bash
npm test
```
Ou em modo observação contínua:
```bash
npm run test:watch
```

---

## 🚀 Roadmap de Evolução (v2)

A estrutura atual foi pensada para permitir os seguintes passos sem refatoração estrutural:

1. **Reconhecimento Automático de Paredes (IA)**
   * Criar `src/services/wallSegmentationService.ts` utilizando **SegFormer (ADE20K)** via `@huggingface/transformers` (no cliente) ou API Python/FastAPI (no servidor) para pré-selecionar apenas a classe `wall`.
   * O `floodFill.ts` continuará existindo como ferramenta de ajuste fino.
2. **Detecção de Bordas (Sobel)**
   * Melhoria opcional na v1 dentro de `floodFill.ts` para impedir vazamento de tinta em quinas de mesma cor.
3. **Backend e Persistência**
   * Substituir `src/services/colorCatalogService.ts` por chamadas à API de catálogo real da loja.
   * Persistir `useFavorites` no banco de dados vinculado à conta do usuário.
   * Salvar histórico de simulações e orçamentos de tinta gerados.