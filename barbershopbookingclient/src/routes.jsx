import { createBrowserRouter } from "react-router";
import MainPage from "@/pages/MainPage";
import CreateBookingPage from "@/pages/booking/CreateBookingPage";
import DashboardClient from "@/DashboardClient";
import LoginPage from "@/pages/LoginPage";
import BookingManagementPage from "@/pages/booking/BookingManagementPage";
import EditBookingPage from "@/pages/booking/EditBookingPage";
import ServiceManagementPage from "@/pages/serviceManagement/ServiceManagementPage";
import CreateServicePage from "@/pages/serviceManagement/CreateServicePage";
import EditServicePage from "@/pages/serviceManagement/EditServicePage";
import EmployeePage from "@/pages/employee/EmployeePage";
import EditEmployeePage from "@/pages/employee/EditEmployeePage";
import CreateEmployeePage from "@/pages/employee/CreateEmployeePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardClient />,
    // errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <MainPage />,
      },
      {
        path: "/bookings",
        element: <BookingManagementPage />,
      },
      {
        path: "/create-booking",
        element: <CreateBookingPage />,
      },
      {
        path: "/bookings/:bookingId/edit",
        element: <EditBookingPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/logout",
        element: <LoginPage />,
      },

      {
        path: "/services",
        element: <ServiceManagementPage />,
      },
      {
        path: "/services/create-service",
        element: <CreateServicePage />,
      },
      {
        path: "/services/:serviceId/edit",
        element: <EditServicePage />,
      },
      {
        path: "/employees",
        element: <EmployeePage />,
      },
      {
        path: "/employees/create-employee",
        element: <CreateEmployeePage />,
      },
      {
        path: "/employees/:employeeId/edit",
        element: <EditEmployeePage />,
      },
    ],
  },
]);
export default router;
