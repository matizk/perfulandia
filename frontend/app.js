const storageKey = "perfulandia-state-v1";

const seedState = {
  products: [
    { id: 1, name: "Fragancia Ambar Norte", category: "Perfumeria", price: 24990, stock: 42, active: true },
    { id: 2, name: "Set Corporativo Brisa", category: "Regalos", price: 38990, stock: 18, active: true },
    { id: 3, name: "Crema Hidratante Aura", category: "Cuidado personal", price: 12990, stock: 9, active: true },
    { id: 4, name: "Difusor Vainilla Casa", category: "Hogar", price: 15990, stock: 6, active: true }
  ],
  customers: [
    { id: 1, name: "Camila Rojas", rut: "18.456.987-2", phone: "+56 9 7344 2010", address: "Av. Providencia 1200" },
    { id: 2, name: "Felipe Andrade", rut: "19.228.675-5", phone: "+56 9 6122 8891", address: "Los Robles 443" },
    { id: 3, name: "Mariana Soto", rut: "17.845.221-9", phone: "+56 9 8844 1090", address: "Camino El Alba 85" }
  ],
  vendors: [
    { id: 1, name: "Valentina Perez", role: "Ejecutiva tienda", sales: 16 },
    { id: 2, name: "Ignacio Torres", role: "Venta empresas", sales: 11 }
  ],
  sales: [
    { id: 1, date: "2026-06-20", customer: "Camila Rojas", product: "Fragancia Ambar Norte", quantity: 2, total: 49980, status: "Pagada" },
    { id: 2, date: "2026-06-21", customer: "Mariana Soto", product: "Set Corporativo Brisa", quantity: 1, total: 38990, status: "Preparacion" },
    { id: 3, date: "2026-06-23", customer: "Felipe Andrade", product: "Difusor Vainilla Casa", quantity: 3, total: 47970, status: "Enviada" }
  ],
  shipments: [
    { id: 1, saleId: 1, customer: "Camila Rojas", address: "Av. Providencia 1200", status: "Entregado", eta: "2026-06-22" },
    { id: 2, saleId: 2, customer: "Mariana Soto", address: "Camino El Alba 85", status: "Preparacion", eta: "2026-06-26" },
    { id: 3, saleId: 3, customer: "Felipe Andrade", address: "Los Robles 443", status: "Ruta", eta: "2026-06-25" }
  ],
  tickets: [
    { id: 1, subject: "Cambio de direccion", customer: "Mariana Soto", status: "Abierto", priority: "Media" },
    { id: 2, subject: "Consulta por stock", customer: "Felipe Andrade", status: "Resuelto", priority: "Baja" }
  ]
};

const titles = {
  dashboard: "Dashboard",
  catalog: "Catalogo",
  customers: "Clientes",
  sales: "Ventas",
  inventory: "Inventario",
  shipments: "Envios",
  support: "Soporte",
  integration: "API"
};

let state = loadState();
let currentView = "dashboard";

const root = document.querySelector("#view-root");
const title = document.querySelector("#page-title");

