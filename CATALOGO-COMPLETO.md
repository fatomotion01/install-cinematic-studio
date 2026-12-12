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
