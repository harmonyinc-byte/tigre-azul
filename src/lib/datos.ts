import { asset } from "./assets";

export const FECHA_LARGA = "2 de diciembre de 2023";

export type Destino = {
  slug: string;
  nombre: string;
  imagen: string;
};

export const DESTINOS: Destino[] = [
  {
    slug: "gijon",
    nombre: "Gijón",
    imagen: asset("/img/gijon.jpg"),
  },
  {
    slug: "cullera",
    nombre: "Cullera",
    imagen: asset("/img/cullera.jpg"),
  },
  {
    slug: "granada",
    nombre: "Granada",
    imagen: asset("/img/granada.jpg"),
  },
  {
    slug: "costarica",
    nombre: "Costa Rica",
    imagen: asset("/img/costarica.jpg"),
  },
  {
    slug: "cadiz",
    nombre: "Cádiz",
    imagen: asset("/img/cadiz.jpg"),
  },
  {
    slug: "polonia",
    nombre: "Polonia",
    imagen: asset("/img/polonia.jpg"),
  },
];

export const SOBRES = [
  {
    nombre: "Italia",
    imagen: asset("/img/italia.jpg"),
    pista: "Colinas, pizza y un treno lento entre viñedos",
    texto:
      "Roma, Florencia, el tren lento entre viñedos y un hotel con vistas que nos deja dormir poco. Te prometo cada tren, cada cena y cada atardecer.",
  },
  {
    nombre: "París",
    imagen: asset("/img/paris.jpg"),
    pista: "Cafés, bazares y una torre Eiffel en postal",
    texto:
      "París como en las películas pero mejor: sin prisa, sin multitudes y con chocolate caliente para ti. Me encargo de cada detalle, tú solo déjate llevar.",
  },
];