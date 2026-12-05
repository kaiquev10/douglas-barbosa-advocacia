# Política de Segurança

Este repositório mantém o site institucional da **Douglas Barbosa Sociedade Individual de Advocacia**.

## Versões suportadas

Apenas a versão publicada em produção a partir da branch `main` recebe correções de segurança.

| Versão | Suporte |
| ------ | ------- |
| `main` (produção) | ✅ |
| Demais branches / previews | ❌ (ambiente de teste) |

## Como reportar uma vulnerabilidade

**Não abra uma issue pública para vulnerabilidades.**

Envie um e-mail para **douglas.barbosa@advdf.com.br** com:

- Descrição da vulnerabilidade e impacto potencial;
- Passos para reproduzir (se aplicável);
- URL ou componente afetado;
- Sugestão de correção, se houver.

O canal também está publicado em [`/.well-known/security.txt`](.well-known/security.txt), conforme a RFC 9116.

## Escopo

- Site estático (HTML, CSS e JavaScript) e seus cabeçalhos HTTP;
- Configuração de hospedagem (`vercel.json`) e política de segurança de conteúdo (CSP);
- Exposição indevida de dados pessoais (LGPD).

## Fora de escopo

- Engenharia social e ataques físicos;
- Serviços de terceiros (GitHub, Vercel, Google Fonts, WhatsApp);
- Relatos automatizados sem impacto comprovável.

## Compromisso

O recebimento será confirmado em até **5 dias úteis**. Pedimos que a divulgação pública seja feita apenas após a correção e em coordenação com o responsável.
