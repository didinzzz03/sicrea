import { Target, Heart, Users, Award, Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Fokus pada Kualitas',
      description: 'Setiap workshop dirancang dengan kurikulum berkualitas dan instruktur berpengalaman'
    },
    {
      icon: Heart,
      title: 'Lingkungan Supportif',
      description: 'Menciptakan ruang belajar yang nyaman, ramah, dan mendukung pertumbuhan kreatif'
    },
    {
      icon: Users,
      title: 'Komunitas Kreatif',
      description: 'Membangun jaringan komunitas yang saling mendukung dan berbagi inspirasi'
    },
    {
      icon: Award,
      title: 'Pengembangan Berkelanjutan',
      description: 'Komitmen untuk terus menghadirkan program yang relevan dengan kebutuhan industri'
    }
  ];

  const team = [
    {
      name: 'Rina Wijaya',
      role: 'Instruktur Keramik',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop'
    },
    {
      name: 'Budi Santoso',
      role: 'Instruktur Melukis',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop'
    },
    {
      name: 'Andi Pratama',
      role: 'Instruktur Fotografi',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop'
    },
    {
      name: 'Chef Melisa',
      role: 'Instruktur Kuliner',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50/30">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl mb-6">Tentang Kreasi Hangat</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Kreasi Hangat adalah platform online yang menghubungkan para pembelajar dengan berbagai 
              workshop, event, dan kegiatan kreatif. Kami percaya bahwa setiap orang memiliki potensi 
              kreatif yang dapat dikembangkan melalui pembelajaran yang tepat dan lingkungan yang mendukung.
            </p>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758522274463-67ef9e5e88b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBjbGFzcyUyMGNvbW11bml0eXxlbnwxfHx8fDE3NTkyOTE1MTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="About Kreasi Hangat"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-primary to-orange-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl mb-4">Visi Kami</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Menjadi platform terdepan dalam mengembangkan ekosistem kreatif Indonesia, 
                  di mana setiap individu dapat mengeksplorasi dan mengembangkan potensi 
                  kreatif mereka secara maksimal.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-primary to-orange-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl mb-4">Misi Kami</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Menyediakan akses mudah ke berbagai workshop dan event kreatif berkualitas, 
                  memfasilitasi pembelajaran yang menyenangkan, dan membangun komunitas yang 
                  saling mendukung dalam perjalanan kreatif mereka.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Nilai-Nilai Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Prinsip yang menjadi fondasi dalam setiap kegiatan yang kami selenggarakan
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 border border-orange-100">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Tim Instruktur Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Para ahli berpengalaman yang siap membimbing perjalanan kreatif Anda
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4 overflow-hidden rounded-2xl aspect-square">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-to-br from-primary to-orange-600 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl mb-4">Hubungi Kami</h2>
            <p className="text-lg text-orange-100 mb-12">
              Punya pertanyaan atau ingin tahu lebih lanjut? Kami siap membantu!
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <MapPin className="w-8 h-8 mx-auto mb-3" />
                <h4 className="mb-2">Alamat</h4>
                <p className="text-sm text-orange-100">
                  Jl. Kreatif No. 123<br />Jakarta Selatan 12345
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Phone className="w-8 h-8 mx-auto mb-3" />
                <h4 className="mb-2">Telepon</h4>
                <p className="text-sm text-orange-100">
                  +62 812 3456 7890
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Mail className="w-8 h-8 mx-auto mb-3" />
                <h4 className="mb-2">Email</h4>
                <p className="text-sm text-orange-100">
                  info@kreasihangat.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
