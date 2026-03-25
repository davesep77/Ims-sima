import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  AlertCircle, 
  Search, 
  Filter, 
  ArrowUpRight, 
  DollarSign, 
  Layers,
  ChevronRight,
  MoreVertical,
  Plus,
  Download,
  Bell,
  User,
  Settings,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_DATA, InventoryItem } from './data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff', '#f5f3ff'];

export default function App() {
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'reports' | 'alerts'>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({
    name: '',
    category: 'Personal Care',
    unitCost: 0,
    sellingPrice: 0,
    stock: 0
  });

  // Export Functionality
  const handleExport = () => {
    const headers = ['ID', 'Name', 'Category', 'Unit Cost', 'Selling Price', 'Stock', 'Profit Margin'];
    const csvContent = [
      headers.join(','),
      ...filteredInventory.map(item => [
        item.id,
        `"${item.name}"`,
        item.category,
        item.unitCost,
        item.sellingPrice,
        item.stock,
        item.profitMargin
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `inventory_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.category) return;

    const id = inventory.length > 0 ? Math.max(...inventory.map(i => i.id)) + 1 : 1;
    const unitCost = Number(newItem.unitCost) || 0;
    const sellingPrice = Number(newItem.sellingPrice) || 0;
    const profitMargin = sellingPrice - unitCost;
    const profitPercentage = unitCost > 0 ? (profitMargin / unitCost) * 100 : 0;

    const item: InventoryItem = {
      id,
      name: newItem.name,
      category: newItem.category,
      unitPrice: unitCost, // Mocking other fields
      tax: 0,
      weight: 0,
      crewPrice: 0,
      transport: 0,
      rate: 0,
      unitCost,
      sellingPrice,
      profitMargin,
      profitPercentage,
      stock: Number(newItem.stock) || 0,
    };

    setInventory([item, ...inventory]);
    setIsModalOpen(false);
    setNewItem({ name: '', category: 'Personal Care', unitCost: 0, sellingPrice: 0, stock: 0 });
  };

  // Metrics
  const metrics = useMemo(() => {
    const totalValue = inventory.reduce((acc, item) => acc + (item.unitCost * item.stock), 0);
    const totalPotentialProfit = inventory.reduce((acc, item) => acc + (item.profitMargin * item.stock), 0);
    const lowStockItems = inventory.filter(item => item.stock < 20).length;
    const avgMargin = inventory.reduce((acc, item) => acc + item.profitPercentage, 0) / inventory.length;

    return { totalValue, totalPotentialProfit, lowStockItems, avgMargin };
  }, [inventory]);

  // Filtered Data
  const filteredInventory = useMemo(() => {
    return inventory.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [inventory, searchTerm, selectedCategory]);

  // Chart Data
  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    inventory.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [inventory]);

  const topProfitable = useMemo(() => {
    return [...inventory]
      .sort((a, b) => b.profitMargin - a.profitMargin)
      .slice(0, 8);
  }, [inventory]);

  const categories = ['All', ...Array.from(new Set(inventory.map(item => item.category)))];

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.4,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] font-sans selection:bg-brand-500 selection:text-white">
      {/* Sidebar */}
      <aside className="fixed left-6 top-6 bottom-6 w-64 bg-white/80 backdrop-blur-xl border border-white/40 rounded-[2rem] z-50 hidden lg:flex flex-col shadow-2xl shadow-brand-500/5">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-600/20">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tighter leading-none">STOCKMASTER</h1>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mt-1 font-bold">Pro Edition</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'inventory', label: 'Inventory', icon: Package },
            { id: 'reports', label: 'Analytics', icon: TrendingUp },
            { id: 'alerts', label: 'Alerts', icon: AlertCircle, badge: metrics.lowStockItems },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all group relative overflow-hidden",
                activeTab === item.id 
                  ? "bg-brand-600 text-white shadow-xl shadow-brand-600/20" 
                  : "hover:bg-brand-50 text-[#666] hover:text-brand-600"
              )}
            >
              <div className="flex items-center gap-3 z-10">
                <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-white" : "group-hover:text-brand-600")} />
                {item.label}
              </div>
              {item.badge && activeTab !== item.id && (
                <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full z-10">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          
          <div className="pt-8 pb-2 px-4">
            <p className="text-[10px] uppercase tracking-widest opacity-30 font-bold">System</p>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold text-[#666] hover:bg-brand-50 hover:text-brand-600 transition-all">
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </nav>

        <div className="p-6">
          <div className="bg-brand-50 rounded-3xl p-5 border border-brand-100">
            <p className="text-[10px] uppercase tracking-widest text-brand-600 font-bold mb-3">Storage Status</p>
            <div className="flex items-end justify-between mb-2">
              <p className="text-2xl font-bold tracking-tight">78%</p>
              <p className="text-[10px] font-bold opacity-40">2.4k / 3k Units</p>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden p-0.5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '78%' }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-brand-600 rounded-full"
              ></motion.div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 p-6 lg:p-10 min-h-screen">
        {/* Top Bar */}
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="lg:hidden w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1">Welcome back,</p>
              <h2 className="text-2xl font-bold tracking-tight">Dave Sep</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 bg-white px-6 py-3 rounded-full border border-gray-50 shadow-sm focus-within:shadow-md transition-all w-80">
              <Search className="w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Quick search..." 
                className="bg-transparent border-none text-sm outline-none w-full placeholder:text-gray-400" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-3 bg-white rounded-2xl border border-gray-50 shadow-sm hover:bg-gray-50 transition-all relative group"
              >
                <Bell className="w-5 h-5 text-slate-600 group-hover:text-brand-600 transition-colors" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-brand-600 rounded-full border-2 border-white"></span>
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-[60]"
                  >
                    <h4 className="font-bold text-sm mb-4 px-2">Notifications</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-brand-50 rounded-2xl flex gap-3">
                        <div className="w-8 h-8 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <AlertCircle className="w-4 h-4 text-brand-600" />
                        </div>
                        <div>
                          <p className="text-xs font-bold">Low Stock Alert</p>
                          <p className="text-[10px] text-gray-500">5 items are below critical level</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button 
                onClick={() => setShowProfile(!showProfile)}
                className="w-12 h-12 bg-[#EEF2FF] rounded-2xl flex items-center justify-center border border-brand-100 hover:bg-brand-100 transition-all group"
              >
                <User className="w-6 h-6 text-brand-600" />
              </button>
              
              <AnimatePresence>
                {showProfile && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-56 bg-white rounded-3xl shadow-2xl border border-gray-100 p-2 z-[60]"
                  >
                    <div className="p-3 border-b border-gray-50 mb-1">
                      <p className="text-xs font-bold">Dave Sep</p>
                      <p className="text-[10px] text-gray-400">Administrator</p>
                    </div>
                    <button className="w-full text-left px-3 py-2 text-xs font-semibold hover:bg-gray-50 rounded-xl transition-all flex items-center gap-2">
                      <Settings className="w-3.5 h-3.5" /> Account Settings
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="space-y-8"
          >
            {/* View Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <motion.h3 variants={itemVariants} className="text-4xl font-bold tracking-tight mb-2">
                  {activeTab === 'dashboard' && 'Overview'}
                  {activeTab === 'inventory' && 'Inventory'}
                  {activeTab === 'reports' && 'Analytics'}
                  {activeTab === 'alerts' && 'Alerts'}
                </motion.h3>
                <motion.p variants={itemVariants} className="text-gray-500 font-medium">
                  {activeTab === 'dashboard' && 'Your business performance at a glance.'}
                  {activeTab === 'inventory' && `Managing ${inventory.length} items across ${categories.length - 1} categories.`}
                  {activeTab === 'reports' && 'Deep dive into your profit margins and trends.'}
                  {activeTab === 'alerts' && 'Immediate actions required for your stock.'}
                </motion.p>
              </div>
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <button 
                  onClick={handleExport}
                  className="flex items-center gap-2 px-6 py-3.5 bg-white border border-gray-50 rounded-[1.25rem] text-sm font-bold shadow-sm hover:shadow-md hover:bg-gray-50 active:scale-95 transition-all"
                >
                  <Download className="w-4.5 h-4.5" />
                  Export
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-8 py-3.5 bg-[#4F46E5] text-white rounded-[1.25rem] text-sm font-bold shadow-xl shadow-brand-600/20 hover:bg-brand-700 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <Plus className="w-4.5 h-4.5" />
                  New Entry
                </button>
              </motion.div>
            </div>

            {activeTab === 'dashboard' && (
              <>
                {/* Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Value', value: `ETB ${(metrics.totalValue / 1000).toFixed(1)}k`, trend: '+12.5%', icon: DollarSign, color: 'brand' },
                    { label: 'Potential Profit', value: `ETB ${(metrics.totalPotentialProfit / 1000).toFixed(1)}k`, trend: '+8.4%', icon: TrendingUp, color: 'emerald' },
                    { label: 'Avg. Margin', value: `${metrics.avgMargin.toFixed(1)}%`, trend: '-2.1%', icon: ArrowUpRight, color: 'indigo' },
                    { label: 'Low Stock', value: metrics.lowStockItems, trend: 'Critical', icon: AlertCircle, color: 'rose' },
                  ].map((m, i) => (
                    <motion.div 
                      key={i} 
                      variants={itemVariants}
                      whileHover={{ y: -5 }}
                      className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group"
                    >
                      <div className={cn(
                        "absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-[0.03] group-hover:scale-150 transition-transform duration-700",
                        m.color === 'brand' ? 'bg-brand-600' : m.color === 'emerald' ? 'bg-emerald-600' : m.color === 'indigo' ? 'bg-indigo-600' : 'bg-rose-600'
                      )}></div>
                      
                      <div className="flex justify-between items-start mb-6">
                        <div className={cn(
                          "p-3 rounded-2xl",
                          m.color === 'brand' ? 'bg-brand-50 text-brand-600' : m.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : m.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'
                        )}>
                          <m.icon className="w-5 h-5" />
                        </div>
                        <span className={cn(
                          "text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider",
                          m.color === 'rose' ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-600"
                        )}>
                          {m.trend}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{m.label}</p>
                      <p className="text-3xl font-bold tracking-tight">{m.value}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Main Dashboard Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <motion.div variants={itemVariants} className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-10">
                      <div>
                        <h4 className="text-xl font-bold tracking-tight">Profit Performance</h4>
                        <p className="text-sm text-gray-400 font-medium">Top 8 most profitable items</p>
                      </div>
                      <button className="p-2 hover:bg-gray-50 rounded-xl transition-all">
                        <MoreVertical className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>
                    <div className="h-[350px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topProfitable} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                              <stop offset="100%" stopColor="#818cf8" stopOpacity={0.8} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#999', fontWeight: 600 }} 
                            interval={0}
                            angle={-15}
                            textAnchor="end"
                          />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999', fontWeight: 600 }} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', padding: '15px' }}
                            cursor={{ fill: '#F9FAFB', radius: 10 }}
                          />
                          <Bar dataKey="profitMargin" fill="url(#barGradient)" radius={[10, 10, 0, 0]} barSize={32} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col">
                    <h4 className="text-xl font-bold tracking-tight mb-2">Inventory Mix</h4>
                    <p className="text-sm text-gray-400 font-medium mb-8">Stock distribution by category</p>
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="h-[240px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={categoryData}
                              cx="50%"
                              cy="50%"
                              innerRadius={70}
                              outerRadius={95}
                              paddingAngle={8}
                              dataKey="value"
                              stroke="none"
                            >
                              {categoryData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <p className="text-3xl font-bold tracking-tight">{inventory.length}</p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Items</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-10">
                        {categoryData.slice(0, 4).map((cat, i) => (
                          <div key={i} className="space-y-1">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{cat.name}</span>
                            </div>
                            <p className="text-sm font-bold pl-4">{cat.value} items</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Featured Promo / Action Card */}
                <motion.div 
                  variants={itemVariants}
                  className="bg-brand-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-brand-600/30"
                >
                  <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-400/20 rounded-full -ml-20 -mb-20 blur-2xl"></div>
                  
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-md text-center md:text-left">
                      <h4 className="text-3xl font-bold tracking-tight mb-4">Optimize your stock levels with AI insights</h4>
                      <p className="text-brand-100 font-medium mb-8">Our predictive engine suggests you restock 12 items this week to avoid potential revenue loss of ETB 4.2k.</p>
                      <button className="px-8 py-4 bg-white text-brand-600 rounded-2xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto md:mx-0">
                        View Suggestions <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="hidden lg:block w-64 h-64 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6">
                      <div className="flex items-center justify-between mb-6">
                        <p className="text-xs font-bold uppercase tracking-widest">Forecast</p>
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <div className="space-y-4">
                        {[40, 70, 55, 90].map((h, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${h}%` }}
                                transition={{ duration: 1, delay: i * 0.2 }}
                                className="h-full bg-white rounded-full"
                              ></motion.div>
                            </div>
                            <span className="text-[10px] font-bold">{h}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </>
            )}

            {activeTab === 'inventory' && (
              <motion.div variants={itemVariants} className="space-y-8">
                {/* Category Navigation */}
                <div className="flex items-center border-b border-gray-100 overflow-hidden">
                  <div className="flex gap-12 overflow-x-auto no-scrollbar scroll-smooth px-2">
                    {categories.map(cat => {
                      const count = cat === 'All' ? inventory.length : inventory.filter(i => i.category === cat).length;
                      const isActive = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={cn(
                            "group relative py-4 text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 outline-none",
                            isActive 
                              ? "text-brand-600" 
                              : "text-slate-400 hover:text-slate-600"
                          )}
                        >
                          <span className="tracking-tight">{cat}</span>
                          <span className={cn(
                            "text-[10px] font-bold transition-all opacity-40",
                            isActive ? "text-brand-400" : "text-slate-300 group-hover:text-slate-400"
                          )}>
                            {count}
                          </span>
                          {isActive && (
                            <motion.div 
                              layoutId="activeCategoryUnderline"
                              className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-600 rounded-full"
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inventory Controls */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search items..."
                      className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm outline-none focus:ring-2 ring-brand-500/20 transition-all shadow-sm"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all">
                      <Filter className="w-3 h-3" />
                      Filters
                    </button>
                  </div>
                </div>

                {/* Inventory Table */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-bold text-gray-400 border-b border-gray-100">
                          <th className="px-8 py-6">Product Details</th>
                          <th className="px-8 py-6">Category</th>
                          <th className="px-8 py-6 text-right">Unit Cost</th>
                          <th className="px-8 py-6 text-right">Selling Price</th>
                          <th className="px-8 py-6 text-center">Stock</th>
                          <th className="px-8 py-6 text-right">Margin</th>
                          <th className="px-8 py-6"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {filteredInventory.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center font-bold text-brand-600 text-lg">
                                  {item.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="text-sm font-bold leading-none mb-1.5">{item.name}</p>
                                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">ID: {item.id.toString().padStart(4, '0')}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <span className="text-[10px] px-3 py-1.5 bg-gray-100 rounded-xl font-bold uppercase tracking-tight text-gray-500">
                                {item.category}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <p className="text-sm font-mono font-medium">ETB {item.unitCost.toFixed(2)}</p>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <p className="text-sm font-bold">ETB {item.sellingPrice.toFixed(2)}</p>
                            </td>
                            <td className="px-8 py-5 text-center">
                              <div className="inline-flex flex-col items-center">
                                <span className={cn(
                                  "text-sm font-mono font-bold",
                                  item.stock < 20 ? "text-rose-500" : "text-gray-900"
                                )}>
                                  {item.stock}
                                </span>
                                <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden p-0.5">
                                  <div 
                                    className={cn(
                                      "h-full rounded-full",
                                      item.stock < 20 ? "bg-rose-500" : "bg-brand-600"
                                    )} 
                                    style={{ width: `${Math.min(item.stock, 100)}%` }}
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <div className="inline-flex flex-col items-end">
                                <p className="text-sm font-bold text-emerald-600">+ETB {item.profitMargin.toFixed(2)}</p>
                                <p className="text-[10px] font-bold text-gray-300">{item.profitPercentage.toFixed(1)}%</p>
                              </div>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <button className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors opacity-0 group-hover:opacity-100">
                                <MoreVertical className="w-4 h-4 text-gray-400" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'reports' && (
              <motion.div variants={itemVariants} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <h4 className="text-xl font-bold tracking-tight mb-8">Profit Margin Leaders</h4>
                    <div className="space-y-5">
                      {[...inventory].sort((a, b) => b.profitPercentage - a.profitPercentage).slice(0, 8).map((item, i) => (
                        <div key={i} className="flex items-center justify-between group">
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-bold text-gray-300 w-4">{i + 1}</span>
                            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center font-bold text-gray-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-all">
                              {item.name.charAt(0)}
                            </div>
                            <span className="text-sm font-bold">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-6">
                            <span className="text-xs font-mono font-medium text-gray-400">ETB {item.profitMargin.toFixed(0)}</span>
                            <div className="w-20 bg-emerald-50 px-3 py-1.5 rounded-xl text-center">
                              <span className="text-xs font-bold text-emerald-600">
                                {item.profitPercentage.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <h4 className="text-xl font-bold tracking-tight mb-2">Revenue Potential</h4>
                    <p className="text-sm text-gray-400 font-medium mb-10">Estimated revenue by category</p>
                    <div className="h-[350px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={categoryData} layout="vertical" margin={{ left: -20 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F0F0F0" />
                          <XAxis type="number" hide />
                          <YAxis 
                            dataKey="name" 
                            type="category" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} 
                            width={100} 
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                          />
                          <Bar dataKey="value" fill="#6366f1" radius={[0, 10, 10, 0]} barSize={24} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'alerts' && (
              <motion.div variants={itemVariants} className="space-y-8">
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
                  
                  <div className="flex items-center gap-4 mb-10 relative z-10">
                    <div className="p-4 bg-rose-50 rounded-[1.5rem]">
                      <AlertCircle className="w-6 h-6 text-rose-600" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold tracking-tight">Critical Stock Alerts</h4>
                      <p className="text-sm text-gray-400 font-medium">Items requiring immediate replenishment</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                    {inventory.filter(item => item.stock < 20).map((item, i) => (
                      <motion.div 
                        key={i} 
                        whileHover={{ scale: 1.02 }}
                        className="p-6 bg-gray-50/50 border border-gray-100 rounded-[2rem] hover:bg-white hover:shadow-xl hover:shadow-rose-500/5 transition-all group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{item.category}</span>
                          <div className="px-3 py-1 bg-rose-100 rounded-full">
                            <span className="text-[10px] font-bold text-rose-600">{item.stock} left</span>
                          </div>
                        </div>
                        <h5 className="font-bold text-lg mb-6 leading-tight">{item.name}</h5>
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Unit Cost</p>
                            <p className="text-sm font-bold">ETB {item.unitCost.toFixed(0)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Potential</p>
                            <p className="text-sm font-bold text-emerald-600">ETB {item.profitMargin.toFixed(0)}</p>
                          </div>
                        </div>
                        <button className="w-full py-4 bg-white border border-gray-100 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-sm">
                          Restock Now
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* New Entry Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden"
            >
              <div className="p-8 border-b border-gray-50">
                <h3 className="text-2xl font-bold tracking-tight">Add New Item</h3>
                <p className="text-sm text-gray-400 font-medium">Enter the details for the new inventory entry.</p>
              </div>
              
              <form onSubmit={handleAddItem} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Product Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-brand-500/20 transition-all"
                    placeholder="e.g. Dove Deodorant"
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Category</label>
                    <select 
                      className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-brand-500/20 transition-all appearance-none"
                      value={newItem.category}
                      onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                    >
                      {categories.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Initial Stock</label>
                    <input 
                      type="number" 
                      className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-brand-500/20 transition-all"
                      placeholder="0"
                      value={newItem.stock}
                      onChange={(e) => setNewItem({...newItem, stock: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Unit Cost (ETB)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-brand-500/20 transition-all"
                      placeholder="0.00"
                      value={newItem.unitCost}
                      onChange={(e) => setNewItem({...newItem, unitCost: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Selling Price (ETB)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-brand-500/20 transition-all"
                      placeholder="0.00"
                      value={newItem.sellingPrice}
                      onChange={(e) => setNewItem({...newItem, sellingPrice: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 bg-gray-50 text-gray-500 rounded-2xl text-sm font-bold hover:bg-gray-100 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-2 px-10 py-4 bg-brand-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-brand-600/20 hover:bg-brand-700 transition-all"
                  >
                    Add Product
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
