import { DataTable } from "primereact/datatable";
import { getAllBarberServices } from "@/api/barberService";
import { useQuery } from "@tanstack/react-query";
import { Column } from "primereact/column";
import { ProgressSpinner } from "primereact/progressspinner";
import { useRef } from "react";
import { Toast } from "primereact/toast";
import EditButton from "@/components/button/EditButton";
import styles from "@/assets/styles/ServiceManagement.module.css";
import { useNavigate } from "react-router";
import AddButton from "@/components/button/AddButton";

export default function ServicePage() {
  const toast = useRef(null);
  const navigate = useNavigate();

  const services = useQuery({
    queryKey: ["services"],
    queryFn: () => getAllBarberServices(),
    staleTime: 120000,
  });

  const headerTemplate = () => (
    <div className={styles.header}>
      <AddButton
        label="Add Service"
        onClick={() => navigate("/services/create-service")}
      />
    </div>
  );

  return services.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div>
      <Toast ref={toast} />
      <DataTable
        value={services?.data}
        tableStyle={{ minWidth: "50rem" }}
        dataKey="id"
        paginator
        rows={25}
        rowsPerPageOptions={[5, 10, 25]}
        header={headerTemplate()}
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
          field="active"
          header="Active"
          body={(service) => (service.active ? "Yes" : "No")}
        ></Column>
        <Column
          header="Options"
          body={(service) => (
            <div className={styles.buttonContainer}>
              <EditButton
                onClick={() => navigate(`/services/${service.id}/edit`)}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </div>
  );
}
