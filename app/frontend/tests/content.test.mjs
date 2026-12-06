import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { contenidoEs } from '../src/content/es.js';
import { contenidoEn } from '../src/content/en.js';

for (const [locale, content] of [['es', contenidoEs], ['en', contenidoEn]]) {
  test(`${locale}: supported projects`, () => {
    assert.deepEqual(content.proyectos.map(({ id }) => id), ['payflow', 'ibatch', 'banco-horizonte', 'noche-cero']);
    assert.equal(content.locale, locale);
  });
  test(`${locale}: hero CV`, () => {
    assert.ok(content.persona.cv);
    assert.match(content.persona.cv, /^https:\/\/(1drv\.ms|drive\.google\.com)\//);
    assert.ok(content.presentacion.acciones.cv);
  });
  test(`${locale}: contact email`, () => assert.equal(content.persona.correo, 'cristhian.loor05@outlook.com'));
  test(`${locale}: full stack positioning and progressive disclosure data`, () => {
    assert.ok(content.seccionProyectos.grupos.fullstack.titulo);
    assert.equal(content.seccionProyectos.grupos.backend, undefined);
    assert.match(content.persona.rol, /Full Stack/i);
    assert.match(content.metadata.title, /Full Stack/i);
    assert.ok(!/junior/i.test(content.persona.rol));
    assert.ok(!/Angular|React|JavaScript|TypeScript/i.test(content.presentacion.descripcion));
    assert.ok(content.proyectos.every(({ resumen, tecnologias }) => resumen && tecnologias.length));
  });
  test(`${locale}: profile keeps UX and education content under profile`, () => {
    assert.equal(content.ux.casos.length, 2);
    assert.ok(content.formacion.programa);
    assert.ok(content.formacion.hitosTitulo);
    assert.ok(!content.navegacion.some(({ destino }) => destino === '#sobre-mi'));
    assert.ok(!content.navegacion.some(({ destino }) => destino === '#ux-research'));
    assert.ok(!content.navegacion.some(({ destino }) => destino === '#formacion'));
  });
  test(`${locale}: redundant sections are gone`, () => {
    assert.equal(content.tecnologias, undefined);
    assert.equal(content.metodologia, undefined);
    assert.ok(!content.navegacion.some(({ destino }) => destino === '#tecnologias'));
  });
  test(`${locale}: project screenshots`, () => {
    for (const proyecto of content.proyectos) {
      const capturas = proyecto.media?.capturas ?? [];
      assert.ok(capturas.length > 0, `${proyecto.id} needs screenshots`);
      for (const { src, alt, titulo, descripcion } of capturas) {
        assert.match(src, /^\/proyectos\/[a-z-]+\/[a-z0-9-]+\.webp$/);
        assert.ok(alt && titulo && descripcion);
        const ruta = fileURLToPath(new URL(`../public${src}`, import.meta.url));
        assert.ok(existsSync(ruta), `${src} should exist`);
      }
    }
  });
  test(`${locale}: landings showcase`, () => {
    assert.ok(!content.navegacion.some(({ destino }) => destino === '#landings'));
    assert.equal(content.landings.length, 2);
    assert.deepEqual(content.landings.map(({ id }) => id), ['la-caldera', 'marea']);
    for (const landing of content.landings) {
      assert.ok(landing.nombre && landing.repositorio && landing.portada);
      assert.match(landing.repositorio, /^https:\/\/github\.com\/cristhianl10\//);
      assert.equal(landing.imagenes.length, 6);
      for (const { src, alt, titulo, descripcion } of landing.imagenes) {
        assert.match(src, /^\/landings\/[a-z-]+\/[a-z-]+\.webp$/);
        assert.ok(!/movil|mobile/.test(src));
        assert.ok(alt && titulo && descripcion);
      }
    }
  });
}
