# Relatório Técnico - Davi Automações

## 1. Introdução

O desenvolvimento Front-End é a área responsável pela construção da interface visual, estrutural e interativa de websites e aplicações web. Ele integra HTML, CSS e JavaScript para organizar informações, apresentar conteúdo de forma clara e permitir interação com o usuário.

Este projeto consiste no desenvolvimento do website **Davi Automações**, um sistema institucional fictício criado como atividade acadêmica da disciplina de Programação Front-End. A proposta do site é representar uma empresa fictícia de tecnologia, automações, monitoramento operacional, análise de indicadores e melhoria de performance empresarial.

O projeto foi desenvolvido com foco em simplicidade, clareza, organização, responsividade e aplicação direta dos conceitos estudados na disciplina. Não foram utilizados frameworks JavaScript ou CSS, para que a implementação demonstrasse o uso prático de HTML5, CSS3 e JavaScript puro.

## 2. Objetivo do Projeto

O objetivo principal do projeto é criar um website completo, responsivo e funcional, composto por quatro páginas HTML independentes e interligadas. O sistema busca demonstrar:

- domínio de HTML5 semântico;
- aplicação de CSS3 para layout, identidade visual e responsividade;
- uso de JavaScript puro para interatividade;
- validação de formulário no navegador;
- organização adequada de arquivos;
- aplicação de SEO básico;
- acessibilidade inicial;
- documentação técnica clara.

Além disso, o projeto simula um cenário institucional realista, mas sem utilizar dados pessoais reais, marcas reais, imagens externas protegidas ou conteúdo copiado de outros websites.

## 3. Identificação do Sistema

**Nome do sistema:** Davi Automações.

**Criador:** Davi.

**Tipo de sistema:** Website institucional fictício.

**Tema:** Tecnologia, automações, monitoramento operacional, análise de dados, dashboards e performance empresarial.

**Finalidade acadêmica:** Demonstrar a construção de um website Front-End completo usando HTML5, CSS3 e JavaScript puro.

## 4. Descrição Geral do Website

O website Davi Automações apresenta uma empresa fictícia que oferece soluções digitais para acompanhamento de indicadores, automação de processos e melhoria da gestão operacional. O conteúdo foi elaborado de forma original para demonstrar uma comunicação institucional profissional.

O site possui quatro páginas principais:

- `index.html`: página inicial.
- `sobre.html`: página institucional.
- `servicos.html`: página de serviços.
- `contato.html`: página de contato com formulário.

Todas as páginas compartilham a mesma identidade visual, o mesmo menu de navegação, o mesmo arquivo CSS e o mesmo arquivo JavaScript.

## 5. Arquitetura e Organização dos Arquivos

O projeto foi organizado de forma simples e compatível com os requisitos da atividade. A separação entre estrutura, aparência e comportamento facilita a manutenção e torna o código mais compreensível.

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

### 5.1 Arquivos HTML

Os arquivos HTML são responsáveis pela estrutura de conteúdo. Cada página possui `DOCTYPE`, `lang="pt-BR"`, metadados individuais, cabeçalho, navegação, conteúdo principal e rodapé.

### 5.2 Arquivo CSS

O arquivo `css/style.css` centraliza a identidade visual e os estilos responsivos. Ele contém variáveis CSS, estilos globais, componentes reutilizáveis, cards, botões, formulário, menu mobile e media queries.

### 5.3 Arquivo JavaScript

O arquivo `js/script.js` concentra as funcionalidades interativas. Ele controla o menu mobile, o botão voltar ao topo, as animações durante a rolagem e a validação do formulário.

### 5.4 Assets

O diretório `assets/img` contém o arquivo `davi-dashboard.svg`, uma ilustração própria criada para o projeto. O uso de SVG local evita dependência de imagens externas e reduz riscos relacionados a direitos autorais.

### 5.5 Página de Visualização Mobile

O arquivo `versao-mobile.html` foi criado para apresentar a versão mobile em formato visual de celular. Essa página não substitui as páginas principais do site, mas funciona como uma tela de demonstração para avaliação. Ela usa uma moldura com aparência de smartphone e um `iframe` com largura de `390px`, forçando a visualização do layout responsivo como ele aparece em dispositivos móveis.

Essa solução foi adicionada porque, ao abrir o site em uma tela grande, o navegador naturalmente exibe o layout desktop. A página `versao-mobile.html` permite validar o comportamento mobile sem depender das ferramentas de desenvolvedor do navegador.

## 6. Páginas Desenvolvidas

### 6.1 Página Inicial - index.html

A página inicial apresenta a marca Davi Automações e resume a proposta do sistema. Ela contém:

