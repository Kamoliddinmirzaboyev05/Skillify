import { Copy, TrendingUp, ExternalLink, DollarSign } from "lucide-react";

export default function MarketingPage() {
  const affiliateLinks = [
    { id: 1, course: "React.js - Amaliy Kurs", clicks: 145, sales: 23, revenue: 6877000, link: "https://skillify.uz/ref/react-abc123" },
    { id: 2, course: "Node.js Backend", clicks: 98, sales: 15, revenue: 5235000, link: "https://skillify.uz/ref/node-xyz789" },
    { id: 3, course: "JavaScript - Boshlang'ich", clicks: 234, sales: 45, revenue: 8955000, link: "https://skillify.uz/ref/js-def456" },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Marketing</h1>
        <p className="text-gray-600">Kurslaringizni reklama qiling va affiliate havolalarni boshqaring</p>
      </div>

      {/* Affiliate Generator */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Affiliate Havola Yaratish</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kursni tanlang
            </label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>React.js - Amaliy Kurs</option>
              <option>Node.js Backend Development</option>
              <option>JavaScript - Boshlang'ich</option>
              <option>Python dasturlash asoslari</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kampaniya nomi (ixtiyoriy)
            </label>
            <input
              type="text"
              placeholder="Masalan: Instagram Reklama"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 flex items-center gap-3">
          <input
            type="text"
            value="https://skillify.uz/ref/react-abc123"
            readOnly
            className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm"
          />
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Copy className="w-4 h-4" />
            Nusxalash
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Jami Kliklar</p>
              <p className="text-2xl font-bold text-gray-900">477</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ExternalLink className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Konversiya</p>
              <p className="text-2xl font-bold text-gray-900">17.4%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Affiliate Daromad</p>
              <p className="text-2xl font-bold text-gray-900">21,067,000 so'm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Affiliate Links Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Affiliate Havolalar</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kurs</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Havola</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Kliklar</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Sotuvlar</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Daromad</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Harakatlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {affiliateLinks.map((link) => (
                <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{link.course}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 truncate max-w-xs">{link.link}</span>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Copy className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-medium text-gray-900">{link.clicks}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-medium text-gray-900">{link.sales}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-semibold text-green-600">{link.revenue.toLocaleString()} so'm</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Batafsil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
