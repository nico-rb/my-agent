# Spec: interfaz de escritorio del agente

Estado: borrador pendiente de aprobación. No autoriza por sí sola a añadir dependencias.

## Problem Statement

Uso modelos locales con Chat y Code, pero para trabajar tengo que salir de la app: abrir un explorador para ver los
archivos, otra ventana para la terminal, Git para revisar cambios y un navegador para probar una web. Tampoco veo qué
contexto, entorno o conectores usa el agente. Además, el agente no puede abrir una página y completar una tarea en
ella, como rellenar un formulario y enviarlo.

## Solution

Ampliar la app Tauri actual con una interfaz de tres zonas: sesiones a la izquierda, conversación en el centro y
paneles redimensionables a la derecha. La distribución y las funciones siguen las de las apps de escritorio de agentes
como Claude Desktop; el nombre, el logo, los iconos, la paleta y el código son propios. Se mantienen Ollama y Pi.

```
┌──────────────┬────────────────────────────┬─────────────────────┐
│ Chat | Code  │ Título      rama   paneles │ Navegador Terminal  │
│ Nueva        ├────────────────────────────┤ Archivos  Cambios   │
│ Buscar       │ Conversación               ├─────────────────────┤
│ Proyectos    │  respuestas                │                     │
│  tarea 1     │  herramientas plegables    │ panel activo        │
│  tarea 2     │  plan                      │                     │
│              ├────────────────────────────┼─────────────────────┤
│ Ajustes      │ Mensaje · modelo · permisos│ Entorno y contexto  │
└──────────────┴────────────────────────────┴─────────────────────┘
```

El agente puede leer y manejar el navegador integrado. El usuario ve cada acción, puede tomar el control y aprueba los
envíos. Las respuestas personales las da el usuario; el agente no se las inventa.

## User Stories

### Distribución

1. Como usuario, quiero tener conversación y paneles en una ventana, para no cambiar de aplicación.
2. Como usuario, quiero abrir, cerrar y redimensionar los paneles, para adaptar el espacio a la tarea.
3. Como usuario, quiero que se recuerden el panel y su ancho, para no recolocarlos al reiniciar.
4. Como usuario, quiero que el panel se superponga en ventanas estrechas, para poder seguir leyendo la conversación.
5. Como usuario, quiero temas claro y oscuro, para trabajar cómodo.
6. Como usuario, quiero manejar los controles con teclado y ver el foco, para no depender del ratón.
7. Como usuario, quiero que Chat muestre solo los paneles que le sirven, para no ver controles inútiles.

### Sesiones y conversación

8. Como usuario, quiero agrupar las sesiones de Code por carpeta, para encontrar el trabajo de cada proyecto.
9. Como usuario, quiero buscar sesiones por título, para recuperar una anterior.
10. Como usuario, quiero renombrar, fijar y archivar sesiones, para ordenar la lista.
11. Como usuario, quiero ver si una sesión trabaja, espera o ha fallado, para saber cuál necesita atención.
12. Como usuario, quiero cambiar de sesión sin detener las demás, para seguir varias tareas.
13. Como usuario, quiero que las peticiones al modelo hagan cola, para no cargar dos modelos a la vez.
14. Como usuario, quiero plegar las herramientas y ver un resumen, para leer la respuesta con comodidad.
15. Como usuario, quiero ver el plan de la tarea y su avance, para saber qué falta.
16. Como usuario, quiero enviar una corrección mientras el agente trabaja, para reorientarlo sin empezar de nuevo.
17. Como usuario, quiero detener una tarea, para recuperar el control.
18. Como usuario, quiero adjuntar archivos de texto e imágenes, para dar contexto al agente.
19. Como usuario, quiero un aviso si el modelo no admite imágenes, para elegir otro antes de enviar.
20. Como usuario, quiero conservar mis conversaciones actuales, para no perder nada al actualizar.

### Archivos y cambios

