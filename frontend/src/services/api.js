const baseURL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const api = {
  post(path, body) {
    if (!baseURL) {
      throw new Error("API URL is not configured. Set VITE_API_URL.");
    }

    const endpoint = path.startsWith("/") ? path : `/${path}`;

    return fetch(`${baseURL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
  },
};

export default api;
