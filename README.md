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
