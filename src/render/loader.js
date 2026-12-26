// One GLTF loader (with the Draco decoder) for every model in the game.
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// next to dist/, wherever the site is mounted
const script = document.currentScript?.src || [...document.scripts].map((x) => x.src).find((x) => /\/dist\/[^/]+\.js/.test(x)) || location.href;
export const assetBase = () => new URL('../assets/', script.replace(/\/dist\/[^/]*$/, '/dist/x')).href;
let loader = null;
export function modelLoader() {
  if (loader) return loader;
  const draco = new DRACOLoader();
  draco.setDecoderPath(`${assetBase()}draco/`);
  draco.setDecoderConfig({ type: 'wasm' });
  loader = new GLTFLoader();
  loader.setDRACOLoader(draco);
  return loader;
}
