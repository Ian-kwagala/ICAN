import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  ExternalLink,
  Layers,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';

export interface CampusLocation {
  id: string;
  name: string;
  type: string;
  phone: string;
  email: string;
  placeId: string;
  formattedAddress: string;
  position: { lat: number; lng: number };
}

interface UserCoords {
  lat: number;
  lng: number;
}

function haversineKm(a: UserCoords, b: UserCoords): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function CampusMarkerItem({
  campus,
  isSelected,
  distanceKm,
  onSelect,
  onCloseInfo,
  directionsOrigin,
}: {
  campus: CampusLocation;
  isSelected: boolean;
  distanceKm: number | null;
  onSelect: (id: string) => void;
  onCloseInfo: () => void;
  directionsOrigin: UserCoords | null;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const isHome = campus.id === 'imani-mukono-home';

  const directionsUrl = useMemo(() => {
    const u = new URL('https://www.google.com/maps/dir/');
    u.searchParams.set('api', '1');
    u.searchParams.set('destination', campus.formattedAddress);
    u.searchParams.set('destination_place_id', campus.placeId);
    if (directionsOrigin) {
      u.searchParams.set('origin', `${directionsOrigin.lat},${directionsOrigin.lng}`);
    }
    return u.toString();
  }, [campus.formattedAddress, campus.placeId, directionsOrigin]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={campus.position}
        title={campus.name}
        onClick={() => onSelect(campus.id)}
      >
        <Pin
          background={isHome ? '#c42829' : '#176b3a'}
          borderColor="#0d3b1e"
          glyphColor="#ffffff"
          scale={isSelected ? 1.25 : 1.08}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={280} onCloseClick={onCloseInfo}>
          <div style={{ padding: '2px 4px 4px', color: '#15221a', lineHeight: 1.45 }}>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>
              {campus.name}
            </div>
            <div style={{ fontSize: '0.79rem', color: '#33443a', marginBottom: '6px' }}>
              {campus.type}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#176b3a',
                marginBottom: '4px',
              }}
            >
              <MapPin size={13} />
              <span>{campus.formattedAddress}</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.79rem',
                color: '#33443a',
                marginBottom: '8px',
              }}
            >
              <Phone size={12} />
              <span>{campus.phone}</span>
              {distanceKm !== null && (
                <span style={{ fontWeight: 700, color: '#13532d' }}>
                  • {distanceKm.toFixed(1)} km away
                </span>
              )}
            </div>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                borderRadius: '6px',
                background: '#176b3a',
                color: '#ffffff',
                fontSize: '0.79rem',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <Navigation size={12} />
              <span>Get Turn-by-Turn Directions</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapCameraController({
  institutions,
  selectedCampus,
  userLocation,
}: {
  institutions: CampusLocation[];
  selectedCampus: CampusLocation | null;
  userLocation: UserCoords | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || typeof google === 'undefined' || !google.maps) return;

    if (selectedCampus) {
      map.panTo(selectedCampus.position);
      map.setZoom(14);
      return;
    }

    if (institutions.length === 0) return;
    const bounds = new google.maps.LatLngBounds();
    institutions.forEach((inst) => bounds.extend(inst.position));
    if (userLocation) {
      bounds.extend(userLocation);
    }
    map.fitBounds(bounds, { top: 56, right: 56, bottom: 56, left: 56 });
  }, [map, institutions, selectedCampus, userLocation]);

  return null;
}

function InteractiveJsMapCanvas({
  institutions,
  selectedId,
  onSelectCampus,
  onClearSelection,
  userLocation,
  distancesById,
  mapTypeId,
  onRuntimeFailure,
}: {
  institutions: CampusLocation[];
  selectedId: string;
  onSelectCampus: (id: string) => void;
  onClearSelection: () => void;
  userLocation: UserCoords | null;
  distancesById: Record<string, number>;
  mapTypeId: 'roadmap' | 'hybrid';
  onRuntimeFailure: (msg: string) => void;
}) {
  const status = useApiLoadingStatus();
  const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE) {
      onRuntimeFailure(
        'Google Maps JavaScript API authentication failed (AUTH_FAILURE). Switching to embedded Google Place map view is available above.'
      );
    } else if (status === APILoadingStatus.FAILED) {
      onRuntimeFailure(
        'Google Maps JavaScript SDK could not be loaded over this network connection. Try the Embedded Place Map view or open directions directly in Google Maps.'
      );
    }
  }, [status, onRuntimeFailure]);

  const selectedCampus =
    selectedId === 'all'
      ? null
      : institutions.find((item) => item.id === selectedId) ?? null;

  const defaultCenter = institutions[0]?.position ?? { lat: 0.350605, lng: 32.6157688 };

  return (
    <div className="map-viewport" id="interactive-google-map-viewport">
      <GoogleMap
        defaultCenter={defaultCenter}
        defaultZoom={11}
        mapId={mapId}
        mapTypeId={mapTypeId}
        internalUsageAttributionIds={['gmp_git_agentskills_v1']}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={true}
        fullscreenControl={true}
        zoomControl={true}
        style={{ width: '100%', height: '100%' }}
      >
        <MapCameraController
          institutions={institutions}
          selectedCampus={selectedCampus}
          userLocation={userLocation}
        />

        {institutions.map((inst) => (
          <CampusMarkerItem
            key={inst.id}
            campus={inst}
            isSelected={selectedCampus?.id === inst.id}
            distanceKm={distancesById[inst.id] ?? null}
            onSelect={onSelectCampus}
            onCloseInfo={onClearSelection}
            directionsOrigin={userLocation}
          />
        ))}

        {userLocation && (
          <AdvancedMarker position={userLocation} title="Your Current Location">
            <Pin
              background="#eeb004"
              borderColor="#15221a"
              glyphColor="#15221a"
              scale={1.1}
            />
          </AdvancedMarker>
        )}
      </GoogleMap>
    </div>
  );
}