- cabeçalho com logotipo textual;
- menu de navegação;
- seção hero com título de impacto;
- botões de chamada para ação;
- cards com soluções principais;
- seção de indicadores fictícios;
- seção de diferenciais;
- chamada para contato;
- rodapé.

Essa página introduz o tema do projeto e direciona o usuário para as páginas de serviços e contato.

### 6.2 Página Sobre - sobre.html

A página Sobre apresenta a identidade institucional fictícia da empresa. Ela inclui:

- descrição institucional;
- história fictícia;
- missão;
- visão;
- valores;
- metodologia de trabalho;
- ilustração de dashboard;
- chamada para conhecer os serviços.

Essa página demonstra uso de conteúdo textual organizado e HTML semântico.

### 6.3 Página Serviços - servicos.html

A página de serviços organiza as soluções em cards. Os serviços apresentados são:

- monitoramento operacional;
- análise de performance;
- dashboards e indicadores;
- análise de dados;
- automação de processos;
- inteligência operacional.

Cada card possui título, descrição e elemento visual simples. A organização usa CSS Grid, o que permite boa adaptação em telas grandes e pequenas.

### 6.4 Página Contato - contato.html

A página de contato possui dados fictícios e formulário validado em JavaScript. Os dados utilizados são:

- e-mail fictício: `contato@daviautomacoes.example`;
- telefone fictício: `55 62 98123-2988`;
- endereço fictício: Rua dos Ipês, 245 - Setor Central, Goianira - GO.

O formulário possui campos de nome, e-mail, telefone, assunto e mensagem.

### 6.5 Página de Visualização Mobile - versao-mobile.html

A página `versao-mobile.html` apresenta uma prévia do website em formato de celular. Ela possui:

- moldura visual de smartphone;
- área interna com largura de `390px`;
- carregamento das páginas por `iframe`;
- botões para alternar entre Início, Sobre, Serviços e Contato;
- adaptação para ocupar a tela inteira quando aberta diretamente em um celular.

O link local da visualização mobile é:

```text
http://localhost:5500/versao-mobile.html
```

## 7. Tecnologias Utilizadas

### 7.1 HTML5

O HTML5 foi utilizado para estruturar as páginas de forma semântica. Foram aplicadas tags como:

- `header`;
- `nav`;
- `main`;
- `section`;
- `article`;
- `aside`;
- `figure`;
- `footer`;
- `form`;
- `label`;
- `input`;
- `select`;
- `textarea`.

Cada página possui apenas um `h1`, mantendo a hierarquia adequada de títulos. Os links internos apontam para páginas existentes, evitando navegação quebrada.

### 7.2 CSS3

O CSS3 foi utilizado para criar a aparência visual e a responsividade do site. O arquivo de estilos inclui:

- variáveis em `:root`;
- Flexbox;
- CSS Grid;
- media queries;
- unidades relativas;
- `clamp()` para escalabilidade;
- estados `hover`;
- estados `focus-visible`;
- adaptação para `prefers-reduced-motion`.

A paleta visual foi atualizada para preto, branco e azul inverno, mantendo aparência limpa e tecnológica.

### 7.3 JavaScript

O JavaScript foi implementado sem bibliotecas externas. As funções foram organizadas com nomes descritivos:

- `setupMobileMenu`;
- `setupBackToTop`;
- `setupScrollReveal`;
- `setupContactForm`;
- `validateContactForm`;
- `validateBrazilianPhone`.

A lógica está concentrada em `js/script.js`, evitando JavaScript inline nos arquivos HTML.

## 8. Responsividade

A responsividade foi planejada para desktop, tablet e smartphone. O layout utiliza CSS Grid e Flexbox para adaptar cards, colunas, seções e formulário.

Em telas menores:

- o menu principal se transforma em menu hamburger;
- os cards passam para uma coluna;
- botões ocupam largura adequada;
- o formulário se ajusta à largura da tela;
- seções ganham espaçamentos menores;
- o conteúdo evita rolagem horizontal.

As principais media queries estão definidas para telas abaixo de 900px e 560px.

Além da responsividade aplicada nas páginas principais, foi criada a página `versao-mobile.html`, que simula uma tela de celular dentro do navegador. Essa página facilita a demonstração acadêmica do layout mobile, pois mostra o site com proporção de smartphone mesmo quando o acesso é feito por computador.

Na visualização mobile, a tela interna usa largura de `390px`, valor compatível com dimensões comuns de smartphones. Com isso, o menu hamburger, os cards em coluna única e o formulário adaptado aparecem imediatamente.

## 9. Menu de Navegação

O menu de navegação está presente em todas as páginas principais. Ele permite acessar:

- Início;
- Sobre;
- Serviços;
- Contato.

