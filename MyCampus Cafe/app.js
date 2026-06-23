const app = Vue.createApp({
  data() {
    return {
      token: getToken() || "",
      loginForm: {
        username: "",
        password: "",
      },
      menuItems: [],
      newMenu: {
        menu_name: "",
        category: "",
        price: "",
        availability: "Available",
      },
      editingMenu: null,
    };
  },

  methods: {
    loginStaff() {
      fetch(`${API_CONFIG.BASE_URL}/login`, {
        method: "POST",
        headers: publicHeaders(),
        body: JSON.stringify(this.loginForm),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.token) {
            this.token = data.token;
            setToken(data.token);
            this.isLoggedIn = true;
            alert("Login successful");
          } else {
            alert(data.message || "Login failed");
          }
        });
    },

    // authHeaders() {
    //   return {
    //     "Content-Type": "application/json",
    //     Authorization: "Bearer " + this.token,
    //   };
    // },

    fetchMenu() {
      fetch(`${API_CONFIG.BASE_URL}/menu`)
        .then((response) => response.json())
        .then((data) => {
          this.menuItems = data;
        });
    },

    addMenu() {
      fetch(`${API_CONFIG.BASE_URL}/menu`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(this.newMenu),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.status === "unauthorized") {
            alert("Please login first");
          } else {
            alert("Menu added successfully");
            this.fetchMenu();
          }
        });
    },

    deleteMenu(id) {
      fetch(`${API_CONFIG.BASE_URL}/menu/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.status === "unauthorized") {
            alert("Please login first");
          } else {
            alert("Menu deleted successfully");
            this.fetchMenu();
          }
        });
    },

    editMenu(item) {
      this.editingMenu = { ...item };
    },

    updateMenu() {
      fetch(`${API_CONFIG.BASE_URL}/menu/${this.editingMenu.menu_id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(this.editingMenu),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.status === "unauthorized") {
            alert("Please login first");
          } else {
            alert("Menu updated successfully");
            this.editingMenu = null;
            this.fetchMenu();
          }
        });
    },

    cancelEdit() {
      this.editingMenu = null;
    },
  },

  mounted() {
    this.fetchMenu();
  },
});

app.mount("#app");
