"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Users, Building2, X, Filter } from "lucide-react";

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const CircleMarker = dynamic(
  () => import("react-leaflet").then((mod) => mod.CircleMarker),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("react-leaflet").then((mod) => mod.Tooltip),
  { ssr: false }
);

// Store data with better spacing for Zimbabwe coordinates
const storeData = [
  // Harare Region - expanded with more stores
  {
    id: 1,
    name: "Harare CBD Store",
    region: "Harare",
    lat: -17.8292,
    lng: 31.0522,
    status: "excellent",
    performance: 96,
    employees: 45,
    manager: "John Doe",
    address: "Corner First St & Union Ave, Harare",
    completedTasks: 234,
    pendingTasks: 3,
  },
  {
    id: 2,
    name: "Avondale Branch",
    region: "Harare",
    lat: -17.7847,
    lng: 31.0469,
    status: "good",
    performance: 91,
    employees: 38,
    manager: "Mike Wilson",
    address: "Avondale Shopping Centre, Harare",
    completedTasks: 198,
    pendingTasks: 8,
  },
  {
    id: 3,
    name: "Eastgate Store",
    region: "Harare",
    lat: -17.8219,
    lng: 31.0856,
    status: "excellent",
    performance: 94,
    employees: 52,
    manager: "Sarah Johnson",
    address: "Eastgate Mall, Harare",
    completedTasks: 267,
    pendingTasks: 5,
  },
  {
    id: 4,
    name: "Westgate Branch",
    region: "Harare",
    lat: -17.8067,
    lng: 30.9633,
    status: "good",
    performance: 89,
    employees: 41,
    manager: "David Smith",
    address: "Westgate Shopping Centre, Harare",
    completedTasks: 189,
    pendingTasks: 12,
  },
  {
    id: 14,
    name: "Borrowdale Store",
    region: "Harare",
    lat: -17.7633,
    lng: 31.0833,
    status: "excellent",
    performance: 93,
    employees: 47,
    manager: "Patricia Mukamuri",
    address: "Borrowdale Village, Harare",
    completedTasks: 221,
    pendingTasks: 6,
  },
  {
    id: 15,
    name: "Belgravia Branch",
    region: "Harare",
    lat: -17.8133,
    lng: 31.0367,
    status: "good",
    performance: 88,
    employees: 34,
    manager: "Trevor Chigumba",
    address: "Belgravia Shopping Centre, Harare",
    completedTasks: 178,
    pendingTasks: 9,
  },
  {
    id: 16,
    name: "Mbare Store",
    region: "Harare",
    lat: -17.8667,
    lng: 31.0333,
    status: "average",
    performance: 76,
    employees: 28,
    manager: "Tendai Mapfumo",
    address: "Mbare Musika, Harare",
    completedTasks: 142,
    pendingTasks: 16,
  },
  {
    id: 17,
    name: "Highlands Store",
    region: "Harare",
    lat: -17.7967,
    lng: 31.0733,
    status: "good",
    performance: 86,
    employees: 39,
    manager: "Chipo Nyamande",
    address: "Highlands Shopping Centre, Harare",
    completedTasks: 165,
    pendingTasks: 11,
  },

  // Bulawayo Region - expanded
  {
    id: 5,
    name: "Bulawayo Main",
    region: "Bulawayo",
    lat: -20.1569,
    lng: 28.5903,
    status: "excellent",
    performance: 94,
    employees: 48,
    manager: "Jane Smith",
    address: "Fife Street, Bulawayo",
    completedTasks: 245,
    pendingTasks: 4,
  },
  {
    id: 6,
    name: "Ascot Shopping Centre",
    region: "Bulawayo",
    lat: -20.1133,
    lng: 28.6367,
    status: "good",
    performance: 87,
    employees: 35,
    manager: "Peter Moyo",
    address: "Ascot Shopping Centre, Bulawayo",
    completedTasks: 176,
    pendingTasks: 9,
  },
  {
    id: 7,
    name: "Nkulumane Store",
    region: "Bulawayo",
    lat: -20.2033,
    lng: 28.5467,
    status: "average",
    performance: 82,
    employees: 29,
    manager: "Grace Ndlovu",
    address: "Nkulumane Shopping Centre, Bulawayo",
    completedTasks: 156,
    pendingTasks: 15,
  },
  {
    id: 18,
    name: "Pumula Store",
    region: "Bulawayo",
    lat: -20.1833,
    lng: 28.5333,
    status: "good",
    performance: 85,
    employees: 32,
    manager: "Nomsa Sibanda",
    address: "Pumula Shopping Centre, Bulawayo",
    completedTasks: 168,
    pendingTasks: 12,
  },
  {
    id: 19,
    name: "Cowdray Park Branch",
    region: "Bulawayo",
    lat: -20.2167,
    lng: 28.4833,
    status: "average",
    performance: 79,
    employees: 26,
    manager: "Blessing Ncube",
    address: "Cowdray Park, Bulawayo",
    completedTasks: 134,
    pendingTasks: 18,
  },
  {
    id: 20,
    name: "Hillside Store",
    region: "Bulawayo",
    lat: -20.1267,
    lng: 28.6133,
    status: "good",
    performance: 90,
    employees: 42,
    manager: "Sipho Dube",
    address: "Hillside Shopping Centre, Bulawayo",
    completedTasks: 195,
    pendingTasks: 7,
  },

  // Mutare Region - expanded
  {
    id: 8,
    name: "Mutare Central",
    region: "Mutare",
    lat: -18.9707,
    lng: 32.6473,
    status: "good",
    performance: 89,
    employees: 42,
    manager: "Lisa Brown",
    address: "Main Street, Mutare",
    completedTasks: 201,
    pendingTasks: 7,
  },
  {
    id: 9,
    name: "Sakubva Store",
    region: "Mutare",
    lat: -18.9933,
    lng: 32.6133,
    status: "average",
    performance: 78,
    employees: 31,
    manager: "Robert Chikwanha",
    address: "Sakubva Township, Mutare",
    completedTasks: 145,
    pendingTasks: 18,
  },
  {
    id: 10,
    name: "Dangamvura Branch",
    region: "Mutare",
    lat: -18.93,
    lng: 32.7033,
    status: "good",
    performance: 85,
    employees: 36,
    manager: "Mary Zimunya",
    address: "Dangamvura Shopping Centre, Mutare",
    completedTasks: 167,
    pendingTasks: 11,
  },
  {
    id: 21,
    name: "Chikanga Store",
    region: "Mutare",
    lat: -18.9467,
    lng: 32.6833,
    status: "good",
    performance: 87,
    employees: 38,
    manager: "Farai Mukamuri",
    address: "Chikanga Shopping Centre, Mutare",
    completedTasks: 174,
    pendingTasks: 10,
  },
  {
    id: 22,
    name: "Zimunya Store",
    region: "Mutare",
    lat: -19.0133,
    lng: 32.5833,
    status: "average",
    performance: 81,
    employees: 29,
    manager: "Yvonne Chigumba",
    address: "Zimunya Township, Mutare",
    completedTasks: 149,
    pendingTasks: 14,
  },

  // Gweru Region - expanded
  {
    id: 11,
    name: "Gweru Plaza",
    region: "Gweru",
    lat: -19.45,
    lng: 29.8167,
    status: "good",
    performance: 87,
    employees: 39,
    manager: "Tom Davis",
    address: "Main Street, Gweru",
    completedTasks: 183,
    pendingTasks: 8,
  },
  {
    id: 12,
    name: "Mkoba Store",
    region: "Gweru",
    lat: -19.4867,
    lng: 29.8533,
    status: "average",
    performance: 81,
    employees: 33,
    manager: "Faith Mukamuri",
    address: "Mkoba Shopping Centre, Gweru",
    completedTasks: 158,
    pendingTasks: 14,
  },
  {
    id: 13,
    name: "Senga Store",
    region: "Gweru",
    lat: -19.4133,
    lng: 29.78,
    status: "good",
    performance: 84,
    employees: 37,
    manager: "James Moyo",
    address: "Senga Shopping Centre, Gweru",
    completedTasks: 172,
    pendingTasks: 10,
  },
  {
    id: 23,
    name: "Ascot Gweru Branch",
    region: "Gweru",
    lat: -19.4333,
    lng: 29.8467,
    status: "excellent",
    performance: 92,
    employees: 44,
    manager: "Precious Mpofu",
    address: "Ascot Shopping Centre, Gweru",
    completedTasks: 208,
    pendingTasks: 5,
  },
  {
    id: 24,
    name: "Mambo Store",
    region: "Gweru",
    lat: -19.4667,
    lng: 29.7833,
    status: "good",
    performance: 86,
    employees: 35,
    manager: "Kudakwashe Nyoni",
    address: "Mambo Township, Gweru",
    completedTasks: 171,
    pendingTasks: 9,
  },
  {
    id: 25,
    name: "Nehosho Store",
    region: "Gweru",
    lat: -19.4767,
    lng: 29.8633,
    status: "average",
    performance: 77,
    employees: 30,
    manager: "Melody Chivasa",
    address: "Nehosho Shopping Centre, Gweru",
    completedTasks: 138,
    pendingTasks: 17,
  },
];

