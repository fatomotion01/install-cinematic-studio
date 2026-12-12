# Catálogo completo — Cinematic 3D Studio

Este repositório reúne o instalador, a documentação e um índice organizado das ferramentas pedidas para produzir vídeos 3D cinematográficos.

**Importante:** estar listado aqui significa que o recurso está catalogado com seu link e finalidade. Não significa que todo repositório externo foi copiado, instalado ou testado. Pacotes npm são instalados pelo instalador; projetos GitHub e bibliotecas de assets são fontes externas e devem ser baixados/selecionados conforme necessidade e licença.

## 1. Motor 3D e estrutura principal

| Ferramenta | Link | Para que serve |
|---|---|---|
| Three.js | https://github.com/mrdoob/three.js | Motor 3D principal: cenas, câmeras, geometria, materiais, luzes e renderização. |
| React Three Fiber | https://github.com/pmndrs/react-three-fiber | Criar e organizar cenas Three.js com componentes React. |
| Drei | https://github.com/pmndrs/drei | Helpers prontos para R3F: câmeras, controles, luzes, loaders, ambientes e texto. |
| Postprocessing | https://github.com/pmndrs/postprocessing | Efeitos cinematográficos: bloom, depth of field, vignette e composição. |
| Detect GPU | https://github.com/pmndrs/detect-gpu | Detectar capacidade da GPU e ajustar qualidade gráfica. |

## 2. Câmeras cinematográficas e animação

| Ferramenta | Link | Para que serve |
|---|---|---|
| GSAP | https://github.com/greensock/GSAP | Animação de câmera, objetos e timelines. |
| Camera Controls | https://github.com/yomotsu/camera-controls | Controles suaves de orbit, dolly, truck e enquadramento. |
| Theatre.js | https://github.com/theatre-js/theatre | Editor visual de animação e direção de cenas. |
| Tween.js | https://github.com/tweenjs/tween.js | Interpolação e transições de valores. |
| Maath | https://github.com/pmndrs/maath | Matemática, damping, easing e suavização de movimentos. |

## 3. Partículas, fumaça, fogo e explosões

| Ferramenta | Link | Para que serve |
|---|---|---|
| TSParticles | https://github.com/tsparticles/tsparticles | Partículas e efeitos 2D/overlays; não é um motor VFX 3D completo. |
| Three.quarks | https://github.com/Alchemist0823/three.quarks | Sistema de partículas 3D e efeitos visuais. |
| Three Nebula | https://github.com/creativelifeform/three-nebula | Emissores, partículas e comportamentos para Three.js. |
| Three-VFX | https://github.com/mustache-dev/Three-VFX | Projeto de efeitos visuais para Three.js; verificar estado e compatibilidade antes de integrar. |
| Three.js Particle Fluids | https://github.com/dgreenheck/threejs-particle-fluids | Simulação de fluidos com partículas. |

## 4. Água, oceanos, chuva e ambientes

| Ferramenta | Link | Para que serve |
|---|---|---|
| Three.js Examples | https://github.com/mrdoob/three.js/tree/dev/examples | Exemplos oficiais, incluindo água, céu, reflexos, pós-processamento e loaders. |
| Drei | https://github.com/pmndrs/drei | Componentes de ambiente, Environment, Sky, useTexture e helpers. |
| Postprocessing | https://github.com/pmndrs/postprocessing | Bloom, profundidade de campo e acabamento visual. |
| LYGIA | https://github.com/patriciogonzalezvivo/lygia | Biblioteca modular de funções e shaders GLSL. |
| WebGL Noise | https://github.com/stegu/webgl-noise | Funções de ruído procedural para água, nuvens, fumaça e terreno. |

## 5. Física e destruição

| Ferramenta | Link | Para que serve |
|---|---|---|
| Cannon-es | https://github.com/pmndrs/cannon-es | Física, gravidade e colisões em JavaScript. |
| Rapier | https://github.com/dimforge/rapier | Física 2D/3D de alto desempenho. |
| Ammo.js | https://github.com/kripken/ammo.js | Física baseada no Bullet. |
| Three Mesh BVH | https://github.com/gkjohnson/three-mesh-bvh | Acelerar raycasts, consultas espaciais e colisões. |
| Three BVH CSG | https://github.com/gkjohnson/three-bvh-csg | Operações booleanas: união, subtração e interseção de sólidos. |

