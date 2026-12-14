import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Brands from './components/Brands/Brands';
import RoleCards from './components/RoleCards/RoleCards';
import ProcessTimeline from './components/ProcessTimeline/ProcessTimeline';
import ContactForm from './components/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';
import OnboardingModal from './components/OnboardingModal/OnboardingModal';
import DetailsModal from './components/DetailsModal/DetailsModal';
import Login from './pages/Login';
import Signup from './pages/Signup';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import useScrollReveal from './hooks/useScrollReveal';

function HomePage() {
  useScrollReveal();

  return (
    <>
      <OnboardingModal />
      <DetailsModal />
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <RoleCards />
        <ProcessTimeline />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

function LoginPage() {
  return (
    <>
      <Navbar />
      <Login />
    </>
  );
}

function SignupPage() {
  return (
    <>
      <Navbar />
      <Signup />
    </>
  );
}

function App() {
  const [isAppLoaded, setIsAppLoaded] = useState(false);

  return (
    <AuthProvider>
      <LoadingScreen onComplete={() => setIsAppLoaded(true)} duration={3000} />
      {isAppLoaded && (
        <Router basename={import.meta.env.BASE_URL}>
          <div className="app">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
            </Routes>
          </div>
        </Router>
      )}
    </AuthProvider>
  );
}

export default App;
