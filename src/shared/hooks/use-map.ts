import { useEffect, useRef, useState, type RefObject } from 'react';
import { Map as LeafletMap, map as createMap, tileLayer } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Coords } from '../types';

const TILE_LAYER_URL = 'https://tile2.maps.2gis.com/tiles?x={x}&y={y}&z={z}';

type UseMapOptions = {
  center: Coords;
  zoom: number;
};

const useMap = (
  containerRef: RefObject<HTMLElement | null>,
  { center, zoom }: UseMapOptions,
): LeafletMap | null => {
  const [map, setMap] = useState<LeafletMap | null>(null);
  const isMountedRef = useRef(false);

  useEffect(() => {
    if (containerRef.current === null || isMountedRef.current) {
      return;
    }

    const instance = createMap(containerRef.current, {
      center,
      zoom,
      attributionControl: false,
    });

    tileLayer(TILE_LAYER_URL).addTo(instance);

    isMountedRef.current = true;
    setMap(instance);
  }, [containerRef, center, zoom]);

  return map;
};

export { useMap };
