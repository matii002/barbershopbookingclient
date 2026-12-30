import { DataTable } from "primereact/datatable";
import { getAllEmployees } from "@/api/employee";
import { useQuery } from "@tanstack/react-query";
import { Column } from "primereact/column";
import { ProgressSpinner } from "primereact/progressspinner";
import { useRef } from "react";
import { Toast } from "primereact/toast";
import EditButton from "@/components/button/EditButton";
import styles from "@/assets/styles/Employee.module.css";
import { useNavigate } from "react-router";
import AddButton from "@/components/button/AddButton";

export default function EmployeePage() {
  const toast = useRef(null);
  const navigate = useNavigate();

  const Employees = useQuery({
    queryKey: ["employees"],
    queryFn: () => getAllEmployees(),
    staleTime: 120000,
  });

  const headerTemplate = () => (
    <div className={styles.header}>
      <AddButton
        label="Add Employee"
        onClick={() => navigate("/employees/create-employee")}
      />
    </div>
  );

  const data = [
    { field: "firstName", header: "First name" },
    { field: "lastName", header: "Last name" },
    { field: "email", header: "Email" },
    { field: "phone", header: "Phone" },
  ];

  return Employees.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div>
      <Toast ref={toast} />
      <DataTable
        value={Employees?.data}
        tableStyle={{ minWidth: "50rem" }}
        dataKey="id"
        paginator
        rows={25}
        rowsPerPageOptions={[5, 10, 25]}
        header={headerTemplate()}
      >
        {data.map((item) => (
          <Column field={item.field} header={item.header}></Column>
        ))}
        <Column
          field="active"
          header="Active"
          body={(employee) => (employee.active === true ? "Yes" : "No")}
        ></Column>
        <Column
          header="Options"
          body={(employee) => (
            <div className={styles.buttonContainer}>
              <EditButton
                onClick={() => navigate(`/employees/${employee.id}/edit`)}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </div>
  );
}
