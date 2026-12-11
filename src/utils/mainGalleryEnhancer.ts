import * as THREE from 'three';

export type MainGalleryAssetCategory =
  | 'painting'
  | 'relief'
  | 'information-board'
  | 'exhibit-manuscript';

export interface MainGalleryTextureTarget {
  meshName: string;
  category: MainGalleryAssetCategory;
  texturePath: string;
  roughness: number;
  metalness: number;
  envMapIntensity: number;
  bumpScale?: number;
}

export interface InfoBoardMaterialHandle {
  meshName: string;
  material: THREE.MeshStandardMaterial;
  worldPos: THREE.Vector3;
}

/**
 * Explicit 1-to-1 mapping from existing `mod_main_gallery` mesh names in
 * `complete_museum.glb` to authentic historical paintings, stone reliefs,
 * bilingual English+Tamil museum information boards, and the upgraded
 * illuminated manuscript folio on `exhibit_E10_obj0`.
 *
 * All other museum galleries remain completely untouched.
 */
export const MAIN_GALLERY_TEXTURE_TARGETS: MainGalleryTextureTarget[] = [
  // 10 Authentic Paintings (preserving existing wall frames & proportions)
  {
    meshName: 'wallart_01_west_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_01_navaneeta_krishna.jpg',
    roughness: 0.78,
    metalness: 0.02,
    envMapIntensity: 0.25,
  },
  {
    meshName: 'wallart_02_west_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_02_venugopala_tanjore.jpg',
    roughness: 0.68,
    metalness: 0.03,
    envMapIntensity: 0.3,
  },
  {
    meshName: 'wallart_03_west_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_03_rani_lakshmi_bayi.jpg',
    roughness: 0.76,
    metalness: 0.02,
    envMapIntensity: 0.25,
  },
  {
    meshName: 'wallart_04_west_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_04_portrait_lady_ravi_varma.jpg',
    roughness: 0.76,
    metalness: 0.02,
    envMapIntensity: 0.25,
  },
  {
    meshName: 'wallart_05_east_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_05_sairandhri_ravi_varma.jpg',
    roughness: 0.76,
    metalness: 0.02,
    envMapIntensity: 0.25,
  },
  {
    meshName: 'wallart_06_east_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_06_brahma_pahari.jpg',
    roughness: 0.82,
    metalness: 0.01,
    envMapIntensity: 0.2,
  },
  {
    meshName: 'wallart_07_north_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_07_saraswati_ravi_varma.jpg',
    roughness: 0.76,
    metalness: 0.02,
    envMapIntensity: 0.25,
  },
  {
    meshName: 'wallart_08_north_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_08_woman_fruit_ravi_varma.jpg',
    roughness: 0.76,
    metalness: 0.02,
    envMapIntensity: 0.25,
  },
  {
    meshName: 'wallart_09_south_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_09_gajalakshmi_tanjore.jpg',
    roughness: 0.7,
    metalness: 0.03,
    envMapIntensity: 0.3,
  },
  {
    meshName: 'wallart_10_south_canvas',
    category: 'painting',
    texturePath: '/assets/museum/main-gallery/paintings/wallart_10_lady_doves_pahari.jpg',
    roughness: 0.82,
    metalness: 0.01,
    envMapIntensity: 0.2,
  },

  // 2 Amaravati Stone Relief Panels
  {
    meshName: 'relief_east_01',
    category: 'relief',
    texturePath: '/assets/museum/main-gallery/reliefs/relief_east_01_amaravati_chennai.jpg',
    roughness: 0.9,
    metalness: 0.0,
    envMapIntensity: 0.32,
    bumpScale: 0.035,
  },
  {
    meshName: 'relief_east_02',
    category: 'relief',
    texturePath: '/assets/museum/main-gallery/reliefs/relief_east_02_amaravati_drum_slab.jpg',
    roughness: 0.9,
    metalness: 0.0,
    envMapIntensity: 0.32,
    bumpScale: 0.035,
  },

  // 12 Bilingual English + Tamil Museum Information Boards
  ...Array.from({ length: 12 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      meshName: `infoboard_${num}_label`,
      category: 'information-board' as const,
      texturePath: `/assets/museum/main-gallery/labels/infoboard_${num}.jpg`,
      roughness: 0.85,
      metalness: 0.0,
      envMapIntensity: 0.2,
    };
  }),

  // Open Illuminated Manuscript Folio in Showcase E10 (E10_obj0)
  {
    meshName: 'exhibit_E10_obj0',
    category: 'exhibit-manuscript',
    texturePath: '/assets/museum/main-gallery/exhibits/exhibit_e10_manuscript_folio.jpg',
    roughness: 0.86,
    metalness: 0.0,
    envMapIntensity: 0.25,
  },
];

export interface MainGalleryEnhancementResult {
  appliedCount: number;
  failedCount: number;
  infoBoards: InfoBoardMaterialHandle[];
  cleanup: () => void;
}

/**
 * Applies Main Gallery visual texture upgrades, replaces the original simplified
 * `exhibit_E01_obj0` visibility cleanly at runtime (while preserving GLB geometry),
 * calibrates museum material response, and exposes information-board handles for
 * proximity-assisted legibility.
 */
