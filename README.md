# Douglas Barbosa — Advocacia e Consultoria

Landing page institucional e sistema de pré-triagem jurídica desenvolvido para **Douglas Barbosa Sociedade Individual de Advocacia** (OAB/DF 74.097 | OAB/GO 80.590).

Projeto desenvolvido como entrega real para cliente e estudo de caso de engenharia front-end, arquitetura segura e conformidade normativa no curso de **Análise e Desenvolvimento de Sistemas (ADS)**.

## Visão Geral e Problema Resolvido

Escritórios de advocacia especializados precisam comunicar autoridade técnica de forma objetiva e direcionar clientes potenciais sem gerar passivos desnecessários de armazenamento de dados pessoais.

A solução entrega:
- **Posicionamento estratégico:** hierarquia visual destacando Direito Empresarial, Societário, Tributário e Planejamento Sucessório, além de atuação complementar em Cível e Família.
- **Pré-triagem orientada no navegador:** qualificação inicial do perfil (Pessoa Jurídica ou Pessoa Física), área de interesse e modalidade de atendimento (presencial em Taguatinga/DF ou videoconferência) com geração automática de mensagem estruturada para o WhatsApp oficial.
- **Conformidade com o Provimento nº 205/2021 da OAB:** linguagem sobria, informativa e sem mercantilização.

## Arquitetura e Segurança (Security by Design)

Mesmo tratando-se de uma aplicação estática, o projeto implementa múltiplas camadas de proteção configuradas para hospedagem na **Vercel**:

- **Zero Persistência de Dados Sensíveis (LGPD):** o formulário não grava informações em banco de dados, cookies ou `localStorage`; os dados são sanitizados localmente e enviados diretamente via link oficial `https://wa.me/`.
- **Content Security Policy (CSP):** bloqueio de scripts inline não autorizados, restrição de origens de fontes/estilos e `frame-ancestors 'none'` contra *clickjacking*.
- **Cabeçalhos HTTP de Segurança (`vercel.json`):** `Strict-Transport-Security` (HSTS), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy`.
- **Prevenção contra XSS e Open Redirect:** manipulação exclusiva via `textContent`, validação contra *allowlists* nos campos de seleção, sanitização de caracteres de controle, `encodeURIComponent()` e URL de destino fixa hardcoded.
- **Proteção de Navegação Externa:** uso sistemático de `rel="noopener noreferrer"` em links externos (`target="_blank"`).
- **RFC 9116 (`/.well-known/security.txt`):** canal padronizado para divulgação responsável de vulnerabilidades.

## Estrutura de Arquivos

```text
douglas-barbosa-advocacia/
├── index.html
├── vercel.json
├── .gitignore
├── README.md
├── .well-known/
│   └── security.txt
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── main.js
    └── img/
        └── logo-douglas-barbosa.svg
```

## Tecnologias Utilizadas

- **HTML5 Semântico** (acessibilidade com *skip link*, atributos ARIA e SEO local)
- **CSS3 Moderno** (variáveis CSS, Grid, Flexbox e design responsivo *mobile-first*)
- **JavaScript Vanilla (ES6+)** com `"use strict"` e zero dependências externas
- **SVG Vetorial** para identidade visual leve e nítida
- **Vercel** para deploy contínuo e entrega dos cabeçalhos HTTP de segurança

## Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/douglas-barbosa-advocacia.git
   cd douglas-barbosa-advocacia
   ```
2. Abra `index.html` diretamente no navegador ou utilize um servidor local (ex.: extensão *Live Server* no VS Code ou `npx serve .`).
