import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import EditButton from "@/components/button/EditButton";
import styles from "@/assets/styles/AppointmentManager.module.css";
import { Toast } from "primereact/toast";
import { useRef, useState } from "react";
import { getBookings } from "@/api/booking";
import { useQuery } from "@tanstack/react-query";
import { formatDateTime } from "@/utils";
import { useNavigate } from "react-router";
import StatusTemplate from "@/components/StatusTemplate.jsx";
import { ProgressSpinner } from "primereact/progressspinner";

function AppointmentManagement() {
  const toast = useRef(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const navigate = useNavigate();

  const bookings = useQuery({
    queryKey: ["bookings", page, rowsPerPage],
    queryFn: () =>
      getBookings({ page: page, size: rowsPerPage, sort: "startTime" }),
    staleTime: 120000,
  });

  return bookings.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div>
      <Toast ref={toast} />
      <DataTable
        value={bookings?.data?.content}
        tableStyle={{ minWidth: "50rem" }}
        dataKey="id"
        paginator
        rows={rowsPerPage}
        first={page * rowsPerPage}
        onPage={(e) => {
          setPage(e.page);
          setRowsPerPage(e.rows);
        }}
        totalRecords={bookings?.data?.customPage?.totalElements}
        rowsPerPageOptions={[5, 10, 25]}
        lazy
      >
        <Column
          field="startTime"
          header="Start time"
          body={(booking) => formatDateTime(booking.startTime)}
        ></Column>
        <Column
          field="status"
          header="Status"
          body={(booking) => <StatusTemplate status={booking.status} />}
        ></Column>
        <Column field="clientName" header="Client name"></Column>
        <Column field="employeeName" header="Employee name"></Column>
        <Column field="serviceName" header="Service"></Column>
        <Column
          field="price"
          header="Price"
          body={(booking) => `${booking.price} PLN`}
        ></Column>
        <Column
          header="Options"
          body={(appointment) => (
            <div className={styles.buttonContainer}>
              <EditButton
                onClick={() => navigate(`/appointments/${appointment.id}/edit`)}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </div>
  );
}
export default AppointmentManagement;
