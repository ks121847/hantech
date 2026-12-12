import { useEffect, useMemo, useRef, useState } from "react";
import { CircleMarker, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";
import { Box, Maximize, Minus, Move, Plus, RotateCcw } from "lucide-react";
import "leaflet/dist/leaflet.css";
import { sceneColor } from "./palette";

const CENTER: [number, number] = [47.2692, 11.4041];
const INITIAL_ZOOM = 14;

export default function RealWorldMap({ onClose }: { onClose: () => void }) {
  const [map, setMap] = useState<LeafletMap | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const accent = useMemo(() => sceneColor("--scene-boundary").getStyle(), []);

  useEffect(() => {
    let mounted = true;
    let resizeTimer: number | undefined;
    const resize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (mounted && host.current?.isConnected) map?.invalidateSize({ pan: false });
      }, 60);
    };
    document.addEventListener("fullscreenchange", resize);
    return () => {
      mounted = false;
      window.clearTimeout(resizeTimer);
      document.removeEventListener("fullscreenchange", resize);
    };
  }, [map]);

  const fullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await host.current?.requestFullscreen();
  };

  return (
    <div className="real-world-map" ref={host} aria-label="Interactive map of Innsbruck, Austria">
      <MapContainer
        ref={setMap}
        className="real-world-leaflet"
        center={CENTER}
        zoom={INITIAL_ZOOM}
        minZoom={3}
        maxZoom={19}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom
        keyboard
        worldCopyJump
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <CircleMarker
          center={CENTER}
          radius={8}
          pathOptions={{ color: accent, fillColor: accent, fillOpacity: 0.85, weight: 2 }}
        >
          <Tooltip direction="top" offset={[0, -8]}>
            Innsbruck public sample area
          </Tooltip>
        </CircleMarker>
      </MapContainer>
      <span className="real-map-badge">Real-world map · Innsbruck, Austria</span>
      <div className="real-map-controls" aria-label="Real-world map controls">
        <button onClick={onClose} aria-label="Return to 3D terrain" title="Return to 3D terrain">
          <Box size={17} />
        </button>
        <button onClick={fullscreen} aria-label="Expand real-world map" title="Full screen">
          <Maximize size={17} />
        </button>
        <button onClick={() => map?.zoomIn()} aria-label="Zoom map in" title="Zoom in">
          <Plus size={17} />
        </button>
        <button onClick={() => map?.zoomOut()} aria-label="Zoom map out" title="Zoom out">
          <Minus size={17} />
        </button>
        <button
          onClick={() => map?.setView(CENTER, INITIAL_ZOOM)}
          aria-label="Reset real-world map"
          title="Reset map"
        >
          <RotateCcw size={17} />
        </button>
      </div>
      <span className="real-map-instruction">
        <Move size={13} /> Drag to pan · double-click or use + / − to zoom · page scroll stays free
      </span>
    </div>
  );
}
