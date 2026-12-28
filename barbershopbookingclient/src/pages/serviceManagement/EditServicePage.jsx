import { useMutation } from "@tanstack/react-query";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { updateBarberService } from "@/api/barberService";
import { useQueryClient } from "@tanstack/react-query";
import { InputText } from "primereact/inputtext";
import { useForm, Controller } from "react-hook-form";
import styles from "@/assets/styles/EditService.module.css";
import { Button } from "primereact/button";
import { useQuery } from "@tanstack/react-query";
import { getBarberServiceById } from "@/api/barberService";
import { useParams } from "react-router";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { SelectButton } from "primereact/selectbutton";

export default function EditServicePage() {
  const options = [
    { label: "On", value: true },
    { label: "Off", value: false },
  ];
  const toast = useRef(null);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { serviceId } = useParams();

  const service = useQuery({
    queryKey: ["service", serviceId],
    queryFn: () => getBarberServiceById(serviceId),
    enabled: Boolean(serviceId),
  });

  const mutation = useMutation({
    mutationFn: (data) => updateBarberService(data),
    onSuccess: async (message) => {
      await Promise.all([
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ["services"] }),
      ]);
      toast.current.show({
        severity: "success",
        summary: message,
        life: 3000,
      });

      setTimeout(() => {
        navigate("/services");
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
      name: "",
      durationMinutes: "",
      price: "",
      active: "",
    },
    values: service.data,
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return service.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div className={styles.serviceContainer}>
      <Toast ref={toast} />
      <h2 className={styles.title}>Edit Service</h2>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name" className={styles.label}>
          Service Name
        </label>
        <Controller
          className={styles.field}
          name="name"
          control={control}
          rules={{ required: "Name is required." }}
          render={({ field }) => (
            <InputText
              id="name"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.name && <Message text={errors.name.message} />}

        <label htmlFor="duration" className={styles.label}>
          Duration (minutes)
        </label>
        <Controller
          className={styles.field}
          name="durationMinutes"
          control={control}
          rules={{ required: "Duration is required." }}
          render={({ field }) => (
            <InputText
              id="duration"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.durationMinutes && (
          <Message text={errors.durationMinutes.message} />
        )}

        <label htmlFor="price" className={styles.label}>
          Price
        </label>
        <Controller
          className={styles.field}
          name="price"
          control={control}
          rules={{ required: "Price is required." }}
          render={({ field }) => (
            <InputText
              id="price"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.price && <Message text={errors.price.message} />}

        <Controller
          className={styles.field}
          name="active"
          control={control}
          render={({ field }) => (
            <SelectButton
              value={field.value}
              onChange={field.onChange}
              options={options}
            />
          )}
        />
        {errors.active && <Message text={errors.active.message} />}

        <Button
          label="Update Service"
          className={styles.saveButton}
          type="submit"
        />
      </form>
    </div>
  );
}