No desktop, o menu aparece horizontalmente. No mobile, o botão hamburger controla a abertura e o fechamento do menu. O atributo `aria-expanded` é atualizado dinamicamente para melhorar a acessibilidade.

## 10. Interatividade com JavaScript

### 10.1 Menu Mobile

O menu mobile é controlado por JavaScript. Quando o botão é clicado, o menu recebe uma classe de abertura e o ícone muda visualmente. Ao selecionar um link, o menu fecha automaticamente.

### 10.2 Botão Voltar ao Topo

O botão aparece após o usuário rolar a página. Ao ser clicado, executa rolagem suave até o topo. Esse recurso melhora a experiência em páginas com conteúdo mais longo.

### 10.3 Animação Durante a Rolagem

Cards e seções recebem uma animação discreta ao entrar na área visível da tela. A implementação usa `IntersectionObserver`, recurso moderno e adequado para esse tipo de comportamento.

## 11. Validação do Formulário

O formulário de contato possui validação real em JavaScript. O envio padrão é bloqueado com `event.preventDefault()`, pois não existe backend.

### 11.1 Nome

O campo nome é obrigatório. O valor é tratado com `trim()` para remover espaços desnecessários antes da validação. O sistema exige tamanho mínimo coerente.

### 11.2 E-mail

O campo e-mail é obrigatório e validado com expressão regular simples, verificando estrutura mínima de endereço eletrônico.

### 11.3 Telefone

O campo telefone é opcional, mas quando informado deve seguir um padrão coerente com número brasileiro. A validação aceita:

- DDD + número;
- código nacional `55` + DDD + número.

Exemplos aceitos:

- `55 62 981232988`;
- `55 62981232988`;
- `62 981232988`;
- `(62) 98123-2988`.

Exemplo rejeitado:

- `123`.

### 11.4 Assunto

O assunto é obrigatório. O usuário deve selecionar uma opção válida.

### 11.5 Mensagem

A mensagem é obrigatória e exige quantidade mínima de caracteres, evitando envio de mensagens vazias ou compostas apenas por espaços.

### 11.6 Tratamento de Erros

Quando um campo é inválido:

- uma mensagem aparece próxima ao campo;
- o campo recebe destaque visual;
- `aria-invalid` é atualizado;
- o envio simulado é impedido.

### 11.7 Envio Válido

Quando todos os campos são válidos:

- o envio real é impedido;
- uma mensagem de sucesso é exibida;
- os campos são limpos;
- fica claro que o envio é apenas uma simulação Front-End.

## 12. SEO Básico

Cada página possui metadados específicos, evitando repetição genérica. Foram aplicados:

- `title` único por página;
- `meta description` única por página;
- `meta viewport`;
- Open Graph básico;
- estrutura semântica;
- hierarquia correta de headings;
- links com textos compreensíveis;
- atributo `alt` na imagem.

Essas práticas ajudam na compreensão do conteúdo por navegadores, mecanismos de busca e leitores de tela.

## 13. Acessibilidade

O projeto aplica práticas iniciais de acessibilidade:

- campos de formulário possuem `label`;
- botões têm finalidade clara;
- controles interativos são navegáveis por teclado;
- `aria-label` é usado quando necessário;
- `aria-expanded` informa o estado do menu;
- `aria-invalid` informa campos inválidos;
- mensagens de status usam `aria-live`;
- estados de foco são visíveis;
- animações respeitam `prefers-reduced-motion`.

Além disso, os erros do formulário não dependem apenas de cor, pois também apresentam mensagens textuais.

## 14. Identidade Visual e Design

O design foi construído com foco em clareza e aparência profissional. A paleta utiliza preto, branco e azul inverno, transmitindo tecnologia e sobriedade.

Foram utilizados:

- cards com bordas discretas;
- sombras moderadas;
- botões com estado de hover;
- seções bem separadas;
- tipografia legível;
- espaçamentos consistentes;
- hierarquia visual clara;
- ilustração SVG própria.

A interface evita excesso visual e busca facilitar a leitura em diferentes tamanhos de tela.

## 15. Originalidade e Direitos Autorais

O projeto foi revisado para evitar uso indevido de conteúdo externo. Não foram utilizados:

- textos copiados de empresas reais;
- Lorem Ipsum;
- imagens de bancos externos;
- logotipos de terceiros;
- marcas registradas;
- templates prontos;
- frameworks visuais;
- conteúdo protegido sem licença.

A ilustração `davi-dashboard.svg` foi criada dentro do projeto. Os textos institucionais foram elaborados para o contexto fictício da Davi Automações. O endereço, telefone e e-mail são fictícios.

