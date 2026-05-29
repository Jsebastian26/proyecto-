import './style.css'
import notFoundView from './views/notFoundView.js'
import homeView from './views/homeView.js'
import loginView from './views/loginView.js'
import userView from './views/userView.js'
import { loginController } from './controllers/login.controller.js'
import { homeController as luisita } from './controllers/home.controller.js'
import layout from './components/layout.js'

const appContainer = document.getElementById("app")

const router = {
  home: {
    view: homeView,
    controller: luisita
  },
  login: {
    view: loginView,
    controller: loginController
  },
  users: {
    view: userView
  }
}

async function renderRoute() {
  const user = JSON.parse(localStorage.getItem("user"))
  let path = window.location.hash.replace("#", "")

  // Si vienes con query params de filtros (?status=...), limpiamos la ruta
  if (path.includes("?")) {
    path = path.split("?")[0]
  }

  // Si la barra está vacía, asumimos "home"
  if (!path) {
    path = "home"
  }

  // CONTROL DE ACCESO: Si no hay usuario, directo al login siempre
  if (!user) {
    if (path !== "login") {
      window.location.hash = "#login";
      return;
    }
    appContainer.innerHTML = router.login.view();
    if (router.login.controller) {
      await router.login.controller();
    }
    return;
  }

  // Si ya inició sesión e intenta ir al login, lo regresamos al home
  if (user && path === "login") {
    window.location.hash = "#home";
    return;
  }

  const route = router[path]

  if (!route) {
    appContainer.innerHTML = notFoundView()
    return
  }

  // Pintar el Layout estructural de tu app
  appContainer.innerHTML = layout()

  // Inyectar la vista en el contenedor principal correspondiente
  const contentContainer = document.getElementById("principal_content");
  if (contentContainer) {
    contentContainer.innerHTML = route.view()
    if (route.controller) {
      await route.controller()
    }
  }
}

window.addEventListener("DOMContentLoaded", renderRoute);
window.addEventListener("hashchange", renderRoute);