const API_URL = "/api/barber-service";

export const getAllBarberServices = async () => {
  const response = await fetch(API_URL);
  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to retrieve barber services.");
  }

  return data;
};

export const deleteService = async (serviceId) => {
  const response = await fetch(`${API_URL}/${serviceId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete service.");
  }
};
