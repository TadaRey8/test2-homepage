"use client";

import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Icon } from "leaflet";

type MapCardViewProps = {
  lat: number;
  lng: number;
  resortName: string;
};

const markerIcon = new Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export function MapCardView({ lat, lng, resortName }: MapCardViewProps) {
  const center = useMemo(() => [lat, lng] as [number, number], [lat, lng]);

  return (
    <div className="clay-card overflow-hidden p-3 text-ink">
      <div className="h-[300px] overflow-hidden rounded-xl border-[3px] border-ink md:h-[360px]">
        <MapContainer center={center} zoom={12} scrollWheelZoom={false} className="h-full w-full" aria-label="旅行先の地図">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={center} icon={markerIcon}>
            <Popup>{resortName}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
