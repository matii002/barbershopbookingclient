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
