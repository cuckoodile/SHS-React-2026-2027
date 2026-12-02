import BASE_URL from "../config";

// formData is a FormData object (supports the avatar upload)
const UsersPostAPI = async (formData) => {
  const res = await fetch(`${BASE_URL}/users/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw await res.json();
  }

  return res.json();
};

export default UsersPostAPI;
