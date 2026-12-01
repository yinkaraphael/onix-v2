import React, { useEffect, useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { OnixLogo } from './OnixLogo';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';

export interface OnixSiteLocation {
  id: 'accra-facility' | 'accra-office' | 'dakar-station';
  shortLabel: string;
  title: string;
  cityCountry: string;
  address: string;
  searchQuery: string;
  accentColor: string;
  phone?: string;
}

export const ONIX_LOCATIONS: OnixSiteLocation[] = [
  {
    id: 'accra-facility',
    shortLabel: 'Accra Facility',
    title: 'Onix Accra #1 (Tier IV Facility)',
    cityCountry: 'Accra, Ghana',
    address: 'Amrahia-Katamanso, towards Dodowa, Greater Accra, Ghana',
    searchQuery: 'Onix Data Centre Amrahia-Katamanso Dodowa Road Accra Ghana',
    accentColor: '#B12D24',
    phone: '+233 50 086 5266',
  },
  {
    id: 'accra-office',
    shortLabel: 'Head Office',
    title: 'Onix Data Centres Head Office',
    cityCountry: 'Accra, Ghana',
    address: 'Shalom Villas, 3d, Onyasia Crescent, Accra, Ghana',
    searchQuery: 'Shalom Villas Onyasia Crescent Accra Ghana',
    accentColor: '#151515',
    phone: '+233 50 086 5266',
  },
  {
    id: 'dakar-station',
    shortLabel: 'Dakar (2Africa)',
    title: 'Onix Dakar · 2Africa Cable Landing',
    cityCountry: 'Dakar, Senegal',
    address: '2Africa Cable Landing Station, Dakar, Senegal',
    searchQuery: 'Dakar Senegal',
    accentColor: '#243F87',
    phone: '+221 77 668 41 10',
  },
];

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlaceInfo {
  location: LatLngLiteral;
  viewport?: unknown;
  formattedAddress?: string;
  displayName?: string;
}

interface InnerMapViewProps {
  selectedSite: OnixSiteLocation;
  onAuthOrLoadError: () => void;
}

const InnerMapView: React.FC<InnerMapViewProps> = ({
  selectedSite,
  onAuthOrLoadError,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedBySite, setResolvedBySite] = useState<
    Record<string, ResolvedPlaceInfo>
  >({});

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.FAILED ||
      loadingStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      onAuthOrLoadError();
    }
  }, [loadingStatus, onAuthOrLoadError]);

  useEffect(() => {
    if (!placesLib) return;
    if (resolvedBySite[selectedSite.id]) return;

    let cancelled = false;

    const resolvePlace = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: selectedSite.searchQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
          maxResultCount: 1,
        });

        if (cancelled) return;

        const firstPlace = places?.[0];
        if (firstPlace?.location) {
          const latLng: LatLngLiteral = {
            lat: firstPlace.location.lat(),
            lng: firstPlace.location.lng(),
          };
          setResolvedBySite((prev) => ({
            ...prev,
            [selectedSite.id]: {
              location: latLng,
              viewport: firstPlace.viewport,
              formattedAddress: firstPlace.formattedAddress ?? undefined,
              displayName: firstPlace.displayName ?? undefined,
            },
          }));
        }
      } catch {
        // Non-fatal fallback if Places API (New) lookup is unavailable
      }
    };

    void resolvePlace();

    return () => {
      cancelled = true;
    };
  }, [placesLib, selectedSite, resolvedBySite]);

  const activeResolved = resolvedBySite[selectedSite.id];

  useEffect(() => {
    if (!map || !activeResolved) return;

    if (activeResolved.viewport) {
      (map.fitBounds as (bounds: unknown) => void)(activeResolved.viewport);
    } else {
      map.setCenter(activeResolved.location);
      map.setZoom(14);
    }
    setInfoOpen(true);
  }, [map, activeResolved]);

  return (
    <GoogleMap
      defaultCenter={{ lat: 22.54992, lng: 0 }}
      defaultZoom={3}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      disableDefaultUI={false}
      clickableIcons={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      {activeResolved && (
        <>
          <AdvancedMarker
            ref={markerRef}
            position={activeResolved.location}
            title={selectedSite.title}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin
              background={selectedSite.accentColor}
              borderColor="#FFFFFF"
              glyphColor="#FFFFFF"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-slate-900 space-y-1">
                <div className="font-bold text-sm font-['Montserrat',sans-serif]">
                  {selectedSite.title}
                </div>
                <p className="text-xs text-slate-600 leading-snug">
                  {activeResolved.formattedAddress || selectedSite.address}
                </p>
              </div>
            </InfoWindow>
          )}
        </>
      )}
    </GoogleMap>
  );
};

