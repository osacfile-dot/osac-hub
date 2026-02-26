import React, { useState, useEffect, useMemo } from 'react';

// --- Constants & Types ---
const STATUSES = ["Not Started", "Scripting", "Shooting", "Editing", "Review", "Scheduled", "Published"];
const PRIORITIES = ["High", "Medium", "Low"];
const VIDEOGRAPHERS = ["Alex Rivera", "Jordan Smith", "Sam Chen", "Casey Taylor"];
const PLATFORMS = [
    { name: "YouTube", icon: "🔴", color: "bg-red-600", limit: 5000 },
    { name: "Instagram", icon: "📸", color: "bg-pink-600", limit: 2200 },
    { name: "TikTok", icon: "🎵", color: "bg-black", limit: 150 },
    { name: "LinkedIn", icon: "💼", color: "bg-blue-700", limit: 3000 }
];

const INITIAL_DATA = [
    {
        id: 1,
        title: "Eco-Friendly Tech Review",
        description: "Deep dive into the latest sustainable gadgets.",
        category: "Tech",
        tags: ["sustainable", "review", "vlog"],
        videographer: "Alex Rivera",
        priority: "High",
        status: "Published",
        shootDate: "2026-02-10",
        deadlineDate: "2026-02-18",
        publishDate: "2026-02-20",
        platforms: ["YouTube", "LinkedIn"],
        notes: "Client wants emphasis on battery life.",
        assets: { script: "#", footage: "#", final: "#" },
        shootDetails: { location: "Studio A", equipment: ["Sony A7SIII", "Tripod", "Key Light"], shotList: "Intro, B-roll of box, Testing video" },
        checklists: { thumbnail: true, caption: true, hashtags: true, cta: true }
    },
    {
        id: 2,
        title: "Morning Routine Vlog",
        description: "A day in the life of a creator.",
        category: "Lifestyle",
        tags: ["vlog", "morning", "aesthetic"],
        videographer: "Jordan Smith",
        priority: "Medium",
        status: "Shooting",
        shootDate: "2026-02-22",
        deadlineDate: "2026-03-01",
        publishDate: "2026-03-05",
        platforms: ["Instagram", "TikTok"],
        notes: "Use soft lighting.",
        assets: { script: "#", footage: "#", final: "" },
        shootDetails: { location: "Home Loft", equipment: ["iPhone 15 Pro", "Gimbal", "Natural Light"], shotList: "Coffee prep, Desk setup, Sunset transition" },
        checklists: { thumbnail: false, caption: false, hashtags: false, cta: false }
    },
    {
        id: 3,
        title: "AI Tools for Business 2026",
        description: "Exploring new AI automation platforms.",
        category: "Education",
        tags: ["AI", "Business", "Guide"],
        videographer: "Sam Chen",
        priority: "High",
        status: "Scripting",
        shootDate: "2026-02-25",
        deadlineDate: "2026-03-05",
        publishDate: "2026-03-10",
        platforms: ["YouTube", "LinkedIn"],
        notes: "High demand topic.",
        assets: { script: "#", footage: "", final: "" },
        shootDetails: { location: "Co-working Space", equipment: ["Laptop", "Screen Recorder", "Pro Mic"], shotList: "Screencast, Webcam intro, Outro" },
        checklists: { thumbnail: false, caption: false, hashtags: false, cta: false }
    },
    {
        id: 4,
        title: "Cinematic Street Photography",
        description: "Behind the scenes of a nighttime shoot.",
        category: "Creative",
        tags: ["cinematic", "photography", "night"],
        videographer: "Casey Taylor",
        priority: "Low",
        status: "Editing",
        shootDate: "2026-02-15",
        deadlineDate: "2026-02-25",
        publishDate: "2026-02-28",
        platforms: ["Instagram", "YouTube"],
        notes: "Edit with lo-fi music.",
        assets: { script: "#", footage: "#", final: "" },
        shootDetails: { location: "Downtown", equipment: ["Fuji X-T5", "35mm prime", "Rain gear"], shotList: "Neon signs, Puddles, Walking sequence" },
        checklists: { thumbnail: true, caption: false, hashtags: true, cta: false }
    },
    {
        id: 5,
        title: "Product Launch: Alpha 1",
        description: "Main promo for the Alpha 1 camera.",
        category: "Commercial",
        tags: ["launch", "promo", "4K"],
        videographer: "Alex Rivera",
        priority: "High",
        status: "Review",
        shootDate: "2026-02-12",
        deadlineDate: "2026-02-22",
        publishDate: "2026-02-24",
        platforms: ["YouTube", "Instagram", "TikTok"],
        notes: "Needs color grading focus.",
        assets: { script: "#", footage: "#", final: "#" },
        shootDetails: { location: "Warehouse", equipment: ["RED Komodo", "Lighting Rig", "Drone"], shotList: "Slow motion reveal, Features highlight, Use case" },
        checklists: { thumbnail: true, caption: true, hashtags: false, cta: true }
    },
    {
        id: 6,
        title: "Healthy Meal Prep",
        description: "Quick 15-minute recipes.",
        category: "Food",
        tags: ["cooking", "healthy", "quick"],
        videographer: "Jordan Smith",
        priority: "Medium",
        status: "Scheduled",
        shootDate: "2026-02-14",
        deadlineDate: "2026-02-20",
        publishDate: "2026-02-26",
        platforms: ["TikTok", "Instagram"],
        notes: "Fast cuts.",
        assets: { script: "#", footage: "#", final: "#" },
        shootDetails: { location: "Kitchen", equipment: ["Overhead Cam", "LED Panels"], shotList: "Chipping, Boiling, Finished plate" },
        checklists: { thumbnail: true, caption: true, hashtags: true, cta: true }
    },
    {
        id: 7,
        title: "Winter Travel Guide",
        description: "Best spots for skiing in 2026.",
        category: "Travel",
        tags: ["winter", "skiing", "travel"],
        videographer: "Sam Chen",
        priority: "Low",
        status: "Not Started",
        shootDate: "2026-03-05",
        deadlineDate: "2026-03-15",
        publishDate: "2026-03-20",
        platforms: ["YouTube"],
        notes: "Gather archive footage.",
        assets: { script: "", footage: "", final: "" },
        shootDetails: { location: "Mountain Resort", equipment: ["GoPro", "Drone", "Winter Case"], shotList: "Slope view, Lodge interior, Gear check" },
        checklists: { thumbnail: false, caption: false, hashtags: false, cta: false }
    },
    {
        id: 8,
        title: "Interview: Studio CEO",
        description: "Exclusive interview with the head of Creative X.",
        category: "Business",
        tags: ["interview", "entrepreneur", "talk"],
        videographer: "Casey Taylor",
        priority: "High",
        status: "Editing",
        shootDate: "2026-02-18",
        deadlineDate: "2026-02-28",
        publishDate: "2026-03-02",
        platforms: ["YouTube", "LinkedIn"],
        notes: "Audio is critical.",
        assets: { script: "#", footage: "#", final: "" },
        shootDetails: { location: "Creative X Office", equipment: ["Lavalier Mics", "2x Sony A7SIII", "Softboxes"], shotList: "Wide shot, Close-up CEO, Close-up Interviewer" },
        checklists: { thumbnail: true, caption: true, hashtags: false, cta: true }
    },
    {
        id: 9,
        title: "Gym Workout Motivation",
        description: "High energy short-form content.",
        category: "Fitness",
        tags: ["gym", "motivation", "fitness"],
        videographer: "Alex Rivera",
        priority: "Medium",
        status: "Shooting",
        shootDate: "2026-02-21",
        deadlineDate: "2026-02-26",
        publishDate: "2026-02-27",
        platforms: ["TikTok", "Instagram"],
        notes: "Heavy beat music.",
        assets: { script: "", footage: "#", final: "" },
        shootDetails: { location: "Focus Gym", equipment: ["Handheld Rig", "Action Cam"], shotList: "Deadlift, Running, Sweat close-up" },
        checklists: { thumbnail: false, caption: false, hashtags: false, cta: false }
    },
    {
        id: 10,
        title: "Web Design Trends 2026",
        description: "Predicting the next big thing in UI/UX.",
        category: "Design",
        tags: ["web", "design", "trends"],
        videographer: "Sam Chen",
        priority: "Medium",
        status: "Review",
        shootDate: "2026-02-08",
        deadlineDate: "2026-02-15",
        publishDate: "2026-02-22",
        platforms: ["YouTube", "LinkedIn"],
        notes: "Use motion graphics.",
        assets: { script: "#", footage: "#", final: "#" },
        shootDetails: { location: "Studio B", equipment: ["Laptop", "Background Screen"], shotList: "Intro, Trend 1-5, Summary" },
        checklists: { thumbnail: true, caption: true, hashtags: true, cta: true }
    }
];

