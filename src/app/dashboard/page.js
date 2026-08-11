"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Truck,
  Search,
  Filter,
  Package,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Copy,
  Plus,
  MapPin,
  User,
  ArrowLeft,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [copiedId, setCopiedId] = useState(null);

  // Mock shipments database
  const shipments = [
    {
      id: "PULSE-8921-X",
      recipient: "Janet Fox",
      destination: "Ikeja, Lagos State",
      courier: "John Doe",
      status: "Out for Delivery",
      eta: "Today, 4:30 PM",
      updatedAt: "10 mins ago",
    },
    {
      id: "PULSE-4029-M",
      recipient: "Amina Yusuf",
      destination: "Minna, Niger State",
      courier: "Musa Ibrahim",
      status: "In Transit",
      eta: "Tomorrow, 11:00 AM",
      updatedAt: "45 mins ago",
    },
    {
      id: "PULSE-1102-K",
      recipient: "Emeka Okafor",
      destination: "Lekki Phase 1, Lagos",
      courier: "David Adebayo",
      status: "Delivered",
      eta: "Aug 10, 2026",
      updatedAt: "Yesterday",
    },
    {
      id: "PULSE-9934-L",
      recipient: "Tunde Bakare",
      destination: "Abuja, FCT",
      courier: "Unassigned",
      status: "Processing",
      eta: "Aug 13, 2026",
      updatedAt: "2 hours ago",
    },
  ];

  // Filter Logic
  const filteredShipments = shipments.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.recipient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.destination.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleCopy = (id, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Out for Delivery":
        return (
          <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold flex items-center space-x-1 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span>Out for Delivery</span>
          </span>
        );
      case "In Transit":
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold flex items-center space-x-1 w-fit">
            <Clock className="w-3 h-3" />
            <span>In Transit</span>
          </span>
        );
      case "Delivered":
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center space-x-1 w-fit">
            <CheckCircle2 className="w-3 h-3" />
            <span>Delivered</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs font-semibold flex items-center space-x-1 w-fit">
            <AlertCircle className="w-3 h-3" />
            <span>{status}</span>
          </span>
        );
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-8 selection:bg-indigo-500 selection:text-white">
      {/* Background Decorative Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        {/* Header Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
          <div className="flex items-center space-x-4">
            <Link
              href="/"
              className="p-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-indigo-400" />
                <h1 className="text-2xl font-extrabold tracking-tight text-white">
                  Shipment Fleet Console
                </h1>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Manage active dispatch waybills and recipient delivery states.
              </p>
            </div>
          </div>

          <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2.5 rounded-2xl flex items-center justify-center space-x-2 text-xs transition-all shadow-lg shadow-indigo-600/20">
            <Plus className="w-4 h-4" />
            <span>Create New Waybill</span>
          </button>
        </header>

        {/* Analytics Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-3xl backdrop-blur-md space-y-2">
            <p className="text-xs text-zinc-500 uppercase font-semibold">
              Total Packages
            </p>
            <p className="text-2xl font-black text-white">{shipments.length}</p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-3xl backdrop-blur-md space-y-2">
            <p className="text-xs text-indigo-400 uppercase font-semibold">
              Out for Delivery
            </p>
            <p className="text-2xl font-black text-indigo-400">
              {shipments.filter((s) => s.status === "Out for Delivery").length}
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-3xl backdrop-blur-md space-y-2">
            <p className="text-xs text-amber-400 uppercase font-semibold">
              In Transit
            </p>
            <p className="text-2xl font-black text-amber-400">
              {shipments.filter((s) => s.status === "In Transit").length}
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-3xl backdrop-blur-md space-y-2">
            <p className="text-xs text-emerald-400 uppercase font-semibold">
              Delivered
            </p>
            <p className="text-2xl font-black text-emerald-400">
              {shipments.filter((s) => s.status === "Delivered").length}
            </p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/40 p-3 rounded-2xl border border-zinc-800/60">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, recipient, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center space-x-1 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {["All", "Out for Delivery", "In Transit", "Delivered"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    statusFilter === status
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                      : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  {status}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Packages Table / List View */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl overflow-hidden backdrop-blur-md shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950/80 text-zinc-500 uppercase tracking-wider text-[10px] font-bold border-b border-zinc-800">
                <tr>
                  <th className="py-4 px-6">Tracking ID</th>
                  <th className="py-4 px-6">Recipient</th>
                  <th className="py-4 px-6">Destination</th>
                  <th className="py-4 px-6">Rider</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredShipments.length > 0 ? (
                  filteredShipments.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => router.push(`/track/${item.id}`)}
                      className="hover:bg-zinc-800/40 transition-colors cursor-pointer group"
                    >
                      <td className="py-4 px-6 font-mono font-bold text-indigo-400 group-hover:text-indigo-300">
                        <div className="flex items-center space-x-2">
                          <span>#{item.id}</span>
                          <button
                            onClick={(e) => handleCopy(item.id, e)}
                            className="text-zinc-600 hover:text-zinc-300 transition-colors"
                            title="Copy ID"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                      </td>

                      <td className="py-4 px-6 font-semibold text-white">
                        <div className="flex items-center space-x-2">
                          <User className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{item.recipient}</span>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-1.5 text-zinc-400">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{item.destination}</span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-zinc-400">
                        {item.courier}
                      </td>

                      <td className="py-4 px-6">
                        {getStatusBadge(item.status)}
                      </td>

                      <td className="py-4 px-6 text-right">
                        <Link
                          href={`/track/${item.id}`}
                          className="p-2 rounded-xl bg-zinc-800 group-hover:bg-indigo-600 text-zinc-300 group-hover:text-white inline-flex items-center justify-center transition-all"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-zinc-500">
                      No matching shipments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
