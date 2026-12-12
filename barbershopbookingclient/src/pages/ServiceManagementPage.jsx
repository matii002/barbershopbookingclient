import { DataTable } from "primereact/datatable";
import { getAllBarberServices, deleteService } from "@/api/barberService";
import { useQuery } from "@tanstack/react-query";
import { Column } from "primereact/column";
import { ProgressSpinner } from "primereact/progressspinner";
import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "primereact/toast";
import { ConfirmPopup } from "primereact/confirmpopup";
import EditButton from "@/components/button/EditButton";
import DeleteButton from "@/components/button/DeleteButton";
import styles from "@/assets/styles/ServiceManagement.module.css";

export default function ServicePage() {
  const [visible, setVisible] = useState(false);
  const [serviceId, setServiceId] = useState(null);
  const queryClient = useQueryClient();
  const toast = useRef(null);
  const [popupTarget, setPopupTarget] = useState(null);

  const services = useQuery({
    queryKey: ["services"],
    queryFn: () => getAllBarberServices(),
    staleTime: 120000,
  });

  const deleteMutation = useMutation({
    mutationFn: (serviceId) => deleteService(serviceId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["services"] });
      toast.current.show({
        severity: "success",
        summary: "Success",
        detail: "Service deleted successfully",
      });
    },
  });

  const accept = () => {
    if (serviceId !== null) {
      deleteMutation.mutate(serviceId);
    }
    setVisible(false);
  };

  const reject = () => {
    setVisible(false);
  };

  return services.isLoading ? (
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
        value={services?.data}
        tableStyle={{ minWidth: "50rem" }}
        dataKey="id"
        paginator
        rows={25}
        rowsPerPageOptions={[5, 10, 25]}
      >
        <Column field="name" header="Service"></Column>
        <Column
          field="durationMinutes"
          header="Duration"
          body={(service) => `${service.durationMinutes} minutes`}
        ></Column>
        <Column
          field="price"
          header="Price"
          body={(service) => `${service.price} PLN`}
        ></Column>
        <Column
          header="Options"
          body={(service) => (
            <div className={styles.buttonContainer}>
              <EditButton />
              <DeleteButton
                onClick={(event) => {
                  setVisible(true);
                  setServiceId(service.id);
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