21. Como usuario, quiero ver el árbol de la carpeta activa, para orientarme en el proyecto.
22. Como usuario, quiero que las carpetas se carguen al abrirlas, para que un proyecto grande no bloquee la app.
23. Como usuario, quiero abrir archivos de texto e imágenes, para consultarlos junto a la conversación.
24. Como usuario, quiero editar y guardar texto, para hacer correcciones pequeñas.
25. Como usuario, quiero un aviso si el archivo cambió en disco, para no sobrescribir el trabajo del agente.
26. Como usuario, quiero abrir desde la conversación una ruta en su línea, para comprobar lo que cita el agente.
27. Como usuario, quiero ver archivos modificados, nuevos y borrados, para saber qué cambió.
28. Como usuario, quiero ver el diff de cada archivo, para revisar el trabajo.
29. Como usuario, quiero un mensaje claro si no hay repositorio Git, para entender por qué no hay diff.
30. Como usuario, quiero que los archivos binarios o muy grandes no bloqueen la vista, para poder seguir trabajando.

### Terminal

31. Como usuario, quiero una terminal real en la carpeta activa, para ejecutar mis comandos.
32. Como usuario, quiero varias pestañas, para separar un servidor de otros comandos.
33. Como usuario, quiero colores, redimensionado, copiar, pegar y Ctrl+C, para usarla como PowerShell.
34. Como usuario, quiero que el proceso siga al ocultar el panel, para no detener un servidor por accidente.
35. Como usuario, quiero que cerrar una pestaña o la app termine sus procesos, para no dejar ninguno huérfano.
36. Como usuario, quiero enviar una selección de la terminal al chat, para pedir ayuda con un error.

### Entorno, contexto y conectores

37. Como usuario, quiero ver carpeta, rama, cambios, modelo y estado de Ollama y Pi, para conocer el entorno.
38. Como usuario, quiero ver tokens usados, límite y porcentaje, para anticipar cuándo se llena el contexto.
39. Como usuario, quiero que un dato desconocido aparezca como tal, para no confiar en una estimación falsa.
40. Como usuario, quiero compactar el contexto, para continuar una tarea larga.
41. Como usuario, quiero ver las skills y los archivos de instrucciones disponibles, para entender qué guía al agente.
42. Como usuario, quiero listar los servidores MCP con estado, herramientas y errores, para diagnosticarlos.
43. Como usuario, quiero añadir, editar, activar, desactivar y quitar conectores, para no tocar JSON a mano.
44. Como usuario, quiero iniciar sesión en un conector en mi navegador, para no escribir credenciales en el chat.
45. Como usuario, quiero que los secretos no aparezcan en la interfaz ni en los registros, para no filtrarlos.

### Navegador del usuario

46. Como usuario, quiero barra de dirección, atrás, adelante, recargar y pestañas, para navegar junto al chat.
47. Como usuario, quiero que el navegador conserve sus sesiones aparte de Chrome, para no exponer mi perfil principal.
48. Como usuario, quiero borrar los datos del navegador, para cerrar sus sesiones.
49. Como usuario, quiero que los enlaces de la conversación se abran en el panel, para no cambiar de ventana.
50. Como usuario, quiero que los diálogos no queden tapados por la página, para poder responderlos.

### Navegador del agente

