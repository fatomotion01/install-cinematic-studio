# Cinematic 3D Studio

Instalador único para gerar um projeto inicial Three.js e instalar os pacotes npm.

## Requisitos
- Node.js 20 ou superior
- npm
- Internet

## Instalar

```bash
node install-cinematic-studio.mjs
```

Depois:

```bash
cd cinematic-3d-studio
npm run dev
```

O instalador cria uma demo Three.js, um package.json e o arquivo GUIA.md com a finalidade e o modo de uso das bibliotecas.

**Importante:** o instalador instala pacotes npm. Não baixa em massa modelos de Quaternius, Poly Haven, Sketchfab, NASA ou Smithsonian. Esses assets devem ser selecionados individualmente e suas licenças verificadas. FFmpeg também precisa ser instalado separadamente. Rapier, Cannon-es e Ammo.js são alternativas de física; não precisam ser usadas simultaneamente.


## Catálogo completo de ferramentas

O catálogo das oito categorias solicitadas — motor 3D, câmeras/animação, VFX, ambientes/água, física, modelos, renderização e projetos de referência — está em [CATALOGO-COMPLETO.md](CATALOGO-COMPLETO.md). Também há uma versão estruturada em [resources.json](resources.json).

Esses arquivos catalogam os projetos e apontam para suas fontes oficiais. O instalador instala os pacotes npm suportados; não clona automaticamente cada repositório externo nem baixa assets de terceiros.


## Incorporar os repositórios-fonte ao próprio GitHub

O manifesto `VENDOR-REPOSITORIES.json` lista os repositórios GitHub das oito categorias. Para copiar o código-fonte para dentro deste repositório:

1. Abra a aba **Actions** deste repositório.
2. Selecione **Vendor upstream repositories**.
3. Clique em **Run workflow**.
4. Aguarde o workflow terminar e confira `VENDOR-REPORT.md`.

O workflow importa cada upstream em `vendor/<nome>/`, preserva os arquivos de licença e avisos e registra falhas/itens ignorados. Repositórios sem um arquivo de licença/aviso reconhecido na raiz são ignorados por segurança; não se deve redistribuir código sem confirmar os direitos. A importação é rasa (estado atual da branch padrão), não inclui todo o histórico Git, submódulos, objetos LFS externos ou assets hospedados fora do Git.

**Importante:** os arquivos-fonte ainda precisam ser incorporados executando o workflow acima. A criação do manifesto e do workflow, por si só, não significa que as bibliotecas já estejam copiadas. O instalador atual ainda instala dependências JavaScript via npm; migrar cada pacote para uso local em `vendor/` exige adaptar e testar individualmente o build e as dependências transitivas.
