import React, { useMemo } from 'react';
import {
  CanonicalExhibit,
  CanonicalKnowledgeBase,
  GuideLang,
  SpatialVisitorContext,
} from '../../guide/guideTypes';
import { dist3D, mapZoneLabelToGalleryId } from '../../guide/guideEngine';

interface Props {
  kb: CanonicalKnowledgeBase;
  lang: GuideLang;
  mode: 'journey' | 'learning';
  spatialContext?: SpatialVisitorContext;
  onSelectExhibit: (id: string) => void;
  onAskTopic: (prompt: string) => void;
  onNavigate?: (destId: string) => void;
  onStopNavigation?: () => void;
  onSwitchDigitalZone?: (zone: 'timeline' | 'heritage-map' | 'quiz' | 'explorer') => void;
}

export const GuideJourneyAndLearning: React.FC<Props> = ({
  kb,
  lang,
  mode,
  spatialContext,
  onSelectExhibit,
  onAskTopic,
  onNavigate,
  onStopNavigation,
  onSwitchDigitalZone,
}) => {
  const currentGalId =
    spatialContext?.currentGalleryId ||
    mapZoneLabelToGalleryId(spatialContext?.currentZoneLabel || 'Main Gallery');
  const currentGal = kb.galleries.find((g) => g.gallery_id === currentGalId) || kb.galleries[0];

  const nearbyInGallery = useMemo(() => {
    const pose = spatialContext?.visitorPose;
    return kb.exhibits
      .filter((e) => e.gallery_id === currentGal.gallery_id)
      .map((e) => ({ exhibit: e, dist: dist3D(pose, e.world_coordinates) }))
      .sort((a, b) => (a.dist ?? 999) - (b.dist ?? 999))
      .slice(0, 6);
  }, [kb.exhibits, currentGal.gallery_id, spatialContext?.visitorPose]);

  const exploredExhibits = useMemo(() => {
    const ids = spatialContext?.visitedExhibitIds || [];
    return ids
      .map((id) => kb.exhibits.find((e) => e.exhibit_id === id))
      .filter((e): e is CanonicalExhibit => Boolean(e));
  }, [kb.exhibits, spatialContext?.visitedExhibitIds]);

  const learningTrails = useMemo(
    () => [
      {
        id: 'trail-chola',
        title: 'Chola & Pallava Heritage Trail',
        titleTa: 'சோழர் மற்றும் பல்லவர் மரபுப் பயணம்',
        destId: 'dest-chola-bronze',
        promptEn: 'Tell me about the Chola bronze sculptures and lost-wax casting in the museum.',
        promptTa: 'அருங்காட்சியகத்தில் உள்ள சோழர் வெண்கலச் சிற்பங்கள் மற்றும் மெழுகு இழப்பு வார்ப்பு முறை பற்றி கூறுங்கள்.',
        summaryEn: 'Follow Shiva Nataraja, Somaskanda, Madhuchishta lost-wax technique, and Darasuram carvings.',
        summaryTa: 'நடராஜர், சோமாஸ்கந்தர், மெழுகு வார்ப்பு நுட்பம் மற்றும் தாராசுரம் சிற்பங்களை ஆராயுங்கள்.',
      },
      {
        id: 'trail-nature',
        title: 'Earth History & Biodiversity Trail',
        titleTa: 'புவி வரலாறு & பல்லுயிர் பயணம்',
        destId: 'dest-natural-history',
        promptEn: 'What can I explore in Natural History Gallery?',
        promptTa: 'இயற்கை வரலாற்றுக் காட்சியகத்தில் என்ன பார்க்கலாம்?',
        summaryEn: 'Explore ammonite & dinosaur fossils, mineral crystals, and India’s conservation species.',
        summaryTa: 'புதைபடிவங்கள், கனிமங்கள் மற்றும் இந்திய வனவிலங்குப் பாதுகாப்பை அறிந்துகொள்ளுங்கள்.',
      },
      {
        id: 'trail-art',
        title: 'Indian Painting Through the Centuries',
        titleTa: 'இந்திய ஓவியக் கலைப் பயணம்',
        destId: 'dest-national-art',
        promptEn: 'What painting traditions are represented in the National Art Gallery?',
        promptTa: 'தேசிய கலைக் காட்சியகத்தில் உள்ள ஓவிய மரபுகள் என்ன?',
        summaryEn: 'Journey from Tanjore gold-leaf works and Mughal miniatures to Raja Ravi Varma & Abanindranath Tagore.',
        summaryTa: 'தஞ்சாவூர் ஓவியம், முகலாய சிற்றோவியம் முதல் ராஜா ரவி வர்மா வரை அறியுங்கள்.',
      },
    ],
    [],
  );

  if (mode === 'journey') {
    const activeDest = spatialContext?.selectedDestinationId
      ? kb.navigation.find((n) => n.destination_id === spatialContext.selectedDestinationId)
      : null;

    return (
      <div className="vmg-section">
        <div className="vmg-journey-cards">
          <div className="vmg-journey-box">
            <span className="vmg-card-eyebrow">
              {lang === 'ta' ? 'தற்போதைய இருப்பிடம்' : 'Live Visitor Zone'}
            </span>
            <h4>{lang === 'ta' ? currentGal.gallery_name_ta : currentGal.gallery_name}</h4>
            <p className="vmg-muted-small">
              {spatialContext
                ? `3D Coordinates: X=${spatialContext.visitorPose.x.toFixed(1)}, Y=${spatialContext.visitorPose.y.toFixed(1)}, Z=${spatialContext.visitorPose.z.toFixed(1)}`
                : 'Coordinates synced when inside 3D walkthrough'}
            </p>
          </div>

          <div className="vmg-journey-box">
            <span className="vmg-card-eyebrow">
              {lang === 'ta' ? 'A* வழிசெலுத்தல் நிலை' : 'Active Indoor Route'}
            </span>
            <h4>
              {activeDest
                ? activeDest.name
                : lang === 'ta'
                ? 'வழித்தடம் எதுவும் தேர்ந்தெடுக்கப்படவில்லை'
                : 'No active route selected'}
            </h4>
            <p className="vmg-muted-small">
              {spatialContext?.isNavigating && spatialContext.remainingDistanceMeters !== null
                ? lang === 'ta'
                  ? `மீதமுள்ள தூரம்: ~${spatialContext.remainingDistanceMeters.toFixed(1)} மீ`
                  : `Remaining walking distance: ~${spatialContext.remainingDistanceMeters.toFixed(1)}m`
                : lang === 'ta'
                ? 'எந்தவொரு காட்சியகத்தையும் தேர்ந்தெடுத்து A* வழி தொடங்கலாம்.'
                : 'Select any gallery or verified exhibit to compute an A* path.'}
            </p>
            {spatialContext?.isNavigating && onStopNavigation && (
              <button
                type="button"
                className="vmg-btn-danger"
                onClick={onStopNavigation}
                style={{ marginTop: 6 }}
              >
                {lang === 'ta' ? 'வழிசெலுத்தலை நிறுத்து' : 'Cancel Active Route'}
              </button>
            )}
          </div>
        </div>

        <h4 className="vmg-subheading">
          {lang === 'ta'
            ? `${currentGal.gallery_name_ta} — அருகிலுள்ள காட்சிகள்`
            : `Nearby Exhibits in ${currentGal.gallery_name}`}
        </h4>
        <div className="vmg-nearby-grid">
          {nearbyInGallery.map(({ exhibit, dist }) => (
            <div key={exhibit.exhibit_id} className="vmg-nearby-card">
              <div>
                <strong>{lang === 'ta' ? exhibit.exhibit_name_ta : exhibit.exhibit_name}</strong>
                <div className="vmg-muted-small">
                  {exhibit.historical_period}
                  {dist !== null ? ` • ~${dist}m away` : ''}
                </div>
              </div>
              <div className="vmg-card-actions">
                <button
                  type="button"
                  className="vmg-mini-btn"
                  onClick={() => onSelectExhibit(exhibit.exhibit_id)}
                >
                  {lang === 'ta' ? 'விவரம்' : 'Inspect'}
                </button>
                {exhibit.navigation_destination_id && onNavigate && (
                  <button
                    type="button"
                    className="vmg-mini-btn active"
                    onClick={() => onNavigate(exhibit.navigation_destination_id!)}
                  >
                    {lang === 'ta' ? 'செல்' : 'Go'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <h4 className="vmg-subheading" style={{ marginTop: 18 }}>
          {lang === 'ta'
            ? `அண்மையில் பார்த்த காட்சிகள் (${exploredExhibits.length})`
            : `Recently Explored Exhibits (${exploredExhibits.length})`}
        </h4>
        {exploredExhibits.length > 0 ? (
          <div className="vmg-preset-pills">
            {exploredExhibits.map((ex) => (
              <button
                key={ex.exhibit_id}
                type="button"
                className="vmg-mini-pill"
                onClick={() => onSelectExhibit(ex.exhibit_id)}
              >
                {lang === 'ta' ? ex.exhibit_name_ta : ex.exhibit_name}
              </button>
            ))}
          </div>
        ) : (
          <p className="vmg-muted-small">
            {lang === 'ta'
              ? 'நீங்கள் 3D காட்சியகத்தில் அல்லது வழிகாட்டியில் பார்க்கும் கலைப்பொருட்கள் இங்கே சேமிக்கப்படும்.'
              : 'Exhibits you click or ask about during your visit will appear here for quick revisit.'}
          </p>
        )}
      </div>
    );
  }

  // MODE === 'learning'
  const timelines = kb.digital_learning.filter((d) => d.learning_type === 'historical_timeline');
  const heritageSites = kb.digital_learning.filter((d) => d.learning_type === 'heritage_site');

  return (
    <div className="vmg-section">
      <h4 className="vmg-subheading">
        {lang === 'ta' ? 'வழிகாட்டப்பட்ட கற்றல் பாதைகள்' : 'Curated Museum Learning Trails'}
      </h4>
      <div className="vmg-gallery-grid">
        {learningTrails.map((t) => (
          <div key={t.id} className="vmg-journey-box">
            <h5>{lang === 'ta' ? t.titleTa : t.title}</h5>
            <p className="vmg-muted-small">{lang === 'ta' ? t.summaryTa : t.summaryEn}</p>
            <div className="vmg-card-actions" style={{ marginTop: 8 }}>
              <button
                type="button"
                className="vmg-btn-secondary"
                onClick={() => onAskTopic(lang === 'ta' ? t.promptTa : t.promptEn)}
              >
                {lang === 'ta' ? 'வழிகாட்டியில் கேட்க' : 'Brief Me'}
              </button>
              {onNavigate && (
                <button
                  type="button"
                  className="vmg-btn-primary"
                  onClick={() => onNavigate(t.destId)}
                >
                  {lang === 'ta' ? 'பயணம் தொடங்கு' : 'Start Trail (A*)'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {onSwitchDigitalZone && (
        <div className="vmg-digital-bridge">
          <strong>
            {lang === 'ta'
              ? 'டிஜிட்டல் அனுபவக் கூடக் கருவிகள்:'
              : 'Launch Interactive Learning Modules:'}
          </strong>
          <div className="vmg-preset-pills">
            <button type="button" className="vmg-btn-secondary" onClick={() => onSwitchDigitalZone('timeline')}>
              {lang === 'ta' ? `காலக்கோடு (${timelines.length})` : `Historical Timeline (${timelines.length})`}
            </button>
            <button type="button" className="vmg-btn-secondary" onClick={() => onSwitchDigitalZone('heritage-map')}>
              {lang === 'ta' ? `மரபு வரைபடம் (${heritageSites.length})` : `Heritage Map (${heritageSites.length})`}
            </button>
            <button type="button" className="vmg-btn-secondary" onClick={() => onSwitchDigitalZone('quiz')}>
              {lang === 'ta' ? 'அறிவு வினாடி-வினா' : 'Museum Quiz'}
            </button>
            <button type="button" className="vmg-btn-secondary" onClick={() => onSwitchDigitalZone('explorer')}>
              {lang === 'ta' ? 'கலைப்பொருள் தேடுதல்' : 'Artifact Explorer'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
