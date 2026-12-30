const API_URL = "/api/employee";

export const get4MatchedEmployee = async (firstName, lastName) => {
  const params = new URLSearchParams({ firstName, lastName });
  const response = await fetch(`${API_URL}/search?${params}`);
  const data = await response.json();

  if (!response.ok) throw new Error("Failed to retrieve employees");

  return data;
};

export const getAllEmployees = async () => {
  const response = await fetch(`${API_URL}`);
  const data = await response.json();

  if (!response.ok) throw new Error("Failed to retrieve employees");

  return data;
};

export const getEmployeeById = async (employeeId) => {
  const response = await fetch(`${API_URL}/${employeeId}`);
  return response.json();
};

export const updateEmployee = async (updatedData) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });

  if (!response.ok) {
    throw new Error("Failed to update the employee.");
  }

  return response.text();
};

export const createEmployee = async (employeeData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employeeData),
  });

  if (!response.ok) {
    throw new Error("Failed to create the employee.");
  }

  return response.text();
};
