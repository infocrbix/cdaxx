import { Link } from "react-router-dom";
import { Download, LogIn, Search, Smartphone, PlayCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";
import { SITE } from "../config/site";
import googlePlayLogo from "../assets/playstorelogo.png";
import appStoreLogo from "../assets/appstorelogo.png";
import { btnOutline } from "../components/ui";

const steps = [
  { icon: Smartphone, title: "Open your app store", text: "Open Google Play on Android or the App Store on iPhone." },
  { icon: Search, title: "Search for CDAXX", text: "Type \"CDAXX\" in the search bar and open the CDAXX app." },
  { icon: Download, title: "Install the app", text: "Tap Install (or Get) and wait for the download to finish." },
  { icon: LogIn, title: "Sign up or log in", text: "Open the app and create your account, or log in if you already have one." },
  { icon: PlayCircle, title: "Choose a course and start", text: "Pick your course, start your first lesson and build your daily streak." },
];

const storeCls =
  "flex items-center gap-3 rounded-xl bg-gray-900 text-white px-6 py-3 hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

export default function GetStarted() {
  usePageTitle("Get Started");
  return (
    <div className="bg-blue-50">
      <PageHero
        title="Get started with the CDAXX app"
        subtitle="All CDAXX courses are taught in our mobile app. Download it and start learning in a few minutes."
        crumbs={[{ label: "Get Started" }]}
      >
        <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer" className={storeCls}>
          <img src={googlePlayLogo} alt="" className="w-6 h-6" />
          <span className="font-semibold">Get it on Google Play</span>
        </a>
        <a href={SITE.appStoreUrl} target="_blank" rel="noopener noreferrer" className={storeCls}>
          <img src={appStoreLogo} alt="" className="w-6 h-6" />
          <span className="font-semibold">Download on the App Store</span>
        </a>
      </PageHero>

      <section className="max-w-3xl mx-auto px-6 py-14">
        <h2 className="text-2xl md:text-3xl font-bold font-heading mb-8">How to download and start</h2>
        <ol className="space-y-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 border border-gray-100">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Icon className="w-4 h-4 text-blue-600" aria-hidden="true" /> {title}
                </h3>
                <p className="text-gray-600 mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl bg-white p-6 border border-gray-100">
          <h2 className="text-lg font-semibold mb-1">Need help installing?</h2>
          <p className="text-gray-600 mb-4">Check the FAQs or contact us and we will help you get set up.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/faqs" className={btnOutline}>Read the FAQs</Link>
            <Link to="/contact" className={btnOutline}>Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
