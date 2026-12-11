// In-app changelog. Each release lists its user-facing changes (bilingual).
// Newest first. The "What's new" modal shows entries the user hasn't seen yet
// (auto on update, toggleable) and Settings can open the full list on demand.
import { getLocale } from "../i18n/store";
import { emitPrefChange } from "./prefsBus";

export interface ChangelogEntry {
  version: string;
  date: string; // YYYY-MM-DD
  es: string[];
  en: string[];
}

export const changelog: ChangelogEntry[] = [
  {
    version: "2.53.2",
    date: "2026-12-11",
    es: [
      "En tu tarjeta, «Compras a meses (MSI)» ahora muestra solo las compras activas: en cuanto pasa la fecha límite de pago de la última mensualidad, la compra deja de aparecer ahí, y ya no hay sección de «Compras terminadas». Sus mensualidades siguen registradas en tus transacciones y tu deuda no cambia. En la web y en la app de Android.",
    ],
    en: [
      "On your card, \"Installment purchases (MSI)\" now shows only active purchases: once the payment due date of the last installment passes, the purchase no longer appears there, and there's no \"Finished purchases\" section anymore. Its installments stay recorded in your transactions and your debt doesn't change. On the web and in the Android app.",
    ],
  },
  {
    version: "2.53.1",
    date: "2026-12-11",
    es: [
      "Las compras a meses sin intereses que ya terminaste de pagar dejan de ocupar la lista de tu tarjeta: en cuanto pasa la fecha límite de pago de su última mensualidad, salen solas de «Compras a meses (MSI)» y quedan en «Compras terminadas», una sección plegada debajo, por si quieres revisarlas o borrar alguna mal capturada. No se borra nada: tu deuda, tu saldo y el historial de las mensualidades siguen igual. En la web y en la app de Android.",
    ],
    en: [
      "Interest-free installment purchases you've finished paying no longer clutter your card's list: once the payment due date of their last installment passes, they leave \"Installment purchases (MSI)\" on their own and move to \"Finished purchases\", a collapsed section below, in case you want to review them or delete one entered by mistake. Nothing is deleted: your debt, your balance and the installments' history stay the same. On the web and in the Android app.",
    ],
  },
  {
    version: "2.53.0",
    date: "2026-11-09",
    es: [
      "En el detalle de cada inversión, tus aportaciones, retiros y el rendimiento de cada día ahora están en una sola tabla, «Movimientos y rendimientos». Puedes filtrarla por periodo (por ejemplo, septiembre de 2026) y mostrar u ocultar los rendimientos, igual que en Transacciones; arriba aparece el total generado, lo aportado y lo retirado en ese periodo, y abajo cada movimiento y cada rendimiento. En la web y en la app de Android.",
    ],
    en: [
      "In each investment's detail, your contributions, withdrawals and each day's yield are now in a single table, \"Movements and yield\". You can filter it by period (for example, September 2026) and show or hide the yield, just like in Transactions; the top shows the total earned, contributed and withdrawn in that period, and below it every movement and every yield. On the web and in the Android app.",
    ],
  },
  {
    version: "2.52.0",
    date: "2026-11-09",
    es: [
      "Nuevo interruptor «Rendimientos» en los filtros de Transacciones: apágalo para que la lista no se llene de los rendimientos diarios de tus inversiones ni de los intereses automáticos de tus cuentas con rendimiento. Solo cambia lo que ves —no se borra nada y tus ingresos del mes siguen igual— y la elección se recuerda en tu dispositivo. En la web y en la app de Android.",
    ],
    en: [
      "New \"Yield\" switch in the Transactions filters: turn it off so the list doesn't fill up with your investments' daily yield or the automatic interest of your yield-bearing accounts. It only changes what you see —nothing is deleted and your monthly income stays the same— and your choice is remembered on your device. On the web and in the Android app.",
    ],
  },
  {
    version: "2.51.0",
    date: "2026-11-09",
    es: [
      "Tus inversiones ahora muestran lo que generan cada día: en el detalle de cada una (CETES, BONDDIA, tasa fija, cajita, manual o cripto) aparece «Rendimiento diario» con lo ganado por mes y por día. Ese rendimiento cuenta como ingreso del mes en Inicio y en Análisis —dentro de «Intereses»— aunque no retires el dinero, y aparece en Transacciones como «Rendimiento» (solo lectura). No cambia el saldo de tus carteras. En cripto se registra desde hoy, porque su precio sólo se conoce día a día. En la web y en la app de Android.",
    ],
    en: [
      "Your investments now show what they earn every day: each one's detail (CETES, BONDDIA, fixed rate, cajita, manual or crypto) has a \"Daily yield\" section with what it earned per month and per day. That yield counts as income for the month on Home and in Analytics —under \"Interest\"— even if you don't withdraw it, and it shows in Transactions as \"Yield\" (read-only). Your wallet balances don't change. For crypto it's recorded from today on, since its price is only known day by day. On the web and in the Android app.",
    ],
  },
  {
    version: "2.50.0",
    date: "2026-11-09",
    es: [
      "En Transacciones ya puedes filtrar por varias carteras a la vez: marca las que quieras en el filtro de carteras y la lista y el total muestran solo sus movimientos. Sin ninguna marcada se ven todas. En la web y en la app de Android.",
    ],
    en: [
      "Transactions can now be filtered by several wallets at once: tick the ones you want in the wallet filter and the list and the total show only their transactions. With none ticked you see them all. On the web and in the Android app.",
    ],
  },
  {
    version: "2.49.0",
    date: "2026-11-08",
    es: [
      "Al final de Transacciones ahora hay un botón «Mostrar más»: cada vez que lo tocas aparecen los 100 movimientos anteriores, hasta llegar al primero, así puedes revisar todo tu historial. Respeta los filtros que tengas puestos y, al cambiar de filtro, la lista vuelve a empezar desde los más recientes. En la web y en la app de Android.",
    ],
    en: [
      "Transactions now has a \"Show more\" button at the bottom: each tap brings in the previous 100 transactions, all the way back to the first one, so you can go through your whole history. It respects the filters you have on, and changing a filter starts the list again from the most recent. On the web and in the Android app.",
    ],
  },
  {
    version: "2.48.0",
    date: "2026-10-16",
    es: [
      "Ahora eliges a qué hora salta el cobro automático de una suscripción: al activar «Cobro automático» aparece «Hora del cobro» (hora de Ciudad de México). El gasto se registra a esa hora —a lo más unos minutos después— y queda con esa hora en tus movimientos; la lista muestra la hora junto al próximo cargo. Si la dejas vacía, se cobra al iniciar el día, como hasta ahora. En la web y en la app de Android.",
    ],
    en: [
      "You can now choose what time a subscription's automatic charge fires: turning on \"Automatic charge\" shows \"Charge time\" (Mexico City time). The expense is logged at that time —at most a few minutes later— and keeps that time in your transactions; the list shows the time next to the next charge. Leave it empty and it's charged at the start of the day, as before. On the web and in the Android app.",
    ],
  },
  {
    version: "2.47.0",
    date: "2026-10-14",
    es: [
      "Nuevo: reembolsos. Cuando te regresan dinero de un gasto, regístralo como «Reembolso» (o desde el gasto con «Registrar reembolso» al editarlo): suma a tu cartera, pero no cuenta como ingreso, sino que resta del gasto de su categoría en el mes en que llega. Así tus ingresos ya no se inflan y tus gastos y presupuestos muestran lo que de verdad gastaste. El gasto muestra cuánto se ha reembolsado. En la web y en la app de Android.",
    ],
    en: [
      "New: refunds. When you get money back for an expense, log it as a \"Refund\" (or from the expense itself with \"Register refund\" while editing it): it adds to your wallet but doesn't count as income; instead it reduces that category's spending in the month it arrives. Your income is no longer inflated, and your spending and budgets show what you really spent. The expense shows how much has been refunded. On the web and in the Android app.",
    ],
  },
  {
    version: "2.46.0",
    date: "2026-10-10",
    es: [
      "Las suscripciones ahora se pueden cobrar solas: activa «Cobro automático» al crear o editar una y el gasto se registra en su cartera en cada fecha de cargo, sin que tengas que presionar nada. Si lo dejas apagado, sigues registrando cada pago tú con el botón, como hasta ahora. En la web y en la app de Android.",
      "En la app de Android, borrar una suscripción ahora pide confirmación, igual que en la web.",
    ],
    en: [
      "Subscriptions can now charge themselves: turn on \"Automatic charge\" when creating or editing one and the expense is logged in its wallet on each charge date, without you pressing anything. Leave it off and you keep logging each payment yourself with the button, as before. On the web and in the Android app.",
      "In the Android app, deleting a subscription now asks for confirmation, just like on the web.",
    ],
  },
  {
    version: "2.45.2",
    date: "2026-09-28",
    es: [
      "En la app de Android, los formularios y ventanas emergentes ya no se ven transparentes: en celulares que apagan el efecto de desenfoque (por ahorro de batería o por accesibilidad) la pantalla de atrás se alcanzaba a leer a través de ellos. Ahora se ven sólidos, igual que en la web.",
    ],
    en: [
      "In the Android app, forms and pop-ups no longer look transparent: on phones that switch the blur effect off (battery saver or accessibility) the screen behind could be read through them. They now look solid, just like on the web.",
    ],
  },
  {
    version: "2.45.1",
    date: "2026-09-28",
    es: [
      "En la app de Android, las gráficas de «Ingresos y gastos» e «Ingresos vs gastos» (y las demás) ya muestran cifras redondas en su eje, como 3000 o 12000, en lugar de números larguísimos llenos de ceros.",
    ],
    en: [
      "In the Android app, the \"Income and expenses\" and \"Income vs expenses\" charts (and the rest) now show round numbers on their axis, like 3000 or 12000, instead of very long numbers full of zeros.",
    ],
  },
  {
    version: "2.45.0",
    date: "2026-09-28",
    es: [
      "Al ponerle un plan a una meta ahora eliges entre «Tengo una fecha» (te decimos cuánto apartar) y «Sé cuánto aporto»: pones cuánto aportas y cada cuándo, y la app te dice en qué fecha la completarías — en vivo mientras escribes, y en la tarjeta de la meta, que se recalcula con tu avance real. En la web y en la app de Android.",
      "En la app de Android, al editar una meta, presupuesto, transacción, inversión o suscripción de $1,000 o más, el monto ya aparece en su campo en lugar de verse vacío.",
    ],
    en: [
      "When you add a plan to a goal you now choose between \"I have a date\" (we tell you how much to set aside) and \"I know how much I put in\": enter how much and how often, and the app tells you the date you'd reach it — live as you type, and on the goal's card, which updates with your real progress. On the web and in the Android app.",
      "In the Android app, editing a goal, budget, transaction, investment or subscription of $1,000 or more now shows the amount in its field instead of an empty one.",
    ],
  },
  {
    version: "2.44.0",
    date: "2026-09-28",
    es: [
      "Al crear o editar una meta ahora eliges cómo se guarda el dinero: como apartado dentro de una cartera (igual que antes) o como toda la cartera. Una meta de «toda la cartera» avanza sola con el saldo de esa cartera — ideal para un fondo que ya vive en su propia cajita —, sin tener que aportarle a mano. En la web y en la app de Android.",
    ],
    en: [
      "When creating or editing a goal you now choose how its money is kept: as a pocket inside a wallet (as before) or as the whole wallet. A \"whole wallet\" goal grows by itself with that wallet's balance — great for a fund that already lives in its own savings box — with no manual contributions. On the web and in the Android app.",
    ],
  },
  {
    version: "2.43.1",
    date: "2026-09-27",
    es: [
      "La app de Android ya respeta el idioma en todas partes: con la app en español, los formularios, calendarios y avisos de Transacciones (y de cualquier otra pantalla) ya no salen en inglés.",
      "La app de Android ahora se ve y funciona igual que la web, pantalla por pantalla: la misma tipografía, los mismos espacios, las mismas gráficas, el selector de periodo como menú desplegable, y los mismos formularios para entrar, aportar a una inversión, comprar a meses o ver el detalle de una categoría.",
      "Sin conexión, la web y la app muestran la misma franja arriba de todo, y lo que capturas se guarda como pendiente y se envía solo en cuanto vuelve la señal. En la web, capturar sin conexión ya no deja el formulario atorado.",
    ],
    en: [
      "The Android app now honors your language everywhere: with the app in Spanish, the forms, calendars and notices in Transactions (and every other screen) no longer show up in English.",
      "The Android app now looks and works like the web, screen by screen: the same type, the same spacing, the same charts, the period picker as a dropdown, and the same forms to sign in, add to an investment, buy in installments or see a category's detail.",
      "When offline, the web and the app show the same strip across the top, and what you capture is saved as pending and sent by itself as soon as you're back online. On the web, capturing offline no longer leaves the form stuck.",
    ],
  },
  {
    version: "2.43.0",
    date: "2026-09-26",
    es: [
      "Tus preferencias ahora viven en tu cuenta: idioma, formato de hora, zona horaria, tema y el aviso de novedades se guardan contigo y se restauran solos al iniciar sesión en cualquier dispositivo — en la web, en el iPhone y en la app de Android, aunque la reinstales. Cambiarlas en uno las cambia en todos.",
      "En la app de Android, cada pantalla abre al instante con lo último que mostró, también después de cerrar la app o de actualizarla, y se pone al día sola en segundo plano; ya no hay que esperar a que carguen una por una.",
      "En la app de Android, la barra de «Actualizar» aparece sola en cuanto la versión nueva está lista para el teléfono, sin tener que cerrar y volver a abrir la app. Y en Ajustes → Acerca de hay un botón «Buscar actualizaciones» para revisar al momento.",
    ],
    en: [
      "Your preferences now live in your account: language, time format, time zone, theme and the what's-new notice travel with you and come back by themselves when you sign in on any device — on the web, on iPhone and in the Android app, even after reinstalling it. Change them on one and they change on all.",
      "In the Android app, every screen opens instantly with what it last showed, even after closing or updating the app, and catches up by itself in the background — no more waiting for them to load one by one.",
      "In the Android app, the \"Update\" bar shows up by itself as soon as the new version is ready for the phone, without closing and reopening the app. And Settings → About has a \"Check for updates\" button to check right away.",
    ],
  },
  {
    version: "2.42.1",
    date: "2026-09-26",
    es: [
      "En la app de Android, al capturar un movimiento la categoría ya sólo ofrece las del tipo que elegiste: las de ingreso para un ingreso y las de gasto para un gasto, igual que en la web. «Sin categoría» vuelve a estar en la lista para poder quitar una que ya elegiste.",
      "El monto en el teléfono funciona igual que en la web: los dígitos entran por la derecha y el cursor se queda al final, así que ya no se pueden editar números sueltos a la mitad.",
      "Las suscripciones en Android reconocen el servicio al escribir el nombre y le ponen su logo y su color, como en la web. Y editar en el teléfono una suscripción ya no le borra el logo.",
    ],
    en: [
      "In the Android app, the category picker now only offers the ones for the type you chose — income categories for income, expense ones for an expense — just like on the web. \"Uncategorized\" is back in the list so you can clear a pick.",
      "The amount box on the phone works like the web's: digits come in from the right and the cursor stays at the end, so you can no longer edit single digits in the middle.",
      "Subscriptions on Android recognize the service as you type its name and give it its logo and color, like on the web. And editing a subscription on the phone no longer wipes its logo.",
    ],
  },
  {
    version: "2.42.0",
    date: "2026-09-25",
    es: [
      "La app de Android se actualiza sola: cuando sale una versión nueva aparece la misma barra que en la web, «Hay una nueva versión» con su botón «Actualizar». Al tocarlo, la app descarga la versión nueva y Android te pide confirmar la instalación; ya no hay que ir a buscar el .apk a GitHub.",
      "La primera vez, Android te pedirá permitir que Broke instale apps: actívalo, regresa y vuelve a tocar «Actualizar».",
      "Esta versión todavía hay que instalarla a mano; de aquí en adelante, ya no.",
    ],
    en: [
      "The Android app now updates itself: when a new version is out you get the same bar as on the web, \"A new version is available\" with its \"Update\" button. Tap it and the app downloads the new version and Android asks you to confirm the install — no more fetching the .apk from GitHub.",
      "The first time, Android will ask you to let Broke install apps: turn it on, come back and tap \"Update\" again.",
      "This version still has to be installed by hand; from here on, it doesn't.",
    ],
  },
  {
    version: "2.41.0",
    date: "2026-09-25",
    es: [
      "En la app de Android ya puedes tocar cualquier gráfica para ver sus datos, igual que en la web: el flujo de ingresos y gastos de cada día o mes, el total del periodo, cuánto hay en cada cartera o inversión, el valor de la proyección en cada fecha y, en el simulador, lo aportado y los intereses de cada punto.",
      "Toca otro punto para moverlo, o el mismo para quitarlo.",
    ],
    en: [
      "In the Android app you can now tap any chart to read its data, just like on the web: each day's or month's income and expenses, the period's totals, how much is in each wallet or investment, the projected value on any date and, in the simulator, what was contributed and the interest at each point.",
      "Tap another point to move it, or the same one to put it away.",
    ],
  },
  {
    version: "2.40.2",
    date: "2026-09-25",
    es: [
      "Desde el navegador de un teléfono Android, «Instalar app» ahora te da la app de Android (el .apk) en vez de decirte que ya estaba instalada.",
      "Y si ya tienes la app, la sección de instalar simplemente no aparece: nada de avisos de «ya está instalada».",
    ],
    en: [
      "From the browser on an Android phone, \"Install app\" now gives you the Android app (the .apk) instead of telling you it was already installed.",
      "And if you already have the app, the install section just doesn't show up — no more \"already installed\" notices.",
    ],
  },
  {
    version: "2.40.1",
    date: "2026-09-25",
    es: [
      "La app de Android ahora se ve igual que la web, al pixel: se midió pantalla por pantalla contra el navegador y se corrigieron márgenes, rellenos, tamaños de texto, interlineados y grosores que a simple vista no se notaban pero hacían que el teléfono se sintiera como otra app.",
      "Las cifras en el teléfono usan el mismo ancho fijo por dígito que la web, así que las cantidades ya no bailan ni se ven más angostas; y las etiquetas y pistas de los formularios dejaron de salir con la fuente del sistema.",
      "Los íconos que todavía eran los de Android se cambiaron por los mismos de la web, las gráficas de barras dibujan columnas del mismo ancho, y las pantallas sin datos (como una cartera sin movimientos) ahora muestran su aviso en vez de quedar en blanco.",
      "Arreglado: en el teléfono la fecha y la hora de un movimiento se veían grises, como si estuvieran vacías, y el tema claro/oscuro ahora se sincroniza con tu cuenta como el resto de la apariencia.",
    ],
    en: [
      "The Android app now looks the same as the web, down to the pixel: every screen was measured against the browser and margins, paddings, text sizes, line heights and weights were fixed — differences too small to spot at a glance, but enough to make the phone feel like a different app.",
      "Numbers on the phone use the same fixed-width digits as the web, so amounts no longer shift around or look narrower; and form labels and hints no longer fall back to the system font.",
      "Icons that were still Android's own now match the web's, bar charts draw columns of the same width, and empty screens (like a wallet with no movements) now show their notice instead of staying blank.",
      "Fixed: on the phone a movement's date and time looked grey, as if they were empty, and the light/dark theme now syncs with your account like the rest of your appearance settings.",
    ],
  },
  {
    version: "2.40.0",
    date: "2026-09-21",
    es: [
      "La app de Android ya puede configurar tus tarjetas de crédito: día de corte, días para pagar, límite y anualidad. Antes esos campos sólo existían en la web, así que una tarjeta creada desde el teléfono se quedaba sin panel de deuda.",
      "Y algo más serio: hasta ahora, editar cualquier cosa de una tarjeta desde el teléfono —aunque sólo le cambiaras el nombre— le borraba el día de corte, el límite y la anualidad, y con eso desaparecía su panel. Ya no.",
      "Al crear una cartera con rendimiento, el teléfono ya te deja elegir cada cuándo se abona (diario, semanal, quincenal o mensual). Antes siempre lo guardaba como diario sin preguntar.",
      "En el teléfono, al transferir dinero a una tarjeta ahora te dice cuánto te falta del último corte y hasta cuándo tienes para pagarlo; y al elegir a dónde va el dinero, tus apartados salen agrupados arriba.",
      "En el detalle de una inversión, el botón de simular abre las aportaciones sobre esa misma gráfica en vez de mandarte al simulador general, una inversión cerrada se puede volver a abrir, y si es de criptomonedas se ve cuánto tienes.",
      "El panel del teléfono muestra el desglose por moneda cuando tienes más de una, avisa si a alguna le falta tipo de cambio, y dice algo sensato cuando la cuenta todavía está vacía.",
      "Borrar un presupuesto, una suscripción o una categoría ahora pregunta antes, como en la web. Y al borrar la parte de un movimiento de inversión, te avisa que se va también la aportación.",
      "Arreglado: en formularios largos el botón de Guardar podía quedar por debajo del borde de la pantalla, sin manera de alcanzarlo.",
      "Arreglado: las cantidades en dólares se veían pegadas al código («USD1,200.00»), y un par de textos de la app salían en español aunque la tuvieras en inglés.",
    ],
    en: [
      "The Android app can now set up your credit cards: cut-off day, days to pay, limit and annual fee. Those fields only existed on the web before, so a card created on the phone never got its debt panel.",
      "And something worse: until now, editing anything about a card from the phone — even just renaming it — wiped its cut-off day, limit and annual fee, and its panel went with them. Not any more.",
      "When you create a yield-bearing wallet, the phone now lets you pick how often it pays out (daily, weekly, biweekly or monthly). It used to save everything as daily without asking.",
      "On the phone, transferring money to a card now tells you what's left on your last statement and by when to pay it; and when you pick where the money goes, your pockets come grouped at the top.",
      "On an investment's page, the simulate button now opens contributions on that same chart instead of sending you to the general simulator, a closed investment can be reopened, and a crypto one shows how much you hold.",
      "The phone's overview breaks the total down by currency when you hold more than one, flags any without an exchange rate, and says something sensible when the account is still empty.",
      "Deleting a budget, a subscription or a category now asks first, as it does on the web. And deleting the wallet side of an investment move warns you that the contribution goes with it.",
      "Fixed: on long forms the Save button could end up below the edge of the screen, with no way to reach it.",
      "Fixed: dollar amounts ran into their currency code (\"USD1,200.00\"), and a couple of the app's own texts showed up in Spanish even with the app set to English.",
    ],
  },
  {
    version: "2.39.1",
    date: "2026-09-19",
    es: [
      "Las carteras que generan rendimiento ya no se llenan de «Ajuste de rendimiento» todos los días. El cálculo revisaba los últimos 30 días cortando a media semana, así que comparaba el pago completo de una semana contra unos cuantos de sus días y «encontraba» una diferencia que no existía; encima anotaba la corrección con la fecha de hoy, fuera del periodo que estaba revisando, de modo que al día siguiente no la veía y la volvía a anotar.",
      "Ahora la revisión abre y cierra justo en tus fechas de pago, y la corrección se guarda en la fecha del corte que corrige: si todo está bien no se anota nada, y si faltó algo se anota una sola vez.",
      "Esto vale igual para cualquier cadencia: las carteras de abono diario (como una cajita de Nu) ya se comportaban bien y siguen igual; las semanales, quincenales y mensuales ahora usan exactamente el mismo sistema.",
      "Sigue funcionando lo importante: si capturas un depósito con fecha de hace unos días, la cartera cobra el rendimiento que le tocaba por esos días, y si borras un movimiento se devuelve.",
    ],
    en: [
      "Yield-bearing wallets no longer pile up a «Yield adjustment» every single day. The check re-derived the last 30 days starting mid-week, so it weighed a whole week's payout against just a few of its days and \"found\" a gap that was never there; worse, it filed the correction under today's date, outside the period it had just checked, so the next run couldn't see it and filed it again.",
      "The check now opens and closes exactly on your payout dates, and the correction is stored on the date of the cut it repairs: when everything is right nothing is written, and when something was missed it's written once.",
      "This holds for every cadence: wallets paid daily (like a Nu cajita) already behaved and are unchanged; weekly, biweekly, and monthly ones now use exactly the same system.",
      "What matters still works: record a deposit dated a few days back and the wallet earns the yield it was owed for those days, and deleting a movement gives it back.",
    ],
  },
  {
    version: "2.39.0",
    date: "2026-09-07",
    es: [
      "Ya hay app nativa de Android: en la página de versiones de GitHub ahora sale un archivo .apk. Lo descargas, lo abres y se instala como cualquier otra app, con su ícono en tu pantalla de inicio — ya no hace falta el «Agregar a pantalla de inicio» del navegador.",
      "Sus pantallas son de Android de verdad, no la página web metida en una ventana: se ve y se mueve como una app del sistema.",
      "Trae todo lo que ya tienes en la web: el panel con sus widgets, tus carteras, tus movimientos, las inversiones con su simulador, metas, presupuestos, suscripciones, categorías, tus tarjetas de crédito con sus meses sin intereses y los ajustes. Nada se quedó del otro lado.",
      "Entras con tu correo o con tu cuenta de Google, y también puedes crear tu cuenta desde el teléfono.",
      "Sin señal la app abre con tus últimos números y además te deja capturar: lo que anotes se guarda en una bandeja de salida y se manda solo en cuanto vuelve el internet.",
      "El orden en que acomodas los widgets del panel en el teléfono es el mismo que ves en la web, y al revés: es un solo acomodo para tu cuenta.",
      "En Ajustes hay una pantalla de monedas para ver, actualizar o fijar a mano tus tipos de cambio. Por ahora está solo en la app.",
      "En la web también: el desglose por categoría ya no deja un hueco debajo de la dona cuando tienes pocas categorías, el simulador etiqueta todos los años de la proyección en vez de uno solo, y tu teléfono ya aparece con su nombre en la lista de sesiones en lugar de «Dispositivo desconocido».",
      "Ojo: a diferencia de la web y la computadora, la app de Android sí necesita que descargues la versión nueva cuando salga. La app te avisa en cuanto hay una.",
    ],
    en: [
      "There's a native Android app now: the GitHub releases page includes an .apk file. Download it, open it, and it installs like any other app, with its own icon on your home screen — no more \"Add to Home Screen\" from the browser.",
      "Its screens are real Android screens, not the web page inside a window: it looks and moves like a system app.",
      "It has everything you already have on the web: the dashboard and its widgets, your wallets, your movements, investments with their simulator, goals, budgets, subscriptions, categories, your credit cards with their interest-free monthly plans, and settings. Nothing was left behind.",
      "You can sign in with your email or with your Google account, and you can create your account from the phone too.",
      "With no signal the app opens with your last synced numbers and also lets you record: whatever you enter is kept in an outbox and sent on its own as soon as you're back online.",
      "The order you arrange the dashboard widgets in on your phone is the same one you see on the web, and the other way around: it's a single arrangement for your account.",
      "Settings has a currencies screen to review, refresh, or hand-set your exchange rates. For now it's only in the app.",
      "On the web too: the category breakdown no longer leaves a gap under the donut when you have few categories, the simulator labels every year of the projection instead of just one, and your phone now shows up by name in the sessions list instead of \"Unknown device\".",
      "Note: unlike the web and desktop, the Android app does need you to download the new version when one ships. The app tells you as soon as there is one.",
    ],
  },
  {
    version: "2.38.0",
    date: "2026-08-22",
    es: [
      "Si registras un movimiento con fecha atrasada en una cartera que gana intereses, ya no pierdes el rendimiento de esos días: la app lo detecta sola y te lo abona al día siguiente. Antes, si depositabas el sábado y lo anotabas el lunes, esos dos días de interés no te los pagaba nadie.",
      "Funciona igual si corriges el monto de un movimiento o si lo borras: el rendimiento se recalcula y se ajusta.",
      "El ajuste aparece en tu historial como un movimiento normal llamado «Ajuste de rendimiento», para que siempre puedas ver de dónde salió cada peso.",
    ],
    en: [
      "If you register a back-dated movement in an interest-bearing wallet, you no longer lose those days' yield: the app notices on its own and credits it the next day. Before, depositing on Saturday and recording it on Monday meant nobody paid you those two days of interest.",
      "It works the same if you correct a movement's amount or delete it: the yield is recomputed and adjusted.",
      "The adjustment shows up in your history as a normal movement called \"Ajuste de rendimiento\", so you can always trace where every peso came from.",
    ],
  },
  {
    version: "2.37.0",
    date: "2026-08-21",
    es: [
      "Arreglado: el rendimiento diario de tus carteras que ganan intereses (cajitas de Nu, Klar) se calculaba con un año de 365 días, pero los bancos en México lo calculan sobre 360. Nos quedábamos 1.39% cortos cada día, y el desfase crecía conforme tenías más dinero guardado.",
      "Ahora tu saldo sigue al del banco al centavo. El rendimiento diario sube un poco: por ejemplo, $10,000 al 13% anual pasan de $3.56 a $3.61 diarios.",
      "Los intereses que ya te habíamos quedado a deber se ajustaron con un abono único, para que arranques empatado con tu app del banco.",
    ],
    en: [
      "Fixed: the daily yield on your interest-bearing wallets (Nu cajitas, Klar) used a 365-day year, but Mexican banks compute it over 360. We were 1.39% short every day, and the gap grew the more money you had saved.",
      "Your balance now tracks the bank's to the cent. The daily yield goes up slightly: $10,000 at 13% a year moves from $3.56 to $3.61 per day.",
      "The interest we already owed you was settled with a one-off adjustment, so you start out matching your bank's app.",
    ],
  },
  {
    version: "2.36.0",
    date: "2026-08-18",
    es: [
      "Arreglado: al comprar a meses sin intereses, la mensualidad de este periodo ya cuenta en tu «Deuda actual» desde el día de la compra, igual que te la marca el banco. Antes aparecía en ceros hasta tu fecha de corte.",
      "Cada mensualidad siguiente entra a tu deuda en cuanto empieza el periodo que la va a cobrar, y se paga en el corte de ese periodo. El «MSI por facturar» sigue mostrando lo que falta por caer.",
      "Nuevo botón «Abonar / pagar» en el panel de tu tarjeta: registra el pago desde la cartera que quieras, con el monto que liquida tu corte ya puesto (puedes cambiarlo para abonar de a poco).",
      "En la pantalla de la tarjeta, el número grande de arriba ahora es tu crédito disponible (con tu límite debajo) en vez del saldo en negativo: la deuda se ve una sola vez, en su panel.",
    ],
    en: [
      "Fixed: when you buy in interest-free installments, this period's installment now counts towards your \"Current debt\" from the purchase day, just like your bank shows it. It used to read zero until your cut-off date.",
      "Each following installment joins your debt as soon as the period that bills it starts, and is paid on that period's statement. \"Unbilled MSI\" still shows what's yet to land.",
      "New \"Pay / add payment\" button on your card panel: register the payment from any wallet, with the amount that clears your statement already filled in (change it to pay a little at a time).",
      "On the card screen, the big number up top is now your available credit (with your limit under it) instead of the negative balance: the debt shows once, in its own panel.",
    ],
  },
  {
    version: "2.35.0",
    date: "2026-08-16",
    es: [
      "El Resumen ya tiene la opción «Todo el tiempo» en el selector de periodo: ves tu historia completa de un jalón — el patrimonio desde cero hasta hoy, todos tus ingresos y gastos acumulados, y la gráfica mes a mes desde tu primer movimiento.",
      "Con «Todo el tiempo» se ocultan la comparación «antes» y la flechita de tendencia, porque no hay un periodo anterior contra el cual comparar.",
    ],
    en: [
      "The Overview now has an \"All time\" option in the period picker: your whole history at once — net worth from zero to today, all your income and expenses added up, and the month-by-month chart from your very first transaction.",
      "With \"All time\" the \"before\" comparison and the trend arrow are hidden, since there's no earlier period to compare against.",
    ],
  },
  {
    version: "2.34.0",
    date: "2026-08-16",
    es: [
      "Al entrar a una cartera ya puedes filtrar sus movimientos igual que en la pestaña de Transacciones: por tipo (ingresos, gastos, transferencias) y por categoría.",
      "Al filtrar por ingresos o gastos aparece arriba de la lista cuánto suma lo que estás viendo y cuántos movimientos son. Por ejemplo: Ingresos + Intereses te dice cuánto llevas de intereses. Si el filtro mezcla monedas, el total se muestra en pesos y abajo se desglosa cada moneda.",
      "Las dos listas (Transacciones y la de cada cartera) ahora tienen selector de fechas, el mismo del Resumen: todo el tiempo, mes actual, últimos meses, un mes, un día o un rango que tú eliges. El total respeta el periodo elegido.",
      "La lista siempre muestra hasta 100 movimientos, pero el total considera todos los que cumplen el filtro; cuando hay más de 100 se avisa debajo de la lista.",
    ],
    en: [
      "Opening a wallet now lets you filter its transactions just like the Transactions tab: by type (income, expense, transfer) and by category.",
      "Filtering by income or expense shows what's on screen adds up to, and how many transactions it is. For example: Income + Interest tells you how much interest you've earned. If the filter mixes currencies, the total shows in pesos with each currency broken out underneath.",
      "Both lists (Transactions and each wallet's) now have a date picker, the same one as the Overview: all time, this month, last months, a month, a day, or a range you choose. The total respects the selected window.",
      "The list still shows up to 100 transactions, but the total counts every match; when there are more than 100 a note under the list says so.",
    ],
  },
  {
    version: "2.33.0",
    date: "2026-08-15",
    es: [
      "El Resumen ya se ve bien en el celular. Antes los recuadros salían con barras para deslizar y no se acomodaban; ahora cada uno se ajusta a su contenido, se apilan uno debajo del otro y ninguno se desliza de lado. El único que se puede deslizar hacia abajo es «Gastos por categoría», porque su lista puede ser larga.",
      "Las gráficas de dona («Por cartera» y «Por inversión») ahora muestran toda su lista de colores completa, sin cortarse: el recuadro crece para que quepa todo.",
      "Al elegir un mes específico en el Resumen, la lista de meses ya abre dentro de la pantalla, en lugar de salirse por un lado.",
    ],
    en: [
      "The Overview looks right on the phone now. Cards used to show scroll bars and not fit; each one now sizes to its content, they stack one under another, and none scroll sideways. The only one you can scroll down is \"Expenses by category\", since its list can be long.",
      "The donut charts (\"By wallet\" and \"By investment\") now show their full color legend without cutting it off — the card grows to fit everything.",
      "When picking a specific month in the Overview, the month list now opens on screen instead of running off the side.",
    ],
  },
  {
    version: "2.32.1",
    date: "2026-08-15",
    es: [
      "El calendario para elegir un rango en el Resumen ya funciona. Antes, al tocar un día se cerraba todo el menú sin registrar la fecha; ahora el menú se queda abierto para que puedas escoger el día de inicio y el de fin sin volver a abrirlo.",
      "En el celular, el aviso de «Actualizar» ahora aparece como una barra abajo, justo encima de las pestañas, al alcance del pulgar. Antes estaba pegado hasta arriba y costaba alcanzarlo.",
    ],
    en: [
      "The range calendar in the Overview works now. Tapping a day used to close the whole menu without registering the date; now the menu stays open so you can pick the start and end days without reopening it.",
      "On the phone, the \"Update\" prompt now shows as a bar at the bottom, right above the tabs, within thumb's reach. It used to be pinned to the very top and was hard to reach.",
    ],
  },
  {
    version: "2.32.0",
    date: "2026-08-15",
    es: [
      "El ojito de privacidad ahora oculta TODOS los números de dinero de la app, no solo el patrimonio. Al activarlo se enmascaran saldos, ingresos, gastos, movimientos, metas, presupuestos, inversiones y suscripciones — ideal para enseñar la app sin revelar cuánto tienes. Las gráficas se quedan (se ve la forma), pero sin las cifras de los ejes.",
      "El ojito ahora está también en Carteras, Transacciones, Inversiones, Metas, Presupuestos y Suscripciones, para prender o apagar el modo desde donde estés. Es global: lo cambias en un lado y aplica en toda la app.",
      "Donde escribes un monto (nueva transacción, editar cartera…) el número sí se ve, para que puedas capturar; solo se ocultan las cifras que ya tienes guardadas.",
    ],
    en: [
      "The privacy eye now hides EVERY money figure in the app, not just net worth. Turning it on masks balances, income, expenses, movements, goals, budgets, investments and subscriptions — ideal for showing the app without revealing how much you have. Charts stay (you see the shape), just without the axis numbers.",
      "The eye now also lives on Wallets, Transactions, Investments, Goals, Budgets and Subscriptions, so you can flip the mode from wherever you are. It's global: change it in one place and it applies everywhere.",
      "Where you type an amount (new transaction, edit wallet…) the number stays visible so you can enter it; only your saved figures are hidden.",
    ],
  },
  {
    version: "2.31.1",
    date: "2026-08-15",
    es: [
      "El selector de periodo del Resumen ya se puede usar en el celular. El menú se abría anclado a la derecha del botón y se salía de la pantalla, así que solo veías un recuadro vacío; ahora abre completo y se lee bien sobre el fondo.",
      "Elegir «Un mes», «Un día» o «Rango» ya no cierra el menú. Antes la página entera se reemplazaba por «Cargando…» al cambiar de periodo y el menú desaparecía antes de que pudieras escoger la fecha; ahora el Resumen se queda en pantalla mientras cargan los datos nuevos.",
      "En el iPhone el título de cada página ya no queda debajo de la hora y la señal.",
    ],
    en: [
      "The Overview period picker is usable on the phone again. The menu was anchored to the right of its button and ran off screen, so all you saw was an empty box; it now opens fully and reads clearly over the background.",
      "Picking \"A month\", \"A day\" or \"Range\" no longer closes the menu. Changing the period used to replace the whole page with \"Loading…\", which took the menu away before you could pick a date; the Overview now stays on screen while the new data loads.",
      "On iPhone, page titles no longer sit under the clock and signal bars.",
    ],
  },
  {
    version: "2.31.0",
    date: "2026-08-01",
    es: [
      "Una cartera con apartados ya muestra su dinero completo. El apartado de una meta se veía en la tarjeta («Disponible · Apartado»), pero el de un apartado-cartera no: ese dinero sale del saldo, así que una cartera con todo apartado se veía en $0.00 sin explicación. Ahora el número grande es todo lo que tiene la cuenta y la línea de abajo lo parte en disponible y apartado, contando los dos tipos.",
      "La página de la cartera se lee igual que su tarjeta, así el número ya no cambia al abrirla.",
    ],
    en: [
      "A wallet with pockets now shows all of its money. A goal's reserve appeared on the card (\"Available · Set aside\"), but pocket money didn't: that money leaves the balance, so a wallet with everything in pockets read $0.00 with no explanation. The big number is now everything the account holds, and the line under it splits it into available and set aside, counting both kinds.",
      "The wallet page now reads like its card, so the number no longer changes when you open it.",
    ],
  },
  {
    version: "2.30.0",
    date: "2026-08-01",
    es: [
      "Las carteras que generan rendimiento ya pueden abonar diario, como las cajitas de ahorro de Nu: cada día se abona lo que ese día ganó. Antes solo había semanal, quincenal y mensual. El interés siempre se calculó compuesto día con día, así que el total no cambia — solo cambia cada cuándo se te deposita. Si ya tienes una cajita registrada, edítala y elige «Diario»; aplica de ahí en adelante y no toca lo ya abonado.",
    ],
    en: [
      "Yield-bearing wallets can now pay out daily, like Nu's savings pockets: each day credits what that day earned. Before there was only weekly, biweekly and monthly. Interest was always compounded day by day, so the total is the same — only how often it lands changes. If you already have a pocket set up, edit it and pick \"Daily\"; it applies from then on and doesn't touch what was already paid.",
    ],
  },
  {
    version: "2.29.0",
    date: "2026-08-01",
    es: [
      "Una transferencia ya se ve como un solo movimiento. Antes salía en dos renglones (uno con el dinero saliendo y otro con el dinero entrando), como si fueran dos cosas distintas. Ahora es una sola línea que dice de dónde a dónde fue («A → Ahorros») y el monto una vez, sin signo: el dinero no salió, se movió. Dentro de una cartera sigue apareciendo con su signo, porque ahí sí salió de esa cuenta.",
      "Al transferir, los apartados de la cartera de la que sale el dinero ahora encabezan la lista de destinos, en su propio grupo. Antes estaban revueltos entre todas las demás carteras y había que buscarlos. Si el origen es un apartado, arriba te salen su cartera y los apartados hermanos.",
      "El historial ya se ordena por la hora que muestra. Los apartados de metas y los movimientos de inversión se guardan sin hora propia, y eso los mandaba hasta abajo del día: veías un movimiento de las 5:25 debajo de uno de las 5:13. Ahora todo el día queda en orden, de lo más reciente a lo más viejo.",
    ],
    en: [
      "A transfer now reads as one movement. It used to take two rows (one for the money leaving, one for it arriving), as if they were two different things. It's now a single line naming where it went from and to (\"A → Savings\") with the amount once, unsigned: the money didn't leave, it moved. Inside a wallet it still shows its sign, because there it did leave that account.",
      "When transferring, the pockets of the wallet the money comes from now lead the destination list, in their own group. They used to be mixed in with every other wallet, so you had to hunt for them. If the source is a pocket, its wallet and sibling pockets come first instead.",
      "History now sorts by the time it shows. Goal pockets and investment moves are saved without a time of their own, and that sank them to the bottom of the day: you'd see a 5:25 movement below a 5:13 one. The whole day now reads newest to oldest.",
    ],
  },
  {
    version: "2.28.2",
    date: "2026-08-01",
    es: [
      "Al hacer una transferencia, el campo «Hacia» ya no viene con una cartera puesta de antemano. Antes traía preseleccionada la primera cartera de la lista, así que si guardabas sin abrir ese campo, el dinero se iba a una cartera que tú no elegiste. Ahora arranca vacío y el botón Guardar no se activa hasta que digas a dónde va.",
      "Los apartados ahora se leen con su cartera («NU › Ahorros») en los dos selectores de la transferencia, para que no se confundan con la cartera de junto en la lista.",
      "Un apartado que acabas de crear ya aparece de inmediato en la lista de destinos, sin tener que recargar la app.",
    ],
    en: [
      "When making a transfer, the \"To\" field no longer comes with a wallet already filled in. It used to preselect the first wallet on the list, so saving without opening that field sent the money to a wallet you never chose. It now starts empty and Save stays disabled until you say where the money goes.",
      "Pockets now read with their wallet (\"NU › Ahorros\") in both transfer pickers, so they aren't mistaken for the wallet next to them on the list.",
      "A pocket you just created now shows up in the destination list right away, with no need to reload the app.",
    ],
  },
  {
    version: "2.28.1",
    date: "2026-07-28",
    es: [
      "El valor de tu inversión de cetesdirecto (BONDDIA) ya no se queda un día atrás. La página oficial publica el precio del fondo durante la mañana, y la app lo consultaba a la 1 de la madrugada, cuando todavía estaba el del día anterior: por eso tu saldo aparecía un día de rendimiento abajo del que ves en cetesdirecto. Ahora el precio se consulta también a las 9 de la mañana y a las 2 de la tarde. Si abres la app de madrugada todavía verás el valor del día anterior, igual que en cetesdirecto antes de que publique.",
    ],
    en: [
      "Your cetesdirecto (BONDDIA) investment value no longer lags a day behind. The official page publishes the fund price during the morning, and the app was reading it at 1 AM, when it still showed the previous day's: that left your balance one day of yield below what cetesdirecto shows. The price is now also fetched at 9 AM and 2 PM. Opening the app overnight still shows the previous day's value, just like cetesdirecto before it publishes.",
    ],
  },
  {
    version: "2.28.0",
    date: "2026-07-28",
    es: [
      "Aportar o retirar en una inversión ya no cuenta como gasto ni como ingreso: ahora se registra como transferencia entre tu cartera y la inversión, que es lo que realmente pasa (el dinero solo cambia de lugar). Así, aunque muevas el mismo dinero muchas veces, tus totales de ingresos y gastos, tus presupuestos y tus gráficas dejan de inflarse.",
      "Tus aportes y retiros anteriores se reclasificaron solos a transferencia; los saldos de tus carteras no cambian.",
      "Ya puedes corregir una aportación o un retiro ya registrado (monto, fecha, cartera, o si era aporte y no retiro), tanto desde la inversión como desde el historial de transacciones. La inversión y el movimiento de la cartera se corrigen juntos, así que nunca quedan en desacuerdo.",
    ],
    en: [
      "Depositing into or withdrawing from an investment no longer counts as an expense or income: it's now recorded as a transfer between your wallet and the investment, which is what actually happens (the money just changes place). So even if you move the same money many times, your income and expense totals, budgets and charts stop being inflated.",
      "Your previous deposits and withdrawals were reclassified as transfers automatically; your wallet balances are unchanged.",
      "You can now fix a recorded deposit or withdrawal (amount, date, wallet, or deposit vs withdrawal), both from the investment and from the transactions history. The investment and the wallet move are corrected together, so they never disagree.",
    ],
  },
  {
    version: "2.27.2",
    date: "2026-07-24",
    es: [
      "Los aportes y retiros a una inversión BONDDIA por títulos ahora calculan el número de títulos igual que cetesdirecto: se toma todo el efectivo disponible (el que dejó suelto la operación anterior más el aporte) y se compran los títulos enteros que alcancen. Así el conteo de títulos coincide con cetesdirecto por sí solo, sin tener que ajustarlo a mano.",
    ],
    en: [
      "Deposits and withdrawals to a títulos-based BONDDIA investment now compute the share count the same way cetesdirecto does: it takes all available cash (whatever the previous operation left over, plus the new amount) and buys as many whole shares as it covers. So the títulos count matches cetesdirecto on its own, with no manual adjusting.",
    ],
  },
  {
    version: "2.27.1",
    date: "2026-07-24",
    es: [
      "Al aportar o retirar en una inversión BONDDIA por títulos (la de cetesdirecto), el dinero ahora se convierte a títulos al precio del día, así que además de reflejarse al instante sigue creciendo con el fondo. Antes se quedaba como efectivo que no crecía y se desviaba unos centavos cada día de tu saldo real de cetesdirecto.",
    ],
    en: [
      "When you deposit into or withdraw from a títulos-based BONDDIA investment (cetesdirecto's), the money is now converted to fund shares at that day's price, so on top of showing up immediately it keeps growing with the fund. Before, it stayed as cash that didn't grow and drifted a few cents a day from your real cetesdirecto balance.",
    ],
  },
  {
    version: "2.27.0",
    date: "2026-07-24",
    es: [
      "Al aportar o retirar en una inversión BONDDIA (la de cetesdirecto por títulos), el total ahora sube o baja al instante por el monto del movimiento, tal como en tu app de cetesdirecto. Antes el aporte salía de tu cartera pero no se reflejaba en la inversión.",
      "Los aportes y retiros que haces desde una cartera hacia una inversión ahora quedan clasificados en la categoría «Inversiones» (antes salían sin categoría en tus gastos e ingresos).",
      "La proyección «¿cuánto crecería?» ahora considera bien una aportación única (sin repetición): antes la ignoraba y no mostraba el crecimiento.",
      "En el detalle de una cartera, el número grande ahora es lo realmente disponible (saldo menos lo apartado en metas), con una línea de «Total con apartados» debajo.",
    ],
    en: [
      "Depositing into or withdrawing from a BONDDIA investment (cetesdirecto's títulos-based fund) now moves the total by the movement amount immediately, just like in your cetesdirecto app. Before, the deposit left your wallet but didn't show up in the investment.",
      "Contributions and withdrawals you make from a wallet into an investment are now filed under the “Investments” category (they used to be uncategorized in your expenses and income).",
      "The “how much would it grow?” projection now handles a one-time contribution (no repetition) correctly: it used to ignore it and show no growth.",
      "On a wallet's detail, the big number is now what's actually available (balance minus what's reserved in goals), with a “Total with pockets” line below.",
    ],
  },
  {
    version: "2.26.0",
    date: "2026-07-12",
    es: [
      "En el resumen del inicio, cuando eliges un periodo sin movimientos ya no aparecen tarjetas vacías con «sin actividad»: solo se muestra lo que sí tiene datos (y el patrimonio en ceros).",
      "El patrimonio de fechas anteriores a que existiera una cartera ya no incluye su saldo inicial: los meses previos a abrirla se ven en ceros, como corresponde.",
      "Los presupuestos ya no aparecen en periodos anteriores a haberlos creado.",
    ],
    en: [
      "On the home overview, choosing a period with no activity no longer shows empty “no activity” cards: only widgets with data appear (with net worth at zero).",
      "Net worth for dates before a wallet existed no longer includes its opening balance: months prior to opening it now show zero, as they should.",
      "Budgets no longer show up in periods before you created them.",
    ],
  },
  {
    version: "2.25.0",
    date: "2026-07-12",
    es: [
      "En el resumen del inicio, toca una categoría de «Gasto por categoría» o «Ingreso por categoría» para ver el desglose de todas las transacciones que la componen en el periodo elegido.",
      "Ya puedes mostrar u ocultar la contraseña al iniciar sesión o registrarte, con el ícono de ojo.",
    ],
    en: [
      "On the home overview, tap a category in “Expenses by category” or “Income by category” to see the breakdown of every transaction behind it for the selected period.",
      "You can now show or hide your password when signing in or registering, using the eye icon.",
    ],
  },
  {
    version: "2.24.1",
    date: "2026-07-08",
    es: [
      "Las carteras con rendimiento ahora calculan los intereses igual que tu banco (redondeando cada día), así el abono coincide al centavo y ya no tienes que corregirlo a mano.",
    ],
    en: [
      "Yield-bearing wallets now calculate interest the same way your bank does (rounding each day), so the credit matches to the cent and you no longer have to fix it by hand.",
    ],
  },
  {
    version: "2.24.0",
    date: "2026-07-08",
    es: [
      "Tus metas y apartados ahora aparecen dentro de la cartera a la que pertenecen: ves su avance y puedes aportarles sin salir de la cartera.",
    ],
    en: [
      "Your goals and set-asides now appear inside the wallet they belong to: see their progress and contribute without leaving the wallet.",
    ],
  },
  {
    version: "2.23.0",
    date: "2026-07-08",
    es: [
      "Cada movimiento ahora guarda su hora, no solo la fecha: se registra al momento y puedes editarla escribiéndola a mano (sin menús).",
      "Elige el formato de hora en Ajustes: 12 h (a. m./p. m.) o 24 h.",
      "Define tu zona horaria en Ajustes para que las horas se muestren correctas.",
      "Las transferencias entre carteras ya se pueden editar.",
      "Tus movimientos anteriores ahora muestran la hora en que los registraste.",
    ],
    en: [
      "Every movement now records its time, not just the date: captured as you enter it, and editable by typing it in (no dropdowns).",
      "Pick your time format in Settings: 12 h (a.m./p.m.) or 24 h.",
      "Set your timezone in Settings so times display correctly.",
      "Transfers between wallets can now be edited.",
      "Your past movements now show the time you recorded them.",
    ],
  },
  {
    version: "2.22.2",
    date: "2026-07-03",
    es: [
      "El plan de una meta empieza cuando le pones la fecha límite: ya no aparece «Atrasada» de la nada al ponerle plazo a una meta que ya existía.",
      "La cuota del periodo se mantiene fija: si te tocan $2,400 este mes y aportas $2,000, ahora dice «llevas $2,000 de $2,400: te faltan $400» en vez de rehacer el plan.",
      "Al cubrir la cuota del periodo te lo confirma: «Este mes ya está cubierto».",
      "El sugerido del botón Aportar es lo que falta del periodo, no la cuota completa.",
      "Ya no puedes liberar más dinero del que tiene apartado la meta: sale un aviso claro en lugar de vaciarla en silencio.",
      "El formulario Aportar/Liberar abre limpio cada vez; ya no se queda pegado en «Liberar».",
    ],
    en: [
      "A goal's plan starts when you set its deadline: no more phantom \"Behind\" the moment you add a date to an existing goal.",
      "The period quota stays fixed: if this month asks for $2,400 and you put in $2,000, it now says \"you've put in $2,000 of $2,400: $400 to go\" instead of re-spreading the plan.",
      "Covering the period's quota gets confirmed: \"This month is covered\".",
      "The Contribute button's suggestion is what's left for the period, not the full quota.",
      "You can no longer release more money than the goal holds: a clear error shows instead of silently draining it.",
      "The Contribute/Release form opens fresh every time; it no longer sticks on \"Release\".",
    ],
  },
  {
    version: "2.22.1",
    date: "2026-07-03",
    es: [
      "Los movimientos de apartados (Apartado/Liberado) en el historial ahora tienen lápiz y bote: edita su monto o fecha, o bórralos, y lo apartado en la meta se ajusta solo.",
    ],
    en: [
      "Pocket moves (Reserved/Released) in the history now have pencil and trash: edit their amount or date, or delete them, and the goal's reserved amount adjusts itself.",
    ],
  },
  {
    version: "2.22.0",
    date: "2026-07-02",
    es: [
      "Compra a MSI desde el formulario normal de gasto: si la cartera elegida es una tarjeta con corte, marca «Compra a meses sin intereses» y listo.",
      "Cada compra a MSI lleva su categoría de gasto, así las mensualidades cuentan en tus presupuestos y análisis.",
      "Al capturar un MSI ves en vivo «≈ $X al mes · primer cargo el día D», y al guardar una confirmación con el primer y último cargo.",
      "Pagar la tarjeta con más contexto: al transferirle ves cuánto falta del corte y su fecha límite, y al guardar te dice si quedó liquidado o cuánto falta.",
      "Al dar de alta una tarjeta puedes registrar la deuda que ya traías («Deuda actual»).",
      "Configurar una tarjeta es más directo: elegir la categoría «Tarjeta de crédito» muestra sus campos, sin interruptor aparte.",
    ],
    en: [
      "MSI purchases from the regular expense form: if the chosen wallet is a card with a cut-off, tick \"Interest-free installments\" and you're done.",
      "Each MSI purchase carries its expense category, so the monthly charges count in your budgets and analytics.",
      "While entering an MSI you see live \"≈ $X per month · first charge on day D\", and a confirmation with the first and last charge on save.",
      "Paying the card with more context: when transferring to it you see what's left of the statement and its due date, and on save it tells you whether it's settled or how much is missing.",
      "When creating a card you can register the debt you already carried (\"Current debt\").",
      "Setting up a card is more direct: picking the \"Credit card\" category reveals its fields, no separate toggle.",
    ],
  },
  {
    version: "2.21.0",
    date: "2026-07-02",
    es: [
      "Tarjetas de crédito de verdad: marca una cartera como tarjeta y registra su día de corte, días para pagar, límite de crédito y anualidad.",
      "El detalle de la tarjeta muestra tu deuda, el saldo al corte y cuánto pagar antes de la fecha límite para no generar intereses.",
      "Barra de uso del crédito (verde/ámbar/rojo) y crédito disponible, contando también lo comprometido a meses.",
      "Compras a meses sin intereses (MSI): regístralas una vez y cada mensualidad se carga sola en tu historial en cada corte.",
      "Pagar la tarjeta es tan simple como siempre: una transferencia desde tu cartera de débito.",
    ],
    en: [
      "Real credit cards: mark a wallet as a card and track its cut-off day, days to pay, credit limit and annual fee.",
      "The card's detail shows your debt, the statement balance and how much to pay before the deadline to avoid interest.",
      "Credit usage bar (green/amber/red) and available credit, also counting what's committed to installments.",
      "Interest-free installment purchases (MSI): register them once and each monthly charge posts itself on every cut-off.",
      "Paying the card stays as simple as ever: a transfer from your debit wallet.",
    ],
  },
  {
    version: "2.20.0",
    date: "2026-07-02",
    es: [
      "Metas con fecha límite: pones para cuándo la quieres y te dice cuánto apartar por periodo; te avisa si vas atrasado o si venció.",
      "Tipos de meta: «comprar algo» (al completarla se registra el gasto) o «juntar un fondo» (que puedes pasar a su propia cartera, con estilo).",
      "Apartar a una meta ya no usa montos negativos: ahora hay botones claros de Apartar y Liberar, con aporte sugerido.",
      "Toda caja de dinero muestra el signo $ y el formato con comas y centavos mientras escribes.",
      "Apartados de cartera: una cartera puede tener bolsillos (p. ej. BBVA con un apartado «Viaje a Japón»), que se muestran anidados y se despliegan al tocarlos.",
      "Transacciones: filtro por tipo con botones y por categoría según el tipo; el filtro se recuerda. Los movimientos de apartados aparecen en el historial.",
      "Calendario mejorado: año editable con flechas, ya no se recorta dentro de las ventanas.",
    ],
    en: [
      "Goals with a deadline: set when you want it and it tells you how much to set aside each period; it flags if you're behind or overdue.",
      "Goal types: \"buy something\" (completing it books the expense) or \"build a fund\" (which you can turn into its own wallet, with style).",
      "Adding to a goal no longer uses negative amounts: clear Reserve and Release buttons now, with a suggested contribution.",
      "Every money field shows the $ sign and comma/cents formatting as you type.",
      "Wallet pockets: a wallet can hold pockets (e.g. BBVA with a \"Japan trip\" pocket), shown nested and expandable on tap.",
      "Transactions: filter by type with buttons and by category per type; the filter is remembered. Pocket moves show up in the history.",
      "Better calendar: editable year with arrows, no longer clipped inside dialogs.",
    ],
  },
  {
    version: "2.19.3",
    date: "2026-06-28",
    es: [
      "Corregido: al cambiar el tamaño de cualquier contenedor del tablero (Metas de ahorro, etc.), el nuevo tamaño ahora se guarda y se mantiene al recargar.",
    ],
    en: [
      "Fixed: resizing any dashboard card (Savings goals, etc.) now saves the new size and keeps it after reload.",
    ],
  },
  {
    version: "2.19.1",
    date: "2026-06-28",
    es: [
      "Cambiar contraseña ahora tiene su propia página dedicada, más clara y enfocada.",
      "Botón para volver a Ajustes en las páginas de Apariencia, Categorías y Cambiar contraseña.",
    ],
    en: [
      "Change password now has its own dedicated page, cleaner and more focused.",
      "Back-to-Settings button on the Appearance, Categories and Change password pages.",
    ],
  },
  {
    version: "2.19.0",
    date: "2026-06-27",
    es: [
      "Simulador de inversiones: mira cuánto crecería tu dinero aportando cada mes durante el tiempo que quieras.",
      "Proyección mejorada en cada inversión: ya no sale plana; ves cómo crece a futuro, con zoom para alargar o acortar los años (también a mano).",
      "Simula aportaciones directo en la gráfica de tu inversión («si le meto X al mes…») y mira el resultado al instante.",
      "Metas de inversión: calcula cuánto aportar al mes para llegar a una cantidad.",
      "Comparador: Nu vs CETES vs BONDDIA lado a lado con tasas reales.",
      "Resumen de portafolio con tu retorno anual real (TIR) y distribución por inversión.",
      "Acceso a Metas, Presupuestos y Suscripciones desde el móvil.",
      "Novedades: este mismo aviso de cambios. Puedes apagarlo en Ajustes.",
    ],
    en: [
      "Investment simulator: see how much your money would grow contributing every month for as long as you like.",
      "Better projection on each investment: no longer flat; see it grow into the future, with zoom to stretch or shrink the years (manual too).",
      "Simulate contributions right on your investment's chart (\"if I add X per month…\") and see the result instantly.",
      "Investment goals: work out how much to contribute monthly to reach an amount.",
      "Comparator: Nu vs CETES vs BONDDIA side by side with real rates.",
      "Portfolio summary with your real annual return (XIRR) and breakdown by investment.",
      "Access Goals, Budgets and Subscriptions from mobile.",
      "What's new: this very changelog popup. You can turn it off in Settings.",
    ],
  },
  {
    version: "2.18.0",
    date: "2026-06-26",
    es: [
      "El resumen de suscripciones ahora cuenta solo lo que de verdad pagaste, no el calendario estimado.",
    ],
    en: [
      "The subscriptions summary now counts only what you actually paid, not the estimated calendar.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-06-25",
    es: [
      "Economía histórica, apartados y selector de periodo en el resumen.",
    ],
    en: [
      "Historical overview, earmarks and a period selector on the dashboard.",
    ],
  },
];

const LAST_SEEN_KEY = "finanzas.changelog.lastSeen";
const ENABLED_KEY = "finanzas.changelog.enabled";

/** Whether the auto popup on update is enabled (default true). */
export function changelogEnabled(): boolean {
  return localStorage.getItem(ENABLED_KEY) !== "false";
}
export function setChangelogEnabled(on: boolean): void {
  localStorage.setItem(ENABLED_KEY, on ? "true" : "false");
  emitPrefChange();
}

export function lastSeenVersion(): string | null {
  return localStorage.getItem(LAST_SEEN_KEY);
}
export function markChangelogSeen(version: string): void {
  localStorage.setItem(LAST_SEEN_KEY, version);
}

/** Semver-ish compare: > 0 when a is newer than b. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d !== 0) return d;
  }
  return 0;
}

/** Entries to show automatically: those newer than what the user last saw, but
 *  no newer than the running build (so unreleased notes never leak). On a fresh
 *  install (no record) we show just the current version's entry. */
export function unseenEntries(current: string): ChangelogEntry[] {
  const since = lastSeenVersion();
  if (since === null) {
    return changelog.filter((e) => e.version === current);
  }
  return changelog.filter(
    (e) => compareVersions(e.version, since) > 0 && compareVersions(e.version, current) <= 0,
  );
}

/** Full list to show in Settings, capped at the running build. */
export function visibleEntries(current: string): ChangelogEntry[] {
  return changelog.filter((e) => compareVersions(e.version, current) <= 0);
}

export function localizedChanges(e: ChangelogEntry): string[] {
  return getLocale() === "en" ? e.en : e.es;
}