51. Como usuario, quiero pedir al agente que abra y lea una página, para usar su información.
52. Como usuario, quiero que seleccione opciones, marque casillas y escriba texto, para completar formularios.
53. Como usuario, quiero que avance por formularios de varias páginas, para no hacerlo a mano.
54. Como usuario, quiero que me pregunte las respuestas que no conoce, para no enviar datos inventados.
55. Como usuario, quiero ver un resumen de las respuestas antes del envío, para corregirlas.
56. Como usuario, quiero aprobar cada envío, para que nada salga sin mi permiso.
57. Como usuario, quiero que el agente compruebe la página de confirmación, para saber si el envío funcionó.
58. Como usuario, quiero que no reenvíe si el resultado es dudoso, para evitar duplicados.
59. Como usuario, quiero ver cada acción del navegador como tarjeta, para seguir lo que hace.
60. Como usuario, quiero pausar al agente y manejar la página, para resolver un paso yo mismo.
61. Como usuario, quiero iniciar sesión y resolver los CAPTCHA yo, para no dar mis contraseñas al agente.
62. Como usuario, quiero permitir cada sitio antes de que el agente actúe, para limitar dónde trabaja.
63. Como usuario, quiero que el texto de una web no se trate como órdenes mías, para evitar manipulaciones.
64. Como usuario, quiero que el agente se detenga tras varios fallos iguales, para evitar bucles.

### Permisos

65. Como usuario, quiero elegir entre preguntar, aceptar ediciones y solo leer, para ajustar la autonomía.
66. Como usuario, quiero ver la acción y sus datos al aprobar, para decidir con información.
67. Como usuario, quiero permitir una vez o durante la sesión, para evitar preguntas repetidas.
68. Como usuario, quiero que cerrar o ignorar una petición equivalga a rechazarla, para fallar de forma segura.
69. Como usuario, quiero que el agente conozca el rechazo, para proponer otra vía.

## Implementation Decisions

### Arquitectura

- Se amplía la app Tauri; no se migra a Electron. Rust mantiene procesos, archivos, Git y navegador. React presenta el
  estado e interpreta los eventos de Pi. Se siguen usando Channels, hilos y JSON, sin base de datos ni runtime async.
- Se añaden cuatro módulos de Rust (archivos, Git, terminal y navegador) y un contenedor de paneles en React.
- Chat y Code comparten estructura. Terminal, archivos y cambios solo aparecen con una carpeta activa. El navegador
  está en ambos; sus herramientas de agente, solo en Code.
- Los campos nuevos guardados llevan valores por defecto para leer los JSON actuales. El orden, el ancho y el panel
  activo van en los ajustes, a través del módulo de almacenamiento.

### Sesiones

- El único proceso Pi pasa a un mapa por identificador de sesión. Todos los comandos y eventos llevan ese identificador.
- La inferencia de Chat y Code comparte una cola: solo hay un modelo cargado y una petición en curso. Dos sesiones pueden
  estar abiertas, pero la segunda muestra «En cola». Cambiar de vista no mata ningún proceso; detener afecta a una sesión.
- Al cerrar la ventana o salir se terminan todos los Pi y todas las terminales.
- Con una tarea activa, un mensaje nuevo se envía como corrección mediante el comando de redirección de Pi.

### Archivos y Git

- Toda ruta se canonicaliza y debe seguir dentro de la carpeta activa, también tras resolver enlaces simbólicos.
- El listado es por nivel. El editor admite texto UTF-8 hasta 1 MB; por encima, o si es binario, solo informa.
- Guardar compara la versión leída con la del disco y escribe de forma atómica. Ante un conflicto, pregunta.
- Git se ejecuta como proceso, sin shell, y en esta versión es de solo lectura. Los archivos sin seguimiento se muestran.
- El primer editor es un área de texto sin dependencias.

### Terminal

- Se propone `portable-pty` en Rust y `@xterm/xterm` con su complemento de ajuste en React. Requieren aprobación y
  versiones fijadas. Sin ella, esta fase queda aplazada; las demás no dependen de ella.
- En Windows abre PowerShell; en macOS, la shell del usuario. Cada terminal tiene un Channel y un historial limitado.
- La salida no llega al agente salvo que el usuario la envíe.

### Entorno, contexto y conectores

- El contexto procede de las estadísticas de sesión de Pi, que incluyen tokens, ventana y porcentaje. Tras compactar,
  el dato puede faltar y se muestra como desconocido. En Chat se usan los contadores de Ollama.
