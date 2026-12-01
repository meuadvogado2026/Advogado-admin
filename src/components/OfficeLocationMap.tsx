import { useEffect, useMemo, useRef, useState } from "react";
import { AttributionControl, Map, Marker, NavigationControl, setWorkerUrl, type MapMouseEvent } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import type { Coordinates } from "../adminApi";

type MapPoint = {
  lat: number;
  lng: number;
};

type OfficeLocationMapProps = {
  addressLabel: string;
  coordinates: Coordinates | null;
  manualLat: string;
  manualLng: string;
  onManualLocationChange: (lat: string, lng: string) => void;
};

const mapStyle = "https://tiles.openfreemap.org/styles/liberty";
setWorkerUrl(workerUrl);

function parsePoint(latText: string, lngText: string): MapPoint | null {
  const normalizedLat = latText.trim().replace(",", ".");
  const normalizedLng = lngText.trim().replace(",", ".");
  if (!normalizedLat || !normalizedLng) return null;
  const lat = Number(normalizedLat);
  const lng = Number(normalizedLng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return { lat, lng };
}

function formatCoordinate(value: number) {
  return value.toFixed(6);
}

function toLngLat(point: MapPoint): [number, number] {
  return [point.lng, point.lat];
}

function pointKey(point: MapPoint | null) {
  return point ? `${point.lat.toFixed(7)}:${point.lng.toFixed(7)}` : "none";
}

export function OfficeLocationMap({
  addressLabel,
  coordinates,
  manualLat,
  manualLng,
  onManualLocationChange
}: OfficeLocationMapProps) {
  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const markerRef = useRef<Marker | null>(null);

  const manualPoint = useMemo(() => parsePoint(manualLat, manualLng), [manualLat, manualLng]);
  const backendPoint = coordinates ? { lat: coordinates.lat, lng: coordinates.lng } : null;
  const activePoint = manualPoint ?? backendPoint;
  const [draftPoint, setDraftPoint] = useState<MapPoint | null>(activePoint);
  const [mapUnavailable, setMapUnavailable] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const activePointKey = pointKey(activePoint);
  const hasPoint = Boolean(activePoint);

  function commitPoint(point: MapPoint) {
    const roundedPoint = {
      lat: Number(formatCoordinate(point.lat)),
      lng: Number(formatCoordinate(point.lng))
    };
    setDraftPoint(roundedPoint);
    markerRef.current?.setLngLat(toLngLat(roundedPoint));
    mapRef.current?.panTo(toLngLat(roundedPoint));
    onManualLocationChange(formatCoordinate(roundedPoint.lat), formatCoordinate(roundedPoint.lng));
  }

  useEffect(() => {
    setDraftPoint(activePoint);

    if (!activePoint || !mapRef.current || !markerRef.current) return;

    markerRef.current.setLngLat(toLngLat(activePoint));
    mapRef.current.jumpTo({ center: toLngLat(activePoint), zoom: manualPoint ? 18 : Math.max(mapRef.current.getZoom(), 16) });
    mapRef.current.resize();
  }, [activePointKey, manualPoint]);

  useEffect(() => {
    if (!mapNodeRef.current || !activePoint || mapRef.current) return;

    setMapUnavailable(false);
    setMapReady(false);
    let map: Map;
    try {
      map = new Map({
        container: mapNodeRef.current,
        style: mapStyle,
        center: toLngLat(activePoint),
        zoom: manualPoint ? 18 : 16,
        maxZoom: 19,
        attributionControl: false,
        scrollZoom: false,
        dragRotate: false,
        pitchWithRotate: false
      });
    } catch {
      setMapUnavailable(true);
      return;
    }

    map.addControl(new NavigationControl({ showCompass: false }), "top-left");
    map.addControl(new AttributionControl({ compact: true }), "bottom-right");
    map.on("error", () => setMapUnavailable(true));
    map.on("idle", () => {
      if (map.areTilesLoaded()) {
        setMapReady(true);
        setMapUnavailable(false);
      }
    });
    const marker = new Marker({ color: "#f4d264", draggable: true, anchor: "bottom" })
      .setLngLat(toLngLat(activePoint))
      .addTo(map);
    marker.getElement().setAttribute("aria-label", "Pino da localização do escritório");

    marker.on("dragend", () => {
      const next = marker.getLngLat();
      commitPoint({ lat: next.lat, lng: next.lng });
    });

    const handleMapClick = ({ lngLat }: MapMouseEvent) => {
      if (!map.isStyleLoaded() || !map.areTilesLoaded()) return;
      commitPoint({ lat: lngLat.lat, lng: lngLat.lng });
    };
    map.on("click", handleMapClick);

    mapRef.current = map;
    markerRef.current = marker;
    setDraftPoint(activePoint);

    return () => {
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [hasPoint]);

  const statusLabel =
    manualPoint || (coordinates?.confidence === "high" && (coordinates.precision === "street" || coordinates.precision === "manual"))
      ? "Validada"
      : coordinates
        ? "Aproximada"
        : "Pendente";

  return (
    <section className="office-map-card" aria-label="Confirmacao da localizacao do advogado">
      <div className="office-map-header">
        <div>
          <p className="eyebrow">Localizacao</p>
          <h3>Confirmar no mapa</h3>
        </div>
        <span className={`office-map-status ${statusLabel === "Validada" ? "validated" : ""}`}>{statusLabel}</span>
      </div>

      {activePoint ? (
        <div className="office-map-canvas" ref={mapNodeRef} />
      ) : (
        <div className="office-map-empty">Consulte o CEP para carregar o mapa.</div>
      )}

      {mapUnavailable && activePoint ? (
        <p className="office-map-fallback" role="status">
          O mapa não carregou. Você pode{" "}
          <a href={`https://www.openstreetmap.org/?mlat=${activePoint.lat}&mlon=${activePoint.lng}#map=18/${activePoint.lat}/${activePoint.lng}`} target="_blank" rel="noreferrer">
            abrir o ponto no OpenStreetMap
          </a>{" "}ou informar latitude e longitude manualmente.
        </p>
      ) : null}
      <div className="office-map-actions">
        <small>
          {addressLabel || "Endereço operacional do advogado"}
          {coordinates && !manualPoint ? (
            <>
              <br />
              Ponto sugerido pelo CEP {formatCoordinate(coordinates.lat)}, {formatCoordinate(coordinates.lng)}
            </>
          ) : null}
        </small>
        <button
          className="secondary-action"
          disabled={!draftPoint || !mapReady || mapUnavailable}
          onClick={() => {
            if (draftPoint) commitPoint(draftPoint);
          }}
          type="button"
        >
          Usar ponto do pin
        </button>
      </div>
    </section>
  );
}
