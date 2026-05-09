function prueba() {
  const year = parseInt(document.getElementById('year').value);
  const month = parseInt(document.getElementById('month').value) - 1; // JS usa 0-11
  const day = parseInt(document.getElementById('day').value);

  const resultadoAnio = document.getElementById('years');
  const resultadoMes = document.getElementById('months');
  const resultadoDia = document.getElementById('days');

  const fechaNacimiento = new Date(year, month, day);
  const hoy = new Date();

  let años = hoy.getFullYear() - fechaNacimiento.getFullYear();
  let meses = hoy.getMonth() - fechaNacimiento.getMonth();
  let dias = hoy.getDate() - fechaNacimiento.getDate();

  // Ajuste de días
  if (dias < 0) {
    meses--;

    const ultimoMes = new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
    dias += ultimoMes;
  }

  // Ajuste de meses
  if (meses < 0) {
    años--;
    meses += 12;
  }

  resultadoAnio.textContent = años;
  resultadoMes.textContent = meses;
  resultadoDia.textContent = dias;
}