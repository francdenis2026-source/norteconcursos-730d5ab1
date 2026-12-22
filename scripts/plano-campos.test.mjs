import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dataBR, horaTexto, lerData, lerHora, mascararData, mascararHora, proximoPasso } from "../src/lib/planoCampos.ts";

/** Digita tecla por tecla, como a pessoa faz no campo. */
const digitar = (mascara, teclas) => [...teclas].reduce((v, t) => mascara(v + t), "");

test("data: digitação direta só vira data quando está completa", () => {
  let v = "";
  for (const tecla of "2512202") {
    v = mascararData(v + tecla);
    assert.equal(lerData(v), null, `"${v}" ainda está incompleta`);
  }
  assert.equal(digitar(mascararData, "25122026"), "25/12/2026");
  assert.equal(digitar(mascararData, "5/1/2027"), "5/1/2027");
  assert.equal(lerData("5/1/2027"), "2027-01-05");
  assert.equal(lerData(mascararData("2026-12-25")), "2026-12-25");
  assert.equal(lerData("25/12/26"), null);
  assert.equal(lerData("25/12/26", true), "2026-12-25");
  assert.equal(dataBR("2026-12-25"), "25/12/2026");
});
test("data: rejeita dias que não existem", () => {
  for (const v of ["31/02/2027", "00/01/2027", "10/13/2026", "", "25/12"]) assert.equal(lerData(v), null, v);
});
test("hora: aceita formas curtas e recusa horas impossíveis", () => {
  assert.equal(digitar(mascararHora, "0730"), "07:30");
  assert.equal(digitar(mascararHora, "830"), "8:30");
  assert.equal(mascararHora("7h30"), "7:30");
  assert.equal(horaTexto(lerHora("8:30")), "08:30");
  assert.equal(horaTexto(lerHora("7")), "07:00");
  for (const v of ["24:00", "12:60", "", "abc"]) assert.equal(lerHora(v), null, v);
});
test("passo: arredonda para o próximo múltiplo e respeita os limites", () => {
  assert.equal(proximoPasso(62, 1, 15, 30, 240), 75);
  assert.equal(proximoPasso(62, -1, 15, 30, 240), 60);
  assert.equal(proximoPasso(240, 1, 15, 30, 240), 240);
});
test("mudar a data só recalcula depois de Salvar e confirmar", () => {
  const p = readFileSync("src/components/dashboard/PlanoEstudoPcAc.tsx", "utf8");
  assert.doesNotMatch(p, /type="date"|type="time"|pedirInicio/);
  assert.match(p, /if \(dataMudou\) setConfirmando\(true\)/);
});
