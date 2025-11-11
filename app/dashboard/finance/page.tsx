"use client";

import { useState } from "react";
import { DollarSign, Download, Filter, Calendar } from "lucide-react";

export default function FinancePage() {
  const [activeTab, setActiveTab] = useState("payout");

  const transactions = [
    { id: 1, date: "2024-11-10", course: "React.js - Amaliy Kurs", total: 299000, commission: 15, net: 254150 },
    { id: 2, date: "2024-11-09", course: "Node.js Backend", total: 349000, commission: 15, net: 296650 },
    { id: 3, date: "2024-11-09", course: "JavaScript - Boshlang'ich", total: 199000, commission: 15, net: 169150 },
    { id: 4, date: "2024-11-08", course: "React.js - Amaliy Kurs", total: 299000, commission: 15, net: 254150 },
    { id: 5, date: "2024-11-07", course: "Python dasturlash", total: 249000, commission: 15, net: 211650 },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Moliya</h1>
        <p className="text-gray-600">Daromadlaringizni kuzatib boring va to'lovlarni boshqaring</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab("payout")}
              className={`px-6 py-4 font-medium transition-colors ${
                activeTab === "payout"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              To'lov Boshqaruvi
            </button>
            <button
              onClick={() => setActiveTab("transactions")}
              className={`px-6 py-4 font-medium transition-colors ${
                activeTab === "transactions"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Tranzaksiyalar Jurnali
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === "payout" && (
            <div>
              {/* Balance Card */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Yechib olish uchun mavjud</p>
                    <h2 className="text-3xl font-bold">8,750,000 so'm</h2>
                  </div>
                </div>
                <button className="w-full md:w-auto px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                  Pullarni Yechib Olish
                </button>
                <p className="text-blue-100 text-xs mt-3">Minimal summa: 100,000 so'm</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-600 text-sm mb-2">Jami Daromad</p>
                  <p className="text-2xl font-bold text-gray-900">24,500,000 so'm</p>
                  <p className="text-xs text-gray-500 mt-1">Oxirgi 30 kun</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-600 text-sm mb-2">Keyingi To'lov</p>
                  <p className="text-2xl font-bold text-gray-900">15-Noyabr</p>
                  <p className="text-xs text-gray-500 mt-1">8,750,000 so'm</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-600 text-sm mb-2">Skillify Komissiyasi</p>
                  <p className="text-2xl font-bold text-gray-900">15%</p>
                  <p className="text-xs text-gray-500 mt-1">Har bir sotuvdan</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "transactions" && (
            <div>
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-5 h-5" />
                  <span className="font-medium">Filter</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Download className="w-5 h-5" />
                  <span className="font-medium">Export</span>
                </button>
              </div>

              {/* Transactions Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Sana</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kurs</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Umumiy</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Komissiya</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Sof Daromad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-900">{tx.date}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{tx.course}</td>
                        <td className="px-6 py-4 text-sm text-right text-gray-900">{tx.total.toLocaleString()} so'm</td>
                        <td className="px-6 py-4 text-sm text-right text-red-600">-{tx.commission}%</td>
                        <td className="px-6 py-4 text-sm text-right font-semibold text-green-600">{tx.net.toLocaleString()} so'm</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