interface OnixLocationMapProps {
  selectedSite: OnixSiteLocation;
  onSelectSite: (site: OnixSiteLocation) => void;
}

export const OnixLocationMap: React.FC<OnixLocationMapProps> = ({
  selectedSite,
  onSelectSite,
}) => {
  const apiKey =
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
  const [mapLoadFailed, setMapLoadFailed] = useState(false);

  const handleMapError = useCallback(() => {
    setMapLoadFailed(true);
  }, []);

  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedSite.searchQuery
  )}`;

  const showLiveMap = Boolean(apiKey) && !mapLoadFailed;

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Interactive Map Container matching height of right column on desktop */}
      <div className="relative flex-1 w-full min-h-[360px] lg:min-h-0 rounded-3xl overflow-hidden bg-[#EAF0EC] shadow-sm">
        {showLiveMap ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['places', 'marker', 'core']}
            language="en"
          >
            <InnerMapView
              selectedSite={selectedSite}
              onAuthOrLoadError={handleMapError}
            />
          </APIProvider>
        ) : (
          <div className="relative w-full h-full min-h-[360px] bg-[#EBF1ED] overflow-hidden select-none">
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 800 560"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="800" height="560" fill="#EDF2EE" />
              {/* Subtle green landscape shapes */}
              <path
                d="M0 110 C 160 80, 260 150, 390 115 L 440 0 L 0 0 Z"
                fill="#DCE8DF"
              />
              <path
                d="M490 560 C 540 420, 650 380, 800 410 L 800 560 Z"
                fill="#DCE8DF"
              />
              <ellipse cx="640" cy="140" rx="130" ry="70" fill="#E1ECE4" />
              {/* Secondary road grid */}
              <g stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round">
                <path d="M-20 190 L 820 140" />
                <path d="M-20 310 L 820 265" />
                <path d="M-20 430 L 820 395" />
                <path d="M130 -20 L 185 580" />
                <path d="M310 -20 L 265 580" />
                <path d="M475 -20 L 520 580" />
                <path d="M645 -20 L 610 580" />
              </g>
              {/* Primary corridor */}
              <path
                d="M-30 500 C 180 410, 370 300, 560 215 C 660 170, 740 120, 830 70"
                stroke="#FFFFFF"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-30 500 C 180 410, 370 300, 560 215 C 660 170, 740 120, 830 70"
                stroke="#F7E4B7"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
              <text
                x="560"
                y="244"
                fill="#64748B"
                fontSize="12"
                fontWeight="600"
                letterSpacing="0.06em"
              >
                {selectedSite.id === 'accra-facility'
                  ? 'DODOWA RD · AMRAHIA-KATAMANSO'
                  : selectedSite.id === 'accra-office'
                  ? 'ONYASIA CRESCENT · ACCRA'
                  : '2AFRICA LANDING · DAKAR'}
              </text>
            </svg>

            {/* Centered site pin */}
            <div className="absolute inset-0 flex items-center justify-center pt-16 sm:pt-12 pointer-events-none">
              <div className="relative flex flex-col items-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${selectedSite.accentColor}22` }}
                >
                  <div
                    className="w-6 h-6 rounded-full border-[3px] border-white shadow-md flex items-center justify-center"
                    style={{ backgroundColor: selectedSite.accentColor }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-sm">
              <span className="text-xs text-slate-700 font-medium">
                {selectedSite.id === 'accra-facility'
                  ? 'Onix Accra #1, Amrahia-Katamanso, towards Dodowa, Greater Accra'
                  : `${selectedSite.title} · ${selectedSite.address}`}
              </span>
              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B12D24] hover:text-black transition-colors whitespace-nowrap shrink-0"
              >
                <span>View directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        )}

        {/* Floating White Location Overlay Card (no outline border) */}
        <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 w-[calc(100%-1.75rem)] max-w-[270px] bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <OnixLogo variant="red" className="h-5 w-auto" imgClassName="h-5 w-auto" />
            <span className="text-[11px] font-semibold text-slate-500">
              {selectedSite.cityCountry}
            </span>
          </div>
          <div className="font-bold text-slate-900 text-xs sm:text-sm font-['Montserrat',sans-serif] leading-snug">
            {selectedSite.title}
          </div>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            {selectedSite.address}
          </p>
          <a
            href={googleMapsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B12D24] hover:text-black transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 shrink-0" />
            <span>View directions on Google Maps</span>
          </a>
        </div>
      </div>

      {/* Site Switcher Controls (no outline border) */}
      <div className="flex flex-wrap items-center gap-2 shrink-0" role="tablist" aria-label="Onix locations">
        {ONIX_LOCATIONS.map((site) => {
          const isActive = site.id === selectedSite.id;
          return (
            <button
              key={site.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSite(site)}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
                isActive
                  ? 'bg-[#151515] text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{site.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
