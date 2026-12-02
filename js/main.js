/* TechSolutions - Interacciones */

document.addEventListener("DOMContentLoaded", function () {

  // Año footer
  document.querySelectorAll(".anio").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Botón volver arriba
  var btn = document.getElementById("btnArriba");
  if (btn) {
    window.addEventListener("scroll", function () {
      btn.classList.toggle("visible", window.scrollY > 400);
    });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Revelado al scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (i) { obs.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add("visible"); });
  }

  // Contadores animados (index)
  var contadores = document.querySelectorAll("[data-contar]");
  if (contadores.length) {
    var obsC = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var meta = parseInt(el.getAttribute("data-contar"), 10);
        var actual = 0;
        var paso = Math.max(1, Math.ceil(meta / 60));
        var t = setInterval(function () {
          actual += paso;
          if (actual >= meta) { actual = meta; clearInterval(t); }
          el.textContent = actual;
        }, 25);
        obsC.unobserve(el);
      });
    }, { threshold: 0.5 });
    contadores.forEach(function (c) { obsC.observe(c); });
  }

  // Filtro productos (productos.html)
  var filtros = document.querySelectorAll(".btn-filtro");
  var productos = document.querySelectorAll(".item-producto");
  filtros.forEach(function (f) {
    f.addEventListener("click", function () {
      var cat = f.getAttribute("data-filtro");
      filtros.forEach(function (x) { x.classList.remove("activo"); });
      f.classList.add("activo");
      productos.forEach(function (p) {
        var coincide = cat === "todos" || p.getAttribute("data-categoria") === cat;
        p.classList.toggle("oculto", !coincide);
      });
    });
  });

  // Botones Agregar (productos.html)
  var zonaAlertas = document.getElementById("zonaAlertas");
  var contador = document.getElementById("contadorCarrito");
  var total = 0;
  document.querySelectorAll(".btn-agregar").forEach(function (b) {
    b.addEventListener("click", function () {
      total++;
      if (contador) contador.textContent = total;
      if (zonaAlertas) {
        var nombre = b.getAttribute("data-nombre");
        zonaAlertas.innerHTML =
          '<div class="alert alert-tech alert-dismissible fade show" role="alert">' +
          '<strong>¡Listo!</strong> Agregaste "' + nombre + '" a tu pedido.' +
          '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button></div>';
      }
    });
  });

  // Formulario contacto (contacto.html)
  var form = document.getElementById("formContacto");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      form.classList.add("was-validated");
      var msg = document.getElementById("mensajeForm");
      if (form.checkValidity()) {
        var nombre = document.getElementById("nombre").value.trim();
        msg.innerHTML =
          '<div class="alert alert-success alert-dismissible fade show" role="alert">' +
          '<strong>¡Gracias, ' + nombre + '!</strong> Recibimos tu mensaje y te responderemos pronto.' +
          '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button></div>';
        form.reset();
        form.classList.remove("was-validated");
      } else {
        msg.innerHTML =
          '<div class="alert alert-danger" role="alert">Revisa los campos marcados antes de enviar.</div>';
      }
    });
  }

  // Enlace activo en navbar
  var actual = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-tech .nav-link").forEach(function (a) {
    if (a.getAttribute("href") === actual) a.classList.add("active");
  });

});