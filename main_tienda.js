const supabaseGlobal = window.supabase;
const supabaseUrl = "https://nhvyyvnxrupokuyjunhp.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5odnl5dm54cnVwb2t1eWp1bmhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyODYyNjEsImV4cCI6MjA3MDg2MjI2MX0.NX2t8xNswjkrggauvmxomQSLoDkiE_Hdaool5Gu0m2o";

const catalog = document.getElementById("dato");
const statusBox = document.getElementById("estado-catalogo");
const whatsappUrl =
  "https://wa.me/5491134070914?text=Hola%2C%20quisiera%20consultar%20por%20los%20productos";

function setStatus(message, isError = false) {
  if (!statusBox) return;
  statusBox.replaceChildren();
  statusBox.classList.toggle("catalog-status--error", isError);

  const text = document.createElement("span");
  text.textContent = message;
  statusBox.append(text);

  if (isError) {
    const link = document.createElement("a");
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Consultar por WhatsApp";
    statusBox.append(link);
  }
  statusBox.hidden = false;
}

function money(value) {
  const amount = Number(value);
  return Number.isFinite(amount)
    ? amount.toLocaleString("es-AR", { maximumFractionDigits: 2 })
    : String(value ?? "Consultar");
}

function makeText(className, text) {
  const node = document.createElement("div");
  node.className = className;
  node.textContent = text ?? "";
  return node;
}

function makePriceRow(label, className, value) {
  const row = document.createElement("div");
  row.className = "valores";
  const title = document.createElement("div");
  title.className = "titulo";
  title.textContent = label;
  const price = document.createElement("div");
  price.className = className;
  price.textContent = value === null || value === undefined
    ? "Consultar"
    : "$" + money(value);
  row.append(title, price);
  return row;
}

function makeProductCard(product) {
  const card = document.createElement("article");
  card.className = "contenedor";

  card.append(makeText("codigo", "Código: " + (product.codigo ?? "")));
  card.append(makeText("nombre_p", product.nombre_p ?? "Producto"));
  card.append(makeText("linea_p", product.linea_p ? "Línea: " + product.linea_p : ""));
  card.append(makeText("description_p", product.description_p ? "Descripción: " + product.description_p : ""));

  const presentation = document.createElement("div");
  presentation.className = "presentacion";
  const presentationText = document.createElement("p");
  presentationText.textContent = product.presentacion
    ? "Presentación: " + product.presentacion
    : "";
  presentation.append(presentationText);
  card.append(presentation);

  if (product.img_p) {
    const imageBox = document.createElement("div");
    imageBox.className = "prod_img";
    const imageLink = document.createElement("a");
    const image = document.createElement("img");
    image.src = product.img_p;
    image.alt = product.nombre_p ?? "Imagen del producto";
    image.loading = "lazy";
    image.decoding = "async";
    image.className = "product-image";
    imageLink.href = product.img_p;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";
    imageLink.append(image);
    imageBox.append(imageLink);
    card.append(imageBox);
  }

  const prices = document.createElement("div");
  prices.className = "cont_valores";
  prices.append(
    makePriceRow("Valor de lista:", "price_list", product.price_list),
    makePriceRow("Hoy 30% OFF:", "price_final", product.price_final),
    makePriceRow(
      "3 cuotas sin interés de:",
      "price_final_e",
      Number.isFinite(Number(product.price_final))
        ? Number(product.price_final) / 3
        : null
    ),
    makePriceRow(
      "Efectivo / transferencia:",
      "price_final_t",
      Number.isFinite(Number(product.price_final))
        ? Number(product.price_final) * 0.9
        : null
    )
  );
  card.append(prices);
  return card;
}

async function obtenerProductos() {
  if (!catalog) {
    console.error('No se encontró el contenedor de productos "#dato".');
    return;
  }

  if (!supabaseGlobal?.createClient) {
    catalog.setAttribute("aria-busy", "false");
    setStatus("No se pudo iniciar la conexión con el catálogo.", true);
    return;
  }

  try {
    const client = supabaseGlobal.createClient(supabaseUrl, supabaseAnonKey);
    const { data, error } = await client
      .from("productos")
      .select("*")
      .order("codigo", { ascending: true });

    if (error) throw error;

    catalog.replaceChildren();
    if (!Array.isArray(data) || data.length === 0) {
      catalog.setAttribute("aria-busy", "false");
      setStatus("No hay productos publicados en este momento.");
      return;
    }

    const fragment = document.createDocumentFragment();
    data.forEach((product) => fragment.append(makeProductCard(product)));
    catalog.append(fragment);
    catalog.setAttribute("aria-busy", "false");
    if (statusBox) statusBox.hidden = true;
  } catch (error) {
    console.error("No se pudo cargar el catálogo de Supabase:", error);
    catalog.setAttribute("aria-busy", "false");
    setStatus("No pudimos cargar los productos. Intentá nuevamente más tarde.", true);
  }
}

obtenerProductos();

