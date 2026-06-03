import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'
import HowWeWorkSection from './components/sections/HowWeWorkSection'
import PortfolioSection from './components/sections/PortfolioSection'
import GrowthShowcaseSection from './components/sections/GrowthShowcaseSection'
import SalesShowcaseSection from './components/sections/SalesShowcaseSection'
import CodingShowcaseSection from './components/sections/CodingShowcaseSection'
import PartnersSection from './components/sections/PartnersSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import TeamSection from './components/sections/TeamSection'
import FAQSection from './components/sections/FAQSection'
import FreeAnalysisSection from './components/sections/FreeAnalysisSection'
import ContactSection from './components/sections/ContactSection'
import CTASection from './components/sections/CTASection'
import BlogSection from './components/sections/BlogSection'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import AdminLayout from './pages/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import PostsList from './pages/admin/PostsList'
import PostEditor from './pages/admin/PostEditor'
import Settings from './pages/admin/Settings'
import Login from './pages/admin/Login'
import ContentPlan from './pages/admin/ContentPlan'

function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <HowWeWorkSection />
        <PortfolioSection />
        <GrowthShowcaseSection />
        <SalesShowcaseSection />
        <CodingShowcaseSection />
        <PartnersSection />
        <TestimonialsSection />
        <TeamSection />
        <BlogSection />
        <FAQSection />
        <FreeAnalysisSection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="posts" element={<PostsList />} />
          <Route path="posts/:id" element={<PostEditor />} />
          <Route path="content-plan" element={<ContentPlan />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
