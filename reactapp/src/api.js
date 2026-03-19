export const API_URL = "http://localhost:8080/api";

export const fetchData = async (endpoint, method = "GET", body, token) => {
  console.log("Calling API:", `${API_URL}${endpoint}`, "Method:", method, "Token:", token);

  const headers = {
    "Content-Type": "application/json",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined, // undefined if no body
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("API error:", text);
    throw new Error(text);
  }

  return res.json();
};
