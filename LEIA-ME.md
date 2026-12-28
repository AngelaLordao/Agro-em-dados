# O que fazer com estes 10 arquivos

São as 7 páginas do site com as etiquetas que faltavam (título de
compartilhamento, descrição, favicon, imagem de prévia), mais 3 arquivos de
imagem. **O conteúdo das páginas não mudou** — só o cabeçalho de cada uma.

## Passo a passo

1. Abra o repositório: https://github.com/AngelaLordao/Agro-em-dados
2. Na lista de arquivos, clique no botão **Add file** (canto superior direito).
3. Escolha **Upload files**.
4. Arraste **todos os 10 arquivos desta pasta** para a área de upload.
   Os nomes são iguais aos que já existem, então o GitHub vai dizer que vai
   **substituir** — é isso mesmo, é o que queremos.
5. Role até o fim e clique no botão verde **Commit changes**.
6. Espere cerca de 1 minuto. O site se atualiza sozinho.

## Como saber que deu certo

- Abra https://angelalordao.github.io/Agro-em-dados/
  A aba do navegador deve mostrar o **contorno do Brasil verde** ao lado do título.
- Mande o link no WhatsApp para você mesma: deve aparecer a **carta verde com o
  mapa do Brasil** e o texto "A agropecuária brasileira em dados do IBGE".
- Abra https://angelalordao.github.io/Agro-em-dados/robots.txt
  Deve aparecer um texto curto começando com `User-agent: *`.

## O que já está no ar (não precisa fazer nada)

- `robots.txt` e `sitemap.xml` — eu já publiquei.
- `atualizar.py` corrigido — eu já publiquei. O robô das 10h17 não vai mais
  encher o log de avisos.

## Os arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | capa do site |
| `agro.html` | painel Agro em Números |
| `publicacoes.html` | informativo por estado |
| `municipio.html` | escolher município |
| `informativo.html` | informativo do município |
| `fontes.html` | de onde vêm os números |
| `capa.html` | redirecionamento da capa |
| `favicon.svg` | o ícone da aba (contorno do Brasil) |
| `favicon-180.png` | o mesmo ícone para celular |
| `compartilhar.png` | a imagem que aparece ao compartilhar o link |

Se algo der errado, nada se perde: o GitHub guarda todo o histórico e dá para
voltar em **History → o commit anterior → Revert**.