## 6. Modelos 3D, personagens e animações

| Biblioteca | Link | Conteúdo |
|---|---|---|
| Quaternius | https://quaternius.com/ | Personagens, animais, cidades, props e ambientes. |
| Kenney | https://kenney.nl/assets | Modelos e assets 2D/3D para jogos e cenas. |
| Poly Haven | https://polyhaven.com/ | Modelos, texturas PBR e HDRIs. |
| ambientCG | https://ambientcg.com/ | Materiais PBR e texturas. |
| Mixamo | https://www.mixamo.com/ | Rigging e animações de personagens. |
| Sketchfab | https://sketchfab.com/ | Modelos 3D de várias categorias. |
| NASA 3D | https://nasa3d.arc.nasa.gov/ | Planetas, satélites, sondas e exploração espacial. |
| Smithsonian 3D | https://3d.si.edu/ | Objetos históricos, culturais e científicos digitalizados. |

**Licenças:** confira a licença de cada modelo, textura, HDRI e animação individualmente, especialmente para uso comercial. Registre a origem e atribuição em `ASSET-LICENSE-REGISTER.csv`.

## 7. Renderização e exportação de vídeos

| Ferramenta | Link | Para que serve |
|---|---|---|
| Playwright | https://github.com/microsoft/playwright | Automatizar navegador e capturar frames de cenas. |
| Remotion | https://github.com/remotion-dev/remotion | Composição e renderização de vídeos com React. |
| FFmpeg | https://ffmpeg.org/ | Montar imagens/frames e áudio em MP4; instalar separadamente no sistema. |
| glTF Transform | https://github.com/donmccurdy/glTF-Transform | Otimizar modelos GLB/GLTF, reduzir tamanho e processar assets. |

Exemplo de montagem de sequência PNG em MP4:
```bash
ffmpeg -framerate 30 -i frames/%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart video.mp4
```

## 8. Repositórios de referência e projetos prontos

| Coleção | Link | Para que serve |
|---|---|---|
| Three.js Project Catalog / exemplos oficiais | https://github.com/mrdoob/three.js/tree/dev/examples | Catálogo de demos oficiais para estudar e adaptar. |
| Awesome Three.js | https://github.com/we-list/awesome-threejs | Coleção de recursos, bibliotecas e projetos Three.js. |
| Awesome 3D Web | https://github.com/ahmettasdemirusa/awesome-3d-web | Recursos para 3D na web, WebGL, WebGPU e ferramentas. |
| Open Source Three.js Projects | https://github.com/topics/threejs | Descobrir projetos Three.js de código aberto; verificar licença e atividade de cada projeto. |
| React Three Examples | https://github.com/pmndrs/react-three-fiber/tree/master | Exemplos e ecossistema React Three Fiber. |

## Como instalar e usar

1. Instale Node.js 20+ e npm.
2. Execute `node install-cinematic-studio.mjs`.
3. Entre em `cinematic-3d-studio`.
4. Rode `npm run dev`.
5. Leia o `GUIA.md` gerado pelo instalador para exemplos de integração.

## O que o instalador faz e o que não faz

- Instala dependências JavaScript declaradas no `package.json` do projeto gerado.
- Gera uma demo inicial Three.js e o guia de uso.
- Não clona automaticamente todos os repositórios listados neste catálogo.
- Não baixa automaticamente bibliotecas de modelos/arquivos 3D; assets devem ser escolhidos e licenciados individualmente.
- Não instala FFmpeg automaticamente.
- A existência de um pacote no projeto não significa que ele esteja integrado a uma cena pronta. Efeitos como fogo, água, fumaça, destruição e fluidos exigem implementação e testes próprios.

## Observação de compatibilidade

Não use todos os motores de física simultaneamente: Cannon-es, Rapier e Ammo.js são alternativas. R3F/Drei pertencem ao fluxo React, enquanto a demo básica pode usar Three.js diretamente. Antes de produção, fixe versões, confira peer dependencies, licenças e manutenção dos projetos.

## 9. Sites para baixar modelos 3D e assets gratuitos

Esta seção reúne sites para encontrar modelos, personagens, animações, materiais, texturas e objetos para compor as cenas. Os links levam às bibliotecas ou páginas de busca. **Gratuito para baixar não significa automaticamente liberado para uso comercial**: confira a licença do item específico e guarde uma cópia/registro dela.

