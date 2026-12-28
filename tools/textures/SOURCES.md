# Where the scanned surfaces come from

All scans are from [ambientCG.com](https://ambientcg.com) and in the public domain
([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)). Each was downloaded as
`https://ambientcg.com/get?file=<name>-JPG.zip`.

| Scan | Used for | In |
| --- | --- | --- |
| `Asphalt031_2K` | asphalt; repairs among the road marks | `road_a/b`, `decal_a/b` |
| `Grass004_1K` | turf | `ground_a/b`, layer 0 |
| `Ground103_1K` | bare earth, sand | `ground_a/b`, layer 1 |
| `Gravel023_1K` | gravel traps, gravel by the barriers | `ground_a/b`, layer 2 |
| `Concrete034_1K` | paved ground | `ground_a/b`, layer 3 |
| `Plaster001_1K` | rendered walls | `wall_a/b`, layer 0 |
| `Bricks097_1K` | brick walls | `wall_a/b`, layer 1 |
| `Concrete031_1K` | concrete panels | `wall_a/b`, layer 2 |
| `CorrugatedSteel005_1K` | sheds, roller doors | `wall_a/b`, layer 3 |
| `Planks021_1K` | timber walls, fences | `wall_a/b`, layer 4 |
| `RoofingTiles006_1K` | tiled roofs | `wall_a/b`, layer 5 |
| `RoofingTiles003_1K` | slate roofs | `wall_a/b`, layer 6 |
| `PavingStones070_1K` | paving | `wall_a/b`, layer 7 |
| `AsphaltDamage001_1K` | worn-off top layer | `decal_a/b` |

Downloaded and not used: `Gravel022_1K`, `ManholeCover010_1K`.

Oil stains, sealed cracks and the rooms behind windows (`rooms_a`) are drawn by `pack.py`.

## Making the files again

```
python tools/textures/pack.py <folder of unpacked scans> <temporary folder>
node tools/textures/encode.mjs <temporary folder> <path of the Godot 4.7 console program>
```

One folder per scan, named like the download. `pack.py` needs NumPy and Pillow. Godot is only
used for the Basis Universal encoder it contains.
