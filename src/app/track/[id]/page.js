"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Inter } from "next/font/google";
import {
  ArrowLeft,
  Truck,
  User,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Package,
  Navigation,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function TrackingHubPage() {
  const params = useParams();
  const trackingId = params?.id || "PULSE-8921-X";
  const [copied, setCopied] = useState(false);

  // Mock shipment data payload
  const shipment = {
    id: trackingId,
    status: "Out for Delivery",
    statusStep: 3, // 0: Created, 1: Picked Up, 2: In Transit, 3: Out for Delivery, 4: Delivered
    estimatedArrival: "Today, 4:30 PM",
    origin: {
      city: "Minna",
      state: "Niger State",
      hub: "North Central Logistics Hub",
    },
    destination: {
      city: "Ikeja",
      state: "Lagos State",
      address: "14 Allen Avenue, Ikeja",
    },
    courier: {
      name: "John Doe",
      id: "COU-9042",
      vehicle: "Yamaha Delivery Bike (FKJ 731 EE)",
      phone: "+23481122334456",
      whatsapp: "23481122334456",
      rating: "4.9 ★",
      completedDeliveries: 342,
    },
    recipient: {
      name: "Janet Fox",
      phone: "+2349066294658",
    },
    timeline: [
      {
        status: "Package Picked Up",
        location: "Minna Hub",
        time: "Aug 10, 08:30 AM",
        done: true,
      },
      {
        status: "In Transit across State Lines",
        location: "Lagos Highway",
        time: "Aug 10, 06:15 PM",
        done: true,
      },
      {
        status: "Arrived at Regional Distribution Center",
        location: "Ikeja Sort Facility",
        time: "Aug 11, 07:00 AM",
        done: true,
      },
      {
        status: "Out for Delivery with Courier",
        location: "Ikeja Zone 3",
        time: "Aug 11, 09:15 AM",
        done: true,
      },
      {
        status: "Delivered & Verified",
        location: "Destination",
        time: "Estimated 4:30 PM",
        done: false,
      },
    ],
  };

  const steps = [
    "Order Placed",
    "Picked Up",
    "In Transit",
    "Out for Delivery",
    "Delivered",
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(shipment.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`${inter.className} relative min-h-screen bg-slate-50/60 text-gray-800 antialiased selection:bg-blue-500 selection:text-white pb-12`}
    >
      {/* Full-Page Ambient Background Layer */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-400/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-indigo-300/25 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 -left-20 w-[500px] h-[500px] bg-sky-300/25 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto px-5 py-6 space-y-6 relative z-10">
        {/* Header Navigation */}
        <header className="flex items-center justify-between py-2">
          <Link
            href="/"
            className="p-2.5 rounded-xl bg-white/80 hover:bg-white border border-gray-200/80 text-gray-600 hover:text-gray-900 transition-all flex items-center space-x-2 text-xs font-medium shadow-sm backdrop-blur-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Search</span>
          </Link>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="p-2.5 rounded-xl bg-white/80 hover:bg-white border border-gray-200/80 text-gray-600 hover:text-gray-900 transition-all text-xs flex items-center space-x-1.5 shadow-sm backdrop-blur-md"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? "Copied!" : "Copy Code"}</span>
            </button>
            <Link
              href={`/track/${shipment.id}/map`}
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs flex items-center space-x-1.5 shadow-sm shadow-blue-500/20 transition-all"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Route Map</span>
            </Link>
          </div>
        </header>

        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-white/80 border border-gray-200/80 p-6 backdrop-blur-md shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                <span>Live Shipment Tracker</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
                #{shipment.id}
              </h1>
            </div>

            <div className="sm:text-right bg-slate-50 p-3.5 rounded-xl border border-gray-200/60">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                Estimated Delivery
              </span>
              <span className="text-base font-bold text-emerald-700 flex items-center sm:justify-end space-x-1.5 mt-0.5">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>{shipment.estimatedArrival}</span>
              </span>
            </div>
          </div>

          {/* Stepper Pipeline */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-gray-500 px-1">
              <span>Status Pipeline</span>
              <span className="text-blue-600 font-bold">{shipment.status}</span>
            </div>

            <div className="relative flex items-center justify-between pt-2">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-200 rounded-full z-0" />
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 rounded-full z-0 transition-all duration-500"
                style={{
                  width: `${(shipment.statusStep / (steps.length - 1)) * 100}%`,
                }}
              />

              {steps.map((stepName, idx) => {
                const isCompleted = idx < shipment.statusStep;
                const isCurrent = idx === shipment.statusStep;

                return (
                  <div
                    key={stepName}
                    className="relative z-10 flex flex-col items-center"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-sm ${
                        isCompleted
                          ? "bg-emerald-600 text-white"
                          : isCurrent
                            ? "bg-blue-600 text-white ring-4 ring-blue-100 animate-bounce"
                            : "bg-white text-gray-400 border border-gray-300"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : (
                        idx + 1
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between text-[11px] text-gray-500 font-medium pt-1">
              {steps.map((stepName, idx) => (
                <span
                  key={stepName}
                  className={`w-1/5 text-center ${
                    idx === shipment.statusStep ? "text-blue-600 font-bold" : ""
                  }`}
                >
                  {stepName}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dispatch Rider Card */}
        <div className="bg-white/80 border border-gray-200/80 rounded-2xl p-5 backdrop-blur-md shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center space-x-2">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Assigned Dispatch Rider</span>
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-gray-700 border border-gray-200">
              {shipment.courier.rating}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg relative">
                <User className="w-6 h-6" />
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">
                  {shipment.courier.name}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {shipment.courier.vehicle}
                </p>
                <p className="text-[11px] text-gray-400">
                  {shipment.courier.completedDeliveries} verified deliveries
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <a
                href={`tel:${shipment.courier.phone}`}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-gray-800 font-medium text-xs flex items-center justify-center space-x-2 transition-all border border-gray-200/80"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                <span>Call</span>
              </a>
              <a
                href={`https://wa.me/${shipment.courier.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center justify-center space-x-2 transition-all shadow-sm shadow-emerald-500/20"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Route & Recipient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/80 border border-gray-200/80 rounded-2xl p-5 backdrop-blur-md shadow-sm space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Route Dispatch</span>
            </span>

            <div className="space-y-4 text-xs">
              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 mt-1 ring-4 ring-blue-100" />
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-semibold">
                    Origin Hub
                  </p>
                  <p className="font-bold text-gray-800">
                    {shipment.origin.city}, {shipment.origin.state}
                  </p>
                  <p className="text-gray-500 text-[11px]">
                    {shipment.origin.hub}
                  </p>
                </div>
              </div>

              <div className="w-0.5 h-6 bg-gray-200 ml-1" />

              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1 ring-4 ring-emerald-100 animate-pulse" />
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-semibold">
                    Destination Address
                  </p>
                  <p className="font-bold text-gray-800">
                    {shipment.destination.city}, {shipment.destination.state}
                  </p>
                  <p className="text-gray-500 text-[11px]">
                    {shipment.destination.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 border border-gray-200/80 rounded-2xl p-5 backdrop-blur-md shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center space-x-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Recipient Credentials</span>
              </span>

              <div className="space-y-2 text-xs">
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-semibold">
                    Authorized Consignee
                  </p>
                  <p className="font-bold text-gray-800 text-sm">
                    {shipment.recipient.name}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-semibold">
                    Contact
                  </p>
                  <p className="font-mono text-gray-600">
                    {shipment.recipient.phone}
                  </p>
                </div>
              </div>
            </div>

            <Link
              href={`/track/${shipment.id}/map`}
              className="w-full mt-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-gray-700 rounded-xl font-medium text-xs flex items-center justify-center space-x-2 transition-all border border-gray-200"
            >
              <span>View Full-Screen Map Route</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Activity Logs */}
        <div className="bg-white/80 border border-gray-200/80 rounded-2xl p-5 backdrop-blur-md shadow-sm space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center space-x-2">
            <Package className="w-4 h-4 text-blue-600" />
            <span>Activity Logs & Scan History</span>
          </span>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
            {shipment.timeline.map((item, idx) => (
              <div
                key={idx}
                className="relative flex items-start justify-between text-xs"
              >
                <div
                  className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 ${
                    item.done
                      ? "bg-blue-600 border-blue-100"
                      : "bg-white border-gray-300"
                  }`}
                />
                <div>
                  <p
                    className={`font-semibold ${item.done ? "text-gray-800" : "text-gray-400"}`}
                  >
                    {item.status}
                  </p>
                  <p className="text-gray-400 text-[11px]">{item.location}</p>
                </div>
                <span className="text-gray-400 text-[10px] font-mono">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
