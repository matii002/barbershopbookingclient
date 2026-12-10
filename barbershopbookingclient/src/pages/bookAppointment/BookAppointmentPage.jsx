import styles from "@/assets/styles/BookAppointment.module.css";
import { RadioButton } from "primereact/radiobutton";
import { Button } from "primereact/button";
import { useForm, Controller } from "react-hook-form";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { Message } from "primereact/message";
import { getAllBarberServices } from "@/api/barberService";
import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "@/api/employee";
import { Calendar } from "primereact/calendar";
import { createBooking } from "@/api/booking";
import { ProgressSpinner } from "primereact/progressspinner";
import { toLocalDataTime } from "@/utils";

function BookAppointmentPage() {
  const queryClient = useQueryClient();
  const toast = useRef();
  const navigate = useNavigate();

  const services = useQuery({
    queryKey: ["barberServices"],
    queryFn: () => getAllBarberServices(),
    staleTime: 120000,
  });

  const barbers = useQuery({
    queryKey: ["barbers"],
    queryFn: () => getAllEmployees(),
    staleTime: 120000,
  });

  const mutation = useMutation({
    mutationFn: (data) => createBooking(data),
    onSuccess: async (message) => {
      await Promise.all([
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ["bookings"] }),
      ]);
      toast.current.show({
        severity: "success",
        summary: message,
        life: 3000,
      });

      setTimeout(() => {
        navigate("/");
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
      startTime: "",
      clientId: 1,
      employeeId: null,
      serviceId: null,
    },
  });

  const onSubmit = (data) => {
    mutation.mutate({
      ...data,
      startTime: toLocalDataTime(data.startTime),
    });
  };

  return services.isLoading || barbers.isLoading ? (
    <ProgressSpinner />
  ) : (
    <div className={styles.BookAppointmentContainer}>
      <Toast ref={toast} />
      <form
        className={styles.BookAppointmentForm}
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className={styles.BookAppointmentTitle}>Book an appointment</h1>

        <fieldset className={styles.selectionGroup}>
          <legend>1. Choose a service</legend>
          <div className={styles.optionsGrid}>
            {services.data?.map((service) => (
              <label className={styles.optionCard} key={service.id}>
                <Controller
                  name="serviceId"
                  control={control}
                  rules={{ required: "Choose a service." }}
                  render={({ field }) => (
                    <RadioButton
                      value={service.id}
                      checked={field.value === service.id}
                      onChange={(event) => field.onChange(event.value)}
                    />
                  )}
                />
                <span>{service.name}</span>
              </label>
            ))}
          </div>
          {errors.serviceId && <Message text={errors.serviceId.message} />}
        </fieldset>

        <fieldset className={styles.selectionGroup}>
          <legend>2. Choose a barber</legend>
          <div className={styles.optionsGrid}>
            {barbers.data?.map((barber) => (
              <label className={styles.optionCard} key={barber.id}>
                <Controller
                  name="employeeId"
                  control={control}
                  rules={{ required: "Choose a barber." }}
                  render={({ field }) => (
                    <RadioButton
                      value={barber.id}
                      checked={field.value === barber.id}
                      onChange={(event) => field.onChange(event.value)}
                    />
                  )}
                />
                <span>
                  {barber.firstName} {barber.lastName}
                </span>
                {/* <img
                  className={styles.barberImage}
                  src={barber.img}
                  alt={barber.name}
                /> */}
              </label>
            ))}
          </div>
          {errors.employeeId && <Message text={errors.employeeId.message} />}
        </fieldset>

        <fieldset className={styles.selectionGroup}>
          <legend>3. Choose a time</legend>
          <div className={styles.optionsGrid}>
            <label className={styles.calendarInput}>
              <Controller
                name="startTime"
                control={control}
                rules={{ required: "Choose a time." }}
                render={({ field }) => (
                  <Calendar
                    value={field.value}
                    onChange={(e) => field.onChange(e.value)}
                    showTime
                    hourFormat="24"
                    dateFormat="dd/mm/yy"
                  />
                )}
              />
            </label>
          </div>
          {errors.startTime && <Message text={errors.startTime.message} />}
        </fieldset>

        <Button
          label="Confirm choices"
          className={styles.submitButton}
          type="submit"
        />
      </form>
    </div>
  );
}
export default BookAppointmentPage;
