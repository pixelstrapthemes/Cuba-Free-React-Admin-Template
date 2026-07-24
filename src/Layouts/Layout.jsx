import { Fragment, useContext, useEffect } from "react";
import { Outlet } from "react-router-dom";
import CustomizerContext from "../Context/Customizer";
import FooterLayout from "./Footer";
import Header from "./Header";
import Loader from "./Loader";
import Sidebar from "./Sidebar";
import TapTop from "./TapTop";

const LayoutApp = () => {
  const { layout, setLayout, toggleSidebar, setToggleSidebar } = useContext(CustomizerContext);
  const compactSidebar = () => {
    const windowWidth = window.innerWidth;
    if (layout === "compact-wrapper") {
      if (windowWidth <= 991) {
        setToggleSidebar(true);
      } else {
        setToggleSidebar(false);
      }
    } else if (layout === "horizontal-wrapper") {
      if (windowWidth <= 991) {
        setToggleSidebar(true);
        setLayout("compact-wrapper");
      } else {
        setToggleSidebar(false);
        setLayout("horizontal-wrapper");
      }
    }
  };
  useEffect(() => {
    compactSidebar();
    window.addEventListener("resize", () => {
      compactSidebar();
    });
  }, [layout]);

  return (
    <Fragment>
      <Loader />
      <a
        className="btn btn-primary buy-now-button"
        href="https://www.pixelstrap.com/item/cuba-tailwind-bootstrap-react-angular-vue-nuxt-next-js-net-laravel-admin-dashboard-template"
        target="_blank"
      >
        Buy Now Pro
      </a>
      <TapTop />
      <div
        className={`page-wrapper ${toggleSidebar ? "compact-wrapper" : layout}`}
      >
        <Header />
        <div className="page-body-wrapper">
          <Sidebar />
          <Outlet />
          <FooterLayout />
        </div>
      </div>
    </Fragment>
  );
};
export default LayoutApp;
