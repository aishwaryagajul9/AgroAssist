const API_URL = "http://localhost:8000/api/users/";

export const registerUser = async (userData) => {
  try {
    const response = await fetch(API_URL + "register/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    return await response.json();
  } catch (error) {
    console.error("Register Error:", error);
    return { error: "Server not reachable" };
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await fetch(API_URL + "login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    return await response.json();
  } catch (error) {
    console.error("Login Error:", error);
    return { error: "Server not reachable" };
  }
};