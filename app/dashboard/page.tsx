import { TrendingUp, TrendingDown, DollarSign, Users, Star, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Biznesingizning umumiy holatini kuzatib boring</p>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <span className="flex items-center text-sm font-semibold text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              +12.5%
            </span>
          </div>
          <h3 className="text-muted-foreground text-sm font-medium mb-1">Jami Daromad</h3>
          <p className="text-3xl font-bold">24,500,000 so'm</p>
          <p className="text-xs text-muted-foreground mt-2">Oxirgi 30 kun</p>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              +8.2%
            </span>
          </div>
          <h3 className="text-muted-foreground text-sm font-medium mb-1">Kutilayotgan To'lov</h3>
          <p className="text-3xl font-bold">8,750,000 so'm</p>
          <p className="text-xs text-muted-foreground mt-2">Keyingi to'lov: 15-Noyabr</p>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <span className="flex items-center text-sm font-semibold text-purple-600 dark:text-purple-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              +24
            </span>
          </div>
          <h3 className="text-muted-foreground text-sm font-medium mb-1">Aktiv Talabalar</h3>
          <p className="text-3xl font-bold">1,234</p>
          <p className="text-xs text-muted-foreground mt-2">Jami 18 ta kursda</p>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <span className="flex items-center text-sm font-semibold text-muted-foreground">
              4.8/5.0
            </span>
          </div>
          <h3 className="text-muted-foreground text-sm font-medium mb-1">O'rtacha Reyting</h3>
          <p className="text-3xl font-bold">4.8</p>
          <p className="text-xs text-muted-foreground mt-2">342 ta sharh asosida</p>
        </div>
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Daromad Grafigi</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg">Haftalik</button>
              <button className="px-3 py-1.5 text-sm font-medium hover:bg-accent rounded-lg">Oylik</button>
              <button className="px-3 py-1.5 text-sm font-medium hover:bg-accent rounded-lg">Yillik</button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-border rounded-lg">
            <p className="text-muted-foreground">Chart bu yerda ko'rsatiladi</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-4">So'nggi Aktivliklar</h2>
          
          <div className="space-y-4">
            <div className="pb-4 border-b border-border">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Yangi sotuv</p>
                  <p className="text-xs text-muted-foreground">React.js kursi sotildi</p>
                  <p className="text-xs text-muted-foreground mt-1">5 daqiqa oldin</p>
                </div>
              </div>
            </div>
            
            <div className="pb-4 border-b border-border">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Yangi savol</p>
                  <p className="text-xs text-muted-foreground">Node.js darsida savol</p>
                  <p className="text-xs text-muted-foreground mt-1">12 daqiqa oldin</p>
                </div>
              </div>
            </div>
            
            <div className="pb-4 border-b border-border">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Yangi sharh</p>
                  <p className="text-xs text-muted-foreground">5 yulduzli baholandi</p>
                  <p className="text-xs text-muted-foreground mt-1">1 soat oldin</p>
                </div>
              </div>
            </div>
            
            <div className="pb-4 border-b border-border">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Yangi sotuv</p>
                  <p className="text-xs text-muted-foreground">Python kursi sotildi</p>
                  <p className="text-xs text-muted-foreground mt-1">2 soat oldin</p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Yangi savol</p>
                  <p className="text-xs text-muted-foreground">JavaScript darsida savol</p>
                  <p className="text-xs text-muted-foreground mt-1">3 soat oldin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
