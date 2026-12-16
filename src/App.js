import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Apps from "./pages/Apps";
import ForBusiness from "./pages/ForBusiness";
import Footer from "./components/Footer";
import HomeSections from "./pages/Home";
import Features from "./pages/Features";
import HelpPage from "./pages/Help";
import Privacy from "./pages/Privacy";
import ScrollToTop from "./components/ScrollToTop";
import AskAnything from "./pages/AskAnything";
import Navbar from "./components/Navbar";
import FloatingActions from "./components/FloatingActions";
import { EnquiryProvider } from "./context/EnquiryContext";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Trainers from "./pages/Trainers";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import FAQs from "./pages/FAQs";
import Terms from "./pages/Terms";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import GetStarted from "./pages/GetStarted";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <EnquiryProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          {/* NAVBAR */}
          <Navbar />

          {/* PAGE CONTENT */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomeSections />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:slug" element={<CourseDetail />} />
              {/* <Route path="/trainers" element={<Trainers />} /> */}
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/testimonials" element={<Navigate to="/reviews" replace />} />
              <Route path="/get-started" element={<GetStarted />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/faqs" element={<FAQs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/apps" element={<Apps />} />
              <Route path="/forbusiness" element={<ForBusiness />} />
              <Route path="/featuers" element={<Features />} />
              <Route path="/features" element={<Navigate to="/featuers" replace />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/downlod" element={<Navigate to="/apps" replace />} />
              <Route path="/ask-anything" element={<AskAnything />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* FOOTER */}
          <Footer />
        </div>
        <FloatingActions />
      </EnquiryProvider>
    </Router>
  );
}

export default App;
