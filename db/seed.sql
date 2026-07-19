-- Datos de ejemplo — espejo de los mocks del frontend y de las filas reales
-- vistas en Notion "Reservas V1" (con la duplicidad de Elena ya resuelta).

INSERT INTO clientes (nombre, apellido, telefono, email) VALUES
  ('Elena',    'Torres',     '+593995654561', 'elena@ejemplo.ec'),
  ('Sol',      'Diaz',       '+593998719379', NULL),
  ('Tomás',    'Altamirano', '+529986160415', NULL),
  ('María José', 'Vera',     '+593990000001', NULL);

INSERT INTO eventos (nombre, descripcion, categoria, fecha_hora, precio_por_persona, cupo_minimo, publicado) VALUES
  ('Taller de Bordado de Mascotas', 'Borda el retrato de tu compañero de cuatro patas.', 'bordado', '2026-07-25 15:00-05', 30, 4, true),
  ('El Club de la Taza',            'Pinta tu taza con esmaltes y vuelve a estrenarla.',  'ceramica', '2026-08-02 11:00-05', 30, 4, true),
  ('Candles & Cocktails',           'Velas artesanales de noche, cóctel en mano.',        'velas',    '2026-08-14 19:00-05', 30, 4, true);

-- Reserva de sesión libre (rama 1 del formulario)
INSERT INTO reservas (cliente_id, fecha, hora_inicio, num_personas, tipo, material, presupuesto, ocasion, combo, precio_estimado, tally_event_id)
VALUES (1, '2026-07-16', '10:30', 3, 'sesion_libre', 'ceramica_quema', '15_20', 'cumpleanos', 'picaditas_bebida', 20.97, 'evt-demo-001');

-- Reserva de sesión guiada (rama 2), vinculada a un taller de la agenda
INSERT INTO reservas (cliente_id, evento_id, fecha, hora_inicio, num_personas, tipo, taller, combo, tally_event_id)
VALUES (2, 1, '2026-07-25', '15:00', 4, 'sesion_guiada', 'bordado', 'ninguno', 'evt-demo-002');

-- (18 jul 2026) Las piezas del Taza-Tracker salieron del MVP; su seed de
-- ejemplo quedó preservado en docs/futuro-taza-tracker.md.
