const API_URL = "/api/booking";

export const getBookings = async ({ page, size, sort }) => {
  const urlParams = new URLSearchParams({
    page,
    size,
    sort,
  });
  const response = await fetch(`${API_URL}/all?${urlParams.toString()}`);

  return response.json();
};

export const getBookingById = async (bookingId) => {
  const response = await fetch(`${API_URL}/${bookingId}`);
  return response.json();
};

export const deleteBooking = async (bookingId) => {
  const response = await fetch(`${API_URL}/${bookingId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete booking");
  }

  return response.text();
};

export const updateBooking = async (updatedData) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });

  if (!response.ok) {
    throw new Error("Failed to update the reservation.");
  }

  return response.text();
};

export const createBooking = async (bookingData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  if (!response.ok) {
    throw new Error("Failed to create the reservation.");
  }

  return response.text();
};