export function CampusMap({
  institutions,
  initialCampusId,
}: {
  institutions: CampusLocation[];
  initialCampusId?: string | null;
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialCampusId && institutions.some((i) => i.id === initialCampusId)) {
      return initialCampusId;
    }
    return 'all';
  });
  const [viewMode, setViewMode] = useState<'interactive' | 'embed'>('interactive');
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [mapAlert, setMapAlert] = useState<string | null>(null);

  const [userLocation, setUserLocation] = useState<UserCoords | null>(null);
  const [locating, setLocating] = useState(false);
  const [geoNotice, setGeoNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialCampusId && institutions.some((i) => i.id === initialCampusId)) {
      setSelectedId(initialCampusId);
    }
  }, [initialCampusId, institutions]);

  const handleRuntimeFailure = useCallback((msg: string) => {
    setMapAlert(msg);
  }, []);

  const distancesById = useMemo(() => {
    if (!userLocation) return {};
    const out: Record<string, number> = {};
    for (const inst of institutions) {
      out[inst.id] = haversineKm(userLocation, inst.position);
    }
    return out;
  }, [userLocation, institutions]);

  const activeCampusForEmbed = useMemo(() => {
    if (selectedId !== 'all') {
      const match = institutions.find((i) => i.id === selectedId);
      if (match) return match;
    }
    return institutions[0] ?? null;
  }, [selectedId, institutions]);

  const handleFindNearest = () => {
    setGeoNotice(null);
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoNotice('Browser geolocation is not supported on this device.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(coords);
        setLocating(false);

        let nearest: CampusLocation | null = null;
        let bestDist = Infinity;
        for (const inst of institutions) {
          const d = haversineKm(coords, inst.position);
          if (d < bestDist) {
            bestDist = d;
            nearest = inst;
          }
        }
        if (nearest) {
          setSelectedId(nearest.id);
          setGeoNotice(
            `Nearest ICAN institution: ${nearest.name} (${bestDist.toFixed(1)} km from your location).`
          );
        }
      },
      (err) => {
        setLocating(false);
        setGeoNotice(
          err.code === err.PERMISSION_DENIED
            ? 'Location permission was declined. You can still select any ICAN campus tab below.'
            : 'Unable to determine your current GPS position right now.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  if (!apiKey) {
    return (
      <div role="alert" className="alert-banner" id="google-maps-error-alert">
        Google Maps Client Key (VITE_GOOGLE_MAPS_API_KEY) is not configured. Please add a
        restricted Maps JavaScript API Client Key.
      </div>
    );
  }

  const embedSrc = activeCampusForEmbed
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        apiKey
      )}&q=place_id:${encodeURIComponent(activeCampusForEmbed.placeId)}&zoom=14`
    : '';

  return (
    <div>
      {mapAlert && (
        <div role="alert" className="alert-banner" id="google-maps-error-alert">
          <div>{mapAlert}</div>
          {viewMode === 'interactive' && (
            <div style={{ marginTop: '10px' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                id="switch-to-embed-fallback-btn"
                onClick={() => setViewMode('embed')}
              >
                <span>Switch to Embedded Google Place Map</span>
              </button>
            </div>
          )}
        </div>
      )}

      {geoNotice && (
        <div
          role="status"
          className="notice-callout"
          id="geolocation-status-banner"
          style={{ marginBottom: '16px', padding: '14px 18px' }}
        >
          <Compass size={20} color="var(--green-700)" style={{ flexShrink: 0 }} />
          <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-900)' }}>
            {geoNotice}
          </div>
        </div>
      )}

      <div className="map-shell" id="campus-map-shell">
        {/* Top Action Toolbar: View Mode, Satellite Toggle & Find Nearest Campus */}
        <div className="map-toolbar">
          <div className="map-toolbar-group" role="group" aria-label="Map display mode">
            <button
              type="button"
              id="map-mode-interactive-btn"
              className={`btn btn-sm ${viewMode === 'interactive' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('interactive')}
            >
              <MapIcon size={15} />
              <span>Interactive Multi-Campus Map</span>
            </button>
            <button
              type="button"
              id="map-mode-embed-btn"
              className={`btn btn-sm ${viewMode === 'embed' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => {
                setViewMode('embed');
                if (selectedId === 'all' && institutions[0]) {
                  setSelectedId(institutions[0].id);
                }
              }}
            >
              <Compass size={15} />
              <span>Google Place &amp; Directions Embed</span>
            </button>
          </div>

          <div className="map-toolbar-group">
            {viewMode === 'interactive' && (
              <button
                type="button"
                id="map-satellite-toggle-btn"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))
                }
              >
                <Layers size={15} />
                <span>{mapTypeId === 'roadmap' ? 'Satellite View' : 'Road Map View'}</span>
              </button>
            )}

            <button
              type="button"
              id="find-nearest-campus-btn"
              className="btn btn-gold btn-sm"
              disabled={locating}
              onClick={handleFindNearest}
            >
              <LocateFixed size={15} />
              <span>{locating ? 'Locating...' : 'Find Nearest Campus'}</span>
            </button>
          </div>
        </div>

        {/* Campus Filter Tabs (Overview + 3 Institutions) */}
        <div className="campus-selector-bar" role="tablist" aria-label="Select ICAN Institution">
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            id="map-tab-all-campuses"
            className={`campus-tab-btn${selectedId === 'all' ? ' active' : ''}`}
            onClick={() => {
              setSelectedId('all');
              setViewMode('interactive');
            }}
          >
            <span className="campus-tab-title">All 3 ICAN Institutions</span>
            <span className="campus-tab-sub">Greater Kampala, Wakiso &amp; Mukono Overview</span>
          </button>

          {institutions.map((inst) => {
            const isActive = selectedId === inst.id;
            const dist = distancesById[inst.id];
            return (
              <button
                key={inst.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                id={`map-tab-${inst.id}`}
                className={`campus-tab-btn${isActive ? ' active' : ''}`}
                onClick={() => setSelectedId(inst.id)}
              >
                <span className="campus-tab-title">{inst.name}</span>
                <span className="campus-tab-sub">
                  {inst.formattedAddress}
                  {typeof dist === 'number' ? ` • ${dist.toFixed(1)} km` : ''}
                </span>
              </button>
            );
          })}
        </div>

        {/* Map Stage */}
        {viewMode === 'interactive' ? (
          <APIProvider
            apiKey={apiKey}
            language="en"
            region="UG"
            onError={(err) => {
              handleRuntimeFailure(
                err instanceof Error
                  ? `Google Maps loading error: ${err.message}`
                  : 'Google Maps failed to initialize.'
              );
            }}
          >
            <InteractiveJsMapCanvas
              institutions={institutions}
              selectedId={selectedId}
              onSelectCampus={(id) => setSelectedId(id)}
              onClearSelection={() => setSelectedId('all')}
              userLocation={userLocation}
              distancesById={distancesById}
              mapTypeId={mapTypeId}
              onRuntimeFailure={handleRuntimeFailure}
            />
          </APIProvider>
        ) : (
          <div className="map-viewport" id="embedded-google-map-viewport">
            {activeCampusForEmbed && (
              <iframe
                key={activeCampusForEmbed.id}
                title={`Google Map for ${activeCampusForEmbed.name}`}
                src={embedSrc}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        )}

        {/* Active Campus Quick Directions Footer Bar */}
        <div className="map-footer-bar">
          <div style={{ fontSize: '0.88rem', color: 'var(--ink-700)' }}>
            {selectedId === 'all' ? (
              <span>
                Showing <strong>all 3 ICAN locations</strong>: Green pins mark our two inclusive
                schools (Ntinda &amp; Wakiso); crimson pin marks Imani Children&apos;s Home (Mukono).
              </span>
            ) : (
              activeCampusForEmbed && (
                <span>
                  Selected: <strong>{activeCampusForEmbed.name}</strong> (
                  {activeCampusForEmbed.formattedAddress}) • Tel: {activeCampusForEmbed.phone}
                </span>
              )
            )}
          </div>

          {activeCampusForEmbed && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                activeCampusForEmbed.formattedAddress
              )}&destination_place_id=${encodeURIComponent(activeCampusForEmbed.placeId)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              id="open-external-google-maps-btn"
            >
              <Navigation size={14} />
              <span>
                Directions to{' '}
                {selectedId === 'all' ? 'Ntinda Main Campus' : activeCampusForEmbed.formattedAddress}
              </span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
