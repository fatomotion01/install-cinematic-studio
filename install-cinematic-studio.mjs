#!/usr/bin/env node
// Cinematic 3D Studio installer. Requires Node.js 20+ and npm.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const target = path.resolve('cinematic-3d-studio');
if (fs.existsSync(target) && fs.readdirSync(target).length) {
  console.error('A pasta cinematic-3d-studio já existe e não está vazia.');
  process.exit(1);
}
fs.mkdirSync(target, { recursive: true });
const put = (name, value) => {
  const file = path.join(target, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, value, 'utf8');
};
const pkg = {
  name: 'cinematic-3d-studio', version: '1.0.0', private: true, type: 'module',
  scripts: { dev: 'vite --host 0.0.0.0', build: 'vite build', preview: 'vite preview', 'browser:install': 'playwright install chromium' },
  dependencies: {
    three: 'latest', gsap: 'latest', 'camera-controls': 'latest', '@tweenjs/tween.js': 'latest',
    postprocessing: 'latest', '@react-three/fiber': 'latest', '@react-three/drei': 'latest',
    '@react-three/postprocessing': 'latest', 'detect-gpu': 'latest',
    '@theatre/core': 'latest', '@theatre/studio': 'latest', maath: 'latest',
    'three.quarks': 'latest', 'three-nebula': 'latest', tsparticles: 'latest',
    'cannon-es': 'latest', '@dimforge/rapier3d-compat': 'latest', 'ammojs-typed': 'latest',
    'three-mesh-bvh': 'latest', 'three-bvh-csg': 'latest',
    '@gltf-transform/core': 'latest', '@gltf-transform/functions': 'latest',
    '@gltf-transform/extensions': 'latest', 'troika-three-text': 'latest',
    d3: 'latest', howler: 'latest', tone: 'latest', 'maplibre-gl': 'latest', '@turf/turf': 'latest'
  },
  devDependencies: { vite: 'latest', playwright: 'latest', typescript: 'latest', remotion: 'latest', '@remotion/cli': 'latest' }
};
put('package.json', JSON.stringify(pkg, null, 2));
put('.gitignore', 'node_modules/\ndist/\nrenders/\n.env\n');
put('index.html', '<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cinematic 3D Studio</title></head><body><div id="app"></div><script type="module" src="/src/main.js"></script></body></html>');
put('vite.config.js', "import { defineConfig } from 'vite';\nexport default defineConfig({ server: { host: '0.0.0.0' } });");
put('src/main.js', "import './style.css';\nimport * as THREE from 'three';\nimport { gsap } from 'gsap';\nconst canvas=document.querySelector('#stage');\nconst renderer=new THREE.WebGLRenderer({canvas,antialias:true});\nrenderer.setSize(innerWidth,innerHeight);\nrenderer.setPixelRatio(Math.min(devicePixelRatio,2));\nconst scene=new THREE.Scene();scene.background=new THREE.Color('#8eafb7');\nconst camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,500);camera.position.set(0,5,15);\nscene.add(new THREE.HemisphereLight(0xffffff,0x334433,2));\nconst sun=new THREE.DirectionalLight(0xffedcc,3);sun.position.set(-5,12,8);scene.add(sun);\nconst floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x345c42}));floor.rotation.x=-Math.PI/2;scene.add(floor);\nfor(let i=0;i<80;i++){const x=(Math.random()<.5?-1:1)*(4+Math.random()*18),z=-40+Math.random()*80,h=3+Math.random()*5;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.15,.28,h,7),new THREE.MeshStandardMaterial({color:0x60432e}));trunk.position.set(x,h/2,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(1.3,h*.55,7),new THREE.MeshStandardMaterial({color:0x214c35}));crown.position.set(x,h*.85,z);scene.add(crown);}\ngsap.to(camera.position,{x:1,y:4,z:-15,duration:18,ease:'sine.inOut',repeat:-1,yoyo:true});\naddEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();});renderer.setAnimationLoop(()=>renderer.render(scene,camera));");
put('src/style.css', 'body{margin:0;background:#0b1118;color:#eef5f7;font:16px system-ui}canvas{display:block;width:100vw;height:100vh}');
put('GUIA.md', [
'# Guia do Cinematic 3D Studio', '',
'## Executar', '1. Instale Node.js 20+.', '2. Rode o instalador.', '3. Entre na pasta cinematic-3d-studio.', '4. Execute npm run dev.', '5. Use npm run build para gerar a versão de produção.', '',
'## Bibliotecas e como usar', '',
'- Three.js: motor 3D. Importe three; crie Scene, Camera, Renderer, Mesh, luzes e materiais.',
'- React Three Fiber: integração Three.js/React; use Canvas e componentes JSX.',
'- Drei: helpers R3F, como controles, Environment, loaders e texto; use dentro de R3F.',
'- Postprocessing: bloom, profundidade de campo e vignette; configure composer e passes.',
'- Detect GPU: detecta capacidade gráfica; adapte resolução, sombras e partículas.',
'- GSAP: animação de câmera/objetos; gsap.to(camera.position, {z:-20, duration:5}).',
'- Camera Controls: orbit, dolly e truck suaves; atualize o controle a cada frame.',
'- Theatre.js: timeline visual; crie projeto/sheet com @theatre/core e use @theatre/studio para editar.',
'- Tween.js: interpolação; atualize tweens no loop de renderização.',
'- Maath: easing e damping; suavize posições, rotações e parâmetros.',
'- TSParticles: partículas 2D/overlays; inicialize em elemento HTML.',
'- Three.quarks: partículas 3D; configure emissores e atualize no loop.',
'- Three Nebula: emissores/behaviours de partículas; conecte ao loop.',
'- Cannon-es: física JS; crie World/Body/Shape e sincronize com meshes.',
'- Rapier: física 3D WASM; crie World/RigidBody/Collider e execute step.',
'- Ammo.js: física Bullet; inicialize o módulo e gerencie corpos/colisões.',
'- Three Mesh BVH: acelera raycasts; gere bounds tree para geometrias.',
'- Three BVH CSG: operações booleanas em sólidos; use geometrias compatíveis.',
'- glTF Transform: otimiza GLB/GLTF; aplique compressão e deduplicação.',
'- Troika Three Text: texto 3D; configure Text e chame sync().',
'- D3: gráficos 2D/HUD; gere SVG/Canvas e componha sobre a cena.',
'- Howler: efeitos sonoros; crie Howl e controle volume/loop.',
'- Tone.js: síntese e sincronização musical; use Transport/instrumentos.',
'- MapLibre GL: mapas; configure estilo/tiles e componha como textura/overlay.',
'- Turf: cálculos geográficos; distâncias, buffers, áreas e trajetórias.',
'- Playwright: Chromium automatizado; capture frames em timestamps controlados.',
'- Remotion: composição de vídeo React; crie compositions e renderize pela CLI.',
'- FFmpeg: montar frames em MP4; instale no sistema e use -framerate 30 -i frames/%05d.png -c:v libx264 output.mp4.',
'',
'## Assets externos (não são pacotes npm; baixar item a item e conferir licença)',
'- Quaternius: https://quaternius.com/ — personagens, props e ambientes.',
'- Kenney: https://kenney.nl/assets — assets 3D e prototipagem.',
'- Poly Haven: https://polyhaven.com/ — modelos, HDRIs e texturas CC0.',
'- ambientCG: https://ambientcg.com/ — materiais PBR.',
'- Mixamo: https://www.mixamo.com/ — rigging/animações.',
'- Sketchfab: https://sketchfab.com/ — modelos; licença varia por modelo.',
'- NASA 3D: https://nasa3d.arc.nasa.gov/ — modelos espaciais; verificar termos.',
'- Smithsonian 3D: https://3d.si.edu/ — digitalizações; verificar direitos por item.',
'',
'## Referências',
'- Three.js Examples: https://github.com/mrdoob/three.js/tree/dev/examples',
'- Awesome Three.js: https://github.com/NzJulien/awesome-threejs',
'- Awesome 3D Web: https://github.com/ahmettasdemirusa/awesome-3d-web',
'- LYGIA: https://github.com/patriciogonzalezvivo/lygia',
'- WebGL Noise: https://github.com/stegu/webgl-noise',
'',
'## Notas',
'- R3F/Drei são para React; a demo usa Three.js diretamente.',
'- Rapier, Cannon-es e Ammo.js são alternativas de física, não precisam rodar juntas.',
'- TSParticles é principalmente 2D; para VFX 3D prefira Quarks/shaders.',
'- FFmpeg é externo e não é instalado pelo npm.',
'- O instalador instala pacotes npm; não baixa em massa bibliotecas de modelos.',
'- Versões latest podem mudar; valide e fixe versões para builds reproduzíveis.'
].join('\n'));
put('README.md', '# Cinematic 3D Studio\n\nInstalador único para gerar um projeto inicial Three.js e instalar pacotes npm. Consulte GUIA.md, criado pelo instalador, para finalidade e uso das bibliotecas.\n\nRequisitos: Node.js 20+ e internet.\n\nExecute: node install-cinematic-studio.mjs\n\nDepois: cd cinematic-3d-studio && npm run dev\n\nNota: assets externos devem ser baixados individualmente e licenciados; FFmpeg é instalado separadamente.');
put('ASSET-LICENSE-REGISTER.csv', 'asset,source,url,license,commercial_use,attribution,notes\n');

function run(cmd,args){const r=spawnSync(cmd,args,{cwd:target,stdio:'inherit',shell:process.platform==='win32'});if(r.status!==0)throw new Error(cmd+' failed: '+r.status);}
console.log('Projeto criado em '+target+'. Instalando dependências...');
try { run('npm',['install']); run('npx',['playwright','install','chromium']); console.log('Concluído. Rode: cd cinematic-3d-studio && npm run dev'); }
catch(e){console.error('Arquivos criados, mas a instalação falhou: '+e.message);console.error('Tente npm install e npx playwright install chromium manualmente.');process.exitCode=1;}
