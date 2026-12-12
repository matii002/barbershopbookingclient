import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import EditButton from "@/components/button/EditButton";
import DeleteButton from "@/components/button/DeleteButton";
import styles from "@/assets/styles/AppointmentManager.module.css";
import { ConfirmPopup } from "primereact/confirmpopup";
import { Toast } from "primereact/toast";
import { useRef, useState } from "react";
import { getBookings } from "@/api/booking";
import { useQuery } from "@tanstack/react-query";
import { formatDateTime } from "@/utils";
import { deleteBooking } from "@/api/booking";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import StatusTemplate from "@/components/StatusTemplate.jsx";
import { ProgressSpinner } from "primereact/progressspinner";

function AppointmentManagement() {
  const toast = useRef(null);
  const [visible, setVisible] = useState(false);
  const [appointmentId, setAppointmentId] = useState(null);
  const [popupTarget, setPopupTarget] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const bookings = useQuery({
    queryKey: ["bookings", page, rowsPerPage],
    queryFn: () =>
      getBookings({ page: page, size: rowsPerPage, sort: "startTime" }),
    staleTime: 120000,
  });

  const deleteMutation = useMutation({
    mutationFn: (bookingId) => deleteBooking(bookingId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.current.show({
        severity: "success",
        summary: "Success",
        detail: "Booking deleted successfully",
      });
    },
  });

  const accept = () => {
    if (appointmentId !== null) {
      deleteMutation.mutate(appointmentId);
    }
    setVisible(false);
  };

  const reject = () => {
    setVisible(false);
  };

  return bookings.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div>
      <Toast ref={toast} />
      <ConfirmPopup
        target={popupTarget}
        visible={visible}
        onHide={() => setVisible(false)}
        message="Are you sure you want to delete it?"
        icon="pi pi-exclamation-triangle"
        accept={accept}
        reject={reject}
      />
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
                onClick={() => navigate(`/edit-appointment/${appointment.id}`)}
              />
              <DeleteButton
                onClick={(event) => {
                  setVisible(true);
                  setAppointmentId(appointment.id);
                  setPopupTarget(event.currentTarget);
                }}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </div>
  );
}
export default AppointmentManagement;
