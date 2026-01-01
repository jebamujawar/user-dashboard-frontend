const API_URL = "https://user-dashboard-backend-new.onrender.com"; // Replace with your backend URL

const userTable = document.getElementById("userTable");
const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const searchInput = document.getElementById("searchInput");

const logoutBtn = document.getElementById("logoutBtn");
const searchBtn = document.getElementById("searchBtn");

// --- Logout ---
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token"); // if using token auth
  alert("Logged out!");
  // Optionally redirect to login page
});

// --- Fetch all users ---
async function fetchUsers(search="") {
  try {
    const res = await axios.get(`${API_URL}/users${search ? `?search=${search}` : ""}`);
    renderUsers(res.data);
  } catch (err) {
    console.error(err);
    alert("Failed to fetch users");
  }
}

// --- Render users in table ---
function renderUsers(users) {
  userTable.innerHTML = "";
  users.forEach(user => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${user._id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button onclick="editUser('${user._id}', '${user.name}', '${user.email}')">Edit</button>
        <button onclick="deleteUser('${user._id}')">Delete</button>
      </td>
    `;
    userTable.appendChild(tr);
  });
}

// --- Search ---
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  fetchUsers(query);
});

// --- Edit user ---
window.editUser = (id, name, email) => {
  userIdInput.value = id;
  nameInput.value = name;
  emailInput.value = email;
  passwordInput.value = ""; // optional
};

// --- Delete user ---
window.deleteUser = async (id) => {
  if (!confirm("Are you sure you want to delete this user?")) return;
  try {
    await axios.delete(`${API_URL}/users/${id}`);
    fetchUsers();
  } catch (err) {
    console.error(err);
    alert("Failed to delete user");
  }
};

// --- Add/Edit user form submit ---
userForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = userIdInput.value;
  const name = nameInput.value;
  const email = emailInput.value;
  const password = passwordInput.value;

  try {
    if (id) {
      // Edit existing user
      await axios.put(`${API_URL}/users/${id}`, { name, email, password });
      alert("User updated!");
    } else {
      // Add new user
      await axios.post(`${API_URL}/users`, { name, email, password });
      alert("User added!");
    }
    userForm.reset();
    fetchUsers();
  } catch (err) {
    console.error(err);
    alert("Failed to save user");
  }
});

// --- Initial load ---
fetchUsers();
