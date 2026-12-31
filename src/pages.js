import { House, Package, CirclePlus, FlaskConical, FileText, Users as UsersIcon, List } from "lucide-react";
import Dashboard from "./components/Dashboard";
import Samples from "./components/Samples";
import Register from "./components/Register";
import LabTests from "./components/LabTests";
import Reports from "./components/Reports";
import Users from "./components/Users";
import Parameters from "./components/Parameters";

export const pages = [
  { label: "dashboard", icon: House, component: Dashboard, to: "/" },
  { label: "samples", icon: Package, component: Samples, to: "/samples" },
  { label: "register", icon: CirclePlus, component: Register, to: "/register" },
  { label: "labTests", icon: FlaskConical, component: LabTests, to: "/lab-tests" },
  { label: "reports", icon: FileText, component: Reports, to: "/reports" },
  { label: "users", icon: UsersIcon, component: Users, to: "/users", roles: ["LabManager"] },
  { label: "parameters", icon: List, component: Parameters, to: "/parameters" },
];
