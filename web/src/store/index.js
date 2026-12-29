import { createStore } from "vuex";
import auth from "./modules/auth";

const debug = import.meta.env.DEV;

export default createStore({
  modules: {
    auth
  },
  strict: debug
});
