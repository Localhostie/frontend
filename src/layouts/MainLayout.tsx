import { Link, Outlet } from "react-router";

export default function MainLayout() {
  return (
    <>
      <header>
        <Link to="/">Lokallagsportalen</Link>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>@ Lokallagsportalen</footer>
    </>
  );
}
