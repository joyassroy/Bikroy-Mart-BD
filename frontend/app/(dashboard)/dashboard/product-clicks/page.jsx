"use client";
import { useState, useEffect, Fragment } from "react";
import api from "@/lib/axios";
import { MousePointerClick, Package, MapPin, TrendingUp, Loader2, ChevronDown, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { useLanguage } from "@/i18n/LanguageContext";

const ZILA_COLORS = ["#EC008C", "#00215B", "#00AFCC", "#10B981", "#8B5CF6", "#F59E0B", "#EF4444", "#6366F1", "#F97316", "#14B8A6"];

const PERIODS = [
  { value: "today", labelKey: "today" },
  { value: "7d", labelKey: "last7Days" },
  { value: "30d", labelKey: "last30Days" },
  { value: "all", labelKey: "allTime" },
];

const thClass = "py-2.5 px-3 font-medium whitespace-nowrap first:pl-5 last:pr-5";

export default function ProductClicksPage() {
  const { t, language } = useLanguage();
  const [period, setPeriod] = useState("30d");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/analytics/product-clicks?period=${period}`);
      setData(res.data.data || { summary: {}, trend: [], byDistrict: [], topProducts: [] });
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to load product clicks");
      setData({ summary: {}, trend: [], byDistrict: [], topProducts: [] });
    } finally {
      setLoading(false);
    }
  };

  const productName = (product) => {
    if (!product) return "—";
    return language === "bn" ? product.nameBn || product.name : product.name;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-pink-500" size={32} />
      </div>
    );
  }

  const summary = data?.summary || {};
  const trend = data?.trend || [];
  const byDistrict = data?.byDistrict || [];
  const topProducts = data?.topProducts || [];
  const maxClicks = topProducts[0]?.clicks || 1;

  const summaryCards = [
    { label: t.totalClicks, value: (summary.totalClicks || 0).toLocaleString(), icon: MousePointerClick, color: "text-pink-500", bg: "bg-pink-50" },
    { label: t.productsClicked, value: (summary.productsClicked || 0).toLocaleString(), icon: Package, color: "text-blue-500", bg: "bg-blue-50" },
    { label: t.districtsCovered, value: (summary.districtsCovered || 0).toLocaleString(), icon: MapPin, color: "text-amber-500", bg: "bg-amber-50" },
    { label: t.avgClicksPerProduct, value: (summary.avgClicksPerProduct || 0).toLocaleString(), icon: TrendingUp, color: "text-green-500", bg: "bg-green-50" },
  ];

  const secondaryCards = [
    {
      label: t.topProduct,
      value: productName(summary.topProduct),
      sub: `${(summary.topProduct?.clicks || 0).toLocaleString()} ${t.clicks}`,
    },
    {
      label: t.topDistrict,
      value: summary.topDistrict?.district || "—",
      sub: `${(summary.topDistrict?.clicks || 0).toLocaleString()} ${t.clicks}`,
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{t.productClicks}</h1>
          <p className="text-xs text-gray-500 mt-1">{t.productClicksDesc}</p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {PERIODS.map((item) => (
            <button
              key={item.value}
              onClick={() => setPeriod(item.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                period === item.value
                  ? "bg-[#EC008C] text-white border-transparent"
                  : "bg-white text-[#667085] border-[#E5E7EB] hover:border-[#EC008C]/50 hover:text-[#EC008C]"
              }`}
            >
              {t[item.labelKey]}
            </button>
          ))}
          <button
            onClick={fetchData}
            title="Refresh"
            className="p-1.5 rounded-full bg-white text-[#667085] border border-[#E5E7EB] hover:border-[#EC008C]/50 hover:text-[#EC008C] transition-colors"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {summaryCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">{card.label}</p>
                <p className="text-xl font-bold text-gray-800">{card.value}</p>
              </div>
              <div className={`${card.bg} p-3 rounded-full`}>
                <card.icon size={20} className={card.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {secondaryCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg p-3 shadow-sm flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] text-gray-500">{card.label}</p>
              <p className="text-sm font-bold text-gray-800 truncate">{card.value}</p>
            </div>
            <span className="text-xs font-semibold text-[#EC008C] whitespace-nowrap">{card.sub}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-pink-500" /> {t.clickTrend}
          </h3>
          {trend.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(value) => [value.toLocaleString(), t.clicks]} />
                <Line type="monotone" dataKey="clicks" stroke="#EC008C" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-xs text-gray-400 text-center py-20">{t.noClickData}</p>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin size={20} className="text-blue-500" /> {t.clicksByDistrict}
          </h3>
          {byDistrict.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={byDistrict} layout="vertical" margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="district" width={90} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(value) => [value.toLocaleString(), t.clicks]} />
                <Bar dataKey="clicks" radius={[0, 4, 4, 0]}>
                  {byDistrict.map((entry, index) => (
                    <Cell key={entry.district} fill={ZILA_COLORS[index % ZILA_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-xs text-gray-400 text-center py-20">{t.noClickData}</p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E7EB]">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            <MousePointerClick size={18} className="text-pink-500" /> {t.topProductsByClicks}
          </h3>
        </div>
        {topProducts.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-14">{t.noClickData}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] sm:text-[11px] text-[#667085] border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <th className={thClass}>#</th>
                  <th className={thClass}>{t.product}</th>
                  <th className={thClass}>{t.category}</th>
                  <th className={thClass}>{t.clicks}</th>
                  <th className={thClass}>{t.districts}</th>
                  <th className={thClass}>{t.topDistrict}</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <Fragment key={product.id}>
                    <tr
                      onClick={() => setExpanded(expanded === product.id ? null : product.id)}
                      className="border-b border-[#F4F7FB] hover:bg-[#F4F7FB] cursor-pointer transition-colors"
                    >
                      <td className="py-2.5 pl-5 pr-3 text-xs font-semibold text-[#98A2B3]">{index + 1}</td>
                      <td className="py-2.5 pr-3">
                        <div className="flex items-center gap-2.5">
                          {product.image ? (
                            <img src={product.image} alt="" className="w-9 h-9 rounded-lg object-cover border border-[#E5E7EB]" />
                          ) : (
                            <div className="w-9 h-9 rounded-lg bg-[#F4F7FB] border border-[#E5E7EB]" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#181717] truncate max-w-[180px]">{productName(product)}</p>
                            <p className="text-[10px] text-[#98A2B3] truncate max-w-[180px]">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-[#667085]">
                        {language === "bn"
                          ? product.category?.nameBn || product.category?.name || "—"
                          : product.category?.name || "—"}
                      </td>
                      <td className="py-2.5 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#EC008C]">{product.clicks.toLocaleString()}</span>
                          <div className="w-16 h-1.5 bg-[#F4F7FB] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#EC008C] rounded-full"
                              style={{ width: `${Math.min(100, (product.clicks / maxClicks) * 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-[#667085]">{product.districtCount}</td>
                      <td className="py-2.5 pr-5 text-xs text-[#667085]">
                        <div className="flex items-center gap-1.5">
                          {product.topDistrict}
                          <ChevronDown size={13} className={`transition-transform ${expanded === product.id ? "rotate-180" : ""}`} />
                        </div>
                      </td>
                    </tr>
                    {expanded === product.id && (
                      <tr className="border-b border-[#F4F7FB] bg-[#F9FAFB]">
                        <td colSpan={6} className="px-5 py-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#98A2B3] mb-2">
                            {t.districtBreakdown}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {product.districts.map((district) => (
                              <span
                                key={district.district}
                                className="px-2.5 py-1 rounded-full bg-white border border-[#E5E7EB] text-[11px] text-[#364152]"
                              >
                                {district.district}: <strong className="text-[#EC008C]">{district.clicks.toLocaleString()}</strong>
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
