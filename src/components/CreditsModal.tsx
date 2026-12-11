import { useEffect } from 'react';

interface AssetCreditItem {
  artifactId: string;
  gallery: string;
  displayName: string;
  originalTitle: string;
  creator: string;
  creatorUrl: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  modifications: string;
  adaptedDownloadPath?: string;
  shareAlikeNotice?: string;
}

const ASSET_CREDITS: AssetCreditItem[] = [
  {
    artifactId: 'main_nataraja_1930_331',
    gallery: 'Main Gallery (Preserved Centerpiece)',
    displayName: 'Nataraja, Shiva as the Lord of Dance (1000s CE)',
    originalTitle: '1930.331 Nataraja, Shiva as the Lord of Dance',
    creator: 'The Cleveland Museum of Art',
    creatorUrl: 'https://clevelandart.org/art/1930.331',
    sourceUrl:
      'https://sketchfab.com/3d-models/1930331-nataraja-shiva-as-the-lord-of-dance-6862a3c673d4434a8dc39ced2a5b5720',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    modifications:
      'Uniformly scaled to 0.98 m height to fit plinth_center; Bronze PBR roughness/metalness calibrated at runtime.',
  },
  {
    artifactId: 'arch_nataraja_001',
    gallery: 'Archaeology and Bronze Gallery',
    displayName: 'Shiva Nataraja (Lord of the Dance)',
    originalTitle: 'VM God Shiva_ Nataraja Final',
    creator: 'Vijay Saini',
    creatorUrl: 'https://sketchfab.com/Vijay_Kumar_Saini',
    sourceUrl:
      'https://sketchfab.com/3d-models/vm-god-shiva--nataraja-final-5bbf11ac0fea4ea9a432731e7cf245f3',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    modifications:
      'Decimated 1,042,629 -> 74,991 triangles; rescaled to 1.05 m (0.82x runtime fit); textures resized <= 1024 px WebP; Draco compressed (45.85 MB -> 1.07 MB).',
  },
  {
    artifactId: 'arch_somaskanda_001',
    gallery: 'Archaeology and Bronze Gallery',
    displayName: 'Somaskanda (Shiva, Uma and Skanda, 14th–15th c. CE)',
    originalTitle: 'Somaskanda, 14th or 15th C CE',
    creator: 'Minneapolis Institute of Art',
    creatorUrl: 'https://sketchfab.com/artsmia',
    sourceUrl:
      'https://sketchfab.com/3d-models/somaskanda-14th-or-15th-c-ce-c4377b0209764be4a3baa10969d6cd01',
    license: 'CC0 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    modifications:
      'Recentered offset origin (-3.65, -0.90, -2.64) to floor center (0, 0, 0); decimated 100,000 -> 67,998 triangles; WebP + Draco compressed (7.34 MB -> 0.87 MB).',
  },
  {
    artifactId: 'arch_buddha_001',
    gallery: 'Archaeology and Bronze Gallery',
    displayName: 'Buddha in Bhumisparsha Mudra (15th-Century Thailand)',
    originalTitle: 'Buddha earth-touching gesture',
    creator: 'Geoffrey Marchal (National Museum of Denmark)',
    creatorUrl: 'https://sketchfab.com/geoffreymarchal',
    sourceUrl:
      'https://sketchfab.com/3d-models/buddha-earth-touching-gesture-566c8991164041219b007a89fd0b4c91',
    license: 'CC BY-NC-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    modifications:
      'Adapted from original: decimated 395,712 -> 69,997 triangles; corrected unnormalized raw scale (20,865 m) and 13 km offset origin to 1.05 m flush pivot; WebP <= 1024 px + Draco compressed (12.78 MB -> 0.99 MB).',
    adaptedDownloadPath: '/assets/museum/imported-optimized/buddha_earth-touching_gesture.glb',
    shareAlikeNotice:
      'ShareAlike Compliance: This adapted optimized GLB is distributed under the identical CC BY-NC-SA 4.0 licence without additional restrictive terms.',
  },
  {
    artifactId: 'arch_pottery_001',
    gallery: 'Archaeology and Bronze Gallery',
    displayName: 'Traditional Indian Earthenware Pottery Ensemble',
    originalTitle: 'Indian Pottery',
    creator: 'Adarsh Sahu',
    creatorUrl: 'https://sketchfab.com/Adarshsahu',
    sourceUrl:
      'https://sketchfab.com/3d-models/indian-pottery-6b2ff84f95184c69a1690e818e41a126',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    modifications:
      'Preserved all 33,640 triangles; rescaled width 1.21 m -> 0.96 m to fit South Vitrine Bay 5; compressed 8 textures to WebP + Draco (8.82 MB -> 0.98 MB).',
  },
  {
    artifactId: 'cult_mahabalipuram_wall_001',
    gallery: 'Cultural Heritage Gallery',
    displayName: 'Mahabalipuram Carved Stone Temple Wall Relief',
    originalTitle: 'Photogrammetry of mahabalipuram temple wall',
    creator: 'Harex-Studio',
    creatorUrl: 'https://sketchfab.com/HAREX-STUDIO',
    sourceUrl:
      'https://sketchfab.com/3d-models/photogrammetry-of-mahabalipuram-temple-wall-801e36b73d6b49078d8914cb3cb0b73d',
    license: 'CC BY-NC 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
    modifications:
      'Upgraded legacy pbrSpecularGlossiness material to PBR metallicRoughness; scaled width 8.69 m -> 3.20 m with floor-flush pivot; WebP + Draco compressed (4.09 MB -> 1.09 MB).',
  },
  {
    artifactId: 'cult_simma_yazhi_001',
    gallery: 'Cultural Heritage Gallery',
    displayName: 'Tamil Simha Yazhi Stone Sculpture (Mahabalipuram)',
    originalTitle: 'Photogrammetry of Tamil -Simma Yazhi',
    creator: 'Harex-Studio',
    creatorUrl: 'https://sketchfab.com/HAREX-STUDIO',
    sourceUrl:
      'https://sketchfab.com/3d-models/photogrammetry-of-tamil-simma-yazhi-d6e483e0dced4c0fafff33f406d49e73',
    license: 'CC BY-NC 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
    modifications:
      'Upgraded legacy pbrSpecularGlossiness material to PBR metallicRoughness; scaled height 3.15 m -> 1.55 m with floor-flush pivot; WebP + Draco compressed (5.22 MB -> 1.42 MB).',
  },
];

