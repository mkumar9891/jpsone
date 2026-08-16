import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Heart, 
  Users, 
  Droplets, 
  BookOpen, 
  Target, 
  Megaphone, 
  HandHeart, 
  BarChart3, 
  MapPin, 
  ChevronDown,
  ArrowRight,
  Mail,
  Phone
} from 'lucide-react';
import { cn } from './utils/cn';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'work', 'impact', 'reach', 'partner'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'about', label: 'Who We Are' },
    { id: 'work', label: 'Our Work' },
    { id: 'impact', label: 'Impact' },
    { id: 'reach', label: 'Our Reach' },
    { id: 'partner', label: 'Partner With Us' },
  ];

  const keyAreas = [
    {
      icon: Target,
      title: 'Livelihood & Skill Development',
      description: 'Creating pathways to skills, employment and sustainable livelihood opportunities.',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Heart,
      title: 'Women Empowerment',
      description: "Strengthening women's economic participation, leadership and self-reliance.",
      color: 'from-rose-500 to-pink-600',
      bgColor: 'bg-rose-50',
    },
    {
      icon: Droplets,
      title: 'Water, Sanitation & Hygiene',
      description: 'Promoting access to safe drinking water, sanitation and hygiene practices.',
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50',
    },
    {
      icon: BookOpen,
      title: 'Education & Child Welfare',
      description: 'Creating educational opportunities and supporting vulnerable children.',
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Users,
      title: 'Capacity Building',
      description: 'Strengthening the knowledge and capabilities of communities, institutions and stakeholders.',
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
    },
    {
      icon: Megaphone,
      title: 'IEC & Awareness',
      description: 'Using information, education and communication to promote awareness and positive social change.',
      color: 'from-indigo-500 to-blue-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: HandHeart,
      title: 'Social Welfare',
      description: 'Supporting elderly persons, vulnerable communities and people affected by social challenges.',
      color: 'from-teal-500 to-emerald-600',
      bgColor: 'bg-teal-50',
    },
    {
      icon: BarChart3,
      title: 'Monitoring & Evaluation',
      description: 'Supporting evidence-based monitoring and evaluation of development programmes.',
      color: 'from-slate-500 to-gray-600',
      bgColor: 'bg-slate-50',
    },
  ];

  const impactStats = [
    { number: '30+', label: 'Years', sublabel: 'of formal organisational experience' },
    { number: '4,300+', label: 'Livelihood Beneficiaries', sublabel: 'reached through identified projects' },
    { number: '1,500+', label: 'Self-Help Groups', sublabel: 'formed and supported' },
    { number: '9 States', label: 'Jal Jeevan Mission', sublabel: 'covered through capacity-building initiatives' },
    { number: '20 Districts', label: 'Water & Sanitation', sublabel: 'covered through major interventions' },
  ];

  const states = [
    'Uttar Pradesh', 'Uttarakhand', 'Bihar', 'Madhya Pradesh', 'Chhattisgarh',
    'Rajasthan', 'Jharkhand', 'Maharashtra', 'Karnataka', 'Gujarat'
  ];

  const expertise = [
    'Government programme implementation',
    'Community mobilisation',
    'Skill development',
    'Capacity building',
    'Women empowerment',
    'Water and sanitation',
    'IEC and awareness',
    'Social welfare',
    'Monitoring and evaluation',
    'Education and child welfare',
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Navigation */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-3 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg transition-transform group-hover:scale-105">
                <span className="text-xl font-bold text-white">JPS</span>
              </div>
              <div className="hidden sm:block">
                <span className={cn(
                  'block text-lg font-bold transition-colors',
                  isScrolled ? 'text-slate-900' : 'text-slate-900'
                )}>
                  J.P.S. Foundation
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium transition-all rounded-lg',
                    activeSection === link.id
                      ? 'text-amber-600 bg-amber-50'
                      : 'text-slate-600 hover:text-amber-600 hover:bg-slate-50'
                  )}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="ml-4 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-semibold rounded-lg shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 transition-all hover:-translate-y-0.5"
              >
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-amber-50 hover:text-amber-600 rounded-lg font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg font-semibold mt-2"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-amber-300 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-300 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-rose-300 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          </div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200 shadow-sm mb-8">
              <Heart className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-slate-700">Two Eyes, Million Dreams</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Creating{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Opportunities
              </span>
              .
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                Empowering
              </span>{' '}
              Communities.
              <br className="hidden sm:block" />
              Transforming{' '}
              <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                Lives
              </span>
              .
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              J.P.S. Foundation is a voluntary development organisation working towards the social and economic 
              development of communities, with a focus on livelihood, women empowerment, skill development, 
              education, water and sanitation, and community development.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => scrollToSection('work')}
                className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl shadow-orange-200 hover:shadow-2xl hover:shadow-orange-300 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Explore Our Work
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('partner')}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-amber-300 hover:bg-amber-50 transition-all flex items-center justify-center gap-2"
              >
                Partner With Us
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown className="h-8 w-8 text-slate-400" />
        </button>
      </section>

      {/* Who We Are Section */}
      <section id="about" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full border border-amber-100 mb-6">
                <Users className="h-4 w-4 text-amber-600" />
                <span className="text-sm font-semibold text-amber-700">About Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Building a More{' '}
                <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                  Inclusive
                </span>{' '}
                and{' '}
                <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                  Empowered
                </span>{' '}
                Society
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  J.P.S. Foundation has been working in the field of social and economic development since 
                  its establishment in 1986 and formal registration as a voluntary organisation in 1992.
                </p>
                <p>
                  Over the years, the Foundation has implemented programmes across diverse development sectors 
                  in partnership with Central and State Government departments, development agencies and other 
                  institutional partners.
                </p>
                <p>
                  Our work focuses on creating opportunities for economically deprived communities, empowering 
                  women, supporting children and elderly persons, strengthening community institutions and 
                  improving access to essential services.
                </p>
              </div>
              <button
                onClick={() => scrollToSection('work')}
                className="mt-8 group inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-2xl shadow-lg mb-6">
                      <Heart className="h-12 w-12 text-amber-500" />
                    </div>
                    <p className="text-6xl font-bold text-slate-900">38+</p>
                    <p className="text-xl text-slate-600 mt-2">Years of Service</p>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-400 rounded-2xl opacity-20" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-400 rounded-full opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Areas of Work */}
      <section id="work" className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm mb-6">
              <Target className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-semibold text-slate-700">Our Interventions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Our Work is{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Driven
              </span>{' '}
              by Community Needs
            </h2>
            <p className="text-lg text-slate-600">
              We focus on key intervention areas identified in our organisational profile to create 
              meaningful and sustainable impact in communities.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyAreas.map((area, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110',
                  area.bgColor
                )}>
                  <area.icon className={cn(
                    'h-7 w-7',
                    index === 0 && 'text-orange-600',
                    index === 1 && 'text-rose-600',
                    index === 2 && 'text-cyan-600',
                    index === 3 && 'text-emerald-600',
                    index === 4 && 'text-violet-600',
                    index === 5 && 'text-indigo-600',
                    index === 6 && 'text-teal-600',
                    index === 7 && 'text-slate-600',
                  )} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{area.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full border border-amber-100 mb-6">
              <BarChart3 className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-700">Our Impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Experience That{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Reaches
              </span>{' '}
              Communities
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {impactStats.map((stat, index) => (
              <div
                key={index}
                className="relative group bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-100 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </p>
                <p className="font-semibold text-slate-900 mb-1">{stat.label}</p>
                <p className="text-sm text-slate-500">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Across India */}
      <section id="reach" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">Our Presence</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Working{' '}
                <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Across India
                </span>
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-8">
                From Communities to Institutions, Our Work Spans Multiple Regions. J.P.S. Foundation 
                has undertaken programmes across diverse geographical locations, bringing development 
                initiatives to the grassroots level.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                Our geographical outreach includes livelihood development, Jal Jeevan Mission, 
                capacity building, education, social welfare, IEC and other development initiatives.
              </p>
              <button
                onClick={() => scrollToSection('partner')}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-amber-50 transition-all"
              >
                Explore Our Reach
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* States Grid */}
            <div>
              <div className="grid grid-cols-2 gap-4">
                {states.map((state, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 px-4 py-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-2 h-2 bg-amber-400 rounded-full" />
                    <span className="font-medium">{state}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-400 text-center">
                And other locations identified in our programme portfolio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section id="partner" className="py-24 bg-amber-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-amber-200 shadow-sm mb-6">
              <HandHeart className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-700">Partnership</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Why Partner With{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                J.P.S. Foundation
              </span>
              ?
            </h2>
            <p className="text-xl text-slate-600">
              Grassroots Experience. Institutional Capability. Community-Centred Implementation.
            </p>
          </div>

          {/* Expertise Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {expertise.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-4 py-4 bg-white rounded-xl border border-amber-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="h-4 w-4 text-amber-600" />
                </div>
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl shadow-orange-200 hover:shadow-2xl hover:shadow-orange-300 transition-all hover:-translate-y-1"
            >
              Partner With Us
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Closing CTA Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Together, We Can Create{' '}
            <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
              Greater Opportunities
            </span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl mx-auto">
            We believe sustainable development begins with communities and grows through participation, 
            partnership and collective action. Partner with J.P.S. Foundation to take meaningful 
            development initiatives to the grassroots.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl shadow-orange-200 hover:shadow-2xl hover:shadow-orange-300 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Partner With Us
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-amber-300 hover:bg-amber-50 transition-all flex items-center justify-center gap-2"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Get in{' '}
                <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                Ready to partner with us or want to learn more about our work? Reach out to us 
                and let's discuss how we can work together to create meaningful impact.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Mail className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Email Us</p>
                    <p className="font-medium">contact@jpsfoundation.org</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Phone className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Call Us</p>
                    <p className="font-medium">+91 XXXXX XXXXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Visit Us</p>
                    <p className="font-medium">J.P.S. Foundation Office</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-400 border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600">
                  <span className="text-sm font-bold text-white">JPS</span>
                </div>
                <span className="text-lg font-bold text-white">J.P.S. Foundation</span>
              </div>
              <p className="text-sm leading-relaxed">
                A voluntary development organisation working towards the social and economic 
                development of communities since 1986.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => scrollToSection('about')} className="hover:text-amber-400 transition-colors">
                    Who We Are
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('work')} className="hover:text-amber-400 transition-colors">
                    Our Work
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('impact')} className="hover:text-amber-400 transition-colors">
                    Our Impact
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('partner')} className="hover:text-amber-400 transition-colors">
                    Partner With Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Our Work */}
            <div>
              <h4 className="text-white font-semibold mb-4">Our Work</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="hover:text-amber-400 transition-colors">Livelihood & Skills</span></li>
                <li><span className="hover:text-amber-400 transition-colors">Women Empowerment</span></li>
                <li><span className="hover:text-amber-400 transition-colors">Water & Sanitation</span></li>
                <li><span className="hover:text-amber-400 transition-colors">Education & Child Welfare</span></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all" aria-label="Facebook">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all" aria-label="Twitter">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all" aria-label="LinkedIn">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all" aria-label="Instagram">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              © {new Date().getFullYear()} J.P.S. Foundation. All rights reserved.
            </p>
            <p className="text-sm">
              Registered voluntary organisation since 1992
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
