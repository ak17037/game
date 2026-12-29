// Credits: work by others that is in the game, with its licence.
import { mountNav, $ } from '../ui/ui.js';

mountNav('credits');
const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
$('#app').innerHTML = `
  <div class="page-head"><div><p class="eyebrow">About</p><h1>Credits</h1><p class="lead">Horizon Run's cars, tracks, sounds and music are its own. These people's work is in it as well.</p></div></div>
  <div class="grid cols-2">
    <section class="card"><div class="card-title"><h2>City of Free Roam</h2></div>
      <p>Bins, crates, kiosks, plant tubs and signs are taken from the 3D scene <b>“drone City”</b> (<code>drone City.blend</code>) by <b>John C.</b>, licensed under ${link('https://creativecommons.org/licenses/by/3.0/', 'Creative Commons Attribution 3.0 (CC BY 3.0)')}.</p>
      <p class="mute">Changed: separated into single models, scaled, shop signs painted over, pictures enlarged and joined, light baked in, simpler versions added for the distance.</p>
      <p class="mute">Considered for the skyline and not used in the game: <b>“City – Camera Mapped”</b> (<code>City.blend</code>, ${link('https://www.blendswap.com/blend/68724', 'Blend Swap 68724')}) by <b>John C.</b>, under the same licence.</p>
    </section>
    <section class="card"><div class="card-title"><h2>Scanned materials</h2></div>
      <p>Asphalt, ground, brick, plaster, concrete, roof and paving scans come from ${link('https://ambientcg.com', 'ambientCG')} and are in the public domain (${link('https://creativecommons.org/publicdomain/zero/1.0/', 'CC0 1.0')}).</p>
      <p>Grass, wild flowers and ferns were photographed from scans by ${link('https://polyhaven.com', 'Poly Haven')} (${link('https://creativecommons.org/publicdomain/zero/1.0/', 'CC0')}).</p>
    </section>
    <section class="card"><div class="card-title"><h2>Software</h2></div>
      <p>${link('https://threejs.org', 'three.js')} (MIT), ${link('https://gsap.com', 'GSAP')}, the Draco and Basis Universal decoders (Apache 2.0). Models are made with ${link('https://www.blender.org', 'Blender')}.</p>
    </section>
  </div>`;
