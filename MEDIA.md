# Portfolio media

Keep computational biology exports in [media/computational/](media/computational/). Filenames are case-sensitive. The pages show complete sections with or without the optional media.

## Optional additions

| File | Location | Format |
| --- | --- | --- |
| `hub-01.mp4` | Computational Biology panel, first clip | Silent 6-second loop |
| `hub-02.mp4` | Second clip | Silent 6-second loop |
| `hub-03.mp4` | Third clip | Silent 6-second loop |
| `renalase.mp4` | Below the three renalase measurements | Blender view of PDB 3QJ4 |
| `layer-comparison.png` | Below the structure clip | Pooled average precision across four inputs |
| `precision-recall.mp4` | Below the chart | Precision and recall across the pooled ranking |

Use H.264 MP4. Keep hub subjects in the centre of a square frame, about 1080 × 1080, because the panels crop differently on hover and on phones. Use 1920 × 1080 for project videos. Export the comparison chart at 1600 pixels wide or larger. Update captions and alternative text in computational.html if the subject changes.

The right panel cycles through whichever hub clips are present. Its fallback shows the first 90 residues of human renalase ([UniProt Q5VYX0](https://www.uniprot.org/uniprotkb/Q5VYX0/entry)), highlighting positions 35, 39 and 71. The structural panel uses the five existing video files in the repository root.

## Adding still images

Place each new `<img>` directly inside a `<figure>` in `computational.html`, with descriptive alt text and a caption. The page automatically opens these images in the Structural Biology viewer. The slot for `layer-comparison.png` is already wired up. Keep the figure free of direct links to image files so a click stays on the project page.

When previewing, open a figure, zoom, then click beside it or press Escape. Check that the same project and selected view are still visible.

## Current images

| File | Source |
| --- | --- |
| `3QJ4_B_Lys35_FAD401_min-distance_v01.png` | ChimeraX, [3QJ4](https://www.rcsb.org/structure/3QJ4) chain B, Lys35 N to FAD N3A |
| `3QJ4_B_Ser39_FAD401_min-distance_v01.png` | ChimeraX, Ser39 C to FAD O3B |
| `3QJ4_B_Lys71_FAD401_min-distance_v01.png` | ChimeraX, Lys71 N to FAD O2 |
| `explorer-structure.png` | [Contact Explorer](https://github.com/leontrajkovski/protein-ligand-contact-explorer) · structure.png |
| `explorer-contacts.png` | Contact Explorer · contacts.png |

## Preview and publish

Open index.html locally. After adding files, refresh the page and check the crop and captions. The local version tries optional filenames directly, so a browser may report missing files for unused slots. On GitHub Pages, Jekyll generates the list in files.txt to skip those requests. Commit and push the new media when ready. The “Work in progress” text can be removed from index.html independently of the videos.
