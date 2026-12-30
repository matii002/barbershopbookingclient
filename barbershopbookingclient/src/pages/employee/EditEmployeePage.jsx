import { useMutation } from "@tanstack/react-query";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { updateEmployee } from "@/api/employee";
import { useQueryClient } from "@tanstack/react-query";
import { InputText } from "primereact/inputtext";
import { useForm, Controller } from "react-hook-form";
import styles from "@/assets/styles/EditEmployee.module.css";
import { Button } from "primereact/button";
import { useQuery } from "@tanstack/react-query";
import { getEmployeeById } from "@/api/employee";
import { useParams } from "react-router";
import { ProgressSpinner } from "primereact/progressspinner";
import { InputMask } from "primereact/inputmask";
import { SelectButton } from "primereact/selectbutton";
import { Message } from "primereact/message";

const options = [
  { label: "On", value: true },
  { label: "Off", value: false },
];

export default function EditEmployeePage() {
  const toast = useRef(null);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { employeeId } = useParams();

  const employee = useQuery({
    queryKey: ["employee", employeeId],
    queryFn: () => getEmployeeById(employeeId),
    enabled: Boolean(employeeId),
  });

  const mutation = useMutation({
    mutationFn: (data) => updateEmployee(data),
    onSuccess: async (message) => {
      await Promise.all([
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ["employees"] }),
      ]);
      toast.current.show({
        severity: "success",
        summary: message,
        life: 3000,
      });

      setTimeout(() => {
        navigate("/employees");
      }, 3000);
    },
    onError: (error) => {
      toast.current.show({
        severity: "error",
        summary: error.message || "Internal server error.",
        sticky: true,
      });
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      id: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      active: "",
    },
    values: employee.data,
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return employee.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div className={styles.serviceContainer}>
      <Toast ref={toast} />
      <h2 className={styles.title}>Edit Employee</h2>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="firstName" className={styles.label}>
          First name
        </label>
        <Controller
          className={styles.field}
          name="firstName"
          control={control}
          rules={{ required: "First name is required" }}
          render={({ field }) => (
            <InputText
              id="firstName"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.firstName && <Message text={errors.firstName.message} />}

        <label htmlFor="lastName" className={styles.label}>
          Last name
        </label>
        <Controller
          className={styles.field}
          name="lastName"
          control={control}
          rules={{ required: "Last name is required" }}
          render={({ field }) => (
            <InputText
              id="lastName"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.lastName && <Message text={errors.lastName.message} />}

        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <Controller
          className={styles.field}
          name="email"
          control={control}
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          }}
          render={({ field }) => (
            <InputText
              id="email"
              value={field.value}
              onChange={field.onChange}
              type="email"
            />
          )}
        />
        {errors.email && <Message text={errors.email.message} />}

        <label htmlFor="phone" className={styles.label}>
          Phone number
        </label>
        <Controller
          className={styles.field}
          name="phone"
          control={control}
          rules={{
            required: "Phone number is required",
            pattern: {
              value: /^\(\+[0-9]{2}\) [0-9]{3} [0-9]{3} [0-9]{3}$/,
              message: "Phone should be valid",
            },
          }}
          render={({ field }) => (
            <InputMask
              id="phone"
              value={field.value}
              onChange={field.onChange}
              mask="(+48) 999 999 999"
              placeholder="(+48) 999 999 999"
            />
          )}
        />
        {errors.phone && <Message text={errors.phone.message} />}

        <label htmlFor="active" className={styles.label}>
          Active
        </label>
        <Controller
          className={styles.field}
          name="active"
          control={control}
          render={({ field }) => (
            <SelectButton
              id="active"
              value={field.value}
              onChange={field.onChange}
              options={options}
            />
          )}
        />
        {errors.active && <Message text={errors.active.message} />}

        <Button
          label="Update Employee"
          className={styles.saveButton}
          type="submit"
        />
      </form>
    </div>
  );
}
