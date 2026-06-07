export const initialStore = () => {
  return {
    token: localStorage.getItem("jwt-token") || null,
    message: null,
    todos: []
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'set_hello':
      return { ...store, message: action.payload };
    
    case 'login_user':
      return { ...store, token: action.payload };

    case 'logout_user':
      localStorage.removeItem("jwt-token");
      return { ...store, token: null };

    default:
      return store;
  }
}

export const actions = {
  signup: async (name, lastName, email, password) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL; 
      const resp = await fetch(`${backendUrl}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, last_name: lastName, email, password })
      });
      return resp.ok;
    } catch (error) {
      console.error("Error en el registro", error);
      return false;
    }
  },

  login: async (email, password, dispatch) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const resp = await fetch(`${backendUrl}/api/token`, { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }) 
      });

      if (resp.status === 401) throw new Error("Credenciales inválidas");
      if (!resp.ok) throw new Error("Error");

      const data = await resp.json();
      localStorage.setItem("jwt-token", data.token);
      dispatch({ type: 'login_user', payload: data.token });
      return true;
    } catch (error) {
      alert(error.message);
      return false;
    }
  }
};
