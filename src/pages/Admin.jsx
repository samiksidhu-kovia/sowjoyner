import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import AdminSubmissions from "@/components/admin/AdminSubmissions";
import AdminContent from "@/components/admin/AdminContent";
import { LayoutDashboard, FileText, Layers, ShieldAlert } from "lucide-react";

export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("submissions");

  useEffect(() => {
    const checkAuth = async () => {
      const me = await base44.auth.me();
      setUser(me);
      setLoading(false);
    };
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-sba-sage border-t-sba-forest rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sba-cream">
        <div className="sba-card text-center max-w-md p-12">
          <ShieldAlert size={48} className="text-sba-charcoal/20 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-sba-navy mb-2">Access Denied</h2>
          <p className="text-sba-charcoal/60 font-body">You do not have permission to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-sba-forest text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LayoutDashboard size={20} />
            <div>
              <h1 className="font-heading text-xl font-bold">SBA Admin Dashboard</h1>
              <p className="text-xs text-white/60 font-body">Manage submissions, content, and data</p>
            </div>
          </div>
          <p className="text-sm text-white/70 font-body">{user.email}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("submissions")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ${
              tab === "submissions" ? "bg-sba-forest text-white" : "bg-white text-sba-charcoal border border-sba-cream hover:bg-sba-cream"
            }`}
          >
            <FileText size={16} /> Submissions
          </button>
          <button
            onClick={() => setTab("content")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ${
              tab === "content" ? "bg-sba-forest text-white" : "bg-white text-sba-charcoal border border-sba-cream hover:bg-sba-cream"
            }`}
          >
            <Layers size={16} /> Content Management
          </button>
        </div>

        {tab === "submissions" && <AdminSubmissions />}
        {tab === "content" && <AdminContent />}
      </div>
    </div>
  );
}