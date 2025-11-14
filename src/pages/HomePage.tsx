import { ArrowRight, Sparkles, Users, Award, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { EventCard } from '../components/EventCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import type { Event, Portfolio } from '../lib/data';

interface HomePageProps {
  upcomingEvents: Event[];
  recentPortfolio: Portfolio[];
  onNavigate: (page: string, id?: string) => void;
}

export function HomePage({ upcomingEvents, recentPortfolio, onNavigate }: HomePageProps) {
  const stats = [
    { icon: Calendar, label: 'Event Terselenggara', value: '150+' },
    { icon: Users, label: 'Peserta Aktif', value: '2,500+' },
    { icon: Award, label: 'Instruktur Expert', value: '50+' },
    { icon: Sparkles, label: 'Kategori Workshop', value: '15+' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-khaky-soft py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-playful shadow-playful mb-6 border-2 border-pink">
                <Sparkles className="w-4 h-4 text-pink" />
                <span className="text-sm text-maroon font-open-sans">Platform Workshop & Event Terpercaya</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl xl:text-6xl mb-6 font-symphony font-bold text-maroon">
                Wujudkan Kreativitas Anda Bersama Kami
              </h1>
              
              <p className="text-lg text-coklat mb-8 leading-relaxed font-open-sans">
                Bergabunglah dalam berbagai workshop dan event kreatif yang dirancang untuk mengembangkan 
                potensi dan keterampilan Anda. Dari keramik, melukis, fotografi, hingga kuliner.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  onClick={() => onNavigate('events')}
                  className="btn-playful text-base px-6"
                >
                  Lihat Event Terbaru
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate('about')}
                  className="text-base px-6 border-2 border-pink text-maroon hover:bg-pink/30 rounded-playful"
                >
                  Tentang Kami
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative rounded-playful-lg overflow-hidden shadow-playful-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1757085242669-076c35ff9397?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzaG9wJTIwcGVvcGxlfGVufDF8fHx8MTc1OTI5MTUxOXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Creative Workshop"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-playful-lg shadow-playful-xl border-2 border-pink hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="gradient-pink-warm p-3 rounded-playful shadow-playful">
                    <Users className="w-6 h-6 text-maroon" />
                  </div>
                  <div>
                    <p className="text-2xl font-latuscha font-semibold text-maroon">2,500+</p>
                    <p className="text-sm text-coklat font-open-sans">Peserta Bergabung</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-krem border-y-2 border-pink">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center gradient-pink-warm p-4 rounded-playful mb-3 shadow-playful">
                  <stat.icon className="w-6 h-6 text-maroon" />
                </div>
                <p className="text-2xl lg:text-3xl font-latuscha font-semibold text-maroon mb-1">{stat.value}</p>
                <p className="text-sm text-coklat font-open-sans">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 font-latuscha font-semibold text-maroon">Event Mendatang</h2>
            <p className="text-lg text-coklat max-w-2xl mx-auto font-open-sans">
              Jangan lewatkan kesempatan untuk mengikuti workshop dan event kreatif pilihan kami
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {upcomingEvents.slice(0, 3).map((event) => (
              <EventCard 
                key={event.id} 
                event={event}
                onViewDetail={(id) => onNavigate('event-detail', id)}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onNavigate('events')}
              className="px-6 border-2 border-pink text-maroon hover:bg-pink/30 rounded-playful font-open-sans"
            >
              Lihat Semua Event
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-20 bg-krem">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 font-latuscha font-semibold text-maroon">Portofolio Kegiatan</h2>
            <p className="text-lg text-coklat max-w-2xl mx-auto font-open-sans">
              Lihat dokumentasi dari berbagai event dan workshop yang telah kami selenggarakan
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {recentPortfolio.slice(0, 3).map((item) => (
              <div 
                key={item.id}
                className="group cursor-pointer"
                onClick={() => onNavigate('portfolio')}
              >
                <div className="relative overflow-hidden rounded-playful-lg mb-4 aspect-[4/3] border-2 border-pink shadow-playful">
                  <ImageWithFallback
                    src={item.dokumentasi[0]}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-open-sans">{item.deskripsi}</p>
                  </div>
                </div>
                <h3 className="mb-2 font-latuscha text-maroon group-hover:text-pink transition-colors">{item.judul}</h3>
                <p className="text-sm text-coklat font-open-sans">{item.kategori} • {new Date(item.tanggal).getFullYear()}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onNavigate('portfolio')}
              className="px-6 border-2 border-pink text-maroon hover:bg-pink/30 rounded-playful font-open-sans"
            >
              Lihat Semua Portofolio
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-animated text-maroon relative overflow-hidden">
        {/* Decorative floating elements */}
        <div className="absolute top-10 left-10 w-32 h-32 shape-circle animate-float opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 shape-blob animate-float-slow opacity-20"></div>
        
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl lg:text-4xl mb-4 font-symphony font-bold">
            Siap Memulai Perjalanan Kreatif Anda? 🎨
          </h2>
          <p className="text-lg text-coklat max-w-2xl mx-auto mb-8 font-open-sans">
            Daftar sekarang dan dapatkan pengalaman belajar yang menyenangkan bersama instruktur berpengalaman
          </p>
          <Button 
            size="lg"
            onClick={() => onNavigate('events')}
            className="px-8 bg-white text-maroon hover:bg-white/90 shadow-playful-lg rounded-playful font-open-sans font-semibold border-3 border-pink"
          >
            Daftar Event Sekarang ✨
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
