import Header from "./Header";
import FooterCTA from "./FooterCTA";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";
import DiscountPopup from "./DiscountPopup";
import CouponPopup from "./CouponPopup";
import SiteScripts from "./SiteScripts";
import ScrollAnimations from "./ScrollAnimations";
export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <FooterCTA />
      <Footer />
      <FloatingContact />
      <DiscountPopup />
      <CouponPopup />
      <SiteScripts />
      <ScrollAnimations />
    </>
  );
}
