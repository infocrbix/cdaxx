import { Navigate } from "react-router-dom";

// The old Help page had a non-working form. Help now lives on the Contact page.
export default function HelpPage() {
  return <Navigate to="/contact" replace />;
}