export function enhanceMainGallery(
  rootScene: THREE.Object3D,
  maxAnisotropy: number
): MainGalleryEnhancementResult {
  const mainGalleryNode = rootScene.getObjectByName('mod_main_gallery');
  if (!mainGalleryNode) {
    console.warn('[MainGalleryEnhancer] mod_main_gallery node not found in GLTF scene.');
    return { appliedCount: 0, failedCount: 0, infoBoards: [], cleanup: () => {} };
  }

  mainGalleryNode.updateMatrixWorld(true);

  const targetsByName = new Map<string, MainGalleryTextureTarget>(
    MAIN_GALLERY_TEXTURE_TARGETS.map((t) => [t.meshName, t])
  );

  const loader = new THREE.TextureLoader();
  const createdTextures: THREE.Texture[] = [];
  const clonedMaterials: THREE.Material[] = [];
  const originalMaterials: Array<{
    mesh: THREE.Mesh;
    material: THREE.Material | THREE.Material[];
  }> = [];
  const hiddenOriginals: Array<{ obj: THREE.Object3D; wasVisible: boolean }> = [];
  const infoBoards: InfoBoardMaterialHandle[] = [];

  let appliedCount = 0;
  let failedCount = 0;
  let disposed = false;

  const anisotropy = Math.max(1, Math.min(16, maxAnisotropy || 8));
  const box = new THREE.Box3();
  const center = new THREE.Vector3();

  mainGalleryNode.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;

    // Tag all Main Gallery paintings, reliefs, labels, and exhibits for future AI/RAG lookup
    if (
      /^(exhibit_E\d+_obj\d+|wallart_\d+_\w+_canvas|relief_east_\d+|infoboard_\d+_label)$/.test(
        obj.name
      )
    ) {
      obj.userData.galleryId = 'main-gallery';
      obj.userData.museumArtifactId = obj.name;
    }

    // Preserve original simplified E01 placeholder in GLB but hide at runtime so
    // `MainGalleryNataraja` (Cleveland Museum 1930.331) renders in its place cleanly.
    if (obj.name === 'exhibit_E01_obj0') {
      hiddenOriginals.push({ obj, wasVisible: obj.visible });
      obj.visible = false;
      return;
    }

    const target = targetsByName.get(obj.name);
    if (!target) return;

    const origMatRef = obj.material;
    const baseMat = Array.isArray(origMatRef) ? origMatRef[0] : origMatRef;
    if (!baseMat) return;

    // Clone shared materials before swapping textures so other objects/galleries remain unaffected
    const clonedMat = baseMat.clone();
    clonedMaterials.push(clonedMat);
    originalMaterials.push({ mesh: obj, material: origMatRef });

    loader.load(
      target.texturePath,
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        // Complete_museum.glb planar UVs map top-edge to v=0 and bottom-edge to v=1
        tex.flipY = false;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = anisotropy;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.generateMipmaps = true;
        tex.needsUpdate = true;
        createdTextures.push(tex);

        if (clonedMat instanceof THREE.MeshStandardMaterial) {
          // Clear inherited placeholder normal/roughness/metalness maps
          clonedMat.normalMap = null;
          clonedMat.roughnessMap = null;
          clonedMat.metalnessMap = null;
          clonedMat.aoMap = null;
          clonedMat.map = tex;
          clonedMat.roughness = target.roughness;
          clonedMat.metalness = target.metalness;
          clonedMat.envMapIntensity = target.envMapIntensity;
          clonedMat.color.set('#ffffff');

          if (target.bumpScale && target.bumpScale > 0) {
            clonedMat.bumpMap = tex;
            clonedMat.bumpScale = target.bumpScale;
          } else {
            clonedMat.bumpMap = null;
          }

          if (target.category === 'information-board') {
            // Subtle matte illumination makes plaques readable without harsh specular glare
            clonedMat.emissive.set('#ffffff');
            clonedMat.emissiveMap = tex;
            clonedMat.emissiveIntensity = 0.2;
            box.setFromObject(obj);
            box.getCenter(center);
            infoBoards.push({
              meshName: obj.name,
              material: clonedMat,
              worldPos: center.clone(),
            });
          }

          clonedMat.needsUpdate = true;
        } else if ('map' in clonedMat) {
          (clonedMat as THREE.MeshBasicMaterial).map = tex;
          clonedMat.needsUpdate = true;
        }

        obj.material = clonedMat;
        obj.userData.enhancedTexturePath = target.texturePath;
        appliedCount++;
      },
      undefined,
      (err) => {
        failedCount++;
        console.warn(
          `[MainGalleryEnhancer] Failed to load texture for ${obj.name} (${target.texturePath}):`,
          err
        );
      }
    );
  });

  return {
    get appliedCount() {
      return appliedCount;
    },
    get failedCount() {
      return failedCount;
    },
    infoBoards,
    cleanup: () => {
      disposed = true;
      for (const h of hiddenOriginals) {
        h.obj.visible = h.wasVisible;
      }
      for (const entry of originalMaterials) {
        entry.mesh.material = entry.material;
      }
      for (const tex of createdTextures) {
        tex.dispose();
      }
      for (const mat of clonedMaterials) {
        mat.dispose();
      }
    },
  };
}
