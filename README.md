# Achadinhos e Ofertas

Site de achadinhos com ofertas da Shopee, Mercado Livre, Amazon, AliExpress e
Magalu — cada card leva ao link de afiliado do dono. Feito em Astro, site 100%
estático, pronto para GitHub + Cloudflare Pages (grátis, sem hospedagem paga).

> Este site NÃO tem relação com nenhuma loja: é só a vitrine de ofertas com
> links de afiliado. Não há nome, logo, telefone ou WhatsApp de loja aqui —
> só o convite para o grupo de ofertas no WhatsApp.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/
```

## Publicar

1. Criar um repositório no GitHub (gratuito) e enviar este projeto:
   ```bash
   git init
   git add .
   git commit -m "Achadinhos e Ofertas"
   git branch -M main
   git remote add origin https://github.com/Giltech45/achadinhos-ofertas.git
   git push -u origin main
   ```
2. Na Cloudflare (conta gratuita): **Workers & Pages → Create → Pages →
   Connect to Git** → escolher o repositório.
3. **Framework preset: Astro**. Build command: `npm run build`.
   Output directory: `dist`. Clicar em **Deploy**.
4. O site vai ao ar em menos de 1 minuto num endereço grátis
   `achadinhos-ofertas.pages.dev`. Cada `git push` atualiza o site
   automaticamente.

## Atualizar os achadinhos (novos produtos / preços)

Os produtos vêm das ofertas que o dono já postou (reposts do monitor do
programa de ofertas + itens enviados do painel):

```bash
python3 ~/workspace/achadinhos/scripts/extract-products.py  # resolve links, busca nome e foto oficiais
npm run build
git add -A && git commit -m "Atualiza achadinhos" && git push
```

A Cloudflare faz o deploy sozinho depois do `push` — não precisa tocar em
nada no painel.

## Regras do site

- Só entram ofertas REAIS já postadas, com o link de afiliado do dono
  exatamente como registrado (nunca tirar nem acrescentar nada).
- A foto é sempre a oficial do produto (og:image da página da loja); sem
  foto com marca d'água e sem foto de outro produto.
- Nunca escrever "à pronta-entrega" nem "sob encomenda": o botão do card é
  o link de afiliado, não WhatsApp.
- A Amazon começa vazia ("Em breve") — o programa não tem ofertas da Amazon;
  só entram produtos reais quando houver.
