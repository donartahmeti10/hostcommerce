import { lazy, Suspense, useEffect } from "react";
import { IntlProvider } from "react-intl";
import "./App.scss";
import ScrollToTop from "./ScrollToTop";
import { BrowserRouter as Router, Routes, Route  } from "react-router-dom";
import { translate } from "./translation/translate";
import { useSelector } from "react-redux";
import Aos from "aos";
import "aos/dist/aos.css";
import Loading from "./components/shared/Loader/Loading";

const Home = lazy(() => import('./pages/Home/Home'))
const LoginPage = lazy(() => import('./pages/Login/LoginPage'))
const PricingPage = lazy(() => import('./pages/PricingPage/PricingPage'))
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'))


function App() {
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    Aos.init({
      duration: 1250,
      once: true,
    });
  }, []);


  return (
    <Router>
      <Suspense fallback={<Loading />}>
      <IntlProvider
        locale={language}
        formats={{ translate: "translate" }}
        messages={translate[language]}>

        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/pricing" element={<PricingPage />}></Route>
          <Route path="/contact" element={<ContactPage />}></Route>
        </Routes>

      </IntlProvider>
      </Suspense>
    </Router>
  );
}

export default App;