| Site | Link direto | O que encontrar | Atenção à licença |
|---|---|---|---|
| Poly Haven | https://polyhaven.com/models | Modelos realistas, objetos, móveis, plantas e assets para render. | Assets publicados sob CC0; uso comercial permitido e crédito não obrigatório. Veja a [licença oficial](https://polyhaven.com/license). |
| Quaternius | https://quaternius.com/ | Personagens, animais, natureza, construções, veículos e kits low-poly. | Uso comercial permitido conforme a licença do pack; não redistribua os arquivos como uma biblioteca/pack independente. Confira https://quaternius.com/license.html. |
| Kenney | https://kenney.nl/assets | Kits de jogos, objetos, cenários e modelos 3D estilizados. | Assets dos packs indicados como CC0; confira a página do pack e os termos oficiais. |
| KayKit | https://kaylousberg.com/ | Kits low-poly, personagens, ambientes, props e animações. | Muitos packs gratuitos são CC0; confirme a licença do pack escolhido. |
| Sketchfab — modelos baixáveis | https://sketchfab.com/search?features=downloadable&type=models | Grande variedade: arquitetura, veículos, personagens, objetos e scans. | Licença varia por modelo. Evite itens marcados como Non-Commercial ou Editorial para projetos comerciais. Confira atribuição e restrições antes de usar. |
| Poly Pizza | https://poly.pizza/ | Modelos low-poly, objetos e elementos de cenário. | Licença pode variar por modelo; confirme se é CC0 ou CC-BY e dê crédito quando exigido. |
| ambientCG | https://ambientcg.com/ | Materiais PBR, superfícies, texturas e HDRIs; útil para criar materiais realistas. | Assets sob CC0 1.0; confira https://docs.ambientcg.com/license/. |
| Mixamo | https://www.mixamo.com/ | Personagens humanoides, rigging automático e animações como caminhar, correr e gesticular. | Requer conta Adobe; observe os termos de uso da Adobe e as condições para redistribuir personagens/arquivos. |
| NASA 3D Resources | https://nasa3d.arc.nasa.gov/ | Planetas, luas, sondas, satélites, foguetes e modelos científicos/espaciais. | Verifique as orientações de uso de cada recurso; logos, imagens de terceiros e materiais de parceiros podem ter regras próprias. |
| Smithsonian 3D | https://3d.si.edu/ | Artefatos históricos, objetos culturais, espécimes e digitalizações científicas. | Alguns itens são Smithsonian Open Access/CC0; outros podem ter direitos de terceiros. Verifique a indicação de direitos em cada item. |
| OpenGameArt | https://opengameart.org/ | Modelos, texturas, sprites, sons e outros assets para jogos. | Licenças variadas (CC0, CC-BY, CC-BY-SA, GPL e outras); respeite atribuição e obrigações da licença individual. |
| itch.io — assets | https://itch.io/game-assets/free/tag-3d | Packs gratuitos ou pay-what-you-want, incluindo modelos e ambientes 3D. | Cada criador define os termos. Leia a licença e a descrição do pack antes de baixar. |
| CGTrader — modelos gratuitos | https://www.cgtrader.com/free-3d-models | Modelos de objetos, veículos, arquitetura, personagens e produtos. | Confira a licença e as condições de cada página; existem itens gratuitos e pagos. |
| TurboSquid — modelos gratuitos | https://www.turbosquid.com/Search/3D-Models/free | Modelos 3D de várias categorias e formatos. | Confira a licença específica e as restrições de uso/redistribuição do modelo. |
| Fab — conteúdo gratuito | https://www.fab.com/ | Modelos, ambientes, materiais e assets para projetos 3D. | A licença é indicada na página do produto; verifique restrições de engine, redistribuição e uso comercial. |
| BlenderKit | https://www.blenderkit.com/ | Modelos, materiais, HDRIs e assets integrados ao Blender. | Há conteúdo gratuito e pago; confira o tipo de licença e as condições de cada asset. |
| Blend Swap | https://www.blendswap.com/ | Cenas e modelos compartilhados pela comunidade Blender, normalmente em .blend. | Licença varia por envio; confirme atribuição, uso comercial e possibilidade de modificação. |
| 3D Valley | https://3dvalley.com/library | Biblioteca de modelos, texturas, HDRIs, áudio e outros assets. | A biblioteca declara conteúdo CC0, mas confira a origem/licença informada para cada asset e os termos do próprio serviço. |

