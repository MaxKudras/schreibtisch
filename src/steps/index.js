// Reihenfolge aller Schritte. Neue Schritte HINTEN anhängen.
// Jeder Schritt baut auf allen vorherigen auf (Schritt N = Schritte 0..N nacheinander ausgeführt).
import raum from './00-raum.js';
import decke from './01-decke.js';
import lTisch from './02-l-tisch.js';
import handschalter from './03-handschalter.js';
import platteZarge from './04-platte-zarge.js';
import unterplatte from './05-unterplatte-boxen.js';
import unterplatteKuerzen from './06-unterplatte-kuerzen.js';
import kabelklappe from './07-kabelklappe.js';
import kabelweg from './08-kabelweg.js';
import magnetschiene from './09-magnetschiene.js';
import zeichenbrett from './10-zeichenbrett.js';
import klappfaecher from './11-klappfaecher.js';
import muell from './12-muell.js';
import monitore from './13-monitore.js';
import streamdeck from './14-streamdeck.js';
import kontrollzentrum from './15-kontrollzentrum.js';
import licht from './16-licht.js';
import regal from './17-regal.js';
import skadis from './18-skadis.js';
import kuenstlerecke from './19-kuenstlerecke.js';
import schraenke from './20-schraenke.js';
import drucker from './21-3d-drucker.js';
import homelab from './22-homelab.js';
import keilAuszuege from './23-keil-auszuege.js';
import werkflaechen from './24-werkflaechen.js';
import ordnungsplan from './25-ordnungsplan.js';
import skadisGross from './26-skadis-gross.js';
import monitoreEcht from './27-monitore-echt.js';
import arbeitsplatz from './28-arbeitsplatz.js';
import airbrush from './29-airbrush-kammer.js';
import bedienung from './30-bedienung.js';
import schieneRundum from './31-magnetschiene-rundum.js';
import organizer from './32-organizer.js';
import klappSchubladen from './33-klapp-schubladen.js';
import pc from './34-pc.js';
import laufband from './35-laufband.js';
import fussstuetze from './36-fussstuetze.js';
import schreibtischmatte from './37-schreibtischmatte.js';
import usbHub from './38-usb-hub.js';
import dockingstation from './39-dockingstation.js';
import ladestation from './40-ladestation.js';
import handyhalterung from './41-handyhalterung.js';
import totenkopfBrille from './42-totenkopf-brille.js';
import headsetStaender from './43-headset-staender.js';
import controllerHalter from './44-controller-halter.js';
import usv from './45-usv.js';
import lautsprecher from './46-lautsprecher.js';
import mikrofon from './47-mikrofon.js';
import webcam from './48-webcam.js';
import kameralicht from './49-kameralicht.js';
import ambienteLicht from './50-ambiente-licht.js';
import pflanzenDeko from './51-pflanzen-deko.js';
import kuenstlerlicht from './52-kuenstlerlicht.js';
import schranklicht from './53-schranklicht.js';
import getraenke from './54-getraenke.js';
import handballenauflage from './55-handballenauflage.js';
import monitorlichtMehr from './56-monitorlicht-mehr.js';
import arbeitsleuchte from './57-arbeitsleuchte.js';
import smarthomePanel from './58-smarthome-panel.js';
import ethernetSwitch from './59-ethernet-switch.js';
import ladeflaeche from './60-ladeflaeche.js';
import dokumentenhalter from './61-dokumentenhalter.js';
import miniRegal from './62-mini-regal.js';
import luftqualitaet from './63-luftqualitaet.js';
import fussHaengematte from './64-fuss-haengematte.js';
import skadisErgaenzung from './65-skadis-ergaenzung.js';
import werkstattSet from './66-werkstatt-set.js';
import kunstFarben from './67-kunst-farben.js';
import kabelhalter from './68-kabelhalter.js';
import kvm from './69-kvm.js';
import stauraumPlan from './70-stauraum-plan.js';
import regalHintenWeg from './71-regal-hinten-weg.js';
import seitenTurm from './72-seiten-turm.js';
import kabeldurchlass from './73-kabeldurchlass.js';
import monitoreUnten from './76-monitore-unten.js';
import kameraUnten from './75-kamera-unten.js';
import aufraeumen from './74-aufraeumen.js';
import geraeteStapel from './77-geraete-stapel.js';
import kontrollzentrum2 from './78-kontrollzentrum-2.js';
import handyTutorial from './79-handy-tutorial.js';
import neonWeg from './80-neon-weg.js';
import stuhl from './81-stuhl.js';
import lautsprecherNeu from './82-lautsprecher-neu.js';
import eckRegalL from './83-eck-regal-l.js';
import pultBruecke from './84-pult-bruecke.js';
import monitorlichtRegler from './85-monitorlicht-regler.js';
import stromSmart from './86-strom-smart.js';
import ablageKleinkram from './87-ablage-kleinkram.js';
import projektlager from './88-projektlager.js';
import luftfeuchte from './89-luftfeuchte.js';
import tageslichtFenster from './90-tageslicht-fenster.js';
import zauberstab from './91-zauberstab.js';
import whiteboardMobil from './92-whiteboard-mobil.js';
import druckerArchiv from './93-drucker-archiv.js';
import beinfreiheit from './94-beinfreiheit.js';
import seitenAuszug from './95-seiten-auszug.js';

export const steps = [
  raum,
  decke,
  lTisch,
  handschalter,
  platteZarge,
  unterplatte,
  unterplatteKuerzen,
  kabelklappe,
  kabelweg,
  magnetschiene,
  zeichenbrett,
  klappfaecher,
  muell,
  monitore,
  streamdeck,
  kontrollzentrum,
  licht,
  regal,
  skadis,
  kuenstlerecke,
  schraenke,
  drucker,
  homelab,
  keilAuszuege,
  werkflaechen,
  ordnungsplan,
  skadisGross,
  monitoreEcht,
  arbeitsplatz,
  airbrush,
  bedienung,
  schieneRundum,
  organizer,
  klappSchubladen,
  pc,
  laufband,
  fussstuetze,
  schreibtischmatte,
  usbHub,
  dockingstation,
  ladestation,
  handyhalterung,
  totenkopfBrille,
  headsetStaender,
  controllerHalter,
  usv,
  lautsprecher,
  mikrofon,
  webcam,
  kameralicht,
  ambienteLicht,
  pflanzenDeko,
  kuenstlerlicht,
  schranklicht,
  getraenke,
  handballenauflage,
  monitorlichtMehr,
  arbeitsleuchte,
  smarthomePanel,
  ethernetSwitch,
  ladeflaeche,
  dokumentenhalter,
  miniRegal,
  luftqualitaet,
  fussHaengematte,
  skadisErgaenzung,
  werkstattSet,
  kunstFarben,
  kabelhalter,
  kvm,
  stauraumPlan,
  regalHintenWeg,
  seitenTurm,
  kabeldurchlass,
  aufraeumen,
  kameraUnten,
  monitoreUnten,
  geraeteStapel,
  kontrollzentrum2,
  handyTutorial,
  neonWeg,
  stuhl,
  lautsprecherNeu,
  eckRegalL,
  pultBruecke,
  monitorlichtRegler,
  stromSmart,
  ablageKleinkram,
  projektlager,
  luftfeuchte,
  tageslichtFenster,
  zauberstab,
  whiteboardMobil,
  druckerArchiv,
  beinfreiheit,
  seitenAuszug,
];