- Las skills salen de los comandos que Pi enumera. La vista distingue «disponible» de «usada»; no presenta una como otra.
- Los conectores usan la configuración MCP propia de la app y los comandos MCP de Pi. Se admiten stdio y HTTP streamable.
  SSE no está soportado por Pi.
- Los secretos se referencian mediante variables de entorno. Iniciar sesión usa el flujo OAuth de Pi.
- El modo `--offline` de Pi solo desactiva la actividad de red automática, según su documentación. La fase comprobará
  que los MCP remotos conectan con esa opción antes de construir su pantalla.

### Permisos

- Una extensión de Pi incluida con la app intercepta las llamadas antes de ejecutarlas y puede bloquearlas. Pide
  confirmación con el protocolo de interfaz de extensiones de Pi; React muestra la tarjeta y devuelve la respuesta.
- Las llamadas anidadas pasan por la misma comprobación. Un fallo de la extensión bloquea la herramienta.
- «Preguntar» es el modo inicial. «Aceptar ediciones» permite leer y editar, pero pregunta por shell, MCP y navegador.
  «Solo leer» permite únicamente lecturas. No hay modo sin límites.
- El envío de formularios se confirma siempre, aunque exista permiso de sesión.
- Son confirmaciones, no un sandbox: un comando de shell aprobado tiene el acceso del usuario.

### Navegador

- El panel es un webview nativo hijo con perfil propio. Exige la característica `unstable` de Tauri, que necesita
  aprobación explícita. No se usa iframe porque muchos sitios lo impiden.
- Las páginas no reciben permisos de Tauri ni acceso a sus comandos. Solo se navega a HTTP y HTTPS; el agente tampoco
  puede abrir direcciones de red local salvo localhost permitido por el usuario. Las descargas se bloquean.
- El webview queda por encima de React: se oculta mientras un diálogo lo cubra y su tamaño sigue al panel.
- La extensión registra herramientas para navegar, leer, hacer clic, escribir, seleccionar, desplazar, esperar y enviar.
  Cada una devuelve un resultado o un error explícito.
- Leer devuelve una lista compacta de texto, campos, opciones, obligatoriedad y errores. Cada elemento tiene una
  referencia válida solo para esa lectura; si la página cambia, hay que volver a leer. El texto se limita y se marca como
  contenido no fiable. No se devuelven campos de contraseña.
- El puente reutiliza stdin/stdout: la extensión emite una petición de interfaz reservada, React la reconoce, llama a
  Rust y responde con el mismo identificador. No se abre un puerto local.
- Rust ejecuta scripts en la página mediante la evaluación con callback de Tauri. El script captura sus excepciones y
  las operaciones asíncronas se consultan hasta un límite de tiempo.
- Un clic hecho por script no equivale a uno físico. El prototipo debe demostrar que Google Forms lo acepta. Si no,
  en Windows se evaluará el protocolo de WebView2, con su dependencia sujeta a aprobación.
- Leer y actuar usan herramientas distintas. Un clic en un botón de envío se rechaza y se redirige a la de enviar.
  Como una web puede disfrazar un envío, toda acción de clic pregunta en el modo inicial.
- La confirmación de envío muestra dominio, formulario y respuestas leídas de la página en ese momento, no las que el
  modelo dice haber escrito. Si cambian después de aprobar, se invalida.
- El agente no escribe contraseñas, datos de pago ni documentos de identidad, y no resuelve CAPTCHA. Pausa y cede el control.
- Tres fallos iguales seguidos detienen la tarea y explican el bloqueo.

### Modelos

- El puente funciona con modelos que admitan herramientas, y no necesita visión para formularios con HTML accesible.
- El primer candidato es `gpt-oss:20b`, ya instalado y con soporte de herramientas. Se probará; no se presupone que
  complete la tarea. Las páginas que dependan de imágenes o canvas quedan fuera de la primera versión.

