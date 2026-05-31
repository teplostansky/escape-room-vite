import { useEffect, useRef } from 'react';
import { Icon, Marker, layerGroup } from 'leaflet';
import type { LatLngExpression, Map as LeafletMap } from 'leaflet';
import { useMap } from '../../shared/hooks/use-map';
import type { Coords, QuestBooking } from '../../shared/types';

const MAP_ZOOM = 10;
const ICON_SIZE: [number, number] = [40, 49];
const ICON_ANCHOR: [number, number] = [20, 49];
const SPREAD_RADIUS_PX = 10;
const DEFAULT_MARKER_ICON_URL = '/img/svg/pin-default.svg';
const ACTIVE_MARKER_ICON_URL = '/img/svg/pin-active.svg';

const defaultIcon = new Icon({
  iconUrl: DEFAULT_MARKER_ICON_URL,
  iconSize: ICON_SIZE,
  iconAnchor: ICON_ANCHOR,
});

const activeIcon = new Icon({
  iconUrl: ACTIVE_MARKER_ICON_URL,
  iconSize: ICON_SIZE,
  iconAnchor: ICON_ANCHOR,
});

const getSpreadPositions = (
  map: LeafletMap,
  places: QuestBooking[],
): Map<string, LatLngExpression> => {
  const groups = new Map<string, QuestBooking[]>();

  places.forEach((place) => {
    const key = place.location.coords.join(',');
    groups.set(key, [...(groups.get(key) ?? []), place]);
  });

  const positions = new Map<string, LatLngExpression>();

  groups.forEach((group) => {
    group.forEach((place, index) => {
      if (group.length === 1) {
        positions.set(place.id, place.location.coords);
        return;
      }

      const angle = (2 * Math.PI * index) / group.length;
      const shifted = map
        .latLngToLayerPoint(place.location.coords)
        .add([
          SPREAD_RADIUS_PX * Math.cos(angle),
          SPREAD_RADIUS_PX * Math.sin(angle),
        ]);

      positions.set(place.id, map.layerPointToLatLng(shifted));
    });
  });

  return positions;
};

type BookingMapProps = {
  places: QuestBooking[];
  selectedPlaceId: string;
  onSelectPlace: (id: string) => void;
};

const BookingMap = ({
  places,
  selectedPlaceId,
  onSelectPlace,
}: BookingMapProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const center: Coords = places[0]?.location.coords ?? [0, 0];
  const map = useMap(containerRef, { center, zoom: MAP_ZOOM });

  const activePlaceId = places.some((place) => place.id === selectedPlaceId)
    ? selectedPlaceId
    : places[0]?.id;

  useEffect(() => {
    if (map === null) {
      return;
    }

    const markersLayer = layerGroup().addTo(map);

    const renderMarkers = () => {
      markersLayer.clearLayers();
      const positions = getSpreadPositions(map, places);

      places.forEach((place) => {
        const isActive = place.id === activePlaceId;

        const marker = new Marker(
          positions.get(place.id) ?? place.location.coords,
          {
            icon: isActive ? activeIcon : defaultIcon,
            zIndexOffset: isActive ? 1000 : 0,
          },
        );

        marker.on('click', () => onSelectPlace(place.id));
        marker.addTo(markersLayer);
      });
    };

    renderMarkers();
    map.on('zoomend', renderMarkers);

    return () => {
      map.off('zoomend', renderMarkers);
      markersLayer.remove();
    };
  }, [map, places, activePlaceId, onSelectPlace]);

  return (
    <div className="map">
      <div className="map__container" ref={containerRef} />
    </div>
  );
};

export { BookingMap };