function loadState() {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : structuredClone(seedState);
  } catch {
    return structuredClone(seedState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function resetState() {
  state = structuredClone(seedState);
  saveState();
  render();
}

function nextId(items) {
  return items.length ? Math.max(...items.map((item) => Number(item.id))) + 1 : 1;
}

function money(value) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(value);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function badge(value) {
  const normalized = String(value).toLowerCase();
  let type = "info";
  if (["activo", "pagada", "entregado", "resuelto", "disponible"].some((word) => normalized.includes(word))) {
    type = "ok";
  }
  if (["preparacion", "ruta", "media", "bajo stock"].some((word) => normalized.includes(word))) {
    type = "warn";
  }
  if (["abierto", "critico", "agotado", "inactivo"].some((word) => normalized.includes(word))) {
    type = "bad";
  }
  return `<span class="badge ${type}">${value}</span>`;
}

function setView(view) {
  currentView = view;
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  render();
}

function render() {
  title.textContent = titles[currentView];
  const views = {
    dashboard: renderDashboard,
    catalog: renderCatalog,
    customers: renderCustomers,
    sales: renderSales,
    inventory: renderInventory,
    shipments: renderShipments,
    support: renderSupport,
    integration: renderIntegration
  };
  root.innerHTML = views[currentView]();
}

function renderDashboard() {
  const revenue = state.sales.reduce((sum, sale) => sum + Number(sale.total), 0);
  const lowStock = state.products.filter((product) => product.stock <= 10).length;
  const openTickets = state.tickets.filter((ticket) => ticket.status !== "Resuelto").length;
  const pendingShipments = state.shipments.filter((shipment) => shipment.status !== "Entregado").length;

  return `
    <div class="metric-grid">
      ${metric("Ventas acumuladas", money(revenue), `${state.sales.length} operaciones registradas`)}
      ${metric("Productos activos", state.products.filter((item) => item.active).length, `${lowStock} con bajo stock`)}
      ${metric("Envios pendientes", pendingShipments, "Seguimiento operativo")}
      ${metric("Tickets abiertos", openTickets, "Atencion al cliente")}
    </div>

    <div class="content-grid">
      <section class="panel">
        <div class="panel-header">
          <h2>Ultimas ventas</h2>
          <button class="secondary" data-view="sales">Ver ventas</button>
        </div>
        ${table(["ID", "Cliente", "Producto", "Total", "Estado"], state.sales.slice(-5).reverse().map((sale) => [
          `#${sale.id}`,
          sale.customer,
          sale.product,
          money(sale.total),
          badge(sale.status)
        ]))}
      </section>

      <aside class="stack">
        <section class="panel">
          <h2>Stock critico</h2>
          <div class="stack">
            ${state.products
              .filter((product) => product.stock <= 10)
              .map((product) => `<div class="module-card"><strong>${product.name}</strong><span>${product.stock} unidades disponibles</span></div>`)
              .join("") || `<p class="empty">Sin productos criticos.</p>`}
          </div>
        </section>
        <section class="panel">
          <h2>Operaciones</h2>
          <div class="stack">
            <button class="primary" data-view="sales">Registrar venta</button>
            <button class="secondary" data-view="catalog">Gestionar catalogo</button>
            <button class="secondary" data-view="support">Abrir soporte</button>
          </div>
        </section>
      </aside>
    </div>
  `;
}

function metric(label, value, hint) {
  return `
    <article class="metric">
      <div class="label">${label}</div>
      <div class="value">${value}</div>
      <div class="hint">${hint}</div>
    </article>
  `;
}

function renderCatalog() {
  return `
    <div class="split-panel">
      <section class="table-wrap">
        ${table(["ID", "Producto", "Categoria", "Precio", "Stock", "Estado", ""], state.products.map((product) => [
          `#${product.id}`,
          product.name,
          product.category,
          money(product.price),
          product.stock,
          badge(product.active ? "Activo" : "Inactivo"),
          `<button class="danger" data-action="remove-product" data-id="${product.id}">Quitar</button>`
        ]))}
      </section>
      <form class="form-card" data-form="product">
        <h2>Producto</h2>
        ${field("Nombre", "name", "Fragancia Citrus", "text")}
        ${field("Categoria", "category", "Perfumeria", "text")}
        ${field("Precio", "price", "19990", "number")}
        ${field("Stock", "stock", "20", "number")}
        <button class="primary" type="submit">Guardar producto</button>
      </form>
    </div>
  `;
}

function renderCustomers() {
  return `
    <div class="split-panel">
      <section class="table-wrap">
        ${table(["ID", "Cliente", "RUT", "Telefono", "Direccion"], state.customers.map((customer) => [
          `#${customer.id}`,
          customer.name,
          customer.rut,
          customer.phone,
          customer.address
        ]))}
      </section>
      <form class="form-card" data-form="customer">
        <h2>Cliente</h2>
        ${field("Nombre", "name", "Nombre cliente", "text")}
        ${field("RUT", "rut", "12.345.678-9", "text")}
        ${field("Telefono", "phone", "+56 9 0000 0000", "text")}
        ${field("Direccion", "address", "Direccion", "text")}
        <button class="primary" type="submit">Guardar cliente</button>
      </form>
    </div>
  `;
}

function renderSales() {
  const productOptions = state.products
    .filter((product) => product.active)
    .map((product) => `<option value="${product.id}">${product.name} - ${money(product.price)}</option>`)
    .join("");
  const customerOptions = state.customers
    .map((customer) => `<option value="${customer.id}">${customer.name}</option>`)
    .join("");

  return `
    <div class="split-panel">
      <section class="table-wrap">
        ${table(["ID", "Fecha", "Cliente", "Producto", "Cantidad", "Total", "Estado"], state.sales.map((sale) => [
          `#${sale.id}`,
          sale.date,
          sale.customer,
          sale.product,
          sale.quantity,
          money(sale.total),
          badge(sale.status)
        ]))}
      </section>
      <form class="form-card" data-form="sale">
        <h2>Nueva venta</h2>
        <div class="field">
          <label for="sale-customer">Cliente</label>
          <select id="sale-customer" name="customerId" required>${customerOptions}</select>
        </div>
        <div class="field">
          <label for="sale-product">Producto</label>
          <select id="sale-product" name="productId" required>${productOptions}</select>
        </div>
        ${field("Cantidad", "quantity", "1", "number")}
        <button class="primary" type="submit">Registrar venta</button>
      </form>
    </div>
  `;
}

function renderInventory() {
  return `
    <section class="table-wrap">
      ${table(["Producto", "Categoria", "Stock", "Estado"], state.products.map((product) => [
        product.name,
        product.category,
        product.stock,
        badge(product.stock === 0 ? "Agotado" : product.stock <= 10 ? "Bajo stock" : "Disponible")
      ]))}
    </section>
  `;
}

function renderShipments() {
  return `
    <section class="table-wrap">
      ${table(["ID", "Venta", "Cliente", "Direccion", "Estado", "Fecha estimada"], state.shipments.map((shipment) => [
        `#${shipment.id}`,
        `#${shipment.saleId}`,
        shipment.customer,
        shipment.address,
        badge(shipment.status),
        shipment.eta
      ]))}
    </section>
  `;
}

function renderSupport() {
  const customerOptions = state.customers
    .map((customer) => `<option value="${customer.id}">${customer.name}</option>`)
    .join("");

  return `
    <div class="split-panel">
      <section class="table-wrap">
        ${table(["ID", "Asunto", "Cliente", "Prioridad", "Estado", ""], state.tickets.map((ticket) => [
          `#${ticket.id}`,
          ticket.subject,
          ticket.customer,
          badge(ticket.priority),
          badge(ticket.status),
          ticket.status === "Resuelto" ? "" : `<button class="secondary" data-action="resolve-ticket" data-id="${ticket.id}">Resolver</button>`
        ]))}
      </section>
      <form class="form-card" data-form="ticket">
        <h2>Ticket</h2>
        ${field("Asunto", "subject", "Motivo de contacto", "text")}
        <div class="field">
          <label for="ticket-customer">Cliente</label>
          <select id="ticket-customer" name="customerId" required>${customerOptions}</select>
        </div>
        <div class="field">
          <label for="ticket-priority">Prioridad</label>
          <select id="ticket-priority" name="priority">
            <option>Baja</option>
            <option>Media</option>
            <option>Critico</option>
          </select>
        </div>
        <button class="primary" type="submit">Crear ticket</button>
      </form>
    </div>
  `;
}

function renderIntegration() {
  const endpoints = [
    ["Gateway", "http://localhost:8888/api/ping"],
    ["Productos", "http://localhost:8888/api/proxy/productos"],
    ["Clientes", "http://localhost:8888/api/proxy/clientes"],
    ["Ventas", "http://localhost:8888/api/proxy/ventas"],
    ["Inventario", "http://localhost:8888/api/proxy/inventario"],
    ["Envios", "http://localhost:8888/api/proxy/envios"],
    ["Usuarios", "http://localhost:8888/api/proxy/usuarios"],
    ["Soporte", "http://localhost:8888/api/proxy/soporte"]
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <h2>Integracion backend</h2>
        <button class="secondary" id="copy-endpoints">Copiar rutas</button>
      </div>
      <div class="api-grid">
        ${endpoints.map(([name, url]) => `
          <article class="module-card">
            <strong>${name}</strong>
            <code class="code-line">${url}</code>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function table(headers, rows) {
  if (!rows.length) {
    return `<p class="empty">Sin registros.</p>`;
  }

  return `
    <table>
      <thead>
        <tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>
  `;
}

