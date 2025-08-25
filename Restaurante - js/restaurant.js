class Restaurant {
  constructor(id, nombre, rubro, ciudad, horarios, imagen, calificaciones) {
    this.id = id;
    this.nombre = nombre;
    this.rubro = rubro;
    this.ciudad = ciudad;
    this.horarios = horarios;
    this.imagen = imagen;
    this.calificaciones = calificaciones;
  }

  calificar(nuevaCalificacion) {
    if (Number.isInteger(nuevaCalificacion) && nuevaCalificacion > 0 && nuevaCalificacion < 10) {
      this.calificaciones.push(nuevaCalificacion);
    }
  }

  obtenerPuntuacion() {
    if (this.calificaciones.length === 0) {
      return 0;
    } else {
      return this.calificaciones.reduce((a, b) => a + b, 0) / this.calificaciones.length;
    }
  }
}

module.exports = Restaurant;
