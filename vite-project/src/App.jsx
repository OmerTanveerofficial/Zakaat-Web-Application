import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppSidebar } from "./components/app-sidebar";
import { SiteHeader } from "./components/site-header";
import { SectionCards } from "./components/section-cards";
import { SidebarProvider } from "./components/ui/sidebar";
import HowDonationUsed from "./pages/HowDonationUsed";
import OrganizationInfo from "./pages/OrganizationInfo";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

const columns = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
];

function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <AppSidebar />

        <div className="flex-1 flex flex-col">
          <SiteHeader />

          <main className="p-6 space-y-6">
            <SectionCards />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<DashboardPage />} />
        <Route path="/how-donation-used" element={<HowDonationUsed />} />
        <Route path="/organization-info" element={<OrganizationInfo />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}
