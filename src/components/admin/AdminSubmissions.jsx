import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import AdminTable from "@/components/admin/AdminTable";

const entityConfigs = [
  { key: "housing", label: "Housing Applications", entity: "HousingApplication", columns: ["full_name", "email", "applicant_type", "status"] },
  { key: "workers", label: "Worker Profiles", entity: "WorkerProfile", columns: ["full_name", "email", "desired_category", "status"] },
  { key: "jobapps", label: "Job Applications", entity: "JobApplication", columns: ["full_name", "email", "job_title", "status"] },
  { key: "employers", label: "Employer Requests", entity: "EmployerRequest", columns: ["business_name", "contact_name", "email", "status"] },
  { key: "contractors", label: "Contractor Profiles", entity: "ContractorProfile", columns: ["full_name", "email", "contractor_category", "status"] },
  { key: "partners", label: "Partner Inquiries", entity: "PartnerInquiry", columns: ["organization_name", "contact_name", "email", "status"] },
  { key: "resources", label: "Resource Requests", entity: "ResourceRequest", columns: ["full_name", "email", "support_type", "status"] },
  { key: "contact", label: "Contact Messages", entity: "ContactMessage", columns: ["full_name", "email", "reason_for_contact", "status"] },
];

const statusOptions = ["new", "reviewing", "contacted", "approved", "declined", "archived"];

export default function AdminSubmissions() {
  const [activeEntity, setActiveEntity] = useState("housing");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const config = entityConfigs.find((c) => c.key === activeEntity);

  useEffect(() => {
    loadData();
  }, [activeEntity]);

  const loadData = async () => {
    setLoading(true);
    setSelected(null);
    const items = await base44.entities[config.entity].list("-created_date", 50);
    setData(items);
    setLoading(false);
  };

  const updateStatus = async (id, newStatus) => {
    await base44.entities[config.entity].update(id, { status: newStatus });
    setData((prev) => prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
    if (selected?.id === id) setSelected((prev) => ({ ...prev, status: newStatus }));
  };

  return (
    <div>
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {entityConfigs.map((c) => (
          <button
            key={c.key}
            onClick={() => setActiveEntity(c.key)}
            className={`px-3 py-1.5 rounded-md font-body text-xs font-medium transition-colors ${
              activeEntity === c.key ? "bg-sba-navy text-white" : "bg-white text-sba-charcoal border border-sba-cream hover:bg-sba-cream"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AdminTable
            data={data}
            columns={config.columns}
            loading={loading}
            onSelect={setSelected}
            selectedId={selected?.id}
          />
        </div>
        <div>
          {selected ? (
            <div className="bg-white rounded-xl border border-sba-cream p-6">
              <h3 className="font-heading text-lg font-bold text-sba-navy mb-4">Details</h3>
              <div className="space-y-3">
                {Object.entries(selected).filter(([k]) => !["id", "created_by_id", "updated_date"].includes(k)).map(([key, val]) => (
                  <div key={key}>
                    <p className="text-xs text-sba-charcoal/40 font-body uppercase tracking-wider">{key.replace(/_/g, " ")}</p>
                    {key === "status" ? (
                      <select
                        value={val || "new"}
                        onChange={(e) => updateStatus(selected.id, e.target.value)}
                        className="sba-input text-sm mt-1"
                      >
                        {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <p className="text-sm text-sba-charcoal font-body">{typeof val === "boolean" ? (val ? "Yes" : "No") : (val || "—")}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-sba-cream p-8 text-center">
              <p className="text-sba-charcoal/40 font-body text-sm">Select a record to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}