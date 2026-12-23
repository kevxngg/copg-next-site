/* Page translations. English is the text already in index.html; every other language
   overrides it key by key and falls back to English for anything missing.
   The language follows the phone or browser (navigator.languages); the picker in the
   top bar overrides it and is remembered. Arabic switches the page to right-to-left. */
(() => {
  const EN_NAMES = { en: 'English', es: 'Spanish', pt: 'Portuguese', fr: 'French', de: 'German', ru: 'Russian', ar: 'Arabic', hi: 'Hindi', id: 'Indonesian', zh: 'Chinese', ja: 'Japanese', ko: 'Korean' };
  const NAMES = { en: 'English', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', id: 'Bahasa Indonesia', zh: '中文', ja: '日本語', ko: '한국어' };
  const RTL = new Set(['ar']);
  const T = {
es: {
nav_how:"Cómo funciona",nav_features:"Funciones",nav_install:"Instalar",nav_faq:"Preguntas",nav_download:"Descargar",lang_label:"Idioma",
hero_eyebrow:"Módulo Zygisk para Android",hero_tag:"Dale a cada app su propio teléfono.",
hero_lead:"Los juegos y apps que elijas creen que corren en otro dispositivo — modelo, CPU, GPU, identificadores, SIM y región — mientras el resto de tu teléfono sigue exactamente igual.",
cta_download:"Descargar la última versión",cta_source:"Ver el código en GitHub",f1:"Código abierto",f2:"Por app",f2d:"nada en todo el sistema",f3:"Sin reiniciar",f3d:"se aplica al abrir la app",
what_k:"Qué es",what_h:"Un buque insignia distinto para cada juego. Tu teléfono real para todo lo demás.",
w1:"Desbloquea lo que los juegos esconden",w1p:"Muchos juegos reservan los modos de altos FPS, los gráficos HD o funciones premium para una lista corta de teléfonos de gama alta. COPG Next hace que el juego vea uno de esos teléfonos, para que ofrezca las opciones que muestra en él.",
w2:"Limitado a un solo proceso",w2p:"Los perfiles solo se aplican dentro de la app que elijas, en el momento en que arranca. No se escribe nada en las particiones del sistema, no se modifica ningún servicio y las demás apps siguen viendo tu dispositivo real.",
w3:"Se maneja desde una WebUI",w3p:"Un panel de control dentro del módulo: elige una app, asígnale un dispositivo, activa opciones y vuelve a abrirla. Los nuevos dispositivos, juegos, CPU y GPU llegan en línea, con su nombre, antes de añadirlos.",
how_k:"Cómo funciona",how_h:"Del toque en el icono al dispositivo falso, en cinco pasos.",
s1:"Zygote inicia la app",s1p:"Toda app de Android nace de zygote. Zygisk (Zygisk Next o ReZygisk) permite que un módulo actúe justo en ese momento, antes de que la app ejecute su propio código.",
s2:"COPG Next revisa su lista",s2p:"Si la app está en tu configuración, se carga su perfil. Si no, el módulo se retira y la app arranca intacta.",
s3:"Se cambian el dispositivo y la CPU",s3p:"Las propiedades del sistema cambian mediante una copia privada solo para ese proceso, y se monta un /proc/cpuinfo falso que solo ve la app.",
s4:"La GPU y la identidad también",s4p:"El nombre de la GPU se reescribe en OpenGL ES, Vulkan, EGL y el driver del fabricante. Los identificadores, DRM, pantalla y red pasan por un motor de hooks que solo se carga en las apps que los usan.",
s5:"Quítala y desaparece",s5p:"Saca una app de la lista y arrancará limpia la próxima vez. Sin reiniciar y sin restos.",
feat_k:"Funciones",feat_h:"Todo lo que una app puede leer de tu teléfono, app por app.",
t_device:"Dispositivo",t_hw:"Hardware",t_display:"Pantalla",t_identity:"Identidad",t_network:"Red",t_privacy:"Privacidad",t_diag:"Diagnóstico",
c1:"Perfiles de dispositivo",c1p:"Marca, modelo, fabricante, fingerprint, SDK y campos avanzados de Build. Al elegir un dispositivo también se activan la CPU y la GPU de su chip real.",
c2p:"Un /proc/cpuinfo falso solo para la app — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 y más — y un modo para bloquear la CPU.",
c3p:"Nombre, fabricante, IDs y versiones del driver de la GPU en todas las vías de lectura conocidas, desde OpenGL ES y Vulkan hasta el driver del fabricante.",
c4:"Tasa de refresco y densidad",c4p:"Los Hz y DPI que lee la app, para juegos que limitan los FPS según lo que creen que puede tu pantalla.",
c5:"Identificadores y DRM",c5p:"Android ID, boot ID, GSF e ID de publicidad, nivel de Widevine, IMEI, IMSI, ICCID y direcciones MAC — derivados o exactos.",
c6:"SIM, región y ubicación",c6p:"Operador y país, idioma y zona horaria, ciudad o punto en el mapa, antena celular, proxy por app y ocultar la VPN.",
c7:"Comportamiento de la app",c7p:"Oculta las opciones de desarrollador y la ubicación simulada, indica Play Store como origen de instalación y ajustes de comodidad mientras juegas.",
c8:"Registro de spoof",c8p:"Mira lo que una app recibe de verdad, parte por parte, con el motivo cuando algo no se aplica y los módulos que estorban.",
feat_note:"El spoof de GPU cambia lo que la app lee. Tu GPU real, sus extensiones y su rendimiento siguen igual. Los FPS u opciones gráficas extra dependen de cada juego y de sus servidores.",
inst_k:"Instalar",inst_h:"Cuatro requisitos, cinco pasos.",need:"Necesitas",r1:"10 o superior · identificadores y región requieren 12+",r2t:"Arquitectura",r3:"KernelSU, APatch o Magisk — solo uno instalado",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"Descarga el ZIP de la última versión.",i2:"Instálalo desde tu gestor root → Módulos → Instalar desde el almacenamiento.",i3:"Reinicia una vez.",i4:"Abre la WebUI → Biblioteca → Paquetes → Añadir, elige la app y asígnale un dispositivo.",i5:"Toca ⋮ → Relanzar con el perfil. Listo.",
inst_note:"Las actualizaciones llegan por tu gestor root como cualquier módulo y conservan tu configuración. El ID del módulo es COPG, así que reemplaza al COPG original en lugar de instalarse a su lado.",
faq_k:"Preguntas",faq_h:"Conviene saber.",
q1:"¿Un juego siempre desbloqueará 120 FPS?",a1:"No. COPG Next cambia lo que el juego lee de tu dispositivo. Qué opciones ofrece para ese dispositivo lo decide el juego y, a menudo, sus servidores.",
q2:"¿Afecta a otras apps o al sistema?",a2:"No. Los perfiles viven dentro del proceso de cada app que añadas. El sistema y las demás apps siguen viendo tu teléfono real.",
q3:"Algo no se aplica. ¿Por dónde empiezo?",a3:"Abre ⋮ → Registro de spoof en la app. Muestra cada parte como aplicada, en parte o sin aplicar, y por qué — por ejemplo otro módulo de LSPosed/Vector con la misma app en su ámbito.",
q4:"¿Es el COPG original?",a4:"No. COPG Next es un fork de código abierto de COPG de Alireza Parsi, con un motor nativo reescrito y funciones nuevas. No incluye, copia ni desbloquea los binarios cerrados ni las funciones PRO del original.",
final_h:"¿Listo para darle a tus juegos un gama alta?",final_p:"Gratis, de código abierto y se actualiza desde tu gestor root.",cta_bug:"Reportar un error",
foot:"COPG Next es un fork de COPG de Alireza Parsi. Para tener todas las funciones originales, apóyalo con una licencia oficial de COPG PRO.",v_latest:"Última versión",v_avail:"{v} disponible"},
pt: {
nav_how:"Como funciona",nav_features:"Recursos",nav_install:"Instalar",nav_faq:"Perguntas",nav_download:"Baixar",lang_label:"Idioma",
hero_eyebrow:"Módulo Zygisk para Android",hero_tag:"Dê a cada app o seu próprio celular.",
hero_lead:"Os jogos e apps que você escolher acreditam que rodam em outro aparelho — modelo, CPU, GPU, identificadores, SIM e região — enquanto o resto do seu celular continua exatamente igual.",
cta_download:"Baixar a versão mais recente",cta_source:"Ver o código no GitHub",f1:"Código aberto",f2:"Por app",f2d:"nada no sistema inteiro",f3:"Sem reiniciar",f3d:"aplica ao abrir o app",
what_k:"O que é",what_h:"Um topo de linha diferente para cada jogo. Seu celular real para todo o resto.",
w1:"Libere o que os jogos escondem",w1p:"Muitos jogos reservam modos de alto FPS, gráficos HD ou recursos premium para uma lista curta de topos de linha. O COPG Next faz o jogo ver um desses aparelhos, para oferecer as opções que mostra nele.",
w2:"Restrito a um processo",w2p:"Os perfis só se aplicam dentro do app escolhido, no momento em que ele abre. Nada é gravado nas partições do sistema, nenhum serviço é alterado e os outros apps continuam vendo seu aparelho real.",
w3:"Controlado por uma WebUI",w3p:"Um painel dentro do módulo: escolha um app, atribua um aparelho, ative opções e reabra. Novos aparelhos, jogos, CPUs e GPUs chegam online, com o nome, antes de você adicioná-los.",
how_k:"Como funciona",how_h:"Do toque no ícone ao aparelho falso, em cinco passos.",
s1:"O zygote inicia o app",s1p:"Todo app Android nasce do zygote. O Zygisk (Zygisk Next ou ReZygisk) deixa um módulo agir nesse instante, antes de o app rodar qualquer código próprio.",
s2:"O COPG Next confere a lista",s2p:"Se o app está na sua configuração, o perfil é carregado. Se não, o módulo sai e o app abre intacto.",
s3:"Aparelho e CPU são trocados",s3p:"As propriedades do sistema mudam por uma cópia privada só desse processo, e um /proc/cpuinfo falso é montado onde apenas o app enxerga.",
s4:"GPU e identidade também",s4p:"O nome da GPU é reescrito em OpenGL ES, Vulkan, EGL e no driver do fabricante. Identificadores, DRM, tela e rede passam por um motor de hooks carregado só nos apps que os usam.",
s5:"Removeu, acabou",s5p:"Tire um app da lista e ele abre limpo na próxima vez. Sem reiniciar, sem restos.",
feat_k:"Recursos",feat_h:"Tudo o que um app pode ler do seu celular, app por app.",
t_device:"Aparelho",t_hw:"Hardware",t_display:"Tela",t_identity:"Identidade",t_network:"Rede",t_privacy:"Privacidade",t_diag:"Diagnóstico",
c1:"Perfis de aparelho",c1p:"Marca, modelo, fabricante, fingerprint, SDK e campos avançados de Build. Escolher um aparelho também ativa a CPU e a GPU do chip real dele.",
c2p:"Um /proc/cpuinfo falso só para o app — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 e mais — além de um modo de bloquear a CPU.",
c3p:"Nome, fabricante, IDs e versões do driver da GPU em todos os caminhos de leitura conhecidos, do OpenGL ES e Vulkan até o driver do fabricante.",
c4:"Taxa de atualização e densidade",c4p:"Os Hz e o DPI que o app lê, para jogos que limitam o FPS pelo que acham que a tela suporta.",
c5:"Identificadores e DRM",c5p:"Android ID, boot ID, GSF e ID de publicidade, nível Widevine, IMEI, IMSI, ICCID e endereços MAC — derivados ou exatos.",
c6:"SIM, região e localização",c6p:"Operadora e país, idioma e fuso horário, cidade ou ponto no mapa, torre de celular, proxy por app e ocultar VPN.",
c7:"Comportamento do app",c7p:"Oculte as opções de desenvolvedor e a localização simulada, informe a Play Store como origem e ajustes de conforto durante o jogo.",
c8:"Relatório de spoof",c8p:"Veja o que um app realmente recebe, parte por parte, com o motivo quando algo não se aplica e os módulos que atrapalham.",
feat_note:"O spoof de GPU muda o que o app lê. Sua GPU real, suas extensões e seu desempenho continuam iguais. FPS ou opções gráficas extras dependem de cada jogo e dos servidores dele.",
inst_k:"Instalar",inst_h:"Quatro requisitos, cinco passos.",need:"Você precisa",r1:"10 ou mais recente · identificadores e região exigem 12+",r2t:"Arquitetura",r3:"KernelSU, APatch ou Magisk — apenas um instalado",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"Baixe o ZIP da versão mais recente.",i2:"Instale pelo gerenciador root → Módulos → Instalar do armazenamento.",i3:"Reinicie uma vez.",i4:"Abra a WebUI → Biblioteca → Pacotes → Adicionar, escolha o app e atribua um aparelho.",i5:"Toque em ⋮ → Reabrir com perfil. Pronto.",
inst_note:"As atualizações chegam pelo gerenciador root como qualquer módulo e mantêm sua configuração. O ID do módulo é COPG, então ele substitui o COPG original em vez de ser instalado ao lado.",
faq_k:"Perguntas",faq_h:"Bom saber.",
q1:"Um jogo sempre vai liberar 120 FPS?",a1:"Não. O COPG Next muda o que o jogo lê do seu aparelho. Quais opções ele oferece é decidido pelo jogo e, muitas vezes, pelos servidores.",
q2:"Afeta outros apps ou o sistema?",a2:"Não. Os perfis vivem dentro do processo de cada app adicionado. O sistema e os outros apps continuam vendo seu celular real.",
q3:"Algo não se aplica. Por onde começo?",a3:"Abra ⋮ → Relatório de spoof no app. Ele mostra cada parte como aplicada, parcial ou não aplicada, e o motivo — por exemplo outro módulo LSPosed/Vector com o mesmo app no escopo.",
q4:"É o COPG original?",a4:"Não. O COPG Next é um fork de código aberto do COPG de Alireza Parsi, com motor nativo reescrito e recursos novos. Não inclui, copia nem desbloqueia os binários fechados nem os recursos PRO do original.",
final_h:"Pronto para dar um topo de linha aos seus jogos?",final_p:"Grátis, de código aberto e atualizado pelo seu gerenciador root.",cta_bug:"Relatar um erro",
foot:"O COPG Next é um fork do COPG de Alireza Parsi. Para ter todos os recursos originais, apoie-o com uma licença oficial COPG PRO.",v_latest:"Versão mais recente",v_avail:"{v} disponível"},
fr: {
nav_how:"Fonctionnement",nav_features:"Fonctions",nav_install:"Installer",nav_faq:"FAQ",nav_download:"Télécharger",lang_label:"Langue",
hero_eyebrow:"Module Zygisk pour Android",hero_tag:"Donnez à chaque app son propre téléphone.",
hero_lead:"Les jeux et apps que vous choisissez croient tourner sur un autre appareil — modèle, CPU, GPU, identifiants, SIM et région — pendant que le reste de votre téléphone reste exactement le même.",
cta_download:"Télécharger la dernière version",cta_source:"Voir le code sur GitHub",f1:"Open source",f2:"Par app",f2d:"rien à l’échelle du système",f3:"Sans redémarrage",f3d:"appliqué au prochain lancement",
what_k:"Ce que c’est",what_h:"Un haut de gamme différent pour chaque jeu. Votre vrai téléphone pour tout le reste.",
w1:"Débloquez ce que les jeux cachent",w1p:"Beaucoup de jeux réservent les modes haute fréquence, les graphismes HD ou des options premium à une courte liste de haut de gamme. COPG Next fait voir l’un d’eux au jeu, pour qu’il propose les options qu’il y affiche.",
w2:"Limité à un seul processus",w2p:"Les profils s’appliquent uniquement dans l’app choisie, au moment de son lancement. Rien n’est écrit dans les partitions système, aucun service n’est modifié et les autres apps voient votre vrai appareil.",
w3:"Piloté depuis une WebUI",w3p:"Un panneau intégré au module : choisissez une app, attribuez-lui un appareil, activez des options et relancez. Nouveaux appareils, jeux, CPU et GPU arrivent en ligne, nommés avant d’être ajoutés.",
how_k:"Fonctionnement",how_h:"Du toucher sur l’icône à l’appareil simulé, en cinq étapes.",
s1:"Zygote lance l’app",s1p:"Chaque app Android naît de zygote. Zygisk (Zygisk Next ou ReZygisk) permet à un module d’agir à cet instant, avant que l’app n’exécute son propre code.",
s2:"COPG Next consulte sa liste",s2p:"Si l’app est dans votre configuration, son profil est chargé. Sinon, le module se retire et l’app démarre intacte.",
s3:"L’appareil et le CPU changent",s3p:"Les propriétés système changent via une copie privée pour ce seul processus, et un faux /proc/cpuinfo est monté là où seule l’app le voit.",
s4:"GPU et identité suivent",s4p:"Le nom du GPU est réécrit dans OpenGL ES, Vulkan, EGL et le pilote du fabricant. Identifiants, DRM, écran et réseau passent par un moteur de hooks chargé seulement dans les apps qui les utilisent.",
s5:"Retirez-la, c’est fini",s5p:"Retirez une app de la liste et elle redémarre propre au prochain lancement. Sans redémarrage, sans traces.",
feat_k:"Fonctions",feat_h:"Tout ce qu’une app peut lire de votre téléphone, app par app.",
t_device:"Appareil",t_hw:"Matériel",t_display:"Écran",t_identity:"Identité",t_network:"Réseau",t_privacy:"Confidentialité",t_diag:"Diagnostic",
c1:"Profils d’appareil",c1p:"Marque, modèle, fabricant, fingerprint, SDK et champs Build avancés. Choisir un appareil active aussi le CPU et le GPU de sa vraie puce.",
c2p:"Un faux /proc/cpuinfo pour l’app seulement — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 et plus — avec un mode de blocage du CPU.",
c3p:"Nom, fabricant, IDs et versions du pilote GPU sur toutes les voies de lecture connues, d’OpenGL ES et Vulkan jusqu’au pilote du fabricant.",
c4:"Fréquence et densité",c4p:"Les Hz et le DPI lus par l’app, pour les jeux qui limitent les FPS selon ce qu’ils pensent de votre écran.",
c5:"Identifiants et DRM",c5p:"Android ID, boot ID, GSF et ID publicitaire, niveau Widevine, IMEI, IMSI, ICCID et adresses MAC — dérivés ou exacts.",
c6:"SIM, région et position",c6p:"Opérateur et pays, langue et fuseau horaire, ville ou point sur la carte, antenne relais, proxy par app et masquage du VPN.",
c7:"Comportement de l’app",c7p:"Masquez les options développeur et la position fictive, indiquez le Play Store comme source et des réglages de confort en jeu.",
c8:"Rapport de spoof",c8p:"Voyez ce qu’une app reçoit vraiment, partie par partie, avec la raison quand quelque chose n’est pas appliqué et les modules qui gênent.",
feat_note:"Le spoof GPU change ce que l’app lit. Votre vrai GPU, ses extensions et ses performances restent les mêmes. Les FPS ou options graphiques en plus dépendent de chaque jeu et de ses serveurs.",
inst_k:"Installer",inst_h:"Quatre prérequis, cinq étapes.",need:"Il vous faut",r1:"10 ou plus récent · identifiants et région exigent 12+",r2t:"Architecture",r3:"KernelSU, APatch ou Magisk — un seul installé",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"Téléchargez le ZIP de la dernière version.",i2:"Installez-le depuis votre gestionnaire root → Modules → Installer depuis le stockage.",i3:"Redémarrez une fois.",i4:"Ouvrez la WebUI → Bibliothèque → Paquets → Ajouter, choisissez l’app et attribuez un appareil.",i5:"Touchez ⋮ → Relancer avec le profil. Terminé.",
inst_note:"Les mises à jour arrivent par votre gestionnaire root comme tout module et gardent votre configuration. L’ID du module est COPG : il remplace le COPG original au lieu de s’installer à côté.",
faq_k:"FAQ",faq_h:"Bon à savoir.",
q1:"Un jeu débloquera-t-il toujours 120 FPS ?",a1:"Non. COPG Next change ce que le jeu lit de votre appareil. Les options proposées sont décidées par le jeu et souvent par ses serveurs.",
q2:"Cela affecte-t-il d’autres apps ou le système ?",a2:"Non. Les profils vivent dans le processus de chaque app ajoutée. Le système et les autres apps voient votre vrai téléphone.",
q3:"Quelque chose n’est pas appliqué. Par où commencer ?",a3:"Ouvrez ⋮ → Rapport de spoof sur l’app. Il indique chaque partie comme appliquée, partielle ou non appliquée, et pourquoi — par exemple un autre module LSPosed/Vector ciblant la même app.",
q4:"Est-ce le COPG original ?",a4:"Non. COPG Next est un fork open source de COPG par Alireza Parsi, avec un moteur natif réécrit et de nouvelles fonctions. Il n’inclut, ne copie ni ne débloque les binaires fermés ou les fonctions PRO de l’original.",
final_h:"Prêt à offrir un haut de gamme à vos jeux ?",final_p:"Gratuit, open source et mis à jour par votre gestionnaire root.",cta_bug:"Signaler un bug",
foot:"COPG Next est un fork de COPG par Alireza Parsi. Pour toutes les fonctions d’origine, soutenez-le avec une licence officielle COPG PRO.",v_latest:"Dernière version",v_avail:"{v} disponible"},
de: {
nav_how:"So funktioniert’s",nav_features:"Funktionen",nav_install:"Installation",nav_faq:"FAQ",nav_download:"Download",lang_label:"Sprache",
hero_eyebrow:"Zygisk-Modul für Android",hero_tag:"Jede App bekommt ihr eigenes Handy.",
hero_lead:"Die Spiele und Apps deiner Wahl glauben, auf einem anderen Gerät zu laufen — Modell, CPU, GPU, Kennungen, SIM und Region — während der Rest deines Handys genau so bleibt, wie er ist.",
cta_download:"Neueste Version herunterladen",cta_source:"Quellcode auf GitHub",f1:"Open Source",f2:"Pro App",f2d:"nichts systemweit",f3:"Kein Neustart",f3d:"gilt beim nächsten Start",
what_k:"Was es ist",what_h:"Ein anderes Flaggschiff für jedes Spiel. Dein echtes Handy für alles andere.",
w1:"Freischalten, was Spiele verstecken",w1p:"Viele Spiele behalten Modi mit hohen FPS, HD-Grafik oder Premium-Stufen einer kurzen Liste von Flaggschiffen vor. COPG Next lässt ein Spiel eines davon sehen, damit es die Optionen anbietet, die es dort zeigt.",
w2:"Auf einen Prozess begrenzt",w2p:"Profile gelten nur in der gewählten App, ab ihrem Start. Nichts wird in Systempartitionen geschrieben, kein Systemdienst verändert, und alle anderen Apps sehen dein echtes Gerät.",
w3:"Gesteuert über ein WebUI",w3p:"Ein Bedienfeld im Modul: App wählen, Gerät zuweisen, Optionen schalten und neu starten. Neue Geräte, Spiele, CPUs und GPUs kommen online, mit Namen, bevor du sie hinzufügst.",
how_k:"So funktioniert’s",how_h:"Vom Tippen aufs Icon bis zum vorgetäuschten Gerät, in fünf Schritten.",
s1:"Zygote startet die App",s1p:"Jede Android-App entsteht aus zygote. Zygisk (Zygisk Next oder ReZygisk) lässt ein Modul genau dann eingreifen, bevor die App eigenen Code ausführt.",
s2:"COPG Next prüft seine Liste",s2p:"Steht die App in deiner Konfiguration, wird ihr Profil geladen. Sonst zieht sich das Modul zurück und die App startet unverändert.",
s3:"Gerät und CPU werden getauscht",s3p:"Systemeigenschaften ändern sich über eine private Kopie nur für diesen Prozess, und eine falsche /proc/cpuinfo wird dort eingebunden, wo nur die App sie sieht.",
s4:"GPU und Identität folgen",s4p:"Der GPU-Name wird in OpenGL ES, Vulkan, EGL und im Herstellertreiber umgeschrieben. Kennungen, DRM, Display und Netzwerk laufen über eine Hook-Engine, die nur in Apps geladen wird, die sie nutzen.",
s5:"Entfernen, und weg",s5p:"Nimm eine App von der Liste, und sie startet beim nächsten Mal sauber. Kein Neustart, keine Reste.",
feat_k:"Funktionen",feat_h:"Alles, was eine App über dein Handy lesen kann, pro App.",
t_device:"Gerät",t_hw:"Hardware",t_display:"Display",t_identity:"Identität",t_network:"Netzwerk",t_privacy:"Privatsphäre",t_diag:"Diagnose",
c1:"Geräteprofile",c1p:"Marke, Modell, Hersteller, Fingerprint, SDK und erweiterte Build-Felder. Die Wahl eines Geräts schaltet auch CPU und GPU seines echten Chips ein.",
c2p:"Eine falsche /proc/cpuinfo nur für die App — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 und mehr — plus ein Modus zum Blockieren der CPU.",
c3p:"GPU-Name, Hersteller, IDs und Treiberversionen auf allen bekannten Lesewegen, von OpenGL ES und Vulkan bis zum Herstellertreiber.",
c4:"Bildrate und Dichte",c4p:"Die Hz und DPI, die die App liest — für Spiele, die FPS danach begrenzen, was sie deinem Bildschirm zutrauen.",
c5:"Kennungen und DRM",c5p:"Android-ID, Boot-ID, GSF- und Werbe-ID, Widevine-Stufe, IMEI, IMSI, ICCID und MAC-Adressen — abgeleitet oder exakt.",
c6:"SIM, Region und Standort",c6p:"Anbieter und Land, Sprache und Zeitzone, Stadt oder Kartenpunkt, Funkzelle, Proxy pro App und verborgenes VPN.",
c7:"App-Verhalten",c7p:"Entwickleroptionen und simulierten Standort verbergen, Play Store als Installationsquelle melden und Komfort-Einstellungen beim Spielen.",
c8:"Spoof-Bericht",c8p:"Sieh, was eine App wirklich bekommt, Teil für Teil, mit dem Grund, wenn etwas nicht greift, und den Modulen, die stören.",
feat_note:"Der GPU-Spoof ändert, was die App liest. Deine echte GPU, ihre Erweiterungen und ihre Leistung bleiben gleich. Zusätzliche FPS oder Grafikoptionen hängen vom Spiel und seinen Servern ab.",
inst_k:"Installation",inst_h:"Vier Voraussetzungen, fünf Schritte.",need:"Du brauchst",r1:"10 oder neuer · Kennungen und Region brauchen 12+",r2t:"Architektur",r3:"KernelSU, APatch oder Magisk — nur eines installiert",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"Lade das ZIP der neuesten Version herunter.",i2:"Installiere es im Root-Manager → Module → Aus Speicher installieren.",i3:"Einmal neu starten.",i4:"WebUI öffnen → Bibliothek → Pakete → Hinzufügen, App wählen und Gerät zuweisen.",i5:"Tippe auf ⋮ → Mit Profil neu starten. Fertig.",
inst_note:"Updates kommen wie bei jedem Modul über den Root-Manager und behalten deine Konfiguration. Die Modul-ID ist COPG, es ersetzt also das originale COPG statt daneben installiert zu werden.",
faq_k:"FAQ",faq_h:"Gut zu wissen.",
q1:"Schaltet ein Spiel immer 120 FPS frei?",a1:"Nein. COPG Next ändert, was das Spiel über dein Gerät liest. Welche Optionen es anbietet, entscheiden das Spiel und oft seine Server.",
q2:"Betrifft es andere Apps oder das System?",a2:"Nein. Profile leben im Prozess jeder hinzugefügten App. System und alle anderen Apps sehen dein echtes Handy.",
q3:"Etwas greift nicht. Wo fange ich an?",a3:"Öffne ⋮ → Spoof-Bericht bei der App. Er zeigt jeden Teil als angewendet, teilweise oder nicht angewendet, und warum — etwa ein anderes LSPosed/Vector-Modul mit derselben App im Scope.",
q4:"Ist das das originale COPG?",a4:"Nein. COPG Next ist ein Open-Source-Fork von COPG von Alireza Parsi, mit neu geschriebener nativer Engine und neuen Funktionen. Es enthält, kopiert oder entsperrt keine geschlossenen Binärdateien oder PRO-Funktionen des Originals.",
final_h:"Bereit, deinen Spielen ein Flaggschiff zu geben?",final_p:"Kostenlos, Open Source und per Root-Manager aktualisiert.",cta_bug:"Fehler melden",
foot:"COPG Next ist ein Fork von COPG von Alireza Parsi. Für alle Originalfunktionen unterstütze ihn mit einer offiziellen COPG-PRO-Lizenz.",v_latest:"Neueste Version",v_avail:"{v} verfügbar"},
ru: {
nav_how:"Как работает",nav_features:"Возможности",nav_install:"Установка",nav_faq:"Вопросы",nav_download:"Скачать",lang_label:"Язык",
hero_eyebrow:"Модуль Zygisk для Android",hero_tag:"Каждому приложению — свой телефон.",
hero_lead:"Выбранные игры и приложения считают, что работают на другом устройстве — модель, CPU, GPU, идентификаторы, SIM и регион, — а остальной телефон остаётся точно таким же.",
cta_download:"Скачать последнюю версию",cta_source:"Исходный код на GitHub",f1:"Открытый код",f2:"Для каждого приложения",f2d:"ничего в масштабе системы",f3:"Без перезагрузки",f3d:"при следующем запуске",
what_k:"Что это",what_h:"Свой флагман для каждой игры. Ваш настоящий телефон — для всего остального.",
w1:"Открывает то, что скрывают игры",w1p:"Многие игры оставляют режимы высокой частоты кадров, HD-графику или премиум-опции для короткого списка флагманов. COPG Next показывает игре один из них, чтобы она предложила те же настройки.",
w2:"Только в одном процессе",w2p:"Профили действуют только внутри выбранного приложения с момента его запуска. Ничего не пишется в системные разделы, системные службы не меняются, остальные приложения видят ваше настоящее устройство.",
w3:"Управление через WebUI",w3p:"Панель управления внутри модуля: выберите приложение, назначьте устройство, включите опции и перезапустите. Новые устройства, игры, CPU и GPU приходят онлайн и показываются по названию до добавления.",
how_k:"Как работает",how_h:"От нажатия на значок до подменённого устройства — пять шагов.",
s1:"Zygote запускает приложение",s1p:"Каждое Android-приложение создаётся из zygote. Zygisk (Zygisk Next или ReZygisk) позволяет модулю сработать именно в этот момент, до запуска собственного кода приложения.",
s2:"COPG Next проверяет список",s2p:"Если приложение есть в конфигурации, загружается его профиль. Если нет — модуль выгружается, и приложение запускается нетронутым.",
s3:"Подменяются устройство и CPU",s3p:"Системные свойства меняются через приватную копию только для этого процесса, а поддельный /proc/cpuinfo монтируется там, где его видит только приложение.",
s4:"GPU и идентификаторы тоже",s4p:"Имя GPU переписывается в OpenGL ES, Vulkan, EGL и драйвере производителя. Идентификаторы, DRM, экран и сеть идут через движок хуков, который загружается только в нужные приложения.",
s5:"Удалили — и всё",s5p:"Уберите приложение из списка, и при следующем запуске оно будет чистым. Без перезагрузки и следов.",
feat_k:"Возможности",feat_h:"Всё, что приложение может узнать о вашем телефоне, — отдельно для каждого.",
t_device:"Устройство",t_hw:"Железо",t_display:"Экран",t_identity:"Идентичность",t_network:"Сеть",t_privacy:"Приватность",t_diag:"Диагностика",
c1:"Профили устройств",c1p:"Бренд, модель, производитель, fingerprint, SDK и расширенные поля Build. Выбор устройства включает и CPU с GPU его настоящего чипа.",
c2p:"Поддельный /proc/cpuinfo только для приложения — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 и другие — и режим блокировки CPU.",
c3p:"Имя, производитель, ID и версии драйвера GPU на всех известных путях чтения — от OpenGL ES и Vulkan до драйвера производителя.",
c4:"Частота и плотность",c4p:"Герцы и DPI, которые читает приложение, — для игр, ограничивающих FPS по возможностям экрана.",
c5:"Идентификаторы и DRM",c5p:"Android ID, boot ID, GSF и рекламный ID, уровень Widevine, IMEI, IMSI, ICCID и MAC-адреса — производные или точные.",
c6:"SIM, регион и местоположение",c6p:"Оператор и страна, язык и часовой пояс, город или точка на карте, вышка связи, прокси для приложения и скрытие VPN.",
c7:"Поведение приложения",c7p:"Скрытие параметров разработчика и фиктивного местоположения, источник установки Play Store и удобные настройки во время игры.",
c8:"Отчёт о подмене",c8p:"Посмотрите, что приложение получает на самом деле, по частям, с причиной, если что-то не применилось, и модулями, которые мешают.",
feat_note:"Подмена GPU меняет то, что читает приложение. Настоящий GPU, его расширения и производительность не меняются. Дополнительные FPS и графика зависят от игры и её серверов.",
inst_k:"Установка",inst_h:"Четыре требования, пять шагов.",need:"Нужно",r1:"10 или новее · идентификаторам и региону нужна 12+",r2t:"Архитектура",r3:"KernelSU, APatch или Magisk — только что-то одно",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"Скачайте ZIP последней версии.",i2:"Установите его в root-менеджере → Модули → Установить из хранилища.",i3:"Перезагрузитесь один раз.",i4:"Откройте WebUI → Библиотека → Пакеты → Добавить, выберите приложение и назначьте устройство.",i5:"Нажмите ⋮ → Перезапустить с профилем. Готово.",
inst_note:"Обновления приходят через root-менеджер, как у любого модуля, и сохраняют настройки. ID модуля — COPG, поэтому он заменяет оригинальный COPG, а не ставится рядом.",
faq_k:"Вопросы",faq_h:"Полезно знать.",
q1:"Игра всегда откроет 120 FPS?",a1:"Нет. COPG Next меняет то, что игра узнаёт об устройстве. Какие настройки она предложит, решает сама игра и часто её серверы.",
q2:"Это влияет на другие приложения или систему?",a2:"Нет. Профили живут внутри процесса каждого добавленного приложения. Система и другие приложения видят ваш настоящий телефон.",
q3:"Что-то не применилось. С чего начать?",a3:"Откройте ⋮ → Отчёт о подмене для приложения. Он покажет каждую часть как применённую, частично или не применённую и причину — например, другой модуль LSPosed/Vector с тем же приложением в области действия.",
q4:"Это оригинальный COPG?",a4:"Нет. COPG Next — форк COPG от Alireza Parsi с открытым кодом, переписанным нативным движком и новыми функциями. Он не содержит, не копирует и не разблокирует закрытые бинарники и PRO-функции оригинала.",
final_h:"Готовы дать своим играм флагман?",final_p:"Бесплатно, с открытым кодом и обновляется через root-менеджер.",cta_bug:"Сообщить об ошибке",
foot:"COPG Next — форк COPG от Alireza Parsi. Чтобы получить все оригинальные функции, поддержите автора официальной лицензией COPG PRO.",v_latest:"Последняя версия",v_avail:"Доступна {v}"},
ar: {
nav_how:"طريقة العمل",nav_features:"الميزات",nav_install:"التثبيت",nav_faq:"الأسئلة",nav_download:"تنزيل",lang_label:"اللغة",
hero_eyebrow:"وحدة Zygisk لنظام Android",hero_tag:"امنح كل تطبيق هاتفه الخاص.",
hero_lead:"الألعاب والتطبيقات التي تختارها تعتقد أنها تعمل على جهاز آخر — الطراز والمعالج ومعالج الرسوم والمعرّفات وشريحة SIM والمنطقة — بينما يبقى باقي هاتفك كما هو تمامًا.",
cta_download:"تنزيل أحدث إصدار",cta_source:"عرض الشيفرة على GitHub",f1:"مفتوح المصدر",f2:"لكل تطبيق",f2d:"لا شيء على مستوى النظام",f3:"دون إعادة تشغيل",f3d:"يُطبَّق عند الفتح التالي",
what_k:"ما هو",what_h:"هاتف رائد مختلف لكل لعبة، وهاتفك الحقيقي لكل ما عدا ذلك.",
w1:"افتح ما تخفيه الألعاب",w1p:"كثير من الألعاب تحتفظ بأوضاع الإطارات العالية والرسومات عالية الدقة والميزات المميزة لقائمة قصيرة من الهواتف الرائدة. يجعل COPG Next اللعبة ترى أحدها لتعرض الخيارات نفسها.",
w2:"محصور في عملية واحدة",w2p:"تُطبَّق الملفات الشخصية داخل التطبيق الذي تختاره فقط، لحظة تشغيله. لا يُكتب شيء في أقسام النظام، ولا تُعدَّل أي خدمة، وتبقى التطبيقات الأخرى ترى جهازك الحقيقي.",
w3:"يُدار من واجهة WebUI",w3p:"لوحة تحكم داخل الوحدة: اختر تطبيقًا، وعيّن له جهازًا، وفعّل الخيارات، ثم أعد تشغيله. تصل الأجهزة والألعاب والمعالجات الجديدة عبر الإنترنت بأسمائها قبل إضافتها.",
how_k:"طريقة العمل",how_h:"من لمس الأيقونة إلى الجهاز المزيّف، في خمس خطوات.",
s1:"‏Zygote يبدأ التطبيق",s1p:"كل تطبيق Android ينشأ من zygote. يتيح Zygisk ‏(Zygisk Next أو ReZygisk) للوحدة أن تعمل في تلك اللحظة، قبل أن يشغّل التطبيق أي شيفرة خاصة به.",
s2:"‏COPG Next يراجع قائمته",s2p:"إذا كان التطبيق في إعداداتك يُحمَّل ملفه الشخصي، وإلا تنسحب الوحدة ويبدأ التطبيق دون أي تغيير.",
s3:"تبديل الجهاز والمعالج",s3p:"تتغير خصائص النظام عبر نسخة خاصة لتلك العملية وحدها، ويُركَّب ملف ‎/proc/cpuinfo‎ مزيّف لا يراه إلا التطبيق.",
s4:"ومعالج الرسوم والهوية أيضًا",s4p:"يُعاد كتابة اسم معالج الرسوم في OpenGL ES وVulkan وEGL وتعريف الشركة المصنّعة. وتمر المعرّفات وDRM والشاشة والشبكة عبر محرك خطافات يُحمَّل فقط في التطبيقات التي تستخدمها.",
s5:"احذفه فيختفي",s5p:"أزل التطبيق من القائمة وسيبدأ نظيفًا في المرة التالية. دون إعادة تشغيل ودون بقايا.",
feat_k:"الميزات",feat_h:"كل ما يمكن لتطبيق أن يقرأه عن هاتفك، لكل تطبيق على حدة.",
t_device:"الجهاز",t_hw:"العتاد",t_display:"الشاشة",t_identity:"الهوية",t_network:"الشبكة",t_privacy:"الخصوصية",t_diag:"التشخيص",
c1:"ملفات الأجهزة",c1p:"العلامة والطراز والشركة المصنّعة والبصمة وSDK وحقول Build المتقدمة. اختيار جهاز يفعّل أيضًا معالج ومعالج رسوم شريحته الحقيقية.",
c2p:"ملف ‎/proc/cpuinfo‎ مزيّف للتطبيق وحده — Snapdragon 8 Gen 3 و8 Elite و8 Elite Gen 5 وغيرها — مع وضع لحظر المعالج.",
c3p:"اسم معالج الرسوم ومصنّعه ومعرّفاته وإصدارات تعريفه في كل مسارات القراءة المعروفة، من OpenGL ES وVulkan حتى تعريف الشركة المصنّعة.",
c4:"معدل التحديث والكثافة",c4p:"الهرتز وDPI اللذان يقرأهما التطبيق، للألعاب التي تحدّ الإطارات حسب ما تظنه عن شاشتك.",
c5:"المعرّفات وDRM",c5p:"Android ID وboot ID وGSF ومعرّف الإعلانات ومستوى Widevine وIMEI وIMSI وICCID وعناوين MAC — مشتقة أو محددة.",
c6:"الشريحة والمنطقة والموقع",c6p:"المشغّل والبلد، اللغة والمنطقة الزمنية، مدينة أو نقطة على الخريطة، برج الاتصال، وكيل لكل تطبيق وإخفاء VPN.",
c7:"سلوك التطبيق",c7p:"إخفاء خيارات المطوّر والموقع الوهمي، وإظهار متجر Play مصدرًا للتثبيت، وإعدادات راحة أثناء اللعب.",
c8:"تقرير التزييف",c8p:"شاهد ما يتلقاه التطبيق فعلًا، جزءًا بجزء، مع السبب عندما لا يُطبَّق شيء، والوحدات التي تعترض الطريق.",
feat_note:"تزييف معالج الرسوم يغيّر ما يقرأه التطبيق فقط. يبقى معالجك الحقيقي وامتداداته وأداؤه كما هي. الإطارات أو الخيارات الإضافية تعتمد على كل لعبة وخوادمها.",
inst_k:"التثبيت",inst_h:"أربعة متطلبات، خمس خطوات.",need:"تحتاج إلى",r1:"‏10 أو أحدث · المعرّفات والمنطقة تحتاج 12+",r2t:"البنية",r3:"KernelSU أو APatch أو Magisk — واحد فقط مثبّت",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"نزّل ملف ZIP من أحدث إصدار.",i2:"ثبّته من مدير الروت ← الوحدات ← التثبيت من التخزين.",i3:"أعد التشغيل مرة واحدة.",i4:"افتح WebUI ← المكتبة ← الحزم ← إضافة، واختر التطبيق وعيّن له جهازًا.",i5:"اضغط ⋮ ← إعادة التشغيل بالملف الشخصي. انتهى.",
inst_note:"تصل التحديثات عبر مدير الروت مثل أي وحدة وتحتفظ بإعداداتك. معرّف الوحدة هو COPG، لذا تحل محل COPG الأصلي بدل أن تُثبَّت بجانبه.",
faq_k:"الأسئلة",faq_h:"من المفيد معرفته.",
q1:"هل ستفتح اللعبة دائمًا 120 إطارًا؟",a1:"لا. يغيّر COPG Next ما تقرأه اللعبة عن جهازك. أما الخيارات التي تعرضها فتقررها اللعبة وغالبًا خوادمها.",
q2:"هل يؤثر على تطبيقات أخرى أو على النظام؟",a2:"لا. تعيش الملفات الشخصية داخل عملية كل تطبيق تضيفه. يبقى النظام وبقية التطبيقات ترى هاتفك الحقيقي.",
q3:"شيء ما لا يُطبَّق. من أين أبدأ؟",a3:"افتح ⋮ ← تقرير التزييف في التطبيق. يعرض كل جزء: مطبَّق أو جزئي أو غير مطبَّق، مع السبب — مثل وحدة LSPosed/Vector أخرى تستهدف التطبيق نفسه.",
q4:"هل هذا COPG الأصلي؟",a4:"لا. ‏COPG Next نسخة مفتوحة المصدر متفرعة من COPG لـ Alireza Parsi، بمحرك أصلي مُعاد كتابته وميزات جديدة. لا تتضمن ولا تنسخ ولا تفتح الملفات المغلقة أو ميزات PRO في الأصل.",
final_h:"مستعد لتمنح ألعابك هاتفًا رائدًا؟",final_p:"مجاني ومفتوح المصدر ويُحدَّث عبر مدير الروت.",cta_bug:"الإبلاغ عن خطأ",
foot:"‏COPG Next نسخة متفرعة من COPG لـ Alireza Parsi. للحصول على كل الميزات الأصلية، ادعمه بترخيص COPG PRO الرسمي.",v_latest:"أحدث إصدار",v_avail:"‏{v} متاح"},
hi: {
nav_how:"यह कैसे काम करता है",nav_features:"फ़ीचर",nav_install:"इंस्टॉल",nav_faq:"सवाल",nav_download:"डाउनलोड",lang_label:"भाषा",
hero_eyebrow:"Android के लिए Zygisk मॉड्यूल",hero_tag:"हर ऐप को उसका अपना फ़ोन दें।",
hero_lead:"आपके चुने गेम और ऐप मानते हैं कि वे किसी दूसरे डिवाइस पर चल रहे हैं — मॉडल, CPU, GPU, पहचान, SIM और क्षेत्र — जबकि आपका बाकी फ़ोन बिल्कुल वैसा ही रहता है।",
cta_download:"नया वर्ज़न डाउनलोड करें",cta_source:"GitHub पर सोर्स देखें",f1:"ओपन सोर्स",f2:"हर ऐप के लिए",f2d:"पूरे सिस्टम पर कुछ नहीं",f3:"रीबूट नहीं",f3d:"अगली बार खुलने पर लागू",
what_k:"यह क्या है",what_h:"हर गेम के लिए अलग फ़्लैगशिप। बाकी सबके लिए आपका असली फ़ोन।",
w1:"गेम जो छिपाते हैं, उसे खोलें",w1p:"कई गेम हाई-FPS मोड, HD ग्राफ़िक्स या प्रीमियम फ़ीचर कुछ चुनिंदा फ़्लैगशिप फ़ोन के लिए रखते हैं। COPG Next गेम को उनमें से एक दिखाता है, ताकि वह वही विकल्प दे।",
w2:"सिर्फ़ एक प्रोसेस तक",w2p:"प्रोफ़ाइल सिर्फ़ चुने गए ऐप के अंदर, उसके शुरू होते ही लागू होती है। सिस्टम पार्टिशन में कुछ नहीं लिखा जाता, कोई सिस्टम सर्विस नहीं बदलती, और बाकी ऐप आपका असली डिवाइस देखते हैं।",
w3:"WebUI से कंट्रोल",w3p:"मॉड्यूल के अंदर कंट्रोल पैनल: ऐप चुनें, डिवाइस दें, विकल्प चालू करें और फिर से खोलें। नए डिवाइस, गेम, CPU और GPU ऑनलाइन आते हैं, जोड़ने से पहले नाम के साथ दिखते हैं।",
how_k:"यह कैसे काम करता है",how_h:"आइकन टैप करने से नकली डिवाइस तक, पाँच कदम में।",
s1:"Zygote ऐप शुरू करता है",s1p:"हर Android ऐप zygote से बनता है। Zygisk (Zygisk Next या ReZygisk) मॉड्यूल को ठीक उसी पल काम करने देता है, ऐप का अपना कोड चलने से पहले।",
s2:"COPG Next अपनी सूची देखता है",s2p:"अगर ऐप आपकी कॉन्फ़िगरेशन में है तो उसकी प्रोफ़ाइल लोड होती है। नहीं तो मॉड्यूल हट जाता है और ऐप बिना बदलाव के खुलता है।",
s3:"डिवाइस और CPU बदलते हैं",s3p:"सिस्टम प्रॉपर्टी सिर्फ़ उसी प्रोसेस की निजी कॉपी से बदलती हैं, और नकली /proc/cpuinfo वहीं माउंट होता है जहाँ सिर्फ़ ऐप उसे देखता है।",
s4:"GPU और पहचान भी",s4p:"GPU का नाम OpenGL ES, Vulkan, EGL और निर्माता के ड्राइवर में बदला जाता है। पहचान, DRM, डिस्प्ले और नेटवर्क एक हुक इंजन से जाते हैं, जो सिर्फ़ ज़रूरत वाले ऐप में लोड होता है।",
s5:"हटाएँ, और ख़त्म",s5p:"ऐप को सूची से हटाएँ और अगली बार वह साफ़ खुलेगा। न रीबूट, न कोई बचा हुआ बदलाव।",
feat_k:"फ़ीचर",feat_h:"एक ऐप आपके फ़ोन के बारे में जो कुछ पढ़ सकता है, हर ऐप के लिए अलग।",
t_device:"डिवाइस",t_hw:"हार्डवेयर",t_display:"डिस्प्ले",t_identity:"पहचान",t_network:"नेटवर्क",t_privacy:"प्राइवेसी",t_diag:"जाँच",
c1:"डिवाइस प्रोफ़ाइल",c1p:"ब्रांड, मॉडल, निर्माता, फ़िंगरप्रिंट, SDK और एडवांस्ड Build फ़ील्ड। डिवाइस चुनने पर उसकी असली चिप का CPU और GPU भी चालू होता है।",
c2p:"सिर्फ़ ऐप के लिए नकली /proc/cpuinfo — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 और अन्य — साथ में CPU ब्लॉक मोड।",
c3p:"GPU का नाम, निर्माता, ID और ड्राइवर वर्ज़न, हर ज्ञात रास्ते पर — OpenGL ES और Vulkan से लेकर निर्माता के ड्राइवर तक।",
c4:"रिफ़्रेश रेट और डेंसिटी",c4p:"ऐप जो Hz और DPI पढ़ता है — उन गेम के लिए जो स्क्रीन के हिसाब से FPS सीमित करते हैं।",
c5:"पहचान और DRM",c5p:"Android ID, boot ID, GSF और विज्ञापन ID, Widevine लेवल, IMEI, IMSI, ICCID और MAC पते — निकाले हुए या सटीक।",
c6:"SIM, क्षेत्र और लोकेशन",c6p:"ऑपरेटर और देश, भाषा और टाइम ज़ोन, शहर या मैप पर जगह, सेल टावर, हर ऐप के लिए प्रॉक्सी और VPN छिपाना।",
c7:"ऐप का व्यवहार",c7p:"डेवलपर विकल्प और नकली लोकेशन छिपाएँ, Play Store को इंस्टॉल स्रोत बताएँ, और गेम के दौरान आराम वाली सेटिंग।",
c8:"स्पूफ़ रिपोर्ट",c8p:"देखें कि ऐप को सच में क्या मिलता है, हिस्सा-दर-हिस्सा, कुछ लागू न होने का कारण और रुकावट डालने वाले मॉड्यूल।",
feat_note:"GPU स्पूफ़ सिर्फ़ वही बदलता है जो ऐप पढ़ता है। आपका असली GPU, उसके एक्सटेंशन और परफ़ॉर्मेंस वैसे ही रहते हैं। अतिरिक्त FPS या ग्राफ़िक्स हर गेम और उसके सर्वर पर निर्भर हैं।",
inst_k:"इंस्टॉल",inst_h:"चार ज़रूरतें, पाँच कदम।",need:"आपको चाहिए",r1:"10 या नया · पहचान और क्षेत्र के लिए 12+",r2t:"आर्किटेक्चर",r3:"KernelSU, APatch या Magisk — सिर्फ़ एक",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"नए वर्ज़न का ZIP डाउनलोड करें।",i2:"रूट मैनेजर → मॉड्यूल → स्टोरेज से इंस्टॉल करें।",i3:"एक बार रीबूट करें।",i4:"WebUI खोलें → लाइब्रेरी → पैकेज → जोड़ें, ऐप चुनें और डिवाइस दें।",i5:"⋮ → प्रोफ़ाइल के साथ फिर से खोलें। हो गया।",
inst_note:"अपडेट किसी भी मॉड्यूल की तरह रूट मैनेजर से आते हैं और आपकी सेटिंग बनी रहती है। मॉड्यूल ID COPG है, इसलिए यह मूल COPG की जगह लेता है।",
faq_k:"सवाल",faq_h:"जानना ज़रूरी है।",
q1:"क्या गेम हमेशा 120 FPS खोलेगा?",a1:"नहीं। COPG Next बदलता है कि गेम आपके डिवाइस के बारे में क्या पढ़ता है। कौन से विकल्प मिलेंगे, यह गेम और अक्सर उसके सर्वर तय करते हैं।",
q2:"क्या इससे दूसरे ऐप या सिस्टम पर असर पड़ता है?",a2:"नहीं। प्रोफ़ाइल सिर्फ़ जोड़े गए हर ऐप के प्रोसेस में रहती है। सिस्टम और बाकी ऐप आपका असली फ़ोन देखते हैं।",
q3:"कुछ लागू नहीं हुआ। कहाँ से शुरू करूँ?",a3:"ऐप पर ⋮ → स्पूफ़ रिपोर्ट खोलें। यह हर हिस्से को लागू, आंशिक या लागू नहीं दिखाता है, कारण के साथ — जैसे कोई दूसरा LSPosed/Vector मॉड्यूल उसी ऐप पर।",
q4:"क्या यह मूल COPG है?",a4:"नहीं। COPG Next, Alireza Parsi के COPG का ओपन-सोर्स फ़ोर्क है, नए नेटिव इंजन और नए फ़ीचर के साथ। इसमें मूल के बंद बाइनरी या PRO फ़ीचर शामिल, कॉपी या अनलॉक नहीं किए गए हैं।",
final_h:"अपने गेम को फ़्लैगशिप देने के लिए तैयार?",final_p:"मुफ़्त, ओपन सोर्स और रूट मैनेजर से अपडेट।",cta_bug:"बग रिपोर्ट करें",
foot:"COPG Next, Alireza Parsi के COPG का फ़ोर्क है। सभी मूल फ़ीचर के लिए आधिकारिक COPG PRO लाइसेंस से उनका समर्थन करें।",v_latest:"नया वर्ज़न",v_avail:"{v} उपलब्ध"},
id: {
nav_how:"Cara kerja",nav_features:"Fitur",nav_install:"Pasang",nav_faq:"FAQ",nav_download:"Unduh",lang_label:"Bahasa",
hero_eyebrow:"Modul Zygisk untuk Android",hero_tag:"Beri setiap aplikasi ponselnya sendiri.",
hero_lead:"Game dan aplikasi pilihanmu mengira berjalan di perangkat lain — model, CPU, GPU, pengenal, SIM, dan wilayah — sementara bagian lain ponselmu tetap sama persis.",
cta_download:"Unduh versi terbaru",cta_source:"Lihat kode di GitHub",f1:"Sumber terbuka",f2:"Per aplikasi",f2d:"tidak ada yang sistem-wide",f3:"Tanpa reboot",f3d:"berlaku saat dibuka lagi",
what_k:"Apa ini",what_h:"Flagship berbeda untuk tiap game. Ponsel aslimu untuk yang lain.",
w1:"Buka yang disembunyikan game",w1p:"Banyak game menyimpan mode FPS tinggi, grafis HD, atau fitur premium untuk daftar pendek ponsel flagship. COPG Next membuat game melihat salah satunya, agar menawarkan opsi yang sama.",
w2:"Hanya dalam satu proses",w2p:"Profil hanya berlaku di dalam aplikasi pilihanmu, saat aplikasi dimulai. Tidak ada yang ditulis ke partisi sistem, tidak ada layanan yang diubah, dan aplikasi lain tetap melihat perangkat aslimu.",
w3:"Dikelola dari WebUI",w3p:"Panel kontrol di dalam modul: pilih aplikasi, tetapkan perangkat, aktifkan opsi, lalu buka ulang. Perangkat, game, CPU, dan GPU baru datang online, dengan nama, sebelum kamu menambahkannya.",
how_k:"Cara kerja",how_h:"Dari ketukan ikon ke perangkat palsu, dalam lima langkah.",
s1:"Zygote memulai aplikasi",s1p:"Setiap aplikasi Android lahir dari zygote. Zygisk (Zygisk Next atau ReZygisk) membuat modul bisa bekerja tepat saat itu, sebelum aplikasi menjalankan kodenya sendiri.",
s2:"COPG Next memeriksa daftarnya",s2p:"Jika aplikasi ada di konfigurasimu, profilnya dimuat. Jika tidak, modul mundur dan aplikasi mulai tanpa perubahan.",
s3:"Perangkat dan CPU ditukar",s3p:"Properti sistem berubah lewat salinan pribadi hanya untuk proses itu, dan /proc/cpuinfo palsu dipasang di tempat yang hanya dilihat aplikasi.",
s4:"GPU dan identitas ikut",s4p:"Nama GPU ditulis ulang di OpenGL ES, Vulkan, EGL, dan driver pabrikan. Pengenal, DRM, layar, dan jaringan lewat mesin hook yang hanya dimuat di aplikasi yang memakainya.",
s5:"Hapus, dan hilang",s5p:"Keluarkan aplikasi dari daftar dan ia mulai bersih saat dibuka lagi. Tanpa reboot, tanpa sisa.",
feat_k:"Fitur",feat_h:"Semua yang bisa dibaca aplikasi tentang ponselmu, per aplikasi.",
t_device:"Perangkat",t_hw:"Perangkat keras",t_display:"Layar",t_identity:"Identitas",t_network:"Jaringan",t_privacy:"Privasi",t_diag:"Diagnostik",
c1:"Profil perangkat",c1p:"Merek, model, pabrikan, fingerprint, SDK, dan kolom Build lanjutan. Memilih perangkat juga mengaktifkan CPU dan GPU dari chip aslinya.",
c2p:"/proc/cpuinfo palsu khusus aplikasi — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5, dan lainnya — plus mode blokir CPU.",
c3p:"Nama, vendor, ID, dan versi driver GPU di semua jalur baca yang diketahui, dari OpenGL ES dan Vulkan hingga driver pabrikan.",
c4:"Refresh rate dan densitas",c4p:"Hz dan DPI yang dibaca aplikasi, untuk game yang membatasi FPS sesuai perkiraan kemampuan layarmu.",
c5:"Pengenal dan DRM",c5p:"Android ID, boot ID, GSF dan ID iklan, level Widevine, IMEI, IMSI, ICCID, dan alamat MAC — turunan atau persis.",
c6:"SIM, wilayah, dan lokasi",c6p:"Operator dan negara, bahasa dan zona waktu, kota atau titik peta, menara seluler, proxy per aplikasi, dan menyembunyikan VPN.",
c7:"Perilaku aplikasi",c7p:"Sembunyikan opsi pengembang dan lokasi palsu, laporkan Play Store sebagai sumber instal, dan pengaturan nyaman saat bermain.",
c8:"Laporan spoof",c8p:"Lihat apa yang benar-benar diterima aplikasi, bagian demi bagian, dengan alasan bila ada yang tidak berlaku dan modul yang mengganggu.",
feat_note:"Spoof GPU mengubah apa yang dibaca aplikasi. GPU aslimu, ekstensinya, dan performanya tetap sama. FPS atau opsi grafis tambahan tergantung tiap game dan servernya.",
inst_k:"Pasang",inst_h:"Empat syarat, lima langkah.",need:"Kamu butuh",r1:"10 atau lebih baru · pengenal dan wilayah butuh 12+",r2t:"Arsitektur",r3:"KernelSU, APatch, atau Magisk — hanya satu",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"Unduh ZIP dari versi terbaru.",i2:"Pasang dari manajer root → Modul → Pasang dari penyimpanan.",i3:"Reboot sekali.",i4:"Buka WebUI → Pustaka → Paket → Tambah, pilih aplikasi dan tetapkan perangkat.",i5:"Ketuk ⋮ → Buka ulang dengan profil. Selesai.",
inst_note:"Pembaruan datang lewat manajer root seperti modul lain dan menyimpan konfigurasimu. ID modulnya COPG, jadi menggantikan COPG asli, bukan dipasang di sebelahnya.",
faq_k:"FAQ",faq_h:"Perlu diketahui.",
q1:"Apakah game selalu membuka 120 FPS?",a1:"Tidak. COPG Next mengubah apa yang dibaca game tentang perangkatmu. Opsi yang ditawarkan ditentukan oleh game dan sering oleh servernya.",
q2:"Apakah memengaruhi aplikasi lain atau sistem?",a2:"Tidak. Profil hidup di dalam proses tiap aplikasi yang ditambahkan. Sistem dan aplikasi lain tetap melihat ponsel aslimu.",
q3:"Ada yang tidak berlaku. Mulai dari mana?",a3:"Buka ⋮ → Laporan spoof di aplikasi. Laporan menunjukkan tiap bagian berlaku, sebagian, atau tidak, beserta alasannya — misalnya modul LSPosed/Vector lain yang menargetkan aplikasi yang sama.",
q4:"Apakah ini COPG asli?",a4:"Bukan. COPG Next adalah fork sumber terbuka dari COPG karya Alireza Parsi, dengan mesin native baru dan fitur baru. Tidak menyertakan, menyalin, atau membuka biner tertutup maupun fitur PRO aslinya.",
final_h:"Siap memberi game-mu flagship?",final_p:"Gratis, sumber terbuka, dan diperbarui lewat manajer root.",cta_bug:"Laporkan bug",
foot:"COPG Next adalah fork dari COPG karya Alireza Parsi. Untuk semua fitur aslinya, dukung dia dengan lisensi resmi COPG PRO.",v_latest:"Versi terbaru",v_avail:"{v} tersedia"},
zh: {
nav_how:"工作原理",nav_features:"功能",nav_install:"安装",nav_faq:"常见问题",nav_download:"下载",lang_label:"语言",
hero_eyebrow:"Android 的 Zygisk 模块",hero_tag:"让每个应用都拥有自己的手机。",
hero_lead:"你选择的游戏和应用会以为自己运行在另一台设备上——型号、CPU、GPU、标识符、SIM 卡和地区——而手机的其他部分完全保持原样。",
cta_download:"下载最新版本",cta_source:"在 GitHub 查看源码",f1:"开源",f2:"按应用",f2d:"不影响整个系统",f3:"无需重启",f3d:"下次启动时生效",
what_k:"这是什么",what_h:"每个游戏一台不同的旗舰机，其他一切仍是你的真机。",
w1:"解锁游戏隐藏的内容",w1p:"许多游戏只为少数旗舰机开放高帧率、高清画质或高级选项。COPG Next 让游戏看到其中一台，从而提供相同的选项。",
w2:"只作用于一个进程",w2p:"配置只在你选择的应用启动时、在其内部生效。不写入系统分区，不修改系统服务，其他应用看到的仍是你的真实设备。",
w3:"通过 WebUI 管理",w3p:"模块内置的控制面板：选择应用、分配设备、开关选项并重新启动。新的设备、游戏、CPU 和 GPU 会在线推送，添加前会列出名称。",
how_k:"工作原理",how_h:"从点击图标到伪装设备，只需五步。",
s1:"Zygote 启动应用",s1p:"每个 Android 应用都由 zygote 派生。Zygisk（Zygisk Next 或 ReZygisk）让模块在这一刻运行，早于应用自身的任何代码。",
s2:"COPG Next 检查列表",s2p:"如果应用在你的配置中，就加载它的配置；否则模块自行卸载，应用原样启动。",
s3:"替换设备和 CPU",s3p:"系统属性通过仅属于该进程的私有副本修改，伪造的 /proc/cpuinfo 只挂载在该应用可见的位置。",
s4:"GPU 和身份随之改变",s4p:"GPU 名称在 OpenGL ES、Vulkan、EGL 和厂商驱动中被改写。标识符、DRM、显示和网络通过钩子引擎处理，且只加载到需要它们的应用中。",
s5:"移除即恢复",s5p:"把应用移出列表，下次启动即恢复干净。无需重启，不留痕迹。",
feat_k:"功能",feat_h:"应用能读取的关于手机的一切，都可按应用设置。",
t_device:"设备",t_hw:"硬件",t_display:"显示",t_identity:"身份",t_network:"网络",t_privacy:"隐私",t_diag:"诊断",
c1:"设备配置",c1p:"品牌、型号、制造商、指纹、SDK 及高级 Build 字段。选择设备时也会启用其真实芯片的 CPU 和 GPU。",
c2p:"仅对应用可见的伪造 /proc/cpuinfo——Snapdragon 8 Gen 3、8 Elite、8 Elite Gen 5 等——以及屏蔽 CPU 模式。",
c3p:"GPU 名称、厂商、ID 和驱动版本，覆盖所有已知读取路径，从 OpenGL ES、Vulkan 到厂商驱动。",
c4:"刷新率与密度",c4p:"应用读取的刷新率和 DPI，适用于根据屏幕能力限制帧率的游戏。",
c5:"标识符与 DRM",c5p:"Android ID、boot ID、GSF 与广告 ID、Widevine 级别、IMEI、IMSI、ICCID 和 MAC 地址——派生或指定。",
c6:"SIM、地区与位置",c6p:"运营商和国家、语言和时区、城市或地图位置、基站、按应用代理以及隐藏 VPN。",
c7:"应用行为",c7p:"隐藏开发者选项和模拟位置，报告 Play 商店为安装来源，并在游戏时提供舒适设置。",
c8:"伪装报告",c8p:"逐项查看应用实际收到的内容，未生效时给出原因，并列出造成干扰的模块。",
feat_note:"GPU 伪装只改变应用读取到的信息。你的真实 GPU、扩展和性能保持不变。额外的帧率或画质选项取决于各个游戏及其服务器。",
inst_k:"安装",inst_h:"四个条件，五个步骤。",need:"你需要",r1:"10 或更高 · 标识符和地区需要 12+",r2t:"架构",r3:"KernelSU、APatch 或 Magisk——只能安装一个",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"从最新版本下载 ZIP。",i2:"在 root 管理器中 → 模块 → 从存储安装。",i3:"重启一次。",i4:"打开 WebUI → 库 → 应用包 → 添加，选择应用并分配设备。",i5:"点击 ⋮ → 使用配置重新启动。完成。",
inst_note:"更新会像其他模块一样通过 root 管理器推送，并保留你的配置。模块 ID 为 COPG，因此会替换原版 COPG，而不是并存安装。",
faq_k:"常见问题",faq_h:"值得了解。",
q1:"游戏一定能解锁 120 帧吗？",a1:"不一定。COPG Next 改变的是游戏读取到的设备信息。游戏为该设备提供哪些选项，由游戏本身、通常也由其服务器决定。",
q2:"会影响其他应用或系统吗？",a2:"不会。配置只存在于你添加的每个应用的进程中。系统和其他应用看到的仍是你的真实手机。",
q3:"某项没有生效，从哪里开始排查？",a3:"在应用上打开 ⋮ → 伪装报告。它会显示每一项是已生效、部分生效还是未生效，以及原因——例如另一个 LSPosed/Vector 模块作用于同一应用。",
q4:"这是原版 COPG 吗？",a4:"不是。COPG Next 是 Alireza Parsi 所作 COPG 的开源分支，重写了原生引擎并加入新功能。它不包含、不复制、也不解锁原版的闭源二进制文件或 PRO 功能。",
final_h:"准备好让你的游戏用上旗舰机了吗？",final_p:"免费、开源，并通过 root 管理器更新。",cta_bug:"报告问题",
foot:"COPG Next 是 Alireza Parsi 所作 COPG 的分支。如需原版全部功能，请购买官方 COPG PRO 许可支持作者。",v_latest:"最新版本",v_avail:"{v} 已发布"},
ja: {
nav_how:"仕組み",nav_features:"機能",nav_install:"インストール",nav_faq:"よくある質問",nav_download:"ダウンロード",lang_label:"言語",
hero_eyebrow:"Android 向け Zygisk モジュール",hero_tag:"アプリごとに、専用のスマホを。",
hero_lead:"選んだゲームやアプリは、別の端末で動いていると認識します——機種、CPU、GPU、識別子、SIM、地域まで。スマホのほかの部分はそのままです。",
cta_download:"最新版をダウンロード",cta_source:"GitHub でソースを見る",f1:"オープンソース",f2:"アプリ単位",f2d:"システム全体には影響なし",f3:"再起動不要",f3d:"次回起動時に反映",
what_k:"これは何か",what_h:"ゲームごとに別のフラッグシップを。それ以外はいつものスマホで。",
w1:"ゲームが隠す設定を解放",w1p:"多くのゲームは、高フレームレートや高画質、プレミアム設定を一部のフラッグシップ機だけに用意しています。COPG Next はゲームにその機種を見せ、同じ設定を選べるようにします。",
w2:"ひとつのプロセスだけに作用",w2p:"プロファイルは選んだアプリの中だけで、起動した瞬間から適用されます。システム領域には何も書き込まず、システムサービスも変更しません。ほかのアプリは本当の端末を見たままです。",
w3:"WebUI で管理",w3p:"モジュール内蔵のコントロールパネルで、アプリを選び、端末を割り当て、オプションを切り替えて再起動するだけ。新しい端末、ゲーム、CPU、GPU はオンラインで届き、追加前に名前が表示されます。",
how_k:"仕組み",how_h:"アイコンをタップしてから偽装された端末になるまで、5 ステップ。",
s1:"Zygote がアプリを起動",s1p:"Android アプリはすべて zygote から生まれます。Zygisk（Zygisk Next または ReZygisk）により、アプリ自身のコードが動く前のその瞬間にモジュールが動作できます。",
s2:"COPG Next がリストを確認",s2p:"アプリが設定にあればプロファイルを読み込み、なければモジュールは外れてアプリはそのまま起動します。",
s3:"端末と CPU を入れ替え",s3p:"システムプロパティはそのプロセス専用のコピーで変更され、偽の /proc/cpuinfo はアプリからだけ見える場所にマウントされます。",
s4:"GPU と識別情報も",s4p:"GPU 名は OpenGL ES、Vulkan、EGL、メーカーのドライバーで書き換えられます。識別子、DRM、ディスプレイ、ネットワークは、必要なアプリにだけ読み込まれるフックエンジンで処理されます。",
s5:"外せば元どおり",s5p:"リストから外せば、次回の起動でクリーンな状態に戻ります。再起動も痕跡もありません。",
feat_k:"機能",feat_h:"アプリがスマホについて読み取れるものすべてを、アプリごとに。",
t_device:"端末",t_hw:"ハードウェア",t_display:"ディスプレイ",t_identity:"識別情報",t_network:"ネットワーク",t_privacy:"プライバシー",t_diag:"診断",
c1:"端末プロファイル",c1p:"ブランド、機種、メーカー、フィンガープリント、SDK、詳細な Build 項目。端末を選ぶと、実際のチップの CPU と GPU も有効になります。",
c2p:"アプリ専用の偽の /proc/cpuinfo——Snapdragon 8 Gen 3、8 Elite、8 Elite Gen 5 など——と CPU ブロックモード。",
c3p:"GPU 名、ベンダー、ID、ドライバーバージョンを、OpenGL ES や Vulkan からメーカーのドライバーまで既知のすべての経路で。",
c4:"リフレッシュレートと解像度",c4p:"アプリが読み取る Hz と DPI。画面性能でフレームレートを制限するゲームに。",
c5:"識別子と DRM",c5p:"Android ID、boot ID、GSF と広告 ID、Widevine レベル、IMEI、IMSI、ICCID、MAC アドレス——派生値または指定値。",
c6:"SIM・地域・位置情報",c6p:"キャリアと国、言語とタイムゾーン、都市や地図上の地点、基地局、アプリ別プロキシ、VPN の非表示。",
c7:"アプリの動作",c7p:"開発者オプションと仮の位置情報を隠し、インストール元を Play ストアに。プレイ中の快適設定も。",
c8:"偽装レポート",c8p:"アプリが実際に受け取っている内容を項目ごとに確認。適用されない理由や、邪魔しているモジュールも表示します。",
feat_note:"GPU の偽装は、アプリが読み取る情報だけを変えます。実際の GPU、拡張機能、性能は変わりません。追加のフレームレートや画質設定は、各ゲームとそのサーバー次第です。",
inst_k:"インストール",inst_h:"4 つの条件と 5 つのステップ。",need:"必要なもの",r1:"10 以降 · 識別子と地域は 12 以降",r2t:"アーキテクチャ",r3:"KernelSU、APatch、Magisk のいずれかひとつ",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"最新版の ZIP をダウンロード。",i2:"root マネージャー → モジュール → ストレージからインストール。",i3:"一度だけ再起動。",i4:"WebUI → ライブラリ → パッケージ → 追加 で、アプリを選んで端末を割り当て。",i5:"⋮ → プロファイルで再起動 をタップ。完了です。",
inst_note:"アップデートはほかのモジュールと同じく root マネージャーから届き、設定は保持されます。モジュール ID は COPG なので、元の COPG と並べずに置き換えます。",
faq_k:"よくある質問",faq_h:"知っておきたいこと。",
q1:"ゲームは必ず 120 FPS になりますか？",a1:"いいえ。COPG Next はゲームが端末について読み取る情報を変えます。どの設定を出すかは、ゲームと多くの場合そのサーバーが決めます。",
q2:"ほかのアプリやシステムに影響しますか？",a2:"いいえ。プロファイルは追加した各アプリのプロセスの中だけにあります。システムとほかのアプリは本当のスマホを見たままです。",
q3:"適用されない項目があります。どこから確認すれば？",a3:"アプリの ⋮ → 偽装レポート を開いてください。各項目を適用済み・一部・未適用で示し、理由も表示します——たとえば同じアプリを対象にした別の LSPosed/Vector モジュールなど。",
q4:"これはオリジナルの COPG ですか？",a4:"いいえ。COPG Next は Alireza Parsi 氏の COPG をもとにしたオープンソースのフォークで、ネイティブエンジンを書き直し、新機能を加えています。オリジナルの非公開バイナリや PRO 機能は含まず、コピーも解除もしません。",
final_h:"あなたのゲームにフラッグシップを。",final_p:"無料・オープンソースで、root マネージャーから更新できます。",cta_bug:"不具合を報告",
foot:"COPG Next は Alireza Parsi 氏の COPG のフォークです。オリジナルの全機能を使うには、公式 COPG PRO ライセンスで作者を応援してください。",v_latest:"最新版",v_avail:"{v} 公開中"},
ko: {
nav_how:"작동 방식",nav_features:"기능",nav_install:"설치",nav_faq:"FAQ",nav_download:"다운로드",lang_label:"언어",
hero_eyebrow:"Android용 Zygisk 모듈",hero_tag:"앱마다 각자의 휴대폰을.",
hero_lead:"선택한 게임과 앱은 다른 기기에서 실행된다고 인식합니다 — 모델, CPU, GPU, 식별자, SIM, 지역까지. 휴대폰의 나머지는 그대로입니다.",
cta_download:"최신 버전 다운로드",cta_source:"GitHub에서 소스 보기",f1:"오픈 소스",f2:"앱별 적용",f2d:"시스템 전체에는 영향 없음",f3:"재부팅 불필요",f3d:"다음 실행 시 적용",
what_k:"무엇인가요",what_h:"게임마다 다른 플래그십을. 나머지는 원래 휴대폰 그대로.",
w1:"게임이 숨긴 옵션을 열기",w1p:"많은 게임이 고주사율 모드, HD 그래픽, 프리미엄 옵션을 일부 플래그십에만 제공합니다. COPG Next는 게임이 그중 한 기기를 보게 해 같은 옵션을 제공하도록 합니다.",
w2:"하나의 프로세스에만",w2p:"프로필은 선택한 앱 안에서만, 실행되는 순간부터 적용됩니다. 시스템 파티션에 아무것도 쓰지 않고 시스템 서비스도 바꾸지 않으며, 다른 앱은 실제 기기를 그대로 봅니다.",
w3:"WebUI로 관리",w3p:"모듈에 내장된 제어판: 앱을 고르고, 기기를 지정하고, 옵션을 켠 뒤 다시 실행하세요. 새 기기, 게임, CPU, GPU는 온라인으로 도착하며 추가 전에 이름이 표시됩니다.",
how_k:"작동 방식",how_h:"아이콘을 누르는 순간부터 위장된 기기까지, 다섯 단계.",
s1:"Zygote가 앱을 시작",s1p:"모든 Android 앱은 zygote에서 만들어집니다. Zygisk(Zygisk Next 또는 ReZygisk)는 앱 자체 코드가 실행되기 전, 바로 그 순간에 모듈이 동작하게 합니다.",
s2:"COPG Next가 목록 확인",s2p:"앱이 설정에 있으면 프로필을 불러오고, 없으면 모듈이 물러나 앱이 그대로 시작됩니다.",
s3:"기기와 CPU 교체",s3p:"시스템 속성은 그 프로세스만의 개인 사본으로 바뀌고, 가짜 /proc/cpuinfo는 앱만 볼 수 있는 곳에 마운트됩니다.",
s4:"GPU와 신원 정보도",s4p:"GPU 이름은 OpenGL ES, Vulkan, EGL, 제조사 드라이버에서 다시 쓰입니다. 식별자, DRM, 디스플레이, 네트워크는 필요한 앱에만 로드되는 후킹 엔진을 거칩니다.",
s5:"빼면 원래대로",s5p:"목록에서 앱을 빼면 다음 실행 때 깨끗하게 시작합니다. 재부팅도, 흔적도 없습니다.",
feat_k:"기능",feat_h:"앱이 휴대폰에 대해 읽을 수 있는 모든 것을, 앱별로.",
t_device:"기기",t_hw:"하드웨어",t_display:"디스플레이",t_identity:"신원",t_network:"네트워크",t_privacy:"개인정보",t_diag:"진단",
c1:"기기 프로필",c1p:"브랜드, 모델, 제조사, 핑거프린트, SDK, 고급 Build 항목. 기기를 고르면 실제 칩의 CPU와 GPU도 함께 켜집니다.",
c2p:"앱 전용 가짜 /proc/cpuinfo — Snapdragon 8 Gen 3, 8 Elite, 8 Elite Gen 5 등 — 와 CPU 차단 모드.",
c3p:"GPU 이름, 제조사, ID, 드라이버 버전을 OpenGL ES와 Vulkan부터 제조사 드라이버까지 알려진 모든 경로에서.",
c4:"주사율과 밀도",c4p:"앱이 읽는 Hz와 DPI. 화면 성능에 따라 FPS를 제한하는 게임용.",
c5:"식별자와 DRM",c5p:"Android ID, boot ID, GSF와 광고 ID, Widevine 레벨, IMEI, IMSI, ICCID, MAC 주소 — 파생값 또는 지정값.",
c6:"SIM, 지역, 위치",c6p:"통신사와 국가, 언어와 시간대, 도시나 지도 위치, 기지국, 앱별 프록시, VPN 숨기기.",
c7:"앱 동작",c7p:"개발자 옵션과 가상 위치를 숨기고, 설치 출처를 Play 스토어로 보고하며, 게임 중 편의 설정을 제공합니다.",
c8:"위장 보고서",c8p:"앱이 실제로 받는 내용을 항목별로 확인하고, 적용되지 않은 이유와 방해하는 모듈을 보여 줍니다.",
feat_note:"GPU 위장은 앱이 읽는 정보만 바꿉니다. 실제 GPU, 확장 기능, 성능은 그대로입니다. 추가 FPS나 그래픽 옵션은 게임과 서버에 따라 다릅니다.",
inst_k:"설치",inst_h:"네 가지 조건, 다섯 단계.",need:"필요한 것",r1:"10 이상 · 식별자와 지역은 12 이상",r2t:"아키텍처",r3:"KernelSU, APatch, Magisk 중 하나만",r4:"Zygisk Next · ReZygisk · NeoZygisk · Magisk",
i1:"최신 버전의 ZIP을 다운로드하세요.",i2:"루트 관리자 → 모듈 → 저장소에서 설치.",i3:"한 번 재부팅하세요.",i4:"WebUI → 라이브러리 → 패키지 → 추가에서 앱을 고르고 기기를 지정하세요.",i5:"⋮ → 프로필로 다시 실행을 누르면 끝.",
inst_note:"업데이트는 다른 모듈처럼 루트 관리자로 오며 설정이 유지됩니다. 모듈 ID가 COPG이므로 원래 COPG 옆에 설치되지 않고 대체합니다.",
faq_k:"FAQ",faq_h:"알아 두면 좋은 점.",
q1:"게임이 항상 120 FPS를 여나요?",a1:"아니요. COPG Next는 게임이 기기에 대해 읽는 정보를 바꿉니다. 어떤 옵션을 제공할지는 게임과 흔히 그 서버가 결정합니다.",
q2:"다른 앱이나 시스템에 영향이 있나요?",a2:"아니요. 프로필은 추가한 각 앱의 프로세스 안에만 있습니다. 시스템과 다른 앱은 실제 휴대폰을 그대로 봅니다.",
q3:"적용되지 않는 항목이 있어요. 어디부터 볼까요?",a3:"앱에서 ⋮ → 위장 보고서를 여세요. 각 항목을 적용됨, 일부, 적용 안 됨으로 보여 주고 이유도 알려 줍니다 — 예를 들어 같은 앱을 대상으로 하는 다른 LSPosed/Vector 모듈.",
q4:"원래 COPG인가요?",a4:"아니요. COPG Next는 Alireza Parsi의 COPG를 기반으로 한 오픈 소스 포크로, 네이티브 엔진을 새로 쓰고 기능을 더했습니다. 원본의 비공개 바이너리나 PRO 기능은 포함·복사·해제하지 않습니다.",
final_h:"게임에 플래그십을 선물할 준비되셨나요?",final_p:"무료이며 오픈 소스이고, 루트 관리자로 업데이트됩니다.",cta_bug:"버그 신고",
foot:"COPG Next는 Alireza Parsi의 COPG 포크입니다. 원본의 모든 기능을 원하시면 공식 COPG PRO 라이선스로 개발자를 응원해 주세요.",v_latest:"최신 버전",v_avail:"{v} 출시"}
  };

  // Texts of the WebUI section and guide (guide-i18n/*.json, bundled by build.js).
  for (const [l, v] of Object.entries(window.SITE_TOUR || {})) if (T[l]) Object.assign(T[l], v);

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const EN = {};
  for (const el of nodes) if (!(el.dataset.i18n in EN)) EN[el.dataset.i18n] = el.textContent;
  EN.v_latest = 'Latest release'; EN.v_avail = '{v} available';
  const KEY = 'copg-site-lang';

  // Static per-language pages (es/, ru/…) are fixed to their language; see build.js.
  const PAGE = document.documentElement.dataset.pageLang;
  const GUIDE = 'guide' in document.documentElement.dataset;   // webui/ pages: static in every language

  function detect() {
    if (PAGE) return PAGE;
    try { const saved = localStorage.getItem(KEY); if (saved && (saved === 'en' || T[saved])) return saved; } catch (_) {}
    for (const l of navigator.languages || [navigator.language || 'en']) {
      const base = String(l).toLowerCase().split('-')[0];
      if (base === 'en' || T[base]) return base;
    }
    return 'en';
  }
  let lang = detect(), version = null;
  const t = k => (T[lang] && T[lang][k]) || EN[k] || '';

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.has(lang) ? 'rtl' : 'ltr';
    for (const el of nodes) el.textContent = t(el.dataset.i18n);
    document.querySelectorAll('[data-version]').forEach(el => { el.textContent = version ? t('v_avail').replace('{v}', version) : t('v_latest'); });
    const cur = document.querySelector('.lang__cur');
    if (cur) cur.textContent = NAMES[lang];
    document.querySelectorAll('.lang__opt').forEach(o => o.setAttribute('aria-selected', String(o.dataset.lang === lang)));
    const menu = document.querySelector('.lang__menu'); if (menu) menu.setAttribute('aria-label', t('lang_label'));
    if (!GUIDE) document.title = 'COPG Next — ' + t('hero_eyebrow') + ' · ' + t('hero_tag');
  }

  // Custom menu: the native <select> list can't be styled.
  const box = document.querySelector('.lang'), btn = document.getElementById('lang'), menu = box && box.querySelector('.lang__menu');
  if (box && btn && menu) {
    const check = '<svg class="lang__check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    for (const code of Object.keys(NAMES)) {
      const li = document.createElement('li');
      li.className = 'lang__opt'; li.role = 'option'; li.dataset.lang = code; li.id = 'lang-' + code;
      
      li.innerHTML = '<span class="lang__code"></span><span class="lang__name"><span></span>' + (code === 'en' ? '' : '<small lang="en" dir="ltr"></small>') + '</span>' + check;
      li.querySelector('.lang__code').textContent = code;
      const nm = li.querySelector('.lang__name > span'); nm.textContent = NAMES[code]; nm.lang = code; if (RTL.has(code)) nm.dir = 'rtl';
      const sm = li.querySelector('small'); if (sm) sm.textContent = EN_NAMES[code];
      menu.append(li);
    }
    const opts = [...menu.children];
    let active = -1;
    const setActive = i => { active = (i + opts.length) % opts.length; opts.forEach((o, k) => o.classList.toggle('is-active', k === active)); opts[active].scrollIntoView({ block: 'nearest' }); menu.setAttribute('aria-activedescendant', opts[active].id); };
    let hideTimer;
    const open = () => { clearTimeout(hideTimer); menu.hidden = false; void menu.offsetWidth; box.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); setActive(opts.findIndex(o => o.dataset.lang === lang)); menu.focus({ preventScroll: true }); };
    const close = (focusBtn) => { if (!box.classList.contains('is-open')) return; box.classList.remove('is-open'); clearTimeout(hideTimer); hideTimer = setTimeout(() => { menu.hidden = true; }, 160); btn.setAttribute('aria-expanded', 'false'); opts.forEach(o => o.classList.remove('is-active')); if (focusBtn) btn.focus(); };
    const choose = code => { lang = code; try { localStorage.setItem(KEY, lang); } catch (_) {} if (GUIDE) { if (lang !== PAGE) location.href = (PAGE === 'en' ? '../' : '../../') + (lang === 'en' ? '' : lang + '/') + 'webui/' + location.hash; else close(true); return; } if (PAGE && lang !== PAGE) { location.href = '../' + (lang === 'en' ? '' : lang + '/'); return; } apply(); close(true); };
    btn.addEventListener('click', () => (box.classList.contains('is-open') ? close() : open()));
    btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    menu.addEventListener('click', e => { const o = e.target.closest('.lang__opt'); if (o) choose(o.dataset.lang); });
    menu.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
      else if (e.key === 'End') { e.preventDefault(); setActive(opts.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (active >= 0) choose(opts[active].dataset.lang); }
      else if (e.key === 'Escape' || e.key === 'Tab') close(e.key === 'Escape');
    });
    document.addEventListener('pointerdown', e => { if (!box.contains(e.target)) close(); });
  }
  window.SiteI18n = { setVersion(v) { version = v; apply(); } };
  apply();
})();
