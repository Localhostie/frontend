import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import MainLayout from "./layouts/MainLayout";
import EventPage from "./pages/EventPage";
import NewEventPage from "./pages/NewEventPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index path="/" element={<HomePage />} />
        <Route index path="events/:id" element={<EventPage />} />
        <Route index path="admin/events/new" element={<NewEventPage />} />
        <Route index path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
