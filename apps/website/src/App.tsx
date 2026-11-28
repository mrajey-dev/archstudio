import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ScrollToTop } from './components/common/ScrollToTop';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Showcase Pages
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { ServicesPage } from './pages/public/ServicesPage';
import { ServiceDetailPage } from './pages/public/ServiceDetailPage';
import { ProjectsPage } from './pages/public/ProjectsPage';
import { ProjectDetailPage } from './pages/public/ProjectDetailPage';
import { TeamPage } from './pages/public/TeamPage';
import { BlogPage } from './pages/public/BlogPage';
import { ContactPage } from './pages/public/ContactPage';
import { LoginPage } from './pages/public/LoginPage';
import { SuperAdminPage } from './pages/superadmin/SuperAdminPage';
import { WebsiteAdminPage } from './pages/admin/WebsiteAdminPage';
import { AmbientVerticalSlider } from './components/showcase/AmbientVerticalSlider';

// Admin ERP Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProjectsList } from './pages/admin/ProjectsList';
import { ProjectDetailWorkspace } from './pages/admin/ProjectDetailWorkspace';
import { TasksPage } from './pages/admin/TasksPage';
import { EmployeesPage } from './pages/admin/EmployeesPage';
import { CustomersPage } from './pages/admin/CustomersPage';
import { MaterialsPage } from './pages/admin/MaterialsPage';
import { SuppliersPage } from './pages/admin/SuppliersPage';
import { FinancePage } from './pages/admin/FinancePage';
import { RolesPermissionsPage } from './pages/admin/RolesPermissionsPage';
import { DocumentsPage } from './pages/admin/DocumentsPage';
import { SiteReportsPage } from './pages/admin/SiteReportsPage';
import { ReportsAnalyticsPage } from './pages/admin/ReportsAnalyticsPage';
import { SettingsPage } from './pages/admin/SettingsPage';
import { NotificationsPage } from './pages/admin/NotificationsPage';

// Staff Dedicated Portal
import { StaffDashboardPage } from './pages/staff/StaffDashboardPage';

// Customer Live Tracking Portal
import { CustomerPortalPage } from './pages/customer/CustomerPortalPage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Architectural Showcase Website */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="vertical-slider-showcase" element={<AmbientVerticalSlider />} />
            <Route path="showcase" element={<AmbientVerticalSlider />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="portfolio" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectDetailPage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>

          {/* Authentication Gateway for Website CMS & ERP */}
          <Route path="/login" element={<LoginPage />} />

          {/* Website Visual CMS Admin Panel */}
          <Route path="/website-admin" element={<WebsiteAdminPage />} />

          {/* SaaS SuperAdmin Control Plane */}
          <Route path="/superadmin" element={<SuperAdminPage />} />

          {/* Admin & Management ERP Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="projects" element={<ProjectsList />} />
            <Route path="projects/:id" element={<ProjectDetailWorkspace />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="employees" element={<EmployeesPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="materials" element={<MaterialsPage />} />
            <Route path="inventory" element={<MaterialsPage />} />
            <Route path="suppliers" element={<SuppliersPage />} />
            <Route path="accounts" element={<FinancePage />} />
            <Route path="invoices" element={<FinancePage />} />
            <Route path="roles" element={<RolesPermissionsPage />} />
            <Route path="permissions" element={<RolesPermissionsPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="site-reports" element={<SiteReportsPage />} />
            <Route path="reports" element={<ReportsAnalyticsPage />} />
            <Route path="website" element={<WebsiteAdminPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Staff Dedicated Portal */}
          <Route path="/staff" element={<AdminLayout />}>
            <Route index element={<Navigate to="/staff/dashboard" replace />} />
            <Route path="dashboard" element={<StaffDashboardPage />} />
            <Route path="my-projects" element={<StaffDashboardPage />} />
            <Route path="my-tasks" element={<StaffDashboardPage />} />
            <Route path="site-reports" element={<SiteReportsPage />} />
            <Route path="material-requests" element={<MaterialsPage />} />
          </Route>

          {/* Customer Live Tracking Portal (No login needed, direct mobile token access) */}
          <Route path="/project/track/:token" element={<CustomerPortalPage />} />
          <Route path="/project/track/:token/*" element={<CustomerPortalPage />} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
