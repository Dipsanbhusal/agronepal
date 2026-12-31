import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { NEWS_DATA, NEWS_CATEGORIES } from '../data/newsData';
import { Card, Badge } from '../components/common/UIElements';
import { Search, Calendar, ChevronRight, Newspaper } from 'lucide-react';

export function NewsPage() {
  const { isNepali } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = useMemo(() => {
    return NEWS_DATA.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.titleNe.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.summaryNe.toLowerCase().includes(q);

      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'कृषि समाचार तथा ताजा सूचना' : 'Agricultural News & Advisories'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'नेपालको कृषि नीति, अनुदान कार्यक्रम, बजार अवस्था, अनुसन्धान र प्रविधि सम्बन्धी भरपर्दो समाचार।'
            : 'Reliable updates on national agricultural policies, fertilizer supplies, and regional innovations.'}
        </p>
      </div>

      {/* Category Tabs & Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {NEWS_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-agrogreen-600 text-white shadow-sm'
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {isNepali ? cat.nameNe : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64 flex-shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isNepali ? 'समाचार खोज्नुहोस्...' : 'Search news...'}
            className="w-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNews.map(news => (
          <Card key={news.id} className="flex flex-col justify-between hover:border-agrogreen-300">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="green" size="xs">
                  {news.categoryNe}
                </Badge>
                <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                  <Calendar className="w-3 h-3" />
                  <span>{news.date}</span>
                </div>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-snug line-clamp-2">
                {isNepali ? news.titleNe : news.titleEn}
              </h3>

              <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed line-clamp-3">
                {isNepali ? news.summaryNe : news.summaryEn}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-[11px] text-zinc-400 truncate max-w-[140px]">{news.source}</span>
              <Link
                to={`/news/${news.id}`}
                className="text-xs font-semibold text-agrogreen-600 hover:text-agrogreen-700 dark:text-agrogreen-400 flex items-center gap-1"
              >
                <span>{isNepali ? 'पूरा पढ्नुहोस्' : 'Read more'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function NewsDetailPage() {
  const { isNepali } = useLanguage();
  const { id } = React.useParams ? React.useParams() : { id: null };

  const news = NEWS_DATA.find(n => n.id === id);

  if (!news) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold">{isNepali ? 'समाचार फेला परेन' : 'News not found'}</h2>
        <Link to="/news" className="text-agrogreen-600 underline text-sm mt-2 block">
          {isNepali ? 'समाचार सूचीमा फर्कनुहोस्' : 'Back to news'}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link to="/news" className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-agrogreen-600">
        ← {isNepali ? 'समाचार सूची' : 'Back to News'}
      </Link>

      <Card className="p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="green" size="xs">{news.categoryNe}</Badge>
          <span className="text-xs text-zinc-400">{news.date}</span>
          <span className="text-xs text-zinc-400">• {news.source}</span>
        </div>

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900 dark:text-white leading-tight">
          {isNepali ? news.titleNe : news.titleEn}
        </h1>

        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-200 italic">
          {isNepali ? news.summaryNe : news.summaryEn}
        </div>

        <div className="pt-2 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line space-y-4">
          {isNepali ? news.contentNe : news.summaryEn}
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <span>{isNepali ? 'प्रकाशक / स्रोत:' : 'Source:'} {news.source}</span>
          <Link to="/news" className="text-agrogreen-600 font-semibold hover:underline">
            {isNepali ? 'अन्य समाचार हेर्नुहोस्' : 'Read more news'} →
          </Link>
        </div>
      </Card>
    </div>
  );
}
