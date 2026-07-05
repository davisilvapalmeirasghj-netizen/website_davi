# Davi Automações

Website institucional fictício desenvolvido como atividade acadêmica da disciplina de Programação Front-End.

## Visão Geral

A **Davi Automações** representa uma empresa fictícia de tecnologia voltada para automações, monitoramento operacional, análise de dados, dashboards e melhoria de performance empresarial. O projeto foi criado para demonstrar a aplicação prática de HTML5, CSS3 e JavaScript puro em um website completo, responsivo, interativo e documentado.

O sistema não representa uma empresa real. Todos os dados institucionais, endereço, telefone, e-mail, indicadores e textos comerciais são fictícios e foram criados exclusivamente para fins acadêmicos.

## Objetivo Acadêmico

O objetivo do projeto é atender aos requisitos de uma atividade de Programação Front-End, demonstrando:

- criação de páginas HTML semânticas;
- organização visual com CSS3;
- responsividade para desktop, tablet e celular;
- interatividade com JavaScript puro;
- validação de formulário no navegador;
- aplicação de SEO básico;
- acessibilidade inicial;
- separação adequada entre HTML, CSS e JavaScript;
- documentação técnica do sistema.

## Tecnologias Utilizadas

- **HTML5:** estrutura das páginas, tags semânticas, hierarquia de títulos, links internos e formulário.
- **CSS3:** identidade visual, variáveis CSS, Flexbox, CSS Grid, media queries, estados de foco, hover e responsividade.
- **JavaScript puro:** menu mobile, botão voltar ao topo, animação no scroll e validação do formulário.

Não foram utilizados React, Vue, Angular, Bootstrap, Tailwind ou outros frameworks. Essa escolha foi feita para evidenciar diretamente o domínio das tecnologias fundamentais avaliadas na disciplina.

## Estrutura de Diretórios

```text
/
├── index.html
├── sobre.html
├── servicos.html
├── contato.html
├── versao-mobile.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── img/
│       └── davi-dashboard.svg
├── README.md
├── RELATORIO_TECNICO.md
├── DOCUMENTACAO_SISTEMA_DAVI_AUTOMACOES.doc
├── LINK_VERSAO_MOBILE.txt
└── davi-automacoes.zip
```

## Páginas Implementadas

### index.html

Página inicial do sistema. Apresenta a marca Davi Automações, a proposta de valor, soluções principais, indicadores fictícios, diferenciais e chamada para contato.

### sobre.html

Página institucional. Explica a história fictícia da empresa, missão, visão, valores e metodologia de trabalho.

### servicos.html

Página de serviços. Apresenta cards com soluções relacionadas a monitoramento operacional, análise de performance, dashboards, análise de dados, automação de processos e inteligência operacional.

### contato.html

Página de contato. Contém dados fictícios de Goianira-GO e formulário com validação em JavaScript.

### versao-mobile.html

Página criada para demonstrar a versão mobile em formato de tela de celular. Ela exibe o site dentro de uma moldura visual com largura de `390px`, usando um `iframe` para carregar as páginas principais. Dessa forma, mesmo em um computador ou notebook, o avaliador consegue visualizar o layout com proporção de smartphone.

A página possui botões para alternar entre:

- Início;
- Sobre;
- Serviços;
- Contato.

O link local da demonstração mobile é:

```text
http://localhost:5500/versao-mobile.html
```

## Funcionalidades JavaScript

### Menu Mobile

O menu mobile utiliza botão hamburger em telas menores. O JavaScript controla a abertura e fechamento do menu, atualiza `aria-expanded` e fecha o menu quando o usuário seleciona um link.

### Botão Voltar ao Topo

O botão permanece oculto inicialmente e aparece após a rolagem da página. Ao ser clicado, retorna suavemente ao topo.

### Animação Durante a Rolagem

Elementos com a classe `reveal` são exibidos suavemente ao entrar na área visível da página. A implementação usa `IntersectionObserver`, com fallback para navegadores sem suporte.

### Validação do Formulário

O formulário valida:

- nome obrigatório com mínimo de caracteres;
- e-mail em formato válido;
- telefone com DDD e número, aceitando também o código nacional `55`;
- assunto obrigatório;
- mensagem obrigatória com tamanho mínimo.

Exemplos válidos de telefone:

- `55 62 981232988`
- `55 62981232988`
- `62 981232988`
- `(62) 98123-2988`

O envio é apenas uma simulação Front-End. Nenhum dado é enviado para servidor.

## Identidade Visual

A identidade visual utiliza preto, branco e azul inverno. O objetivo é transmitir uma aparência tecnológica, limpa e profissional. A interface usa cards, bordas discretas, sombras moderadas, botões com estados de interação e espaçamento consistente.

O arquivo `assets/img/davi-dashboard.svg` foi criado dentro do projeto como ilustração própria. Não foram utilizadas imagens protegidas, logotipos reais, marcas de terceiros ou recursos visuais sem licença.

## SEO Básico

Cada página possui:

- `title` específico;
- `meta description` específica;
- `meta viewport`;
- Open Graph básico;
- estrutura HTML semântica;
- hierarquia coerente de headings;
- textos de links compreensíveis;
- atributo `alt` em imagem.

## Acessibilidade Básica

O projeto inclui:

- labels associados aos campos;
- `aria-label` em botões sem texto visível completo;
- `aria-expanded` no menu mobile;
- `aria-invalid` nos campos inválidos;
- mensagens de erro próximas aos campos;
- estados `:focus-visible`;
- suporte a `prefers-reduced-motion`.

## Como Executar

Abra o arquivo `index.html` diretamente no navegador ou execute um servidor local.

Com servidor local:

```powershell
cd "C:\Users\ELCOP\Desktop\Sistema Front End\website_davi"
python -m http.server 5500
```

Caso `python` não esteja disponível:

```powershell
py -m http.server 5500
```

Depois acesse:

```text
http://localhost:5500/index.html
```

Para abrir diretamente a visualização em formato de celular, acesse:

```text
http://localhost:5500/versao-mobile.html
```

## Verificações Recomendadas

```powershell
node --check js/script.js
```

```powershell
Select-String -Path index.html,sobre.html,servicos.html,contato.html -Pattern "<title>|meta name=`"description`"|<h1"
```

```powershell
Select-String -Path index.html,sobre.html,servicos.html,contato.html,README.md,RELATORIO_TECNICO.md,DOCUMENTACAO_SISTEMA_DAVI_AUTOMACOES.doc -Pattern "Lorem|Bootstrap|Tailwind|React|Vue|Angular"
```

## Backend

O projeto não possui backend, banco de dados, API, autenticação ou envio real de formulário. Toda a lógica é executada no navegador.

## Originalidade e Direitos Autorais

O conteúdo textual foi criado para o contexto fictício da Davi Automações. O design foi desenvolvido com CSS próprio, sem cópia de templates ou sites reais. A ilustração SVG foi criada no projeto. Não foram utilizados logotipos, marcas registradas, fotografias externas ou imagens protegidas por direitos autorais.

## Referências

TOKUMOTO, Ronie Cesar. Programação Front End. Maringá-PR: Unicesumar, 2018.

NOEL, André Abdala. Programação Front End. Florianópolis, SC: Arqué, 2025. 232 p.

SILVA, Maurício Samy. HTML5 - A linguagem de marcação que revolucionou a web. São Paulo: Novatec, 2021.

MDN Web Docs. Front-end web developer.

W3Schools. HTML Tutorial.

W3Schools. CSS Tutorial.
