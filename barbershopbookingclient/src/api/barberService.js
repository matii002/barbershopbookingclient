const API_URL = "/api/barber-service";

export const getAllBarberServices = async () => {
  const response = await fetch(API_URL);
  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to retrieve barber services.");
  }

  return data;
};

export const createBarberService = async (serviceData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(serviceData),
  });

  if (!response.ok) {
    throw new Error("Failed to create barber service.");
  }

  return response.text();
};