Essa abordagem atende à exigência de originalidade e reduz riscos relacionados a direitos autorais, marcas e patentes.

## 16. Documentação Produzida

Além do código-fonte, o projeto possui:

- `README.md`: instruções de execução, tecnologias, estrutura e descrição geral;
- `RELATORIO_TECNICO.md`: relatório acadêmico detalhado do projeto;
- `DOCUMENTACAO_SISTEMA_DAVI_AUTOMACOES.doc`: documento legível no Word e no editor, com descrição completa do sistema;
- `davi-automacoes.zip`: pacote compactado para entrega.

## 17. Testes e Verificações Realizadas

Foram executadas verificações no terminal para confirmar:

- existência dos arquivos principais;
- sintaxe válida do JavaScript com `node --check`;
- ausência de referências ao nome antigo do projeto;
- ausência de Lorem Ipsum;
- ausência de frameworks proibidos no código;
- ausência de links internos quebrados;
- presença de titles e meta descriptions;
- existência de apenas um `h1` por página;
- validação do telefone com padrões de Goiás e código nacional;
- presença das referências acadêmicas no README, relatório e documento.
- criação e inclusão da página `versao-mobile.html` para demonstrar a visualização em formato de celular;
- atualização do arquivo `LINK_VERSAO_MOBILE.txt` com o endereço correto da demonstração mobile.

Também foram indicados testes manuais para verificar:

- navegação entre páginas;
- responsividade;
- menu mobile;
- formulário;
- animação no scroll;
- botão voltar ao topo.
- visualização mobile em `http://localhost:5500/versao-mobile.html`.

## 18. Desafios Enfrentados

Um desafio importante foi manter a consistência visual entre quatro páginas sem duplicar CSS. Isso foi resolvido com classes reutilizáveis para containers, seções, cards, botões e layouts.

Outro desafio foi implementar o menu mobile de forma simples e acessível, atualizando `aria-expanded` e garantindo o fechamento ao selecionar links.

A validação do telefone também exigiu ajuste, pois o formato inicial aceitava apenas 10 ou 11 dígitos. A regra foi atualizada para aceitar o padrão com código nacional do Brasil, DDD e número, como `55 62 981232988`.

Também foi necessário criar uma documentação em formato `.doc` legível no editor, pois arquivos `.docx` aparecem como conteúdo compactado quando abertos diretamente como texto.

## 19. Aplicação dos Conceitos da Disciplina

O projeto aplica diretamente os conceitos de Programação Front-End:

- HTML organiza o conteúdo e define a semântica;
- CSS controla aparência, layout e responsividade;
- JavaScript adiciona comportamento interativo;
- SEO básico melhora a descrição das páginas;
- acessibilidade torna o uso mais claro para diferentes perfis de usuário;
- documentação registra escolhas técnicas e facilita a apresentação acadêmica.

Essa integração demonstra a função de cada tecnologia no desenvolvimento de websites modernos.

## 20. Capturas de Tela

[INSERIR CAPTURA DE TELA - PÁGINA INICIAL DESKTOP]

[INSERIR CAPTURA DE TELA - PÁGINA SOBRE]

[INSERIR CAPTURA DE TELA - PÁGINA DE SERVIÇOS]

[INSERIR CAPTURA DE TELA - FORMULÁRIO DE CONTATO]

[INSERIR CAPTURA DE TELA - VISUALIZAÇÃO MOBILE]

[INSERIR CAPTURA DE TELA - VERSÃO MOBILE EM MOLDURA DE CELULAR]

As capturas devem ser adicionadas manualmente caso sejam exigidas pela plataforma acadêmica. O ambiente de terminal utilizado não possui ferramenta gráfica confiável para gerar capturas automaticamente.

## 21. Considerações Finais

O website Davi Automações atende aos requisitos definidos para a atividade acadêmica. O sistema possui quatro páginas interligadas, layout responsivo, menu funcional, formulário validado em JavaScript, efeitos interativos, SEO básico, acessibilidade inicial, documentação e conteúdo original.

O projeto foi desenvolvido com tecnologias fundamentais do Front-End, sem frameworks, reforçando a compreensão prática de HTML5, CSS3 e JavaScript.

## 22. Referências

TOKUMOTO, Ronie Cesar. Programação Front End. Maringá-PR: Unicesumar, 2018.

NOEL, André Abdala. Programação Front End. Florianópolis, SC: Arqué, 2025. 232 p.

SILVA, Maurício Samy. HTML5 - A linguagem de marcação que revolucionou a web. São Paulo: Novatec, 2021.

MDN Web Docs. Front-end web developer.

W3Schools. HTML Tutorial.

W3Schools. CSS Tutorial.
