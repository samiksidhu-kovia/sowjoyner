import React from "react";
import moment from "moment";

const statusColors = {
  new: "bg-blue-50 text-blue-700",
  reviewing: "bg-amber-50 text-amber-700",
  contacted: "bg-purple-50 text-purple-700",
  approved: "bg-green-50 text-green-700",
  declined: "bg-red-50 text-red-700",
  archived: "bg-gray-100 text-gray-500",
};

export default function AdminTable({ data, columns, loading, onSelect, selectedId }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-sba-cream p-8 text-center">
        <div className="w-6 h-6 border-3 border-sba-sage border-t-sba-forest rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-sba-cream p-8 text-center">
        <p className="text-sba-charcoal/40 font-body text-sm">No records found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-sba-cream overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-sba-cream">
              {columns.map((col) => (
                <th key={col} className="text-left px-4 py-3 text-xs font-body font-semibold text-sba-charcoal/50 uppercase tracking-wider">
                  {col.replace(/_/g, " ")}
                </th>
              ))}
              <th className="text-left px-4 py-3 text-xs font-body font-semibold text-sba-charcoal/50 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelect(item)}
                className={`border-b border-sba-cream/50 cursor-pointer transition-colors ${
                  selectedId === item.id ? "bg-sba-cream/50" : "hover:bg-gray-50"
                }`}
              >
                {columns.map((col) => (
                  <td key={col} className="px-4 py-3 text-sm font-body text-sba-charcoal">
                    {col === "status" ? (
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[item[col]] || "bg-gray-100 text-gray-500"}`}>
                        {item[col] || "new"}
                      </span>
                    ) : (
                      <span className="line-clamp-1">{item[col] || "—"}</span>
                    )}
                  </td>
                ))}
                <td className="px-4 py-3 text-xs font-body text-sba-charcoal/40">
                  {moment(item.created_date).format("MMM D, YYYY")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}