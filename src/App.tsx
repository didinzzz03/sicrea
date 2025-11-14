import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PartnershipPage } from './pages/PartnershipPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/LoginPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { EventRegistrationPage } from './pages/EventRegistrationPage';
import { EventTicketPage } from './pages/EventTicketPage';
import { RefundRequestPage } from './pages/RefundRequestPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminEventsPage } from './pages/AdminEventsPage';
import { AdminEditEventPage } from './pages/AdminEditEventPage';
import { AdminParticipantsPage } from './pages/AdminParticipantsPage';
import { AdminPortfolioPage } from './pages/AdminPortfolioPage';
import { AdminEditPortfolioPage } from './pages/AdminEditPortfolioPage';
import { AdminReportsPage } from './pages/AdminReportsPage';
import { AdminRefundsPage } from './pages/AdminRefundsPage';
import { AdminRegistrationDetailPage } from './pages/AdminRegistrationDetailPage';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import {
  mockEvents,
  mockPortfolio,
  mockPendaftaran,
  mockRefunds,
  mockCurrentUser,
  type Pendaftaran,
  type Refund
} from './lib/data';

type Page =
  | 'home'
  | 'events'
  | 'event-detail'
  | 'portfolio'
  | 'partnership'
  | 'about'
  | 'login'
  | 'register'
  | 'profile'
  | 'register-event'
  | 'event-ticket'
  | 'refund-request'
  | 'admin'
  | 'admin-events'
  | 'admin-edit-event'
  | 'admin-participants'
  | 'admin-registration-detail'
  | 'admin-portfolio'
  | 'admin-edit-portfolio'
  | 'admin-reports'
  | 'admin-refunds';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<'guest' | 'user' | 'admin'>('guest');
  const [pendaftaran, setPendaftaran] = useState<Pendaftaran[]>(mockPendaftaran);
  const [refunds, setRefunds] = useState<Refund[]>(mockRefunds);

  const handleNavigate = (page: string, id?: string) => {
    setCurrentPage(page as Page);
    setSelectedId(id || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (email: string, password: string, role: 'user' | 'admin') => {
    setUserRole(role);
    toast.success(`Selamat datang! Login sebagai ${role === 'admin' ? 'Admin' : 'User'}`);
    
    if (role === 'admin') {
      handleNavigate('admin');
    } else {
      handleNavigate('profile');
    }
  };

  const handleLogout = () => {
    setUserRole('guest');
    toast.success('Anda telah logout');
    handleNavigate('home');
  };

  const handleConfirmPayment = (registrationId: string) => {
    setPendaftaran(prev =>
      prev.map(reg =>
        reg.id === registrationId ? { ...reg, status: 'confirmed' as const } : reg
      )
    );
    toast.success('Pembayaran berhasil dikonfirmasi');
  };

  const handleRejectPayment = (registrationId: string, note: string) => {
    setPendaftaran(prev =>
      prev.map(reg =>
        reg.id === registrationId ? { ...reg, status: 'cancelled' as const } : reg
      )
    );
    toast.success('Pembayaran ditolak');
  };

  const handleApproveRefund = (refundId: string) => {
    setRefunds(prev =>
      prev.map(ref =>
        ref.id === refundId ? { ...ref, status: 'approved' as const } : ref
      )
    );
    toast.success('Refund berhasil disetujui');
  };

  const handleRejectRefund = (refundId: string) => {
    setRefunds(prev =>
      prev.map(ref =>
        ref.id === refundId ? { ...ref, status: 'rejected' as const } : ref
      )
    );
    toast.success('Refund ditolak');
  };

  const isAdminPage = currentPage.startsWith('admin');
  const showHeaderFooter = !isAdminPage;

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            upcomingEvents={mockEvents.slice(0, 6)}
            recentPortfolio={mockPortfolio.slice(0, 3)}
            onNavigate={handleNavigate}
          />
        );

      case 'events':
        return <EventsPage events={mockEvents} onNavigate={handleNavigate} />;

      case 'event-detail':
        const event = mockEvents.find(e => e.id === selectedId);
        if (!event) return <div>Event tidak ditemukan</div>;
        return (
          <EventDetailPage
            event={event}
            onNavigate={handleNavigate}
            userRole={userRole}
          />
        );

      case 'portfolio':
        return <PortfolioPage portfolio={mockPortfolio} />;

      case 'partnership':
        return <PartnershipPage portfolio={mockPortfolio} />;

      case 'about':
        return <AboutPage />;

      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;

      case 'register':
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;

      case 'profile':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        return (
          <UserProfilePage
            user={mockCurrentUser}
            pendaftaran={pendaftaran.filter(r => r.userId === mockCurrentUser.id)}
            refunds={refunds.filter(r => r.userId === mockCurrentUser.id)}
            onNavigate={handleNavigate}
          />
        );

      case 'register-event':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        const registerEvent = mockEvents.find(e => e.id === selectedId);
        if (!registerEvent) return <div>Event tidak ditemukan</div>;
        return (
          <EventRegistrationPage
            event={registerEvent}
            currentUser={mockCurrentUser}
            onNavigate={handleNavigate}
          />
        );

      case 'event-ticket':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        const ticketRegistration = pendaftaran.find(r => r.id === selectedId);
        if (!ticketRegistration) return <div>Tiket tidak ditemukan</div>;
        const ticketEvent = mockEvents.find(e => e.id === ticketRegistration.eventId);
        if (!ticketEvent) return <div>Event tidak ditemukan</div>;
        return (
          <EventTicketPage
            event={ticketEvent}
            registration={ticketRegistration}
            onNavigate={handleNavigate}
          />
        );

      case 'refund-request':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        const refundRegistration = pendaftaran.find(r => r.id === selectedId);
        if (!refundRegistration) return <div>Pendaftaran tidak ditemukan</div>;
        const refundEvent = mockEvents.find(e => e.id === refundRegistration.eventId);
        if (!refundEvent) return <div>Event tidak ditemukan</div>;
        return (
          <RefundRequestPage
            event={refundEvent}
            registration={refundRegistration}
            onNavigate={handleNavigate}
          />
        );

      case 'admin':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminDashboard
            events={mockEvents}
            pendaftaran={pendaftaran}
            refunds={refunds}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-events':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminEventsPage
            events={mockEvents}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-edit-event':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const editEvent = mockEvents.find(e => e.id === selectedId);
        if (!editEvent) return <div>Event tidak ditemukan</div>;
        return (
          <AdminEditEventPage
            event={editEvent}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-participants':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const participantEvent = mockEvents.find(e => e.id === selectedId);
        if (!participantEvent) return <div>Event tidak ditemukan</div>;
        return (
          <AdminParticipantsPage
            event={participantEvent}
            pendaftaran={pendaftaran}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onConfirmPayment={handleConfirmPayment}
          />
        );

      case 'admin-registration-detail':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const detailRegistration = pendaftaran.find(r => r.id === selectedId);
        if (!detailRegistration) return <div>Pendaftaran tidak ditemukan</div>;
        const detailEvent = mockEvents.find(e => e.id === detailRegistration.eventId);
        if (!detailEvent) return <div>Event tidak ditemukan</div>;
        return (
          <AdminRegistrationDetailPage
            registration={detailRegistration}
            event={detailEvent}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onConfirmPayment={handleConfirmPayment}
            onRejectPayment={handleRejectPayment}
          />
        );

      case 'admin-portfolio':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminPortfolioPage
            portfolio={mockPortfolio}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-edit-portfolio':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const editPortfolio = mockPortfolio.find(p => p.id === selectedId);
        if (!editPortfolio) return <div>Portofolio tidak ditemukan</div>;
        return (
          <AdminEditPortfolioPage
            portfolio={editPortfolio}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-reports':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminReportsPage
            events={mockEvents}
            pendaftaran={pendaftaran}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-refunds':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminRefundsPage
            refunds={refunds}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onApproveRefund={handleApproveRefund}
            onRejectRefund={handleRejectRefund}
          />
        );

      default:
        return <HomePage upcomingEvents={mockEvents.slice(0, 6)} recentPortfolio={mockPortfolio.slice(0, 3)} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {showHeaderFooter && (
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          userRole={userRole}
          onLogout={handleLogout}
        />
      )}
      
      <main className={showHeaderFooter ? 'flex-1' : ''}>
        {renderPage()}
      </main>

      {showHeaderFooter && <Footer onNavigate={handleNavigate} />}

      <Toaster position="top-right" richColors />
    </div>
  );
}
