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
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const viewRef = useRef({ center, zoom });

  viewRef.current = { center, zoom };

  useEffect(() => {
    let isMounted = true;

    if (containerRef.current === null || mapInstanceRef.current !== null) {
      return;
    }

    const instance = createMap(containerRef.current, {
      center: viewRef.current.center,
      zoom: viewRef.current.zoom,
      attributionControl: false,
    });

    tileLayer(TILE_LAYER_URL).addTo(instance);
    mapInstanceRef.current = instance;

    if (isMounted) {
      setMap(instance);
    }

    return () => {
      isMounted = false;
      instance.remove();
      mapInstanceRef.current = null;
      setMap(null);
    };
  }, [containerRef]);

  useEffect(() => {
    mapInstanceRef.current?.setView(center, zoom);
  }, [center, zoom]);

  return map;
};

export { useMap };
