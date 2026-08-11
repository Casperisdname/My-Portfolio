"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Inter } from "next/font/google";
import {
  ArrowLeft,
  Navigation,
  User,
  Phone,
  MessageSquare,
  Clock,
  Layers,
  ChevronUp,
  ChevronDown,
  Plus,
  Minus,
  LocateFixed,
  Zap,
  Radio,
  Wifi,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function RouteMapPage() {
  const params = useParams();
  const trackingId = params?.id || "PULSE-8921-X";
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showTraffic, setShowTraffic] = useState(true);

  const telemetry = {
    id: trackingId,
    courier: {
      name: "John Doe",
      vehicle: "Yamaha Bike (FKJ 731 EE)",
      phone: "+2348056789850",
      whatsapp: "2348056789850",
      speed: "42 km/h",
      battery: "88%",
      gpsSignal: "Strong (4G)",
    },
    recipient: {
      name: "Janet Fox",
      address: "14 Allen Avenue, Ikeja, Lagos",
      eta: "4:30 PM",
    },
    origin: "Minna Hub",
    destination: "Ikeja, Lagos",
    currentLocation: "Lagos-Ibadan Expwy",
  };

  return (
    <div
      className={`${inter.className} relative h-screen w-screen bg-slate-50/60 overflow-hidden text-gray-800 antialiased selection:bg-blue-500 selection:text-white`}
    >
      {/* Full-Page Ambient Background Layer matching Home & Track pages */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-400/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-indigo-300/25 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 -left-20 w-[500px] h-[500px] bg-sky-300/25 blur-[120px] rounded-full" />
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -800;
          }
        }
        .animate-dash {
          animation: dash 15s linear infinite;
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .animate-pulse-ring {
          animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }
      `}</style>

      {/* Light Vector Map Engine Canvas */}
      <div
        className="absolute inset-0 w-full h-full transition-transform duration-300 ease-out flex items-center justify-center z-10"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        <svg
          className="w-full h-full min-w-[1000px] min-h-[700px]"
          viewBox="0 0 1000 700"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Gradient Line for Active Navigation Route */}
            <linearGradient
              id="route-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="50%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            {/* Soft Shadow Filter for Route and Pins */}
            <filter
              id="route-glow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Water/Lagoon Feature (Soft Light Blue Accent) */}
          <path
            d="M 650 700 Q 750 500 1000 450 L 1000 700 Z"
            fill="#e0f2fe"
            opacity="0.7"
          />

          {/* Secondary Road Network (Light City Grid Lines) */}
          <g
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          >
            <line x1="50" y1="200" x2="950" y2="200" />
            <line x1="50" y1="450" x2="950" y2="450" />
            <line x1="200" y1="50" x2="200" y2="650" />
            <line x1="500" y1="50" x2="500" y2="650" />
            <line x1="780" y1="50" x2="780" y2="650" />
            <path d="M 100 100 C 300 150, 400 350, 900 300" fill="none" />
            <path d="M 50 550 C 350 400, 600 600, 950 500" fill="none" />
          </g>

          {/* Traffic Overlay Layer */}
          {showTraffic && (
            <g opacity="0.45" strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M 420 310 Q 500 250 580 200" stroke="#f87171" />
              <path d="M 220 480 Q 300 420 380 340" stroke="#fbbf24" />
            </g>
          )}

          {/* Main Highway Base Line */}
          <path
            d="M 100 580 C 250 520, 380 340, 520 280 C 620 230, 720 180, 880 120"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Active Navigation Route Path */}
          <path
            d="M 100 580 C 250 520, 380 340, 520 280 C 620 230, 720 180, 880 120"
            fill="none"
            stroke="url(#route-gradient)"
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#route-glow)"
          />

          {/* Animated Route Flow Dots */}
          <path
            d="M 100 580 C 250 520, 380 340, 520 280 C 620 230, 720 180, 880 120"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 18"
            className="animate-dash"
            opacity="0.9"
          />

          {/* Map Typography & Area Labels */}
          <g
            fill="#94a3b8"
            fontSize="10"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            <text x="140" y="540">
              MINNA EXPRESSWAY
            </text>
            <text x="360" y="380">
              LAGOS-IBADAN EXPWY
            </text>
            <text x="640" y="240">
              IKEJA CENTRAL HUB
            </text>
            <text x="760" y="520">
              LAGOO N COASTAL
            </text>
          </g>
        </svg>

        {/* Origin Waypoint Pin */}
        <div className="absolute left-[12%] bottom-[20%] flex flex-col items-center -translate-x-1/2 translate-y-1/2 pointer-events-none">
          <div className="w-5 h-5 rounded-full bg-blue-600 border-2 border-white shadow-md shadow-blue-500/30 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white" />
          </div>
          <span className="mt-2 text-[10px] font-bold bg-white/90 text-gray-700 border border-gray-200 px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md">
            {telemetry.origin}
          </span>
        </div>

        {/* LIVE RIDER MARKER */}
        <div className="absolute left-[52%] top-[40%] flex flex-col items-center -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-700">
          {/* Radar Pulse Effect */}
          <div className="absolute w-16 h-16 bg-emerald-400/30 rounded-full animate-pulse-ring" />

          {/* Rider Icon Badge */}
          <div className="relative z-10 w-11 h-11 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 text-white border-2 border-white transform -rotate-12 hover:rotate-0 transition-transform">
            <Navigation className="w-5 h-5 fill-current transform rotate-45" />
          </div>

          {/* Rider Telemetry Badge */}
          <div className="mt-2.5 bg-white/95 border border-emerald-200/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md text-center space-y-0.5 min-w-[120px]">
            <div className="flex items-center justify-center space-x-1 text-emerald-700">
              <Radio className="w-3 h-3 animate-pulse" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider">
                {telemetry.courier.name}
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-[9px] text-gray-500 font-mono">
              <span className="flex items-center space-x-0.5">
                <Zap className="w-2.5 h-2.5 text-amber-500" />
                <span>{telemetry.courier.speed}</span>
              </span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold">Active</span>
            </div>
          </div>
        </div>

        {/* Destination Waypoint Pin */}
        <div className="absolute right-[14%] top-[18%] flex flex-col items-center translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-5 h-5 rounded-full bg-emerald-600 border-2 border-white shadow-md shadow-emerald-500/30 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white" />
          </div>
          <span className="mt-2 text-[10px] font-bold bg-white/90 text-gray-700 border border-gray-200 px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md">
            {telemetry.destination}
          </span>
        </div>
      </div>

      {/* Map Control Sidebar */}
      <div className="absolute right-4 top-20 z-20 flex flex-col space-y-2">
        <button
          onClick={() => setZoomLevel((prev) => Math.min(prev + 0.25, 1.75))}
          className="w-10 h-10 bg-white/90 hover:bg-white border border-gray-200/80 rounded-2xl flex items-center justify-center text-gray-700 backdrop-blur-md transition shadow-sm active:scale-95"
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoomLevel((prev) => Math.max(prev - 0.25, 0.75))}
          className="w-10 h-10 bg-white/90 hover:bg-white border border-gray-200/80 rounded-2xl flex items-center justify-center text-gray-700 backdrop-blur-md transition shadow-sm active:scale-95"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoomLevel(1)}
          className="w-10 h-10 bg-white/90 hover:bg-white border border-gray-200/80 rounded-2xl flex items-center justify-center text-blue-600 backdrop-blur-md transition shadow-sm active:scale-95"
          title="Re-center Rider"
        >
          <LocateFixed className="w-4 h-4" />
        </button>
        <button
          onClick={() => setShowTraffic(!showTraffic)}
          className={`w-10 h-10 border border-gray-200/80 rounded-2xl flex items-center justify-center backdrop-blur-md transition shadow-sm active:scale-95 ${
            showTraffic
              ? "bg-blue-600 text-white border-blue-500"
              : "bg-white/90 text-gray-400"
          }`}
          title="Toggle Traffic Layer"
        >
          <Layers className="w-4 h-4" />
        </button>
      </div>

      {/* Top Header Navigation */}
      <header className="absolute top-4 left-4 right-4 z-20 max-w-md mx-auto flex items-center justify-between">
        <Link
          href={`/track/${telemetry.id}`}
          className="w-10 h-10 bg-white/90 hover:bg-white border border-gray-200/80 rounded-2xl flex items-center justify-center text-gray-700 backdrop-blur-md transition-all shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="bg-white/90 backdrop-blur-md border border-gray-200/80 px-4 py-2 rounded-2xl shadow-sm flex items-center space-x-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-gray-900">
            #{telemetry.id}
          </span>
          <span className="text-[10px] text-emerald-700 font-mono bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60 font-medium">
            LIVE GPS
          </span>
        </div>

        <div className="w-10 h-10 bg-white/90 border border-gray-200/80 rounded-2xl flex items-center justify-center text-blue-600 backdrop-blur-md shadow-sm">
          <Wifi className="w-4 h-4" />
        </div>
      </header>

      {/* Bottom Telemetry Drawer */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-20 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-x border-gray-200/80 rounded-t-3xl shadow-2xl transition-all duration-300 ${
          drawerOpen ? "translate-y-0" : "translate-y-[calc(100%-56px)]"
        }`}
      >
        {/* Toggle Bar */}
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className="w-full py-3 flex flex-col items-center justify-center cursor-pointer border-b border-gray-100"
        >
          <div className="w-10 h-1 bg-gray-300 rounded-full mb-1" />
          <div className="flex items-center space-x-1 text-[11px] font-semibold text-gray-400">
            <span>
              {drawerOpen ? "Collapse Telemetry" : "Expand Delivery Details"}
            </span>
            {drawerOpen ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </div>
        </button>

        {/* Telemetry Drawer Content */}
        <div className="p-5 space-y-4 max-h-[50vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  {telemetry.recipient.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {telemetry.recipient.address}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-400 uppercase font-bold block">
                ETA
              </span>
              <span className="text-sm font-extrabold text-emerald-700 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{telemetry.recipient.eta}</span>
              </span>
            </div>
          </div>

          <div className="bg-slate-50/80 border border-gray-200/80 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  JD
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">
                  {telemetry.courier.name}
                </p>
                <p className="text-xs text-gray-500">
                  {telemetry.courier.vehicle}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <a
                href={`tel:${telemetry.courier.phone}`}
                className="p-2.5 bg-slate-200/70 hover:bg-slate-200 text-gray-700 rounded-xl border border-gray-300/60 transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${telemetry.courier.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm shadow-emerald-500/20 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-gray-400">
              <span>Transit Progress</span>
              <span className="text-blue-600">En Route to Zone 3</span>
            </div>
            <div className="relative pl-6 space-y-4 text-sm before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                <p className="text-[10px] uppercase font-semibold text-gray-400">
                  Origin Dispatch
                </p>
                <p className="font-semibold text-gray-800">
                  {telemetry.origin}
                </p>
              </div>
              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100 animate-pulse" />
                <p className="text-[10px] uppercase font-semibold text-gray-400">
                  Current Position
                </p>
                <p className="font-semibold text-emerald-700">
                  {telemetry.currentLocation}
                </p>
              </div>
              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 w-3 h-3 rounded-full bg-gray-300 border-2 border-gray-200" />
                <p className="text-[10px] uppercase font-semibold text-gray-400">
                  Destination
                </p>
                <p className="font-semibold text-gray-500">
                  {telemetry.destination}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