// --- Helper Components ---

const Badge = ({ children, color = "bg-gray-700" }) => (
    <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider text-white ${color}`}>
        {children}
    </span>
);

const PlatformIcon = ({ platform }) => {
    const p = PLATFORMS.find(x => x.name === platform);
    return <span title={platform} className="mr-1">{p ? p.icon : "🎥"}</span>;
};

// --- Main Application ---

export default function VideoProductionHub() {
    const [contentItems, setContentItems] = useState(INITIAL_DATA);
    const [currentView, setCurrentView] = useState('dashboard');
    const [selectedVideographer, setSelectedVideographer] = useState(null); // For Team Tracker detail
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Filters
    const [filters, setFilters] = useState({
        status: "",
        videographer: "",
        platform: "",
        priority: "",
        search: ""
    });

    // KPI Calculations
    const stats = useMemo(() => {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();

        const totalInPipeline = contentItems.filter(i => i.status !== "Published").length;
        const publishedThisMonth = contentItems.filter(i => {
            if (i.status !== "Published" || !i.publishDate) return false;
            const d = new Date(i.publishDate);
            return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        }).length;

        const overdueShoots = contentItems.filter(i => {
            if (i.status === "Published" || i.status === "Editing" || i.status === "Review") return false;
            if (!i.shootDate) return false;
            return new Date(i.shootDate) < today;
        }).length;

        const pendingReview = contentItems.filter(i => i.status === "Review").length;

        // Funnel data
        const funnel = STATUSES.map(s => ({
            status: s,
            count: contentItems.filter(i => i.status === s).length
        }));

        // Workload data
        const workload = VIDEOGRAPHERS.map(v => ({
            name: v,
            count: contentItems.filter(i => i.videographer === v && i.status !== "Published").length
        }));

        return { totalInPipeline, publishedThisMonth, overdueShoots, pendingReview, funnel, workload };
    }, [contentItems]);

    // Filtered Items
    const filteredItems = useMemo(() => {
        return contentItems.filter(item => {
            const matchStatus = !filters.status || item.status === filters.status;
            const matchVideo = !filters.videographer || item.videographer === filters.videographer;
            const matchPlatform = !filters.platform || item.platforms.includes(filters.platform);
            const matchPriority = !filters.priority || item.priority === filters.priority;
            const matchSearch = !filters.search ||
                item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                item.tags.some(t => t.toLowerCase().includes(filters.search.toLowerCase()));
            return matchStatus && matchVideo && matchPlatform && matchPriority && matchSearch;
        });
    }, [contentItems, filters]);

    // --- Handlers ---

    const handleCreateOrUpdate = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const platforms = [];
        PLATFORMS.forEach(p => {
            if (formData.get(`platform-${p.name}`)) platforms.push(p.name);
        });

        const newItem = {
            id: editingItem ? editingItem.id : Math.max(...contentItems.map(i => i.id)) + 1,
            title: formData.get('title'),
            description: formData.get('description'),
            category: formData.get('category'),
            tags: formData.get('tags').split(',').map(t => t.trim()),
            videographer: formData.get('videographer'),
            priority: formData.get('priority'),
            status: formData.get('status'),
            shootDate: formData.get('shootDate'),
            deadlineDate: formData.get('deadlineDate'),
            publishDate: formData.get('publishDate'),
            platforms: platforms,
            notes: formData.get('notes'),
            assets: {
                script: formData.get('scriptUrl'),
                footage: formData.get('footageUrl'),
                final: formData.get('finalUrl')
            },
            shootDetails: editingItem ? editingItem.shootDetails : { location: "", equipment: [], shotList: "" },
            checklists: editingItem ? editingItem.checklists : { thumbnail: false, caption: false, hashtags: false, cta: false }
        };

        if (editingItem) {
            setContentItems(contentItems.map(i => i.id === editingItem.id ? newItem : i));
        } else {
            setContentItems([...contentItems, newItem]);
        }
        setIsModalOpen(false);
        setEditingItem(null);
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this content item?")) {
            setContentItems(contentItems.filter(i => i.id !== id));
        }
    };

    const handleDuplicate = (item) => {
        const newItem = { ...item, id: Math.max(...contentItems.map(i => i.id)) + 1, title: `${item.title} (Copy)` };
        setContentItems([...contentItems, newItem]);
    };

    const updateItemStatus = (id, newStatus) => {
        setContentItems(contentItems.map(i => i.id === id ? { ...i, status: newStatus } : i));
    };

    // --- Views ---

    const DashboardView = () => (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total in Pipeline", val: stats.totalInPipeline, color: "border-blue-500", icon: "🎬" },
                    { label: "Published This Month", val: stats.publishedThisMonth, color: "border-green-500", icon: "🚀" },
                    { label: "Overdue Shoots", val: stats.overdueShoots, color: "border-red-500", icon: "⚠️" },
                    { label: "Pending Review", val: stats.pendingReview, color: "border-yellow-500", icon: "👀" },
                ].map((kpi, idx) => (
                    <div key={idx} className={`bg-gray-800/50 p-6 rounded-xl border-l-4 ${kpi.color} shadow-lg backdrop-blur-sm`}>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{kpi.label}</p>
                                <h3 className="text-3xl font-bold mt-1 text-white">{kpi.val}</h3>
                            </div>
                            <span className="text-2xl opacity-50">{kpi.icon}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pipeline Funnel */}
                <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold mb-6 flex items-center">
                        <span className="mr-2">📊</span> Pipeline Funnel
                    </h3>
                    <div className="space-y-3">
                        {stats.funnel.map((f, i) => (
                            <div key={i} className="relative h-10 flex items-center">
                                <div
                                    className="bg-blue-600/30 border border-blue-500/50 rounded flex items-center px-4 transition-all duration-700 h-full"
                                    style={{ width: `${Math.max((f.count / contentItems.length) * 100, 5)}%` }}
                                >
                                    <span className="font-bold text-blue-100">{f.status}</span>
                                </div>
                                <span className="ml-4 font-mono font-bold text-gray-300">{f.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Workload Chart */}
                <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold mb-6 flex items-center">
                        <span className="mr-2">🧑‍💻</span> Videographer Workload
                    </h3>
                    <div className="flex items-end justify-between h-48 pt-4">
                        {stats.workload.map((w, i) => (
                            <div key={i} className="flex flex-col items-center w-1/4 group">
                                <div
                                    className="w-12 bg-blue-500 rounded-t-lg transition-all duration-700 relative"
                                    style={{ height: `${(w.count / 10) * 100}%`, minHeight: '10px' }}
                                >
                                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 px-2 py-1 rounded">
                                        {w.count}
                                    </span>
                                </div>
                                <p className="text-[10px] mt-2 text-gray-400 font-bold uppercase rotate-45 origin-left lg:rotate-0 whitespace-nowrap">{w.name.split(' ')[0]}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

    const CMSView = () => (
        <div className="space-y-4 animate-in fade-in duration-500">
            {/* Filters */}
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 flex flex-wrap gap-4 items-center">
                <input
                    type="text"
                    placeholder="Search title or tag..."
                    className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 w-full md:w-64"
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
                <select
                    className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                >
                    <option value="">All Statuses</option>
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select
                    className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
                    value={filters.videographer}
                    onChange={(e) => setFilters({ ...filters, videographer: e.target.value })}
                >
                    <option value="">All Videographers</option>
                    {VIDEOGRAPHERS.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
                <select
                    className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
                    value={filters.priority}
                    onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                >
                    <option value="">All Priorities</option>
                    {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <button
                    onClick={() => { setIsModalOpen(true); setEditingItem(null); }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold ml-auto transition-colors"
                >
                    + NEW VIDEO
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                    <div key={item.id} className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden shadow-xl hover:border-blue-500/50 transition-all flex flex-col group">
                        <div className="p-5 flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <Badge color={item.priority === 'High' ? 'bg-red-600' : item.priority === 'Medium' ? 'bg-yellow-600' : 'bg-blue-600'}>
                                    {item.priority}
                                </Badge>
                                <div className="flex space-x-2">
                                    <button onClick={() => { setEditingItem(item); setIsModalOpen(true); }} className="text-gray-400 hover:text-white transition-colors">✏️</button>
                                    <button onClick={() => handleDuplicate(item)} className="text-gray-400 hover:text-white transition-colors">📂</button>
                                    <button onClick={() => handleDelete(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">🗑️</button>
                                </div>
                            </div>
                            <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{item.title}</h4>
                            <p className="text-gray-400 text-xs mt-1 line-clamp-2">{item.description}</p>

                            <div className="mt-4 flex flex-wrap gap-1">
                                {item.tags.map(t => <span key={t} className="text-[10px] bg-gray-900 px-1.5 py-0.5 rounded text-gray-500">#{t}</span>)}
                            </div>

                            <div className="mt-6 space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-500 font-bold uppercase">Assigned To</span>
                                    <span className="text-blue-400 font-bold">{item.videographer}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-500 font-bold uppercase">Status</span>
                                    <select
                                        value={item.status}
                                        onChange={(e) => updateItemStatus(item.id, e.target.value)}
                                        className="bg-transparent text-white font-bold cursor-pointer focus:outline-none"
                                    >
                                        {STATUSES.map(s => <option key={s} value={s} className="bg-gray-900">{s}</option>)}
                                    </select>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-500 font-bold uppercase">Deadline</span>
                                    <span className="text-red-400 font-bold">{item.deadlineDate}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-900/50 p-3 border-t border-gray-800 flex justify-between items-center">
                            <div className="flex">
                                {item.platforms.map(p => <PlatformIcon key={p} platform={p} />)}
                            </div>
                            <div className="flex space-x-3 text-sm">
                                <span title="Script" className={item.assets.script ? 'grayscale-0' : 'grayscale opacity-30'}>📄</span>
                                <span title="Footage" className={item.assets.footage ? 'grayscale-0' : 'grayscale opacity-30'}>📹</span>
                                <span title="Final" className={item.assets.final ? 'grayscale-0' : 'grayscale opacity-30'}>✅</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const ShootingTrackerView = () => {
        const shootingItems = contentItems.filter(i => i.status === "Shooting" || (new Date(i.shootDate) >= new Date() && i.status !== "Published"));

        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold flex items-center">
                    <span className="mr-3">🎥</span> Production Queue
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {shootingItems.map(item => {
                        const diffDays = Math.ceil((new Date(item.shootDate) - new Date()) / (1000 * 60 * 60 * 24));

                        return (
                            <div key={item.id} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 shadow-xl space-y-6">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                        <p className="text-blue-400 font-bold text-sm">@{item.shootDetails.location}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-2xl font-black ${diffDays < 0 ? 'text-red-500' : 'text-blue-500'}`}>
                                            {diffDays === 0 ? "TODAY" : diffDays < 0 ? `${Math.abs(diffDays)}d Past` : `T-${diffDays}d`}
                                        </p>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Countdown</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 text-center border-b border-gray-800 pb-2">Equipment Checklist</h4>
                                        <div className="space-y-2">
                                            {["Sony A7SIII", "Tripod", "Mic", "Key Light", "Drone"].map(gear => (
                                                <label key={gear} className="flex items-center text-sm cursor-pointer group">
                                                    <input type="checkbox" className="mr-2 accent-blue-500" />
                                                    <span className="text-gray-300 group-hover:text-white transition-colors">{gear}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 text-center border-b border-gray-800 pb-2">Shot List</h4>
                                        <ul className="text-sm space-y-2 text-gray-300 list-disc list-inside">
                                            {item.shootDetails.shotList.split(',').map((s, i) => <li key={i}>{s.trim()}</li>)}
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => updateItemStatus(item.id, "Editing")}
                                        className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
                                    >
                                        READY FOR EDITING ✅
                                    </button>
                                    <button className="bg-gray-700 hover:bg-red-600 text-white px-4 rounded-lg transition-all" title="Reschedule / Cancel">
                                        ⚙️
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const CalendarView = () => {
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getDay();

        const days = [];
        for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(i);

        const getItemsForDay = (day) => {
            if (!day) return [];
            const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            return contentItems.filter(i => i.publishDate === dateStr);
        };

        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold flex items-center">
                        <span className="mr-3">📅</span> Content Schedule
                    </h2>
                    <span className="text-lg font-bold text-blue-400 capitalize">
                        {today.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </span>
                </div>

                <div className="bg-gray-800/30 border border-gray-700 rounded-xl overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-7 bg-gray-900/50 py-3 border-b border-gray-700">
                        {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
                            <div key={d} className="text-center text-[10px] font-black text-gray-500">{d}</div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 h-[600px]">
                        {days.map((day, idx) => {
                            const dayItems = getItemsForDay(day);
                            const isToday = day === today.getDate();

                            return (
                                <div key={idx} className={`border-r border-b border-gray-700 p-2 relative flex flex-col group ${isToday ? 'bg-blue-900/10' : ''} hover:bg-gray-700/20 transition-colors`}>
                                    {day && (
                                        <>
                                            <span className={`text-xs font-bold mb-1 ${isToday ? 'text-blue-500' : 'text-gray-500'}`}>{day}</span>
                                            <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
                                                {dayItems.map(item => (
                                                    <div key={item.id} className="text-[10px] p-1.5 rounded bg-blue-600/20 border border-blue-500/50 text-blue-100 font-bold truncate cursor-pointer hover:bg-blue-600/40 transition-colors">
                                                        <PlatformIcon platform={item.platforms[0]} /> {item.title}
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Limits Warning */}
                <div className="bg-yellow-900/20 border border-yellow-700/30 p-4 rounded-lg flex items-start">
                    <span className="mr-3 mt-1">💡</span>
                    <div>
                        <p className="text-xs text-yellow-200">
                            <strong className="text-yellow-500">PRO TIP:</strong> Remember platform character limits. TikTok: 150 chars, Reels: 2200 chars. Ensure CTAs are in the first 3 lines of your caption.
                        </p>
                    </div>
                </div>
            </div>
        );
    };

    const TeamTrackerView = () => {
        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {VIDEOGRAPHERS.map(v => {
                        const assigned = contentItems.filter(i => i.videographer === v);
                        const published = assigned.filter(i => i.status === "Published").length;
                        const rates = assigned.length ? Math.round((published / assigned.length) * 100) : 0;
                        const overdue = assigned.filter(i => {
                            if (i.status === "Published") return false;
                            return new Date(i.deadlineDate) < new Date();
                        }).length;

                        return (
                            <div
                                key={v}
                                onClick={() => setSelectedVideographer(v)}
                                className={`cursor-pointer p-6 rounded-xl border transition-all ${selectedVideographer === v ? 'bg-blue-600/20 border-blue-500 shadow-blue-500/20 shadow-lg' : 'bg-gray-800/50 border-gray-700 hover:border-gray-500'}`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-xl font-black">
                                        {v.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    {overdue > 0 && <span className="bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded">OVERDUE: {overdue}</span>}
                                </div>
                                <h3 className="text-lg font-bold text-white">{v}</h3>
                                <div className="mt-4 space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Completion</span>
                                        <span className="text-white font-bold">{rates}%</span>
                                    </div>
                                    <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-green-500 h-full" style={{ width: `${rates}%` }} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {selectedVideographer && (
                    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 animate-in slide-in-from-bottom duration-500">
                        <h3 className="text-xl font-bold mb-6 text-blue-400">Assigned Projects: {selectedVideographer}</h3>
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-700 text-gray-400">
                                    <th className="pb-3 px-2">PROJECT</th>
                                    <th className="pb-3">STATUS</th>
                                    <th className="pb-3">DEADLINE</th>
                                    <th className="pb-3 text-right">ACTION</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700/50">
                                {contentItems.filter(i => i.videographer === selectedVideographer).map(item => (
                                    <tr key={item.id} className="group transition-colors hover:bg-white/5">
                                        <td className="py-4 px-2 font-bold text-white">{item.title}</td>
                                        <td className="py-4">
                                            <select
                                                value={item.status}
                                                onChange={(e) => updateItemStatus(item.id, e.target.value)}
                                                className="bg-transparent text-gray-300 font-bold focus:outline-none text-xs"
                                            >
                                                {STATUSES.map(s => <option key={s} value={s} className="bg-gray-900">{s}</option>)}
                                            </select>
                                        </td>
                                        <td className={`py-4 font-mono font-bold ${new Date(item.deadlineDate) < new Date() && item.status !== 'Published' ? 'text-red-500' : 'text-gray-400'}`}>
                                            {item.deadlineDate}
                                        </td>
                                        <td className="py-4 text-right">
                                            <button onClick={() => { setEditingItem(item); setIsModalOpen(true); }} className="text-gray-500 hover:text-white transition-colors">VIEW DETAIL</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        );
    };

    // --- Modal (Add/Edit) ---

    const Modal = () => (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-gray-800 border border-gray-700 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl shadow-blue-500/10">
                <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
                    <h2 className="text-2xl font-black text-white">{editingItem ? 'EDIT PRODUCTION' : 'NEW VIDEO PROJECT'}</h2>
                    <button onClick={() => setIsModalOpen(false)} className="text-3xl text-gray-500 hover:text-white transition-all">&times;</button>
                </div>

                <form onSubmit={handleCreateOrUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">General Info</label>
                            <input name="title" defaultValue={editingItem?.title} required placeholder="Video Title" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" />
                        </div>
                        <textarea name="description" defaultValue={editingItem?.description} placeholder="Short Description..." rows="3" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" />

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Category</label>
                                <input name="category" defaultValue={editingItem?.category} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Tags (comma sep)</label>
                                <input name="tags" defaultValue={editingItem?.tags.join(', ')} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Platforms</label>
                            <div className="flex flex-wrap gap-4">
                                {PLATFORMS.map(p => (
                                    <label key={p.name} className="flex items-center space-x-2 cursor-pointer">
                                        <input type="checkbox" name={`platform-${p.name}`} defaultChecked={editingItem?.platforms.includes(p.name)} className="accent-blue-500" />
                                        <span className="text-sm font-bold text-gray-300">{p.icon} {p.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Videographer</label>
                                <select name="videographer" defaultValue={editingItem?.videographer} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500">
                                    {VIDEOGRAPHERS.map(v => <option key={v} value={v}>{v}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Priority</label>
                                <select name="priority" defaultValue={editingItem?.priority} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500">
                                    {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Shoot Date</label>
                                <input type="date" name="shootDate" defaultValue={editingItem?.shootDate} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-blue-500" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Deadline</label>
                                <input type="date" name="deadlineDate" defaultValue={editingItem?.deadlineDate} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-blue-500" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Publish</label>
                                <input type="date" name="publishDate" defaultValue={editingItem?.publishDate} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-blue-500" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 tracking-widest">Project Status</label>
                            <select name="status" defaultValue={editingItem?.status} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500">
                                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>

                        <div className="space-y-4">
                            <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest">Asset Links</label>
                            <input name="scriptUrl" defaultValue={editingItem?.assets.script} placeholder="Script URL" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white" />
                            <input name="footageUrl" defaultValue={editingItem?.assets.footage} placeholder="Footage URL" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white" />
                            <input name="finalUrl" defaultValue={editingItem?.assets.final} placeholder="Final Export URL" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white" />
                        </div>
                    </div>

                    <div className="md:col-span-2 pt-4 border-t border-gray-700 flex justify-end space-x-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 rounded-lg font-bold text-gray-400 hover:text-white transition-colors">CANCEL</button>
                        <button type="submit" className="px-10 py-3 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-lg transition-all shadow-lg shadow-blue-500/20">
                            {editingItem ? 'UPDATE PRODUCTION' : 'CREATE PRODUCTION'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-gray-100 font-sans flex">
            {/* Sidebar Overlay for Mobile */}
            <div className="fixed lg:hidden z-10 p-4">
                <button className="text-3xl">☰</button>
            </div>

            {/* Sidebar */}
            <nav className="w-72 bg-[#0f0f12] border-r border-gray-800 flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-8">
                    <h1 className="text-2xl font-black text-white tracking-tighter flex items-center">
                        <span className="text-blue-500 mr-2">V</span>STUDIO <span className="text-gray-600 ml-1">v1.0</span>
                    </h1>
                </div>

                <div className="flex-1 px-4 space-y-2">
                    {[
                        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
                        { id: 'cms', label: 'Content Library', icon: '📂' },
                        { id: 'shooting', label: 'Shooting Tracker', icon: '🎬' },
                        { id: 'calendar', label: 'Schedule', icon: '📅' },
                        { id: 'team', label: 'Team Tracker', icon: '👨‍👩‍👧‍👦' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => { setCurrentView(item.id); setSelectedVideographer(null); }}
                            className={`w-full flex items-center px-6 py-4 rounded-xl font-bold transition-all text-sm ${currentView === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 px-8 translate-x-1' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                        >
                            <span className="mr-4 text-xl">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="p-8 border-t border-gray-800">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded bg-gray-800 border border-gray-700 flex items-center justify-center font-bold">OP</div>
                        <div>
                            <p className="text-xs font-bold text-white uppercase px-2 py-0.5 rounded border border-blue-500/30">Admin Pro</p>
                            <p className="text-[10px] text-gray-500 mt-1 uppercase">Production House</p>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 lg:ml-72 p-10 max-w-[1600px] mx-auto min-h-screen">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h2 className="text-4xl font-black text-white uppercase tracking-tight">
                            {currentView === 'dashboard' && 'Operations Hub'}
                            {currentView === 'cms' && 'Content Management'}
                            {currentView === 'shooting' && 'On Set / Production'}
                            {currentView === 'calendar' && 'Editorial Calendar'}
                            {currentView === 'team' && 'Roster & Performance'}
                        </h2>
                        <p className="text-gray-500 font-medium mt-1">Status: <span className="text-green-500 font-bold">Live System</span> • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="flex -space-x-3">
                            {VIDEOGRAPHERS.map(v => (
                                <div key={v} title={v} className="w-10 h-10 rounded-full border-4 border-[#0a0a0c] bg-gray-800 flex items-center justify-center text-[10px] font-black">{v[0]}</div>
                            ))}
                        </div>
                        <button className="bg-gray-800 p-2 rounded-full text-xl hover:bg-gray-700 transition-colors">🔔</button>
                    </div>
                </header>

                {currentView === 'dashboard' && <DashboardView />}
                {currentView === 'cms' && <CMSView />}
                {currentView === 'shooting' && <ShootingTrackerView />}
                {currentView === 'calendar' && <CalendarView />}
                {currentView === 'team' && <TeamTrackerView />}
            </main>

            {isModalOpen && <Modal />}

            {/* Global CSS for scrollbars */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #444; }
        
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }
      `}} />
        </div>
    );
}
