# Contraste calculado (WCAG 2.x)

Generado con `node scripts/contraste.mjs --md docs/contraste.md`. Mínimos: texto normal 4,5; texto grande o gráfico 3.

| Par | Primer plano | Fondo | Razón | Mínimo | Resultado |
|---|---|---|---|---|---|
| Texto principal (tinta) sobre papel | #0A1F44 | #F5F8FD | 15.26 | 4.5 | cumple |
| Tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| Texto secundario sobre papel | #3A4E74 | #F5F8FD | 7.82 | 4.5 | cumple |
| Texto secundario sobre blanco | #3A4E74 | #FFFFFF | 8.33 | 4.5 | cumple |
| Texto secundario sobre fondo marino suave | #3A4E74 | #E7EEF9 | 7.14 | 4.5 | cumple |
| Enlace/marino sobre papel | #003B87 | #F5F8FD | 9.99 | 4.5 | cumple |
| Marino sobre blanco | #003B87 | #FFFFFF | 10.63 | 4.5 | cumple |
| Marino sobre marino-fondo | #003B87 | #E7EEF9 | 9.11 | 4.5 | cumple |
| Blanco sobre marino (hero, tarjeta Calcula) | #FFFFFF | #003B87 | 10.63 | 4.5 | cumple |
| Blanco sobre marino oscuro | #FFFFFF | #00296B | 13.73 | 4.5 | cumple |
| Palabra clave naranja sobre marino (texto grande ≥ 24 px) | #FF6A00 | #003B87 | 3.70 | 3 | cumple |
| Naranja sobre marino oscuro (resultado grande) | #FF6A00 | #00296B | 4.78 | 3 | cumple |
| Naranja sobre marino oscuro (estricto, texto normal) | #FF6A00 | #00296B | 4.78 | 4.5 | cumple |
| Botón: tinta sobre naranja | #0A1F44 | #FF6A00 | 5.66 | 4.5 | cumple |
| Botón hover: tinta sobre naranja fuerte | #0A1F44 | #E65F00 | 4.64 | 4.5 | cumple |
| Texto naranja seguro sobre blanco | #B34600 | #FFFFFF | 5.54 | 4.5 | cumple |
| Texto naranja seguro sobre papel | #B34600 | #F5F8FD | 5.20 | 4.5 | cumple |
| Texto naranja seguro sobre naranja-fondo | #B34600 | #FFF0E3 | 4.96 | 4.5 | cumple |
| Tinta sobre naranja-fondo (aviso) | #0A1F44 | #FFF0E3 | 14.57 | 4.5 | cumple |
| Foco: naranja sobre papel (anillo exterior) | #FF6A00 | #F5F8FD | 2.70 | 2.5 | cumple |
| Foco: marino sobre papel (anillo interior) | #003B87 | #F5F8FD | 9.99 | 3 | cumple |
| Foco: naranja sobre marino | #FF6A00 | #003B87 | 3.70 | 3 | cumple |
| Borde de campo sobre blanco | #6580AA | #FFFFFF | 4.02 | 3 | cumple |
| Azul de texto sobre blanco | #0A6A92 | #FFFFFF | 6.02 | 4.5 | cumple |
| Azul de texto sobre azul-fondo | #0A6A92 | #E6F4FB | 5.36 | 4.5 | cumple |
| Icono naranja sobre marino (menú, vacío) | #FF6A00 | #003B87 | 3.70 | 3 | cumple |
| Estado bien: texto sobre su fondo | #03613D | #EEF6D6 | 6.76 | 4.5 | cumple |
| Estado bien: texto sobre blanco | #03613D | #FFFFFF | 7.55 | 4.5 | cumple |
| Estado bien: borde sobre blanco | #5C8A00 | #FFFFFF | 4.13 | 3 | cumple |
| Estado atención: texto sobre su fondo | #8F3A00 | #FFF0E3 | 6.79 | 4.5 | cumple |
| Estado atención: borde sobre blanco | #C24E00 | #FFFFFF | 4.79 | 3 | cumple |
| Estado peligro: texto sobre su fondo | #8C0F18 | #FCE8E9 | 8.13 | 4.5 | cumple |
| Estado peligro: texto sobre blanco | #8C0F18 | #FFFFFF | 9.56 | 4.5 | cumple |
| Estado peligro: borde sobre blanco | #B3141F | #FFFFFF | 6.92 | 3 | cumple |
| Peligro frente a naranja (deben distinguirse; hay icono y texto) | #B3141F | #C24E00 | 1.44 | 1 | cumple |
| Botón desactivado | #4A5878 | #D3DAE8 | 5.06 | 4.5 | cumple |
| Placeholder | #5B6E94 | #FFFFFF | 5.12 | 4.5 | cumple |
| Entorno: tinta (carbón cálido) sobre papel cálido | #2B1708 | #FFF7EC | 16.09 | 4.5 | cumple |
| Entorno: tinta sobre blanco | #2B1708 | #FFFFFF | 17.09 | 4.5 | cumple |
| Entorno: texto secundario sobre papel cálido | #5E4128 | #FFF7EC | 8.74 | 4.5 | cumple |
| Entorno: texto secundario sobre blanco | #5E4128 | #FFFFFF | 9.28 | 4.5 | cumple |
| Entorno: texto secundario sobre fondo suave | #5E4128 | #FCEBD6 | 7.95 | 4.5 | cumple |
| Entorno: enlace/estructura sobre papel cálido | #8A3700 | #FFF7EC | 7.52 | 4.5 | cumple |
| Entorno: estructura sobre blanco (botón secundario) | #8A3700 | #FFFFFF | 7.99 | 4.5 | cumple |
| Entorno: estructura sobre fondo suave | #8A3700 | #FCEBD6 | 6.85 | 4.5 | cumple |
| Entorno: blanco sobre estructura (marca, selector activo al revés) | #FFFFFF | #8A3700 | 7.99 | 4.5 | cumple |
| Entorno: blanco sobre cabecera, extremo oscuro (#7A3000) | #FFFFFF | #7A3000 | 9.33 | 4.5 | cumple |
| Entorno: blanco sobre cabecera, extremo claro (#B34600) | #FFFFFF | #B34600 | 5.54 | 4.5 | cumple |
| Entorno: palabra clave ámbar sobre cabecera oscura (texto grande) | #FDB731 | #7A3000 | 5.33 | 3 | cumple |
| Entorno: palabra clave ámbar sobre cabecera clara (texto grande) | #FDB731 | #B34600 | 3.16 | 3 | cumple |
| Entorno: blanco sobre selector oscurecido (extremo claro) | #FFFFFF | #8C3700 | 7.89 | 4.5 | cumple |
| Entorno: blanco sobre selector oscurecido (extremo oscuro) | #FFFFFF | #5F2500 | 11.99 | 4.5 | cumple |
| Entorno: selector activo (estructura sobre blanco) | #8A3700 | #FFFFFF | 7.99 | 4.5 | cumple |
| Entorno: nav activa, barra sobre blanco | #B34600 | #FFFFFF | 5.54 | 3 | cumple |
| Entorno: borde de campo sobre blanco | #9A6F44 | #FFFFFF | 4.44 | 3 | cumple |
| Entorno: tinta sobre naranja-fondo cálido | #2B1708 | #FFEBD2 | 14.70 | 4.5 | cumple |
| Entorno: naranja de texto sobre papel cálido | #B34600 | #FFF7EC | 5.21 | 4.5 | cumple |
| Entorno: naranja de texto sobre naranja-fondo cálido | #B34600 | #FFEBD2 | 4.76 | 4.5 | cumple |
| Entorno: botón, tinta cálida sobre naranja | #2B1708 | #FF6A00 | 5.95 | 4.5 | cumple |
| Entorno: foco, estructura sobre papel cálido (anillo interior) | #8A3700 | #FFF7EC | 7.52 | 3 | cumple |
| Entorno: estados sobre papel cálido, bien (texto) | #03613D | #FFF7EC | 7.11 | 4.5 | cumple |
| Entorno: estados sobre papel cálido, peligro (texto) | #8C0F18 | #FFF7EC | 9.00 | 4.5 | cumple |
| Entorno: estados sobre papel cálido, atención (texto) | #8F3A00 | #FFF7EC | 7.13 | 4.5 | cumple |
| Entorno: aviso de atención, texto sobre su fondo | #8F3A00 | #FFF0E3 | 6.79 | 4.5 | cumple |
| Aviso emergente (toast): blanco sobre tinta, con dependencia | #FFFFFF | #0A1F44 | 16.25 | 4.5 | cumple |
| Aviso emergente: blanco sobre tinta cálida | #FFFFFF | #2B1708 | 17.09 | 4.5 | cumple |
| Aviso emergente: icono naranja sobre tinta (gráfico) | #FF6A00 | #0A1F44 | 5.66 | 3 | cumple |
| Aviso emergente: icono ámbar sobre tinta cálida (gráfico) | #FDB731 | #2B1708 | 9.76 | 3 | cumple |
| Sello discreto «por confirmar»: texto secundario sobre blanco | #3A4E74 | #FFFFFF | 8.33 | 4.5 | cumple |
| Sello ✓ verificado: texto sobre blanco | #03613D | #FFFFFF | 7.55 | 4.5 | cumple |
| Medidor Tranquilidad: marca blanca sobre verde | #FFFFFF | #03613D | 7.55 | 4.5 | cumple |
| Campana: número tinta sobre naranja (dependencia) | #0A1F44 | #FF6A00 | 5.66 | 4.5 | cumple |
| Campana: número tinta cálida sobre naranja (empresa) | #2B1708 | #FF6A00 | 5.95 | 4.5 | cumple |
| Campana: borde blanco sobre cabecera (gráfico) | #FFFFFF | #7A3000 | 9.33 | 3 | cumple |
| Crédito: cuota naranja grande sobre marino (dependencia) | #FF6A00 | #003B87 | 3.70 | 3 | cumple |
| Crédito: cuota ámbar grande sobre estructura cálida (empresa) | #FDB731 | #8A3700 | 4.57 | 3 | cumple |
| Crédito: etiqueta blanca sobre marino (dependencia) | #FFFFFF | #003B87 | 10.63 | 4.5 | cumple |
| Crédito: etiqueta blanca sobre estructura cálida (empresa) | #FFFFFF | #8A3700 | 7.99 | 4.5 | cumple |
| Crédito: A/B marino sobre blanco (cuota fija) | #003B87 | #FFFFFF | 10.63 | 4.5 | cumple |
| Crédito: A/B estructura cálida sobre blanco (empresa) | #8A3700 | #FFFFFF | 7.99 | 4.5 | cumple |
| Crédito: barra, intereses naranja junto a capital marino (gráfico) | #FF6A00 | #003B87 | 3.70 | 3 | cumple |
| Crédito: barra, intereses ámbar junto a capital cálido (empresa) | #FDB731 | #8A3700 | 4.57 | 3 | cumple |
| Crédito: aviso de tasa, atención sobre su fondo | #8F3A00 | #FFF0E3 | 6.79 | 4.5 | cumple |
| Crédito: ficha de entidad elegida, tinta sobre marino-fondo | #0A1F44 | #E7EEF9 | 13.92 | 4.5 | cumple |
| Crédito: ficha elegida, tinta cálida sobre fondo cálido (empresa) | #2B1708 | #FCEBD6 | 14.64 | 4.5 | cumple |
| Crédito: consejo de Cuadri, tinta sobre naranja-fondo | #0A1F44 | #FFF0E3 | 14.57 | 4.5 | cumple |
| Crédito: consejo de Cuadri, tinta cálida sobre naranja-fondo cálido | #2B1708 | #FFEBD2 | 14.70 | 4.5 | cumple |
| Agenda: «Hecho» verde sobre su fondo | #03613D | #EEF6D6 | 6.76 | 4.5 | cumple |
| Agenda: mes de la fecha, estructura sobre marino-fondo | #003B87 | #E7EEF9 | 9.11 | 4.5 | cumple |
| Agenda: mes de la fecha, estructura cálida sobre fondo cálido (empresa) | #8A3700 | #FCEBD6 | 6.85 | 4.5 | cumple |
| Agenda: texto secundario sobre marino-fondo (año) | #3A4E74 | #E7EEF9 | 7.14 | 4.5 | cumple |
| Agenda: urgente, texto sobre su fondo | #8C0F18 | #FCE8E9 | 8.13 | 4.5 | cumple |
| Agenda: pronto, texto sobre su fondo | #8F3A00 | #FFF0E3 | 6.79 | 4.5 | cumple |
| Agenda: con tiempo, texto sobre su fondo | #03613D | #EEF6D6 | 6.76 | 4.5 | cumple |
| Agenda: borde de tarjeta urgente sobre blanco (gráfico) | #B3141F | #FFFFFF | 6.92 | 3 | cumple |
| Agenda: borde de tarjeta pronto sobre blanco (gráfico) | #C24E00 | #FFFFFF | 4.79 | 3 | cumple |
| Agenda: borde de tarjeta con tiempo sobre blanco (gráfico) | #5C8A00 | #FFFFFF | 4.13 | 3 | cumple |
| Agenda: barra RIMPE, relleno marino sobre fondo suave (gráfico) | #003B87 | #E7EEF9 | 9.11 | 3 | cumple |
| Agenda: barra RIMPE, relleno cálido sobre fondo cálido (empresa) | #8A3700 | #FCEBD6 | 6.85 | 3 | cumple |
| Agenda: etiquetas de avisos (meses) tinta secundaria sobre blanco | #3A4E74 | #FFFFFF | 8.33 | 4.5 | cumple |
| Agenda: etiquetas cálidas sobre blanco (empresa) | #5E4128 | #FFFFFF | 9.28 | 4.5 | cumple |
| Ruta: enlace «Ver mis fechas» sobre blanco | #003B87 | #FFFFFF | 10.63 | 4.5 | cumple |
| Ruta: enlace «Ver mis fechas» cálido sobre blanco (empresa) | #8A3700 | #FFFFFF | 7.99 | 4.5 | cumple |
| Adivina: texto blanco sobre marino oscuro | #FFFFFF | #00296B | 13.73 | 4.5 | cumple |
| Adivina: texto blanco sobre cabecera cálida clara | #FFFFFF | #B34600 | 5.54 | 4.5 | cumple |
| dependencia 0: texto de nivel sobre blanco | #0E759D | #FFFFFF | 5.19 | 4.5 | cumple |
| dependencia 0: texto de nivel sobre su fondo | #0E759D | #E3F3FA | 4.56 | 4.5 | cumple |
| dependencia 0: tinta sobre fondo del nivel | #0A1F44 | #E3F3FA | 14.29 | 4.5 | cumple |
| dependencia 0: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 0: número de la insignia sobre el acento (texto grande) | #0A1F44 | #139ED4 | 5.32 | 3 | cumple |
| dependencia 0: borde sobre blanco | #1295C7 | #FFFFFF | 3.41 | 3 | cumple |
| dependencia 0: borde sobre fondo del nivel | #1295C7 | #E3F3FA | 3.00 | 3 | cumple |
| dependencia 1: texto de nivel sobre blanco | #0D73A1 | #FFFFFF | 5.27 | 4.5 | cumple |
| dependencia 1: texto de nivel sobre su fondo | #0D73A1 | #E2F2F9 | 4.59 | 4.5 | cumple |
| dependencia 1: tinta sobre fondo del nivel | #0A1F44 | #E2F2F9 | 14.16 | 4.5 | cumple |
| dependencia 1: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 1: número de la insignia sobre el acento (texto grande) | #0A1F44 | #1090C9 | 4.53 | 3 | cumple |
| dependencia 1: borde sobre blanco | #1090C9 | #FFFFFF | 3.59 | 3 | cumple |
| dependencia 1: borde sobre fondo del nivel | #1090C9 | #E2F2F9 | 3.13 | 3 | cumple |
| dependencia 2: texto de nivel sobre blanco | #0C72A7 | #FFFFFF | 5.28 | 4.5 | cumple |
| dependencia 2: texto de nivel sobre su fondo | #0C72A7 | #E2F0F7 | 4.53 | 4.5 | cumple |
| dependencia 2: tinta sobre fondo del nivel | #0A1F44 | #E2F0F7 | 13.96 | 4.5 | cumple |
| dependencia 2: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 2: número de la insignia sobre el acento (texto grande) | #FFFFFF | #0E82BE | 4.24 | 3 | cumple |
| dependencia 2: borde sobre blanco | #0E82BE | #FFFFFF | 4.24 | 3 | cumple |
| dependencia 2: borde sobre fondo del nivel | #0E82BE | #E2F0F7 | 3.64 | 3 | cumple |
| dependencia 3: texto de nivel sobre blanco | #0B6FAC | #FFFFFF | 5.41 | 4.5 | cumple |
| dependencia 3: texto de nivel sobre su fondo | #0B6FAC | #E2EEF6 | 4.58 | 4.5 | cumple |
| dependencia 3: tinta sobre fondo del nivel | #0A1F44 | #E2EEF6 | 13.77 | 4.5 | cumple |
| dependencia 3: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 3: número de la insignia sobre el acento (texto grande) | #FFFFFF | #0B74B3 | 5.04 | 3 | cumple |
| dependencia 3: borde sobre blanco | #0B74B3 | #FFFFFF | 5.04 | 3 | cumple |
| dependencia 3: borde sobre fondo del nivel | #0B74B3 | #E2EEF6 | 4.27 | 3 | cumple |
| dependencia 4: texto de nivel sobre blanco | #0865A8 | #FFFFFF | 6.11 | 4.5 | cumple |
| dependencia 4: texto de nivel sobre su fondo | #0865A8 | #E1EDF5 | 5.13 | 4.5 | cumple |
| dependencia 4: tinta sobre fondo del nivel | #0A1F44 | #E1EDF5 | 13.64 | 4.5 | cumple |
| dependencia 4: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 4: número de la insignia sobre el acento (texto grande) | #FFFFFF | #0865A8 | 6.11 | 3 | cumple |
| dependencia 4: borde sobre blanco | #0865A8 | #FFFFFF | 6.11 | 3 | cumple |
| dependencia 4: borde sobre fondo del nivel | #0865A8 | #E1EDF5 | 5.13 | 3 | cumple |
| dependencia 5: texto de nivel sobre blanco | #05579D | #FFFFFF | 7.35 | 4.5 | cumple |
| dependencia 5: texto de nivel sobre su fondo | #05579D | #E1EBF3 | 6.08 | 4.5 | cumple |
| dependencia 5: tinta sobre fondo del nivel | #0A1F44 | #E1EBF3 | 13.45 | 4.5 | cumple |
| dependencia 5: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 5: número de la insignia sobre el acento (texto grande) | #FFFFFF | #05579D | 7.35 | 3 | cumple |
| dependencia 5: borde sobre blanco | #05579D | #FFFFFF | 7.35 | 3 | cumple |
| dependencia 5: borde sobre fondo del nivel | #05579D | #E1EBF3 | 6.08 | 3 | cumple |
| dependencia 6: texto de nivel sobre blanco | #034992 | #FFFFFF | 8.85 | 4.5 | cumple |
| dependencia 6: texto de nivel sobre su fondo | #034992 | #E1E9F2 | 7.23 | 4.5 | cumple |
| dependencia 6: tinta sobre fondo del nivel | #0A1F44 | #E1E9F2 | 13.26 | 4.5 | cumple |
| dependencia 6: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 6: número de la insignia sobre el acento (texto grande) | #FFFFFF | #034992 | 8.85 | 3 | cumple |
| dependencia 6: borde sobre blanco | #034992 | #FFFFFF | 8.85 | 3 | cumple |
| dependencia 6: borde sobre fondo del nivel | #034992 | #E1E9F2 | 7.23 | 3 | cumple |
| dependencia 7: texto de nivel sobre blanco | #003B87 | #FFFFFF | 10.63 | 4.5 | cumple |
| dependencia 7: texto de nivel sobre su fondo | #003B87 | #E0E7F1 | 8.54 | 4.5 | cumple |
| dependencia 7: tinta sobre fondo del nivel | #0A1F44 | #E0E7F1 | 13.05 | 4.5 | cumple |
| dependencia 7: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| dependencia 7: número de la insignia sobre el acento (texto grande) | #FFFFFF | #003B87 | 10.63 | 3 | cumple |
| dependencia 7: borde sobre blanco | #003B87 | #FFFFFF | 10.63 | 3 | cumple |
| dependencia 7: borde sobre fondo del nivel | #003B87 | #E0E7F1 | 8.54 | 3 | cumple |
| empresa 0: texto de nivel sobre blanco | #936A1C | #FFFFFF | 4.86 | 4.5 | cumple |
| empresa 0: texto de nivel sobre su fondo | #936A1C | #FFF6E6 | 4.53 | 4.5 | cumple |
| empresa 0: tinta sobre fondo del nivel | #0A1F44 | #FFF6E6 | 15.15 | 4.5 | cumple |
| empresa 0: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 0: número de la insignia sobre el acento (texto grande) | #0A1F44 | #FDB731 | 9.28 | 3 | cumple |
| empresa 0: borde sobre blanco | #B98624 | #FFFFFF | 3.23 | 3 | cumple |
| empresa 0: borde sobre fondo del nivel | #B98624 | #FFF6E6 | 3.01 | 3 | cumple |
| empresa 1: texto de nivel sobre blanco | #95661A | #FFFFFF | 5.01 | 4.5 | cumple |
| empresa 1: texto de nivel sobre su fondo | #95661A | #FEF5E5 | 4.63 | 4.5 | cumple |
| empresa 1: tinta sobre fondo del nivel | #0A1F44 | #FEF5E5 | 15.02 | 4.5 | cumple |
| empresa 1: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 1: número de la insignia sobre el acento (texto grande) | #0A1F44 | #F5A82A | 8.14 | 3 | cumple |
| empresa 1: borde sobre blanco | #BD8120 | #FFFFFF | 3.32 | 3 | cumple |
| empresa 1: borde sobre fondo del nivel | #BD8120 | #FEF5E5 | 3.07 | 3 | cumple |
| empresa 2: texto de nivel sobre blanco | #996317 | #FFFFFF | 5.06 | 4.5 | cumple |
| empresa 2: texto de nivel sobre su fondo | #996317 | #FDF3E5 | 4.61 | 4.5 | cumple |
| empresa 2: tinta sobre fondo del nivel | #0A1F44 | #FDF3E5 | 14.80 | 4.5 | cumple |
| empresa 2: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 2: número de la insignia sobre el acento (texto grande) | #0A1F44 | #EC9923 | 7.08 | 3 | cumple |
| empresa 2: borde sobre blanco | #C27D1D | #FFFFFF | 3.36 | 3 | cumple |
| empresa 2: borde sobre fondo del nivel | #C27D1D | #FDF3E5 | 3.06 | 3 | cumple |
| empresa 3: texto de nivel sobre blanco | #9D5F13 | #FFFFFF | 5.15 | 4.5 | cumple |
| empresa 3: texto de nivel sobre su fondo | #9D5F13 | #FCF1E4 | 4.62 | 4.5 | cumple |
| empresa 3: tinta sobre fondo del nivel | #0A1F44 | #FCF1E4 | 14.58 | 4.5 | cumple |
| empresa 3: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 3: número de la insignia sobre el acento (texto grande) | #0A1F44 | #E48A1C | 6.15 | 3 | cumple |
| empresa 3: borde sobre blanco | #C97919 | #FFFFFF | 3.37 | 3 | cumple |
| empresa 3: borde sobre fondo del nivel | #C97919 | #FCF1E4 | 3.02 | 3 | cumple |
| empresa 4: texto de nivel sobre blanco | #A45C10 | #FFFFFF | 5.10 | 4.5 | cumple |
| empresa 4: texto de nivel sobre su fondo | #A45C10 | #FBEFE3 | 4.51 | 4.5 | cumple |
| empresa 4: tinta sobre fondo del nivel | #0A1F44 | #FBEFE3 | 14.36 | 4.5 | cumple |
| empresa 4: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 4: número de la insignia sobre el acento (texto grande) | #0A1F44 | #DB7B15 | 5.30 | 3 | cumple |
| empresa 4: borde sobre blanco | #CE7414 | #FFFFFF | 3.42 | 3 | cumple |
| empresa 4: borde sobre fondo del nivel | #CE7414 | #FBEFE3 | 3.03 | 3 | cumple |
| empresa 5: texto de nivel sobre blanco | #A9560B | #FFFFFF | 5.22 | 4.5 | cumple |
| empresa 5: texto de nivel sobre su fondo | #A9560B | #FAEDE2 | 4.54 | 4.5 | cumple |
| empresa 5: tinta sobre fondo del nivel | #0A1F44 | #FAEDE2 | 14.14 | 4.5 | cumple |
| empresa 5: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 5: número de la insignia sobre el acento (texto grande) | #0A1F44 | #D36C0E | 4.58 | 3 | cumple |
| empresa 5: borde sobre blanco | #D36C0E | #FFFFFF | 3.55 | 3 | cumple |
| empresa 5: borde sobre fondo del nivel | #D36C0E | #FAEDE2 | 3.09 | 3 | cumple |
| empresa 6: texto de nivel sobre blanco | #AE5006 | #FFFFFF | 5.32 | 4.5 | cumple |
| empresa 6: texto de nivel sobre su fondo | #AE5006 | #F9ECE1 | 4.59 | 4.5 | cumple |
| empresa 6: tinta sobre fondo del nivel | #0A1F44 | #F9ECE1 | 14.02 | 4.5 | cumple |
| empresa 6: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 6: número de la insignia sobre el acento (texto grande) | #FFFFFF | #CA5D07 | 4.13 | 3 | cumple |
| empresa 6: borde sobre blanco | #CA5D07 | #FFFFFF | 4.13 | 3 | cumple |
| empresa 6: borde sobre fondo del nivel | #CA5D07 | #F9ECE1 | 3.57 | 3 | cumple |
| empresa 7: texto de nivel sobre blanco | #B64900 | #FFFFFF | 5.33 | 4.5 | cumple |
| empresa 7: texto de nivel sobre su fondo | #B64900 | #F8EAE0 | 4.52 | 4.5 | cumple |
| empresa 7: tinta sobre fondo del nivel | #0A1F44 | #F8EAE0 | 13.80 | 4.5 | cumple |
| empresa 7: tinta sobre blanco | #0A1F44 | #FFFFFF | 16.25 | 4.5 | cumple |
| empresa 7: número de la insignia sobre el acento (texto grande) | #FFFFFF | #C24E00 | 4.79 | 3 | cumple |
| empresa 7: borde sobre blanco | #C24E00 | #FFFFFF | 4.79 | 3 | cumple |
| empresa 7: borde sobre fondo del nivel | #C24E00 | #F8EAE0 | 4.07 | 3 | cumple |
