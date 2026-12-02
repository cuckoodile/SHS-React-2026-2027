import BASE_URL from "../config";

// params example: "?search=ana"
const UsersListAPI = async (params = "") => {
  const res = await fetch(`${BASE_URL}/users/${params}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default UsersListAPI;
