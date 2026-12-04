/**
 * INTERADORNOS · Almuerzo de Fin de Año
 * Recibe las reservas de la página web y las guarda en esta hoja de cálculo.
 *
 * Instalación: ver LEEME.md (paso 2).
 *
 * Hojas que crea automáticamente:
 *  - "Reservas": una fila por persona, agrupadas por trabajador.
 *  - "Resumen platos": conteo de platos y bebidas para enviar al restaurante.
 */

var SHEET_RESERVAS = 'Reservas';
var SHEET_RESUMEN = 'Resumen platos';
var HEADERS = ['Trabajador', 'Persona', 'Tipo', 'Plato', 'Categoría', 'Bebida', 'Observaciones del grupo', 'Fecha de registro'];

// Colores alternos por grupo (rosa y verde muy suaves, colores INTERADORNOS)
var BAND_A = '#FDEEF5';
var BAND_B = '#F1F8EA';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents);
    validar_(data);

    var sheet = getReservasSheet_();
    var trabajador = String(data.trabajador).trim();
    var clave = normalizar_(trabajador);

    // Si el trabajador ya tenía reserva, se reemplaza.
    eliminarReservaPrevia_(sheet, clave);

    var fecha = Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd HH:mm');
    var filas = data.personas.map(function (p, i) {
      return [
        trabajador,
        String(p.nombre).trim(),
        p.tipo,
        p.plato,
        p.categoria,
        p.bebida,
        i === 0 ? (data.observaciones || '') : '',
        fecha
      ];
    });
    sheet.getRange(sheet.getLastRow() + 1, 1, filas.length, HEADERS.length).setValues(filas);

    ordenarYFormatear_();
    asegurarResumen_();

    return json_({ ok: true, personas: filas.length });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

/** Abre la URL /exec en el navegador para comprobar que el script responde. */
function doGet() {
  return json_({ ok: true, mensaje: 'Servicio de reservas INTERADORNOS activo.' });
}

/** Menú en la hoja para reordenar manualmente. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('INTERADORNOS')
    .addItem('Ordenar y dar formato', 'ordenarYFormatear_')
    .addItem('Crear / actualizar resumen', 'asegurarResumen_')
    .addToUi();
}

/* ───────────────────────── utilidades ───────────────────────── */

function validar_(d) {
  if (!d || !d.trabajador || !String(d.trabajador).trim()) throw new Error('Falta el nombre del trabajador.');
  if (!d.personas || !d.personas.length) throw new Error('La reserva no tiene personas.');
  d.personas.forEach(function (p) {
    if (!p.nombre || !p.plato || !p.bebida) throw new Error('Cada persona debe tener nombre, plato y bebida.');
  });
}

function normalizar_(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
}

function getReservasSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_RESERVAS);
  if (!sh) {
    sh = ss.insertSheet(SHEET_RESERVAS, 0);
  }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight('bold').setBackground('#13261D').setFontColor('#F3E3A6');
    sh.setFrozenRows(1);
    sh.setColumnWidths(1, 2, 200);
    sh.setColumnWidth(3, 90);
    sh.setColumnWidth(4, 300);
    sh.setColumnWidth(5, 130);
    sh.setColumnWidth(6, 190);
    sh.setColumnWidth(7, 260);
    sh.setColumnWidth(8, 140);
  }
  return sh;
}

function eliminarReservaPrevia_(sheet, clave) {
  var last = sheet.getLastRow();
  if (last < 2) return;
  var nombres = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = nombres.length - 1; i >= 0; i--) {
    if (normalizar_(nombres[i][0]) === clave) sheet.deleteRow(i + 2);
  }
}

/** Ordena por trabajador (manteniendo al trabajador primero en su grupo) y colorea cada grupo. */
function ordenarYFormatear_() {
  var sheet = getReservasSheet_();
  var last = sheet.getLastRow();
  if (last < 2) return;
  var rango = sheet.getRange(2, 1, last - 1, HEADERS.length);
  var filas = rango.getValues();
  var ordenTipo = { 'Trabajador': 0, 'Adulto': 1, 'Niño': 2 };

  filas.sort(function (a, b) {
    var ka = normalizar_(a[0]), kb = normalizar_(b[0]);
    if (ka !== kb) return ka < kb ? -1 : 1;
    return (ordenTipo[a[2]] || 9) - (ordenTipo[b[2]] || 9);
  });
  rango.setValues(filas);

  var colores = [];
  var actual = null, banda = false;
  filas.forEach(function (f) {
    if (f[0] !== actual) { actual = f[0]; banda = !banda; }
    var c = banda ? BAND_A : BAND_B;
    colores.push(HEADERS.map(function () { return c; }));
  });
  rango.setBackgrounds(colores).setVerticalAlignment('middle').setWrap(true);
  // Trabajador en negrita
  var pesos = filas.map(function (f) { return HEADERS.map(function () { return f[2] === 'Trabajador' ? 'bold' : 'normal'; }); });
  rango.setFontWeights(pesos);
}

/** Hoja de resumen con fórmulas: se actualiza sola con cada reserva. */
function asegurarResumen_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_RESUMEN);
  if (sh) return;
  sh = ss.insertSheet(SHEET_RESUMEN);
  var r = "'" + SHEET_RESERVAS + "'";

  sh.getRange('A1').setValue('Totales').setFontWeight('bold').setFontSize(13);
  sh.getRange('A2').setValue('Trabajadores');
  sh.getRange('B2').setFormula('=COUNTIF(' + r + '!C2:C,"Trabajador")');
  sh.getRange('A3').setValue('Adultos acompañantes');
  sh.getRange('B3').setFormula('=COUNTIF(' + r + '!C2:C,"Adulto")');
  sh.getRange('A4').setValue('Niños');
  sh.getRange('B4').setFormula('=COUNTIF(' + r + '!C2:C,"Niño")');
  sh.getRange('A5').setValue('Total personas').setFontWeight('bold');
  sh.getRange('B5').setFormula('=SUM(B2:B4)').setFontWeight('bold');

  sh.getRange('A7').setValue('Platos para el restaurante').setFontWeight('bold').setFontSize(13);
  sh.getRange('A8').setFormula(
    '=QUERY(' + r + '!D2:E,"select E, D, count(D) where D is not null and not D starts with \'Comparte\' group by E, D order by E, D label E \'Categoría\', D \'Plato\', count(D) \'Cantidad\'",0)'
  );

  sh.getRange('E7').setValue('Bebidas').setFontWeight('bold').setFontSize(13);
  sh.getRange('E8').setFormula(
    '=QUERY(' + r + '!F2:F,"select F, count(F) where F is not null group by F order by F label F \'Bebida\', count(F) \'Cantidad\'",0)'
  );

  sh.setColumnWidth(1, 170);
  sh.setColumnWidth(2, 300);
  sh.setColumnWidth(5, 220);
  sh.getRange('A8:C8').setFontWeight('bold').setBackground('#13261D').setFontColor('#F3E3A6');
  sh.getRange('E8:F8').setFontWeight('bold').setBackground('#13261D').setFontColor('#F3E3A6');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
