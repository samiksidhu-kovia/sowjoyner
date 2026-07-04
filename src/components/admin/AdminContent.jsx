import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import AdminTable from "@/components/admin/AdminTable";
import { Plus, X } from "lucide-react";

const contentTypes = [
  {
    key: "jobs", label: "Job Postings", entity: "JobPosting",
    columns: ["title", "category", "work_type", "status"],
    fields: [
      { name: "title", type: "text", placeholder: "Job Title", required: true },
      { name: "category", type: "select", placeholder: "Category", options: ["Administrative & Office", "Customer Service", "Sales & Marketing", "Insurance Professionals", "Logistics & Transportation", "Warehouse", "Hospitality", "Skilled Trades", "Healthcare Support", "Remote Professionals", "Seasonal Labor"] },
      { name: "location", type: "text", placeholder: "Location" },
      { name: "work_type", type: "select", placeholder: "Work Type", options: ["Full-Time", "Part-Time", "Contract", "Temporary", "Remote", "Seasonal"] },
      { name: "experience_level", type: "text", placeholder: "Experience Level" },
      { name: "description", type: "textarea", placeholder: "Description" },
      { name: "requirements", type: "textarea", placeholder: "Requirements" },
      { name: "status", type: "select", placeholder: "Status", options: ["active", "paused", "closed"] },
    ],
  },
  {
    key: "resources", label: "Resources", entity: "ResourceItem",
    columns: ["title", "category", "status"],
    fields: [
      { name: "title", type: "text", placeholder: "Title", required: true },
      { name: "category", type: "select", placeholder: "Category", options: ["Transportation Assistance", "Food Support", "Wellness Services", "Education", "Mentorship", "Financial Literacy", "Career Development", "Family Support", "Community Outreach", "Approved Partner Programs"] },
      { name: "description", type: "textarea", placeholder: "Description" },
      { name: "link", type: "text", placeholder: "Link URL" },
      { name: "status", type: "select", placeholder: "Status", options: ["published", "draft", "archived"] },
    ],
  },
  {
    key: "events", label: "Events", entity: "Event",
    columns: ["title", "date", "location", "status"],
    fields: [
      { name: "title", type: "text", placeholder: "Event Title", required: true },
      { name: "date", type: "date", placeholder: "Date", required: true },
      { name: "time", type: "text", placeholder: "Time" },
      { name: "location", type: "text", placeholder: "Location" },
      { name: "description", type: "textarea", placeholder: "Description" },
      { name: "rsvp_link", type: "text", placeholder: "RSVP Link" },
      { name: "status", type: "select", placeholder: "Status", options: ["published", "draft", "archived"] },
    ],
  },
  {
    key: "news", label: "News Posts", entity: "NewsPost",
    columns: ["title", "status"],
    fields: [
      { name: "title", type: "text", placeholder: "Title", required: true },
      { name: "slug", type: "text", placeholder: "Slug" },
      { name: "excerpt", type: "textarea", placeholder: "Excerpt" },
      { name: "body", type: "textarea", placeholder: "Body Content" },
      { name: "image_url", type: "text", placeholder: "Image URL" },
      { name: "status", type: "select", placeholder: "Status", options: ["published", "draft", "archived"] },
    ],
  },
];

export default function AdminContent() {
  const [activeType, setActiveType] = useState("jobs");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({});

  const config = contentTypes.find((c) => c.key === activeType);

  useEffect(() => {
    loadData();
  }, [activeType]);

  const loadData = async () => {
    setLoading(true);
    setEditItem(null);
    setShowForm(false);
    const items = await base44.entities[config.entity].list("-created_date", 50);
    setData(items);
    setLoading(false);
  };

  const openNew = () => {
    const initial = {};
    config.fields.forEach((f) => { initial[f.name] = ""; });
    setFormData(initial);
    setEditItem(null);
    setShowForm(true);
  };

  const openEdit = (item) => {
    const initial = {};
    config.fields.forEach((f) => { initial[f.name] = item[f.name] || ""; });
    setFormData(initial);
    setEditItem(item);
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editItem) {
      await base44.entities[config.entity].update(editItem.id, formData);
    } else {
      await base44.entities[config.entity].create(formData);
    }
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    await base44.entities[config.entity].delete(id);
    loadData();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {contentTypes.map((c) => (
          <button
            key={c.key}
            onClick={() => setActiveType(c.key)}
            className={`px-3 py-1.5 rounded-md font-body text-xs font-medium transition-colors ${
              activeType === c.key ? "bg-sba-navy text-white" : "bg-white text-sba-charcoal border border-sba-cream hover:bg-sba-cream"
            }`}
          >
            {c.label}
          </button>
        ))}
        <button onClick={openNew} className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-md bg-sba-forest text-white font-body text-xs font-medium">
          <Plus size={14} /> New {config.label.replace(/s$/, "")}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-sba-cream p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-bold text-sba-navy">
              {editItem ? "Edit" : "New"} {config.label.replace(/s$/, "")}
            </h3>
            <button onClick={() => setShowForm(false)}><X size={18} className="text-sba-charcoal/40" /></button>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            {config.fields.map((f) => (
              <div key={f.name}>
                {f.type === "select" ? (
                  <select value={formData[f.name] || ""} onChange={(e) => setFormData((p) => ({ ...p, [f.name]: e.target.value }))} className="sba-input">
                    <option value="">{f.placeholder}</option>
                    {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea rows={3} placeholder={f.placeholder} value={formData[f.name] || ""} onChange={(e) => setFormData((p) => ({ ...p, [f.name]: e.target.value }))} className="sba-input" />
                ) : (
                  <input type={f.type} required={f.required} placeholder={f.placeholder} value={formData[f.name] || ""} onChange={(e) => setFormData((p) => ({ ...p, [f.name]: e.target.value }))} className="sba-input" />
                )}
              </div>
            ))}
            <div className="flex gap-3">
              <button type="submit" className="btn-sba-primary text-sm">{editItem ? "Update" : "Create"}</button>
              {editItem && (
                <button type="button" onClick={() => handleDelete(editItem.id)} className="px-4 py-2 rounded-lg text-sm font-body font-medium text-red-600 border border-red-200 hover:bg-red-50">Delete</button>
              )}
            </div>
          </form>
        </div>
      )}

      <AdminTable
        data={data}
        columns={config.columns}
        loading={loading}
        onSelect={openEdit}
        selectedId={editItem?.id}
      />
    </div>
  );
}