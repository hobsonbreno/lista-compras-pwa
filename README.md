# Lista de Compras (PWA)

Lista de compras de supermercado em português, para usar no celular durante
as compras: itens por categoria com caixa seletora, progresso, quantidade,
unidade/tamanho, preço, produto por peso (kg × R$/kg), código de barras pela
câmera com busca de nome/marca/tamanho/imagem na base pública Open Food
Facts, validade e preço confirmados por você, medidas variadas (unidade, g,
kg, ml, L) com gramatura da embalagem e preço por g/kg calculado e editável,
foto do produto tirada na hora e associada ao item, detalhe do produto ao
tocar nele, lista final do carrinho com subtotal, subtotal sempre visível
somando só os itens pegos e comparação com o valor do caixa. Salva no aparelho
(localStorage) e funciona offline depois de aberto.

## Arquivos

- `index.html` — o app inteiro (HTML + CSS + JS, sem dependências)
- `manifest.webmanifest` — manifesto PWA (instalável)
- `sw.js` — service worker (offline)
- `icon.svg` — ícone

## Subir no Git e deixar online (GitHub Pages)

```bash
git init
git add .
git commit -m "Lista de Compras PWA"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/lista-de-compras.git
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Build and deployment → Deploy from a
branch → main / (root) → Save**. Em alguns minutos o app fica em
`https://SEU-USUARIO.github.io/lista-de-compras/`.

A câmera e a instalação como app exigem HTTPS — o GitHub Pages já serve em
HTTPS. No celular, abra o endereço e use "Adicionar à tela inicial".

## Testar local

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Em `localhost` a câmera também funciona. Abrindo o `index.html` direto do
arquivo (`file://`), a lista funciona, mas câmera e offline (service worker)
não — por isso o ideal é servir por HTTP/HTTPS.

## Observações

- A leitura de código de barras usa a API `BarcodeDetector` (Chrome/Android).
  Onde não houver suporte, dá para digitar o código — a busca é a mesma.
- Nome, marca, tamanho e imagem vêm da base pública Open Food Facts quando o
  produto está cadastrado lá. Preço e validade não vêm do código de barras:
  o app pede para você confirmar/digitar e guarda por item.
- Os dados ficam só no aparelho (localStorage), um aparelho por vez.