// Region centers for map focusing
const regionCenters = {
  all: { lat: -19.0154, lng: 29.1549, zoom: 7 },
  Harare: { lat: -17.8292, lng: 31.0522, zoom: 11 },
  Bulawayo: { lat: -20.1569, lng: 28.5903, zoom: 11 },
  Mutare: { lat: -18.9707, lng: 32.6473, zoom: 11 },
  Gweru: { lat: -19.45, lng: 29.8167, zoom: 11 },
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "excellent":
      return "#22c55e"; // green
    case "good":
      return "#3b82f6"; // blue
    case "average":
      return "#f59e0b"; // yellow
    case "poor":
      return "#ef4444"; // red
    default:
      return "#6b7280"; // gray
  }
};

const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "excellent":
      return "default";
    case "good":
      return "secondary";
    case "average":
      return "outline";
    case "poor":
      return "destructive";
    default:
      return "secondary";
  }
};

interface StoreMapProps {
  className?: string;
}

export default function StoreMap({ className }: StoreMapProps) {
  const router = useRouter();
  const [selectedStore, setSelectedStore] = useState<
    (typeof storeData)[0] | null
  >(null);
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [isClient, setIsClient] = useState(false);
  const [mapKey, setMapKey] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Filter stores based on selected region
  const filteredStores =
    selectedRegion === "all"
      ? storeData
      : storeData.filter((store) => store.region === selectedRegion);

  // Get map center and zoom based on selected region
  const mapCenter =
    regionCenters[selectedRegion as keyof typeof regionCenters] ||
    regionCenters.all;

  // Force map re-render when region changes
  useEffect(() => {
    setMapKey((prev) => prev + 1);
  }, [selectedRegion]);

  if (!isClient) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Store Locations Map
          </CardTitle>
          <CardDescription>
            Loading interactive map of all store locations...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Loading map...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Store Locations Map
              </CardTitle>
              <CardDescription>
                Interactive map showing {filteredStores.length} stores
                {selectedRegion !== "all"
                  ? ` in ${selectedRegion}`
                  : " across Zimbabwe"}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 relative z-10">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by region" />
                </SelectTrigger>
                <SelectContent className="z-[1001]">
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="Harare">Harare</SelectItem>
                  <SelectItem value="Bulawayo">Bulawayo</SelectItem>
                  <SelectItem value="Mutare">Mutare</SelectItem>
                  <SelectItem value="Gweru">Gweru</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="h-96 rounded-lg overflow-hidden border">
              <MapContainer
                key={mapKey}
                center={[mapCenter.lat, mapCenter.lng]}
                zoom={mapCenter.zoom}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filteredStores.map((store) => (
                  <CircleMarker
                    key={store.id}
                    center={[store.lat, store.lng]}
                    radius={8}
                    fillColor={getStatusColor(store.status)}
                    color="#ffffff"
                    weight={2}
                    opacity={1}
                    fillOpacity={0.8}
                    eventHandlers={{
                      click: () => setSelectedStore(store),
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -10]} opacity={0.9}>
                      <div className="text-center">
                        <div className="font-semibold">{store.name}</div>
                        <div className="text-sm text-gray-600">
                          {store.region}
                        </div>
                        <div className="text-sm">
                          <span
                            className={`font-medium ${
                              store.status === "excellent"
                                ? "text-green-600"
                                : store.status === "good"
                                ? "text-blue-600"
                                : store.status === "average"
                                ? "text-yellow-600"
                                : "text-red-600"
                            }`}
                          >
                            {store.performance}% Performance
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Click for details
                        </div>
                      </div>
                    </Tooltip>
                  </CircleMarker>
                ))}
              </MapContainer>
            </div>

            {/* Store Details Modal */}
            {selectedStore && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-[1000]">
                <Card className="w-full max-w-md mx-4">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          {selectedStore.name}
                        </CardTitle>
                        <CardDescription>
                          {selectedStore.region} Region
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedStore(null)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Status</span>
                      <Badge
                        variant={getStatusBadgeVariant(selectedStore.status)}
                      >
                        {selectedStore.status.charAt(0).toUpperCase() +
                          selectedStore.status.slice(1)}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                          Performance
                        </p>
                        <p className="text-2xl font-bold text-primary">
                          {selectedStore.performance}%
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                          Employees
                        </p>
                        <p className="text-2xl font-bold">
                          {selectedStore.employees}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Completed Tasks</span>
                        <span className="font-semibold text-green-600">
                          {selectedStore.completedTasks}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Pending Tasks</span>
                        <span className="font-semibold text-orange-600">
                          {selectedStore.pendingTasks}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t">
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Store Manager</p>
                        <p className="text-sm text-muted-foreground">
                          {selectedStore.manager}
                        </p>
                      </div>
                      <div className="space-y-1 mt-2">
                        <p className="text-sm font-medium">Address</p>
                        <p className="text-sm text-muted-foreground">
                          {selectedStore.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => {
                          router.push(
                            `/dashboard/executive-manager/stores/${selectedStore.id}`
                          );
                          setSelectedStore(null);
                        }}
                      >
                        <Building2 className="h-4 w-4 mr-2" />
                        View Store Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Users className="h-4 w-4 mr-2" />
                        Manage Team
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Legend and Stats */}
          <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 border border-white"></div>
                <span>Excellent (90%+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 border border-white"></div>
                <span>Good (80-89%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500 border border-white"></div>
                <span>Average (70-79%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 border border-white"></div>
                <span>Poor (&lt;70%)</span>
              </div>
            </div>

            {selectedRegion !== "all" && (
              <div className="text-sm text-muted-foreground">
                Showing {filteredStores.length} stores in {selectedRegion}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
