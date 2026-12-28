/* ============================================================
   DATOS DEL NEGOCIO
   Para adaptar la web a otro consultorio se cambia SOLO este
   archivo (y las fotos de la carpeta "fotos").
   ============================================================ */
window.NEGOCIO = {
  nombre: 'Nácar',
  rubro: 'Odontología integral',
  muestra: true, // false cuando sea un cliente real: saca el aviso del pie

  // WhatsApp con código de país y sin signos. Ej.: '5491122334455'
  // Vacío: WhatsApp se abre igual, con el mensaje escrito, y pide elegir a quién mandarlo.
  whatsapp: '',
  telefono: '11 0000-0000', // número inventado: no llama a nadie
  email: 'turnos@nacar.example',
  // Usuario sin @. Las que quedan vacías no se muestran
  instagram: '', facebook: '', tiktok: '',
  direccion: 'Frente a Plaza San Martín, Retiro',
  barrio: 'Retiro',
  ciudad: 'Buenos Aires',
  mapa: 'Plaza San Martín, Retiro, Buenos Aires',

  colores: { oscuro: '#1b2d26', noche: '#172520', verde: '#2d4d42', oro: '#c9a227', arena: '#dfd7d2' },

  // 0 domingo … 6 sábado. Cada tramo: [abre, cierra]
  horarios: {
    1: [['09:00', '13:00'], ['14:00', '19:00']], 2: [['09:00', '13:00'], ['14:00', '19:00']], 3: [['09:00', '13:00'], ['14:00', '19:00']],
    4: [['09:00', '13:00'], ['14:00', '19:00']], 5: [['09:00', '13:00'], ['14:00', '19:00']], 6: [['09:00', '13:00']]
  },
  feriados: ['01-01', '03-24', '04-02', '05-01', '05-25', '07-09', '12-08', '12-25'],

  equipo: [
    { id: 'ferrante', nombre: 'Dra. Julia Ferrante', hace: 'Ortodoncia', dias: [1, 3, 5] },
    { id: 'aguirre', nombre: 'Dr. Tomás Aguirre', hace: 'Implantes y cirugía', dias: [2, 4] },
    { id: 'benitez', nombre: 'Dr. Martín Benítez', hace: 'Conductos y diagnóstico', dias: [1, 2, 4, 5] },
    { id: 'sosa', nombre: 'Dra. Carla Sosa', hace: 'Estética, limpiezas y chicos', dias: [1, 2, 3, 4, 5, 6] }
  ],

  // min: duración del primer turno. quien: profesionales que lo atienden
  tratamientos: [
    { id: 'ortodoncia', nombre: 'Ortodoncia', corto: 'Alineadores transparentes y brackets para ordenar tus dientes de a poco, con un plan que ves desde el primer día.', foto: 'ortodoncia', foco: '50% 50%', min: 60, quien: ['ferrante'],
      que: 'Corregimos la posición de los dientes y la mordida con fuerzas suaves y constantes. Según tu caso se puede hacer con brackets o con alineadores transparentes que te sacás para comer.',
      pasos: [['Estudio', 'Fotos, radiografías y escaneo de tus dientes.'], ['Plan', 'Te mostramos opciones, tiempos y costo de cada una.'], ['Tratamiento', 'Un control cada 4 a 8 semanas.'], ['Contención', 'Un retenedor para que los dientes no vuelvan atrás.']],
      datos: [['Controles', 'Cada 4 a 8 semanas'], ['Duración total', '12 a 24 meses'], ['Edad', 'Desde los 7 años']],
      dudas: [['¿Se puede hacer de adulto?', 'Sí, mientras las encías y el hueso estén sanos.'], ['¿Brackets o alineadores?', 'Los alineadores se notan menos, pero hay que usarlos unas 22 horas por día. En casos complejos los brackets pueden funcionar mejor.']] },
    { id: 'blanqueamiento', nombre: 'Blanqueamiento', corto: 'Aclaramos el tono de tus dientes en el consultorio o en tu casa, midiendo el color antes y después para saber hasta dónde llegar.', foto: 'blanqueamiento', foco: '80% 50%', min: 60, quien: ['sosa'],
      que: 'Aclaramos el esmalte con un gel, en el consultorio o con cubetas a medida para usar en casa. Medimos el color con una guía para acordar hasta dónde llegar.',
      pasos: [['Control', 'Revisamos caries y encías, y hacemos una limpieza.'], ['Tono', 'Medimos el color de partida con una guía.'], ['Aplicación', 'En el consultorio o en tu casa.'], ['Mantenimiento', 'Te decimos cómo cuidarlo para que dure.']],
      datos: [['Visitas', '1 a 3'], ['En el consultorio', '60 a 90 min'], ['En casa', '2 a 3 semanas']],
      dudas: [['¿Da sensibilidad?', 'Puede dar sensibilidad al frío, que suele irse en pocos días.'], ['¿Aclara coronas y arreglos?', 'No, solo el diente natural. Por eso revisamos antes qué arreglos se verían distintos.']] },
    { id: 'implantes', nombre: 'Implantes', corto: 'Recuperás un diente perdido desde la raíz, sin tocar los que están sanos al lado.', foto: 'implantes', foco: '50% 45%', min: 60, quien: ['aguirre'],
      que: 'Un implante es un tornillo de titanio que ocupa el lugar de la raíz. Sobre él se coloca una corona con la forma y el color de tus otros dientes. Se limpia y se usa como un diente propio.',
      pasos: [['Estudio', 'Revisamos la boca y pedimos una tomografía para medir el hueso.'], ['Colocación', 'Se hace con anestesia local, en el consultorio.'], ['Espera', 'El hueso se une al implante. Suele llevar entre 2 y 6 meses.'], ['Corona', 'Tomamos el molde y colocamos el diente definitivo.']],
      datos: [['Visitas', '4 a 6'], ['Duración total', '3 a 8 meses'], ['Anestesia', 'Local']],
      dudas: [['¿Duele?', 'Durante la colocación no deberías sentir dolor. Los días siguientes puede haber molestia e hinchazón, y te indicamos qué tomar.'], ['¿Cualquiera puede ponerse uno?', 'La mayoría de los adultos, pero depende del hueso, las encías y tu salud general. Fumar o tener diabetes sin controlar aumenta el riesgo.']] },
    { id: 'limpieza', nombre: 'Limpieza y control', corto: 'Sacamos el sarro, pulimos y revisamos toda la boca para encontrar a tiempo lo que todavía no duele.', foto: 'limpieza', foco: '65% 40%', min: 30, quien: ['sosa', 'benitez'],
      que: 'Quitamos el sarro que el cepillo no saca, pulimos y revisamos encías, arreglos viejos y caries que todavía no duelen.',
      pasos: [['Revisión', 'Miramos dientes, encías y mordida.'], ['Limpieza', 'Con ultrasonido y pulido.'], ['Consejos', 'Te mostramos dónde te cuesta más limpiar.']],
      datos: [['Visitas', '1'], ['Duración', '30 a 45 min'], ['Frecuencia', 'Cada 6 a 12 meses']],
      dudas: [['¿La limpieza gasta el esmalte?', 'No. Saca el sarro, no el diente. Puede quedar algo de sensibilidad por uno o dos días.']] },
    { id: 'carillas', nombre: 'Carillas', corto: 'Láminas finas que corrigen la forma, el tamaño o las manchas de los dientes de adelante.', foto: 'carillas', foco: '75% 30%', min: 60, quien: ['sosa'],
      que: 'Son láminas finas de porcelana o resina que se pegan sobre el frente del diente. Sirven para corregir forma, tamaño, manchas o pequeños espacios.',
      pasos: [['Diseño', 'Fotos y prueba para ver cómo quedaría.'], ['Preparación', 'A veces hay que desgastar un poco de esmalte.'], ['Prueba', 'Ajustamos forma y color antes de pegarlas.'], ['Colocación', 'Se fijan y controlamos la mordida.']],
      datos: [['Visitas', '2 a 4'], ['Duración total', '2 a 4 semanas'], ['Material', 'Porcelana o resina']],
      dudas: [['¿Se puede volver atrás?', 'Si hubo desgaste de esmalte, no. Por eso primero probás el diseño.'], ['¿Se manchan?', 'La porcelana casi no se mancha. La resina puede tomar color con los años.']] },
    { id: 'conducto', nombre: 'Conducto', corto: 'Limpiamos el interior del diente para calmar el dolor y conservarlo.', foto: 'conducto', foco: '60% 50%', min: 60, quien: ['benitez'],
      que: 'Limpiamos el interior del diente, lo sellamos y lo reconstruimos. Sirve para calmar el dolor y conservar la pieza en lugar de sacarla.',
      pasos: [['Radiografía', 'Vemos hasta dónde llegó la infección.'], ['Limpieza', 'Con anestesia, limpiamos los conductos por dentro.'], ['Sellado', 'Rellenamos y cerramos.'], ['Reconstrucción', 'Con un perno, una incrustación o una corona.']],
      datos: [['Visitas', '1 a 3'], ['Por visita', '60 a 90 min'], ['Anestesia', 'Local']],
      dudas: [['¿Duele?', 'Se hace con anestesia. Lo que suele doler es la infección previa, y el tratamiento la alivia.']] },
    { id: 'chicos', nombre: 'Chicos', corto: 'Primeras visitas tranquilas, para que crezcan sin miedo al dentista.', foto: 'botas', foco: '50% 60%', min: 30, quien: ['sosa'],
      que: 'La primera visita es para conocer el sillón y contar los dientes. Después controlamos cómo salen los definitivos y ponemos selladores para prevenir caries.',
      pasos: [['Conocernos', 'Sin apuro, con mamá, papá o quien lo acompañe.'], ['Revisión', 'Contamos dientes y miramos la mordida.'], ['Prevención', 'Flúor y selladores si hacen falta.']],
      datos: [['Primera visita', 'Al año de edad'], ['Duración', '30 min'], ['Frecuencia', 'Cada 6 meses']],
      dudas: [['¿Puedo quedarme con él?', 'Sí, todo el tiempo.']] },
    { id: 'urgencia', nombre: 'Urgencias', corto: '¿Te duele hoy? Pedí el primer turno libre y calmamos el dolor ese día.', foto: 'urgencia', foco: '50% 40%', min: 30, quien: ['benitez', 'aguirre', 'sosa'],
      que: 'Dolor fuerte, un diente roto, una corona que se salió o una encía hinchada. Ese día calmamos el dolor y te decimos cómo seguir.',
      pasos: [['Contanos', 'Escribinos por WhatsApp qué te pasa.'], ['Vení', 'Elegí el primer horario libre.'], ['Alivio', 'Resolvemos lo urgente y armamos un plan.']],
      datos: [['Turno', 'El primero libre'], ['Duración', '30 min']],
      dudas: [['¿Cuándo tengo que ir a una guardia?', 'Si tenés fiebre, la cara muy hinchada o te cuesta tragar o respirar, andá directamente a una guardia.']] }
  ],

  // Reseñas reales: { nombre: 'Ana R.', estrellas: 5, texto: '...' }. Mientras esté vacío se ven tres de ejemplo, avisando que lo son
  resenas: [],

  dudas: [
    ['¿Cuánto sale la primera consulta?', 'Depende del motivo. Te lo decimos por WhatsApp antes de que vengas, y el presupuesto del tratamiento te lo llevás por escrito.'],
    ['¿Qué pasa en la primera visita?', 'Dura unos 50 minutos. Charlamos sobre qué te molesta, sacamos fotos y una radiografía, y al final ves el diagnóstico en la pantalla con las opciones y sus costos.'],
    ['¿Atienden por obra social?', 'Atendemos de forma particular y te damos la factura y los informes para que pidas el reintegro. Consultá antes con tu obra social qué cubre.'],
    ['¿Los adultos pueden hacer ortodoncia?', 'Sí, a cualquier edad, mientras las encías y el hueso estén sanos.'],
    ['¿A qué edad conviene traer a mi hijo?', 'La primera visita, al año de edad. Para saber si va a necesitar ortodoncia, alrededor de los 7 años.'],
    ['¿Y si tengo que cambiar el turno?', 'Lo cambiás o lo cancelás desde esta misma página, en “Mi turno”. Te pedimos avisar 24 horas antes.'],
    ['Me da miedo ir al dentista', 'Contalo en el comentario al pedir el turno. Vamos más despacio, avisamos antes de cada paso y, si levantás la mano, paramos.'],
    ['¿Qué hago si tengo una urgencia?', 'Pedí el primer turno libre o escribinos por WhatsApp. Si tenés fiebre, la cara muy hinchada o te cuesta tragar o respirar, andá directamente a una guardia.']
  ]
};