### Qual site escolher?

- **Modelos realistas para vídeos cinematográficos:** comece por Poly Haven.
- **Personagens, animais e cenários low-poly:** Quaternius, Kenney e KayKit.
- **Personagens animados:** Mixamo para rigging/animações; Quaternius e KayKit para packs de personagens.
- **Modelos muito específicos:** Sketchfab, CGTrader, TurboSquid e Fab; filtre e confira licença individual.
- **Planetas e objetos espaciais:** NASA 3D Resources.
- **Objetos históricos e científicos:** Smithsonian 3D.
- **Texturas e materiais realistas:** ambientCG e Poly Haven.
- **Assets variados para protótipos:** OpenGameArt e itch.io.

### Formatos recomendados para Three.js

| Formato | Uso | Recomendação |
|---|---|---|
| .glb | Modelo 3D, materiais, texturas e animações em um único arquivo binário glTF. | **Preferencial** para carregar no Three.js. |
| .gltf | Formato glTF com arquivos externos (binários e texturas). | Ótimo, mas mantenha juntos todos os arquivos referenciados. |
| .fbx | Personagens rigados e animações; comum em pipelines de 3D. | Pode exigir ajustes de escala, materiais e animação. |
| .obj + .mtl | Geometria e materiais básicos. | Mais limitado; texturas precisam acompanhar os arquivos. |
| .blend | Projeto-fonte do Blender. | Abra no Blender e exporte para .glb/.gltf antes de carregar no navegador. |

### Carregar um modelo GLB no Three.js

Instale/tenha o pacote `three` no projeto e coloque o arquivo, por exemplo, em `public/models/objeto.glb`. Exemplo com o loader oficial:

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

loader.load(
  '/models/objeto.glb',
  (gltf) => {
    const model = gltf.scene;
    model.position.set(0, 0, 0);
    model.scale.set(1, 1, 1);
    scene.add(model);

    // Se o arquivo tiver animações:
    if (gltf.animations.length > 0) {
      const mixer = new THREE.AnimationMixer(model);
      gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
      // Atualize mixer.update(deltaSeconds) no loop de animação.
    }
  },
  (progress) => {
    if (progress.total > 0) {
      console.log(`Carregado: ${(progress.loaded / progress.total * 100).toFixed(1)}%`);
    }
  },
  (error) => console.error('Erro ao carregar o modelo:', error)
);
```

### Controle de licença dos assets

Antes de colocar um arquivo no vídeo ou projeto:
1. Abra a página exata do modelo e leia a licença daquele item.
2. Confirme se permite uso comercial, edição e publicação em vídeo.
3. Veja se exige crédito/atribuição e inclua-o nos créditos quando necessário.
4. Não redistribua o arquivo 3D original como se fosse seu nem venda packs de assets sem permissão.
5. Registre nome, autor, URL, licença e data de download no arquivo `ASSET-LICENSE-REGISTER.csv` criado pelo instalador.

Os sites são fontes externas: o instalador não baixa todos os modelos automaticamente. Escolha somente os arquivos necessários para cada cena.


## 10. Incorporar os repositórios GitHub no próprio projeto

O arquivo `VENDOR-REPOSITORIES.json` contém o manifesto dos repositórios de código identificados nas categorias deste catálogo. O workflow `.github/workflows/vendor-upstreams.yml` permite incorporar as cópias de código-fonte em `vendor/`, sem usar submódulos.

Para iniciar: abra **Actions → Vendor upstream repositories → Run workflow** no GitHub. Ao concluir, consulte `VENDOR-REPORT.md` para identificar quais projetos foram incorporados, quais foram ignorados por não apresentarem aviso/licença reconhecível na raiz e quais falharam.

**Limites:** o processo baixa o estado atual da branch padrão com histórico raso; não inclui todo o histórico Git, submódulos, objetos Git LFS externos ou bibliotecas de assets dos sites listados na seção 9. A presença de um arquivo LICENSE não substitui a análise das permissões e obrigações de cada licença. O instalador existente ainda usa npm para dependências JavaScript; transformar todas as cópias vendorizadas em dependências locais requer integração e testes adicionais.
