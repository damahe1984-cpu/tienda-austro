// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0 / 1.15,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5 / 1.15,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0 / 1.15,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0 / 1.15,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75 / 1.15,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0 / 1.15,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: true,
  },
  {
    id: 7,
    nombre: "Chanclas Havaianas Slim Lila Pastel",
    categoria: "Accesorios",
    precio: 10.0 / 1.15,
    imagen: "/img/havaianas.jpg",
    descripcion: "Chanclas Havaianas Slim Lila Pastel, cómodas y resistentes para el verano.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Estatua de cabra Huichol",
    categoria: "Accesorios",
    precio: 12.75 / 1.15,
    imagen: "/img/figura1.png",
    descripcion: "Estatua de cabra Huichol, hecha a mano con cuentas de colores y alambre.",
    destacado: false,
  },
  
      {
    id: 9,
    nombre: "Juego de Esferas Chaquira",
    categoria: "Accesorios",
    precio: 5.0 / 1.15,
    imagen: "/img/esferas.png",
    descripcion: "Juguete de esferas de chaquira, hecho a mano con cuentas de colores y alambre.",
    destacado: true,
  },
  {
    id: 10,
    nombre: "Figura de madera tallada",
    categoria: "Artesanías",
    precio: 18.0 / 1.15,
    imagen: "/img/figura-madera.png",
    descripcion: "Figura decorativa elaborada artesanalmente mediante técnicas tradicionales de tallado en madera.",
    destacado: false,
  },
  {
    id: 11,
    nombre: "Pulsera artesanal de chaquira",
    categoria: "Joyería",
    precio: 8.0 / 1.15,
    imagen: "/img/pulsera-chaquira.png",
    descripcion: "Pulsera artesanal elaborada con cuentas de chaquira de diferentes colores y diseños.",
    destacado: true,
  },
];

// Convierte un texto en un "slug" para usarlo como id o ruta:
// "Cerámica" → "ceramica" · "Joyería" → "joyeria"
export function crearSlug(texto) {
  return texto
    .normalize("NFD") // separa la tilde de la letra: "é" → "e" + "´"
    .replace(/[\u0300-\u036f]/g, "") // borra las tildes
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías SIN repetir, sacada de los productos.
// new Set() elimina los duplicados: si agregas un producto con una
// categoría nueva, aparece sola en la barra lateral.
export const categorias = [...new Set(productos.map((p) => p.categoria))];