function field(labelText, name, placeholder, type) {
  const id = `${name}-${Math.random().toString(16).slice(2)}`;
  return `
    <div class="field">
      <label for="${id}">${labelText}</label>
      <input id="${id}" name="${name}" type="${type}" placeholder="${placeholder}" required>
    </div>
  `;
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function handleSubmit(event) {
  const form = event.target.closest("form[data-form]");
  if (!form) {
    return;
  }

  event.preventDefault();
  const data = formData(form);
  const type = form.dataset.form;

  if (type === "product") {
    state.products.push({
      id: nextId(state.products),
      name: data.name.trim(),
      category: data.category.trim(),
      price: Number(data.price),
      stock: Number(data.stock),
      active: true
    });
  }

  if (type === "customer") {
    state.customers.push({
      id: nextId(state.customers),
      name: data.name.trim(),
      rut: data.rut.trim(),
      phone: data.phone.trim(),
      address: data.address.trim()
    });
  }

  if (type === "sale") {
    const product = state.products.find((item) => item.id === Number(data.productId));
    const customer = state.customers.find((item) => item.id === Number(data.customerId));
    const quantity = Number(data.quantity);

    if (!product || !customer || quantity <= 0 || product.stock < quantity) {
      alert("No hay stock suficiente para registrar la venta.");
      return;
    }

    product.stock -= quantity;
    const sale = {
      id: nextId(state.sales),
      date: today(),
      customer: customer.name,
      product: product.name,
      quantity,
      total: product.price * quantity,
      status: "Preparacion"
    };
    state.sales.push(sale);
    state.shipments.push({
      id: nextId(state.shipments),
      saleId: sale.id,
      customer: customer.name,
      address: customer.address,
      status: "Preparacion",
      eta: today()
    });
  }

  if (type === "ticket") {
    const customer = state.customers.find((item) => item.id === Number(data.customerId));
    state.tickets.push({
      id: nextId(state.tickets),
      subject: data.subject.trim(),
      customer: customer ? customer.name : "Cliente",
      priority: data.priority,
      status: "Abierto"
    });
  }

  saveState();
  form.reset();
  render();
}

function handleClick(event) {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    setView(viewButton.dataset.view);
    return;
  }

  const action = event.target.closest("[data-action]");
  if (!action) {
    return;
  }

  const id = Number(action.dataset.id);
  if (action.dataset.action === "remove-product") {
    const product = state.products.find((item) => item.id === id);
    if (product) {
      product.active = false;
    }
  }

  if (action.dataset.action === "resolve-ticket") {
    const ticket = state.tickets.find((item) => item.id === id);
    if (ticket) {
      ticket.status = "Resuelto";
    }
  }

  saveState();
  render();
}

function copyEndpoints() {
  const lines = [
    "GET http://localhost:8888/api/ping",
    "GET http://localhost:8888/api/proxy/productos",
    "GET http://localhost:8888/api/proxy/clientes",
    "GET http://localhost:8888/api/proxy/ventas",
    "GET http://localhost:8888/api/proxy/inventario",
    "GET http://localhost:8888/api/proxy/envios",
    "GET http://localhost:8888/api/proxy/usuarios",
    "GET http://localhost:8888/api/proxy/soporte"
  ];
  navigator.clipboard?.writeText(lines.join("\n"));
}

document.addEventListener("click", (event) => {
  if (event.target.closest("#reset-data")) {
    resetState();
    return;
  }

  if (event.target.closest("#copy-endpoints")) {
    copyEndpoints();
    return;
  }

  handleClick(event);
});

document.addEventListener("submit", handleSubmit);

render();