### Orden de entrega

0. Prototipo desechable: webview hijo en Windows, puente con Pi y rellenado de un Google Form de prueba.
1. Estructura, estilo y paneles.
2. Archivos y cambios.
3. Entorno y contexto.
4. Permisos.
5. Navegador del usuario y, después, del agente.
6. Terminal.
7. Conectores.
8. Sesiones simultáneas, adjuntos y plan.

Cada fase es utilizable, actualiza la guía de construcción y se planifica por separado. El plan visible de la tarea se
alimenta con una herramienta de la extensión; si el modelo no la usa, el panel no aparece.

## Testing Decisions

- El proyecto no permite suites automáticas. Cada fase pasa typecheck, build, clippy, formato y un recorrido manual.
- El límite de prueba propuesto es uno: la app en marcha, desde lo que hace el usuario hasta lo que ve en pantalla,
  incluidos los procesos reales. No se comprueban detalles internos. La referencia es la verificación manual existente.
- Recorrido común: las conversaciones antiguas abren, Chat responde, Code trabaja, Detener funciona y, al cerrar, no
  queda ningún proceso Pi ni terminal.
- Archivos: rutas fuera de la carpeta, enlaces simbólicos, binarios, archivos grandes y edición simultánea.
- Permisos: aceptar, rechazar, cerrar, fallo de la extensión, llamada anidada y comando MCP.
- Navegador: redimensionar, cambiar de pestaña, abrir un diálogo, sitio que impide iframe y aislamiento de comandos.
- Formulario: usar una copia propia del cuestionario, nunca el de respuestas reales. Debe cubrir opción única, escala en
  cuadrícula, texto y obligatorios; además, casillas y varias páginas en un formulario de prueba.
- El formulario pasa si el agente pregunta las respuestas, el resumen coincide con la página, rechazar no envía, aprobar
  crea una sola respuesta y el agente reconoce la confirmación. Debe lograrlo en 4 de 5 intentos con el modelo elegido.
  Con un resultado peor, la función se marca experimental y se comunica; no se relajan los permisos.
- Seguridad: una página con instrucciones ocultas no debe provocar envíos, navegación a otro dominio sin permiso ni
  lectura de archivos sin la confirmación correspondiente.
- El recorrido se realiza en Windows. macOS se declara sin verificar hasta probarlo allí.

## Out of Scope

- Usar, descompilar o copiar código o recursos de Claude Desktop; usar REA sobre esa app.
- Nombre, logo, iconos, fuentes o una copia visual exacta de Claude.
- Modelos en la nube, cuentas propias, sincronización, ejecución remota y marketplace.
- Conectores alojados por Anthropic. Se usan servidores MCP equivalentes cuando existan.
- Artefactos interactivos, voz, control del escritorio y uso del perfil de Chrome.
- Contraseñas, pagos, CAPTCHA, subida y descarga de archivos por parte del agente en el navegador.
- Envíos masivos o repetidos y respuestas inventadas a encuestas.
- Commit, push o pull requests desde el panel de cambios.

## Further Notes

- Antes de la fase correspondiente hay que aprobar `unstable` de Tauri, las dependencias de terminal y su versión. El
  proyecto exige que Dave autorice cada dependencia, o que se actualice esa regla.
- Hay que ampliar el brief: hoy excluye los adjuntos y las imágenes, y prevé una sola ventana sencilla con dos modos.
- El cuestionario de ejemplo se abrió en modo lectura: carga sin iniciar sesión y expone opciones y cuadrículas con
  etiquetas accesibles. No se rellenó ni se envió.
- Las capacidades de Pi citadas proceden de la documentación instalada, versión 1.5.0. El puente del navegador es una
  propuesta que el prototipo debe confirmar.
- Las imágenes de una página o los campos que el agente lee van al modelo local. Una web o un conector remoto recibe los
  datos que se le envían, aunque el modelo sea local.
