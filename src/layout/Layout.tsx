import { Outlet } from "react-router-dom";
import "./Layout.scss";
import { Topbar } from "../components/basic/Topbar";

function Layout() {
  return (
    <div className="layout">
      <Topbar />
      <main className="layout__main">
        <Outlet />
      </main>
      <footer className="layout__footer">
        <p>© {new Date().getFullYear()} Servido</p>
      </footer>
    </div>
  );
}

export default Layout;
