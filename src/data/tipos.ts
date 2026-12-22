// Forma de cada sección. Si agregas un campo aquí, TypeScript te dice qué archivo falta llenar.
import type { Idioma } from './sitio'

// Cada sección guarda sus dos idiomas juntos, para revisarlos lado a lado.
export type PorIdioma<T> = Record<Idioma, T>

export type Dato = { valor: string; unidad: string; texto: string; ia?: boolean }
export type TarjetaEnfoque = { titulo: string; texto: string; ia?: boolean }
export type Experiencia = {
  cargo: string
  empresa: string
  lugar: string
  inicio: number
  fin: number | null // null = actual
  resumen: string
  logros: string[]
}
export type Capa = { nombre: string; items: string[] }
export type Hito = { anio: string; texto: string }

export type Interfaz = {
  nav: { enfoque: string; experiencia: string; habilidades: string; proyectos: string; formacion: string; contacto: string }
  saltar: string
  menu: string
  idioma: string
  ceja: string
  cajetin: { autor: string; oficio: string; oficioValor: string; escala: string }
  pie: string
}

export type Presentacion = {
  titulo: string
  descripcion: string
  rol: string
  lema: string
  sobreMi: string
  ubicacion: string
  datos: Dato[]
}

export type Enfoque = { titulo: string; frase: string; tarjetas: TarjetaEnfoque[] }
export type SeccionExperiencia = { titulo: string; escala: string; actual: string; hoy: string; verLogros: string; cota: string; items: Experiencia[] }
export type Habilidades = { titulo: string; nota: string; capa: string; tambien: string; capas: Capa[]; otras: string[] }
export type Proyectos = { titulo: string; nota: string; intro: string; verCodigo: string; verSitio: string; cargando: string; error: string; verTodos: string; actualizado: string; meses: string[] }
export type Formacion = { titulo: string; educacionTitulo: string; educacion: Hito[]; certificacionesTitulo: string; certificaciones: Hito[]; idiomasTitulo: string; idiomas: string }
export type Cv = { titular: string[]; perfil: string; habilidades: string[] }
export type Contacto = { titulo: string; texto: string; boton: string }

// Todo el contenido de una página, ya armado.
export type Contenido = Interfaz &
  Presentacion & {
    enfoque: Enfoque
    experiencia: SeccionExperiencia
    habilidades: Habilidades
    proyectos: Proyectos
    formacion: Formacion
    contacto: Contacto
  }
