"use client";

import { useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  Search,
  Package,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronRight,
  MapPin,
  X,
  User,
  ShieldCheck,
  FileText,
  Truck,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function TrackingDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDeliveredItem, setSelectedDeliveredItem] = useState(null);

  // Shipments List
  const shipments = [
    {
      id: "PULSE-8921-X",
      status: "In Transit",
      statusType: "active", // First item goes to Live Tracking/Map
      origin: "Minna Hub",
      destination: "Ikeja, Lagos",
      eta: "Today, 4:30 PM",
      courier: "John Doe (Yamaha Bike)",
      itemDescription: "2x Tech Accessories & Gaming Gear",
      deliveredAt: null,
      address: "14 Allen Avenue, Ikeja, Lagos",
    },
    {
      id: "PULSE-7104-B",
      status: "Delivered",
      statusType: "delivered",
      origin: "Abuja Office",
      destination: "Yaba, Lagos",
      eta: "Delivered",
      courier: "Suleiman Ibrahim",
      itemDescription: "1x Ergonomic Desk Chair",
      deliveredAt: "Yesterday at 2:15 PM",
      address: "22 Commercial Avenue, Yaba, Lagos",
    },
    {
      id: "PULSE-6032-M",
      status: "Delivered",
      statusType: "delivered",
      origin: "Kano Central",
      destination: "Lekki Phase 1, Lagos",
      eta: "Delivered",
      courier: "Victor Nwosu",
      itemDescription: "3x Wireless Earbuds & Charger",
      deliveredAt: "Aug 8, 2026 at 11:40 AM",
      address: "Plot 12 Admiralty Way, Lekki Phase 1",
    },
    {
      id: "PULSE-5120-K",
      status: "Delivered",
      statusType: "delivered",
      origin: "Port Harcourt",
      destination: "Victoria Island, Lagos",
      eta: "Delivered",
      courier: "Emmanuel Bassey",
      itemDescription: "1x Custom Mechanical Keyboard",
      deliveredAt: "Aug 2, 2026 at 5:10 PM",
      address: "5 Adeola Hopewell St, Victoria Island",
    },
  ];

  const filteredShipments = shipments.filter(
    (item) =>
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.destination.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div
      className={`${inter.className} min-h-screen bg-slate-50/60 text-slate-800 antialiased relative overflow-x-hidden selection:bg-blue-500 selection:text-white`}
    >
      {/* Ambient Light Glow Overlay */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-400/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-indigo-300/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 -left-20 w-[500px] h-[500px] bg-sky-300/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8 sm:py-12 space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 font-black text-lg">
              P
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Pulse Express
              </h1>
              <p className="text-xs text-slate-500">Live Delivery Tracking</p>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-sm flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">
              4 Shipments
            </span>
          </div>
        </header>

        {/* Quick Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Tracking ID or Destination..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all shadow-sm"
          />
        </div>

        {/* Shipments Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Your Deliveries
            </h2>
            <span className="text-xs text-slate-400">
              1 Active • 3 Completed
            </span>
          </div>

          <div className="space-y-3">
            {filteredShipments.map((item, index) => {
              // FIRST ITEM: Goes to Live Tracking Page
              if (index === 0 && item.statusType === "active") {
                return (
                  <Link
                    key={item.id}
                    href={`/track/${item.id}`}
                    className="block group bg-white/90 hover:bg-white backdrop-blur-md border border-blue-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      <span>Live Track</span>
                    </div>

                    <div className="flex items-start justify-between mb-3 pr-16">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                          <Truck className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-blue-600">
                            #{item.id}
                          </span>
                          <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                            {item.destination}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-1 mb-4">
                      {item.itemDescription}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                      <div className="flex items-center space-x-1.5 text-slate-600 font-medium">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        <span>ETA: {item.eta}</span>
                      </div>
                      <span className="text-blue-600 font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                        <span>View Live Map</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              }

              // OTHER ITEMS: Open Item Details Modal
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedDeliveredItem(item)}
                  className="cursor-pointer group bg-white/80 hover:bg-white backdrop-blur-md border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:shadow transition-all flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-slate-500">
                          #{item.id}
                        </span>
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200/60 font-semibold">
                          Delivered
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-800">
                        {item.destination}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-400 group-hover:text-slate-600">
                    <span className="text-xs hidden sm:inline">Details</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DELIVERED ITEM DETAILS MODAL */}
      {selectedDeliveredItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={() => setSelectedDeliveredItem(null)}
              className="absolute right-4 top-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-slate-400">
                  #{selectedDeliveredItem.id}
                </span>
                <h3 className="font-bold text-lg text-slate-900">
                  Package Delivered
                </h3>
              </div>
            </div>

            {/* Item Info Cards */}
            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="flex items-center space-x-1.5 font-medium">
                    <Package className="w-3.5 h-3.5 text-blue-500" />
                    <span>Contents</span>
                  </span>
                  <span className="font-bold text-slate-800">
                    {selectedDeliveredItem.itemDescription}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span className="flex items-center space-x-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Delivery Time</span>
                  </span>
                  <span className="font-bold text-slate-800">
                    {selectedDeliveredItem.deliveredAt}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="flex items-center space-x-1.5 font-medium">
                    <User className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Fulfilled By</span>
                  </span>
                  <span className="font-bold text-slate-800">
                    {selectedDeliveredItem.courier}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span className="flex items-center space-x-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>Address</span>
                  </span>
                  <span className="font-bold text-slate-800 text-right">
                    {selectedDeliveredItem.address}
                  </span>
                </div>
              </div>
            </div>

            {/* Proof of Delivery Note */}
            <div className="bg-emerald-50/70 border border-emerald-200/60 rounded-2xl p-3 flex items-center space-x-3 text-xs text-emerald-800">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>
                Verified delivery receipt signed by recipient upon arrival.
              </span>
            </div>

            {/* Close Modal Action Button */}
            <button
              onClick={() => setSelectedDeliveredItem(null)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-2xl transition shadow-sm"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