interface CreditsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreditsModal({ open, onClose }: CreditsModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="credits-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credits-modal-title"
    >
      <div className="credits-modal">
        <div className="credits-header">
          <div>
            <p className="eyebrow-label">ACADEMIC &amp; NON-COMMERCIAL ARCHIVE</p>
            <h2 id="credits-modal-title" className="credits-title">
              3D Asset Credits &amp; Licences
            </h2>
          </div>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onClose}
            aria-label="Close credits modal"
          >
            Close
          </button>
        </div>

        <div className="credits-policy-banner">
          This Virtual Museum is strictly academic and non-commercial. Each 3D exhibit retains its
          individual creator or institutional licence below; no blanket licence overrides asset
          rights. Full provenance log:{' '}
          <a
            href="/assets/museum/ATTRIBUTION.md"
            target="_blank"
            rel="noopener noreferrer"
            className="credits-link"
          >
            ATTRIBUTION.md
          </a>
          .
        </div>

        <div className="credits-list">
          {ASSET_CREDITS.map((item) => (
            <article key={item.artifactId} className="credits-card">
              <div className="credits-card-top">
                <div>
                  <span className="credits-gallery">{item.gallery}</span>
                  <h3 className="credits-asset-name">{item.displayName}</h3>
                </div>
                <a
                  href={item.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credits-license-badge"
                >
                  {item.license} ↗
                </a>
              </div>

              <dl className="credits-meta-grid">
                <div>
                  <dt>Original Title</dt>
                  <dd>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credits-link"
                    >
                      {item.originalTitle} ↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Creator / Source</dt>
                  <dd>
                    <a
                      href={item.creatorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credits-link"
                    >
                      {item.creator} ↗
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="credits-mods">
                <strong>Modifications:</strong> {item.modifications}
              </p>

              {item.shareAlikeNotice && item.adaptedDownloadPath && (
                <p className="credits-sa-notice">
                  {item.shareAlikeNotice}{' '}
                  <a
                    href={item.adaptedDownloadPath}
                    download
                    className="credits-link"
                  >
                    Download adapted GLB (CC BY-NC-SA 4.0) ↗
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
