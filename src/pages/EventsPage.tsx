import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '../components/ui/input';
import { EventCard } from '../components/EventCard';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import type { Event } from '../lib/data';

interface EventsPageProps {
  events: Event[];
  onNavigate: (page: string, id?: string) => void;
}

export function EventsPage({ events, onNavigate }: EventsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get unique categories
  const categories = Array.from(new Set(events.map(e => e.kategori)));

  // Filter events
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.deskripsi.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || event.kategori === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50/30 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl mb-4">Semua Event & Workshop</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Temukan workshop dan event yang sesuai dengan minat dan passion Anda
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-border p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cari event atau workshop..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input-background border-border"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={selectedCategory === null ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedCategory(null)}
                >
                  Semua
                </Badge>
                {categories.map(category => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Menampilkan <span className="font-semibold text-foreground">{filteredEvents.length}</span> event
            </p>
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard 
                key={event.id} 
                event={event}
                onViewDetail={(id) => onNavigate('event-detail', id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-100">
              <Search className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl mb-2">Tidak ada event ditemukan</h3>
            <p className="text-muted-foreground mb-6">
              Coba ubah kata kunci pencarian atau filter kategori
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory(null);
              }}
            >
              Reset Filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
