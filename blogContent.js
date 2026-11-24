/**
 * Local enriched blog content.
 * Keyed by blog ID — merged with API data so the app always
 * shows detailed descriptions even if the backend entries are thin.
 *
 * IDs 2–11 correspond to backend /blogs entries.
 * IDs 100+ are local-only articles (added to the list by blogUtils).
 *
 * Sources: Toerroenen 2025 (CrowdICE thesis, Appendix 3);
 *          Prowse & Gridley 1993; Huusko et al. 2007;
 *          Beltaos 2008; Lindenschmidt 2020.
 */

// Local image map — keys used by [LOCALIMG:key|caption] tags in content
export const LOCAL_IMAGES = {
  citizen_science: require("./assets/citizen_science.png"),
};

const LOCAL_BLOGS = {
  /* ── id 2 — About CrowdICE ────────────────────────────── */
  2: {
    title_en: "CrowdICE project",
    title_fi: "CrowdICE-hanke",
    content_en:
      "CrowdICE is a citizen science project to collect hydrological monitoring data regarding river ice and ice-related flooding. Through data collection, extended knowledge of river ice history, current situation and future expectations is aimed to be achieved.\n\n" +
      "Website, app and material have been developed in cooperation between the Hydrology, Ecology and Management (HEM) research group at the University of Oulu and volunteers from the Kiiminkijoki river area.\n\n" +
      "Why it matters\n" +
      "River ice affects floods, ecosystems and everyday life across northern Finland. Scientists need ground-level observations to validate satellite data and understand how ice conditions are changing year by year. That is where you come in.\n\n" +
      "What you do\n" +
      "Snap a photo of the river ice, pin your location, pick the ice type you see, and answer a short optional questionnaire about current conditions, historical changes, and future expectations. Each observation takes just a few minutes.\n\n" +
      "How it helps\n" +
      "Your photos and answers feed directly into peer-reviewed research on the Kiiminkijoki and other boreal rivers. The data helps researchers map ice types, track breakup and freeze-up timing, assess flood risk, and study how climate change is affecting river ice regimes in the sub-Arctic.\n\n" +
      "Who can join\n" +
      "Anyone — residents, hikers, fishers, school groups, tourists. No special equipment is needed, only this app and a view of the river.\n\n" +
      "Source: University of Oulu HEM research group.",
    content_fi:
      "CrowdICE on kansalaistiedehanke, joka kerää hydrologista seurantatietoa jokijäästä ja jäätulvista. Tiedonkeruun kautta pyritään laajentamaan tietämystä jokijään historiasta, nykytilasta ja tulevaisuuden odotuksista.\n\n" +
      "Verkkosivusto, sovellus ja materiaali on kehitetty yhteistyössä Oulun yliopiston Hydrologian, ekologian ja vesistöjen hoidon (HEM) tutkimusryhmän ja Kiiminkijoen alueen vapaaehtoisten kanssa.\n\n" +
      "Miksi se on tärkeää\n" +
      "Jokijää vaikuttaa tulviin, ekosysteemeihin ja arkielämään Pohjois-Suomessa. Tutkijat tarvitsevat maanpintatason havaintoja satelliittidatan validointiin ja ymmärtääkseen, miten jääolosuhteet muuttuvat vuosi vuodelta. Tässä sinä astut mukaan.\n\n" +
      "Mitä sinä teet\n" +
      "Ota kuva jokijäästä, merkitse sijaintisi, valitse näkemäsi jäätyyppi ja vastaa lyhyeen valinnaiseen kyselyyn nykytilanteesta, historiallisista muutoksista ja tulevaisuuden odotuksista. Jokainen havainto vie vain muutaman minuutin.\n\n" +
      "Miten se auttaa\n" +
      "Kuvasi ja vastauksesi syötetään suoraan vertaisarvioituun tutkimukseen Kiiminkijoesta ja muista boreaalisista joista. Aineisto auttaa tutkijoita kartoittamaan jäätyyppejä, seuraamaan jäidenlähdön ja jäätymisen ajoitusta, arvioimaan tulvariskiä ja tutkimaan ilmastonmuutoksen vaikutusta jokijääolosuhteisiin subarktisella alueella.\n\n" +
      "Kuka voi osallistua\n" +
      "Kuka tahansa — asukkaat, retkeilijät, kalastajat, kouluryhmät, turistit. Erikoisvälineitä ei tarvita, vain tämä sovellus ja näkymä joelle.\n\n" +
      "Lähde: Oulun yliopiston HEM-tutkimusryhmä.",
  },

  /* ── id 4 — Ice types guide ────────────────────────────── */
  4: {
    title_en: "River ice types",
    title_fi: "Jokijäätyypit",
    content_en:
      "Understanding the different types of river ice helps you identify what you see and makes your observations more valuable for research.\n\n" +
      "Skim ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg/640px-New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg|Thin transparent ice forming near shore (W.carter, CC BY-SA 4.0)]\n" +
      "A thin sheet of ice which is typically transparent and forms near riverbanks. Skim ice is the first sign of freezing — it appears on calm or slow-moving water surfaces where the current is weakest. Skim ice is fragile and breaks easily; even a light breeze or a small increase in current can shatter it.\n\n" +
      "Border ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg/640px-Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg|Border ice extending from riverbanks (V. Argenberg, CC BY 4.0)]\n" +
      "Border ice is formed as cooling temperatures thermally thicken skim ice. It grows outward from the riverbanks into a thicker, more permanent ice sheet that is firmly attached to the shore. As winter deepens, border ice extends further into the river, sometimes narrowing the open channel to a fraction of the full width.\n\n" +
      "Frazil ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/3/3f/Frazil_ice_in_Yosemite_Creek.png|Frazil ice crystals in turbulent water (Wikimedia Commons)]\n" +
      "Small ice crystals formed in turbulent and supercooled waters (water temperature below 0°C). Because the turbulence keeps the water mixed, it cannot freeze into a smooth sheet. Instead, fine crystals — typically about 1 mm across — form throughout the water and give it a slushy or greasy appearance. Frazil can clump together and stick to rocks on the riverbed (becoming anchor ice) or accumulate under existing ice cover, potentially causing ice dams and flooding.\n\n" +
      "Pancake ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg/640px-Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg|Pancake ice on a river surface (USGS, public domain)]\n" +
      "Larger pans of ice formed as slush solidifies under persistent freezing conditions. Pancake ice consists of round, flat pieces with distinctive raised edges. The raised rims form when the cakes repeatedly bump into each other, pushing slush over their edges. Pancake ice pieces range from a few centimetres to several metres across. As cooling continues, pancakes may freeze together to form a continuous ice cover.\n\n" +
      "Source: Toerroenen 2025 (CrowdICE thesis); Prowse & Gridley 1993; Beltaos 2008.",
    content_fi:
      "Eri jokijäätyyppien tunnistaminen auttaa sinua kuvaamaan näkemääsi ja tekee havainnoistasi arvokkaampia tutkimukselle.\n\n" +
      "Jääkalvo (Skim ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg/640px-New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg|Ohut läpinäkyvä jää rannan lähellä (W.carter, CC BY-SA 4.0)]\n" +
      "Ohut, tyypillisesti läpinäkyvä jääkalvo, joka muodostuu rantojen lähelle. Jääkalvo on ensimmäinen merkki jäätymisestä — se ilmestyy tyynelle tai hitaasti virtaavalle vedenpinnalle, missä virta on heikointa. Jääkalvo on hauras ja rikkoutuu helposti; pienikin tuulenpuuska tai virran voimistuminen voi murtaa sen.\n\n" +
      "Rantajää (Border ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg/640px-Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg|Rantajää leviää joen rannoilta (V. Argenberg, CC BY 4.0)]\n" +
      "Muodostuu jäähtymisen paksuuntaessa jääkalvoa. Se kasvaa rannoilta kohti joen keskustaa paksummaksi ja pysyvämmäksi jääpeitteeksi, joka on kiinteästi kiinnittynyt rantaan. Talven edetessä rantajää ulottuu yhä kauemmas jokeen, kaventaen avoimen uoman joskus murto-osaan koko leveydestä.\n\n" +
      "Suppojää (Frazil ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/3/3f/Frazil_ice_in_Yosemite_Creek.png|Suppojääkiteitä turbulentissa vedessä (Wikimedia Commons)]\n" +
      "Pieniä jääkiteitä, jotka muodostuvat turbulentissa ja alijäähtyneessä vedessä (veden lämpötila alle 0°C). Turbulenssi pitää veden sekoittuneena eikä se pääse jäätymään tasaiseksi pinnaksi. Sen sijaan pieniä kiteitä — tyypillisesti noin 1 mm kokoisia — muodostuu kaikkialle veteen, antaen sille sohjoisen tai rasvaisen ulkonäön. Suppojää voi kasautua ja tarttua joen pohjan kiviin (muodostaen pohjajäätä) tai kerääntyä olemassa olevan jääpeitteen alle, mahdollisesti aiheuttaen jääpatoja ja tulvia.\n\n" +
      "Lautasjää (Pancake ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg/640px-Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg|Lautasjäätä joen pinnalla (USGS, public domain)]\n" +
      "Suurempia jäälauttoja, jotka muodostuvat sohjosta jatkuvassa pakkasessa. Lautasjää koostuu pyöreistä, litteistä jääpaloista, joissa on tyypilliset koholla olevat reunat. Kohotetut reunukset muodostuvat, kun jääkakut toistuvasti törmäävät toisiinsa, työntäen sohjoa reunojen yli. Lautasjääpalat vaihtelevat muutamasta senttimetristä useisiin metreihin. Jäähtymisen jatkuessa lautasjäät voivat jäätyä yhteen muodostaen yhtenäisen jääpeitteen.\n\n" +
      "Lähde: Törrönen 2025 (CrowdICE-tutkielma); Prowse & Gridley 1993; Beltaos 2008.",
  },

  /* ── id 5 — Staying safe on river ice ──────────────────── */
  5: {
    title_en: "Staying safe on river ice",
    title_fi: "Turvallisesti jokijäällä",
    content_en:
      "River ice is less predictable than lake ice because flowing water erodes it from below. A frozen river can look solid on top while being dangerously thin underneath.\n\n" +
      "General thickness guide\n" +
      "• Under 5 cm — stay off.\n" +
      "• 5–7 cm — may support one person on foot (clear, solid ice only).\n" +
      "• 10–12 cm — small group on foot.\n" +
      "• 20+ cm — snowmobile or ATV.\n" +
      "• 30+ cm — car (only on established ice roads).\n" +
      "These numbers assume clear, solid ice. White or slushy ice is much weaker — roughly half the strength.\n\n" +
      "Warning signs\n" +
      "• Water on top of ice or sounds of running water underneath.\n" +
      "• Cracks that radiate out when you step, or dark patches indicating thin spots.\n" +
      "• Ice near inflows, outflows, bridges or bends — the current is faster there and the ice thinner.\n" +
      "• Recent warm spells, rain or fluctuating temperatures.\n\n" +
      "Safety tips\n" +
      "• Never go alone — always tell someone your route and expected return time.\n" +
      "• Carry ice picks (naskali / jääpiikit) around your neck and a throw rope.\n" +
      "• Keep a safe distance from others — if one person breaks through, the other can help.\n" +
      "• If you fall in: stay calm. Turn toward the direction you came from (the ice held your weight there), kick your legs to push yourself onto the ice, and roll away.\n\n" +
      "For CrowdICE observers\n" +
      "You do not need to go onto the ice to submit an observation. Photographs from the riverbank are valuable. If you do venture onto river ice, treat safety as the first priority.\n\n" +
      "Source: Finnish Border Guard ice safety guidelines; Beltaos 2008.",
    content_fi:
      "Jokijää on arvaamattomampaa kuin järvenjää, koska virtaava vesi kuluttaa sitä altapäin. Jäätynyt joki voi näyttää kiinteältä pinnalta, mutta olla vaarallisen ohut alta.\n\n" +
      "Yleinen paksuusopas\n" +
      "• Alle 5 cm — pysy poissa.\n" +
      "• 5–7 cm — voi kantaa yhden henkilön jalan (vain kirkas, kiinteä jää).\n" +
      "• 10–12 cm — pieni ryhmä jalan.\n" +
      "• 20+ cm — moottorikelkka tai mönkijä.\n" +
      "• 30+ cm — auto (vain virallisilla jääteillä).\n" +
      "Nämä luvut koskevat kirkasta, kiinteää jäätä. Valkoinen tai sohjoinen jää on paljon heikompaa — noin puolet kestävyydestä.\n\n" +
      "Varoitusmerkit\n" +
      "• Vettä jään päällä tai virtaavan veden ääni alla.\n" +
      "• Halkeamat, jotka leviävät astuessasi, tai tummat kohdat jotka viittaavat ohuisiin kohtiin.\n" +
      "• Jää lähellä tulovirtauksia, lähtövirtauksia, siltoja tai mutkia — virta on siellä nopeampi ja jää ohuempi.\n" +
      "• Viimeaikaiset lauhat jaksot, sade tai vaihtelevat lämpötilat.\n\n" +
      "Turvallisuusvinkkejä\n" +
      "• Älä mene yksin — kerro aina jollekulle reittisi ja arvioitu paluuaika.\n" +
      "• Kanna jääpiikkejä (naskaleja) kaulassasi ja heittolinjaa.\n" +
      "• Pidä turvallinen etäisyys muihin — jos yksi putoaa, toinen voi auttaa.\n" +
      "• Jos putoat: pysy rauhallisena. Käänny siihen suuntaan, mistä tulit (jää kesti painosi siellä), potkaise jaloillasi työntääksesi itsesi jäälle ja kierähdä pois.\n\n" +
      "CrowdICE-havainnoijille\n" +
      "Sinun ei tarvitse mennä jäälle tehdäksesi havainnon. Valokuvat joen rannalta ovat arvokkaita. Jos kuitenkin menet jokijäälle, aseta turvallisuus etusijalle.\n\n" +
      "Lähde: Rajavartiolaitoksen jääturvallisuusohjeet; Beltaos 2008.",
  },

  /* ── id 10 — Flooding from river ice ───────────────────── */
  10: {
    title_en: "Ice-related flooding",
    title_fi: "Jokijään aiheuttamat tulvat",
    content_en:
      "Ice-related flooding can cause higher water levels than ice-free floods and lead to major damages, because ice physically blocks the flow and obstructs the river channel.\n\n" +
      "Typical characteristics of ice-related flooding include sudden onset, difficulty in predicting exact timing and location, and potential for significant structural and environmental damage along river corridors.\n\n" +
      "Hanging dam\n" +
      "A hanging dam is an accumulation of frazil ice beneath an intact ice cover. The frazil is carried under the cover by the current and builds a thick mass on the underside that narrows the channel from below. Because hanging dams are hidden beneath the ice surface, they can grow undetected until water backs up and spills onto surrounding land.\n\n" +
      "Anchor ice dam\n" +
      "An anchor ice dam forms when frazil ice adheres to the riverbed — to rocks, gravel and other bottom material. As more crystals attach, the deposit grows upward from the bed, reducing the cross-section of the river and obstructing flow. In severe cases, anchor ice dams can block entire sections of a shallow river.\n\n" +
      "Ice jam\n" +
      "An ice jam occurs when ice sheets accumulate at the edge of an intact ice cover, obstructing water flow. Sheets or fragments of ice pile up at a narrow point, a bridge, or at the transition zone between moving and stationary ice. The piled ice acts as a dam, holding back water and potentially causing rapid, destructive flooding upstream. Ice jams are especially dangerous during spring breakup, when large volumes of ice move downstream at once.\n\n" +
      "Freeze-up jam\n" +
      "A freeze-up jam forms during early winter as frazil ice accumulates at the leading edge of a growing ice cover. As frazil is produced upstream and carried to the cover front, it piles up and may also include broken border-ice pieces. The water surface upstream rises until the cover advances past the obstruction.\n\n" +
      "Breakup jam\n" +
      "A breakup jam happens in spring when warmer temperatures and rising water fracture the winter ice cover. Large ice slabs move downstream and lodge against bridges, bends or intact ice, creating a sudden dam. Breakup jams can release catastrophically — a wall of ice and water surging downstream.\n\n" +
      "Source: Toerroenen 2025 (CrowdICE thesis); Beltaos 2008; Huusko et al. 2007; Lindenschmidt 2020.",
    content_fi:
      "Jääpadot voivat nostaa vedenpintaa korkeammalle kuin avovesitulvat ja aiheuttaa huomattavia vahinkoja, koska jää tukkii fyysisesti virtauksen ja estää joen uomaa.\n\n" +
      "Jäätulvien tyypillisiä piirteitä ovat äkillinen alku, vaikeus ennustaa tarkkaa ajankohtaa ja sijaintia sekä merkittävien rakenne- ja ympäristövahinkojen mahdollisuus jokivarsilla.\n\n" +
      "Riippupato\n" +
      "Riippupato on suppojään kasautuma ehjän jääpeitteen alla. Virta kuljettaa suppojäätä peitteen alle, ja se muodostaa paksun massan alapinnalle, joka kaventaa uomaa alhaalta päin. Koska riippupadot ovat piilossa jään pinnan alla, ne voivat kasvaa huomaamatta, kunnes vesi nousee ja tulvii ympäröivälle maalle.\n\n" +
      "Pohjajääpato\n" +
      "Pohjajääpato muodostuu, kun suppojää tarttuu joen pohjaan — kiviin, soraan ja muuhun pohjamateriaaliin. Kun kiteitä tarttuu lisää, kerrostuma kasvaa pohjasta ylöspäin, pienentäen joen poikkileikkausta ja estäen virtausta. Vakavissa tapauksissa pohjajääpadot voivat tukkia kokonaisia matalan joen osia.\n\n" +
      "Jääpato\n" +
      "Jääpato syntyy, kun jäälevyt kasautuvat ehjän jääpeitteen reunaan ja estävät veden virtausta. Jäälevyt tai -palaset kasautuvat kapeaan kohtaan, sillan luokse tai liikkuvan ja paikallaan olevan jään raja-alueelle. Kasautunut jää toimii patona, pidättäen vettä ja mahdollisesti aiheuttaen nopeaa, tuhoisan tulvan yläpuolelle. Jääpadot ovat erityisen vaarallisia keväällä jäidenlähdön aikaan, kun suuria jäämassoja liikkuu alavirtaan yhtä aikaa.\n\n" +
      "Jäätymisajan pato\n" +
      "Jäätymisajan pato muodostuu alkutalvesta, kun suppojää kasautuu kasvavan jääpeitteen eturintamaan. Kun suppojäätä syntyy ylävirrassa ja kulkeutuu peitteen reunalle, se kasautuu ja voi sisältää myös rikkoutunutta rantajäätä. Vedenpinta ylävirrassa nousee, kunnes jääpeite etenee tukoksen ohi.\n\n" +
      "Jäidenlähtöpato\n" +
      "Jäidenlähtöpato syntyy keväällä, kun lämpenevät lämpötilat ja nouseva vesi murtavat talvisen jääpeitteen. Suuret jäälaatat liikkuvat alavirtaan ja kiilautuvat siltoja, mutkia tai ehjää jäätä vasten, luoden äkillisen padon. Jäidenlähtöpadot voivat purkautua katastrofaalisesti — jää- ja vesiseinämä syöksyy alavirtaan.\n\n" +
      "Lähde: Törrönen 2025 (CrowdICE-tutkielma); Beltaos 2008; Huusko ym. 2007; Lindenschmidt 2020.",
  },

  /* ── id 11 — Kiiminkijoki ─────────────────────────────── */
  11: {
    title_en: "Kiiminkijoki",
    title_fi: "Kiiminkijoki",
    content_en:
      "The Kiiminkijoki is a river in Northern Ostrobothnia, Finland. It flows approximately 170 km from its headwaters in the Puolanka area to the Bay of Bothnia near Oulu. The river catchment covers about 3,814 square kilometres.\n\n" +
      "The Kiiminkijoki is one of the few large rivers in Finland that has not been harnessed for hydropower, making it a valuable natural reference river for hydrological and ecological research.\n\n" +
      "River ice significance\n" +
      "The Kiiminkijoki experiences a full river ice cycle each winter, typically freezing over in November–December and breaking up in April–May. The river's natural flow regime means ice processes — freeze-up, mid-winter dynamics and spring breakup — proceed without regulation from dams, providing researchers with a natural laboratory for studying river ice.\n\n" +
      "Ice-related flooding on the Kiiminkijoki has historically affected riverside communities, agricultural land, and forest areas. Local residents have generations of knowledge about ice behaviour on the river, which is exactly what the CrowdICE project aims to capture and document.\n\n" +
      "CrowdICE focus area\n" +
      "The Kiiminkijoki is the primary study river for the CrowdICE project. Observations along its length — from headwaters to the river mouth — help researchers build a comprehensive picture of how ice forms, moves and breaks up across different sections of the same river system.\n\n" +
      "Source: University of Oulu HEM research group; Finnish Environment Institute (SYKE).",
    content_fi:
      "Kiiminkijoki on joki Pohjois-Pohjanmaalla. Se virtaa noin 170 km Puolangan alueen latvoilta Perämerelle Oulun lähelle. Joen valuma-alue kattaa noin 3 814 neliökilometriä.\n\n" +
      "Kiiminkijoki on yksi harvoista suurista Suomen joista, joita ei ole valjastettu vesivoimaan, mikä tekee siitä arvokkaan luonnollisen vertailujoen hydrologiselle ja ekologiselle tutkimukselle.\n\n" +
      "Jokijään merkitys\n" +
      "Kiiminkijoella on täydellinen jokijään sykli joka talvi — joki jäätyy tyypillisesti marras-joulukuussa ja jäät lähtevät huhti-toukokuussa. Joen luonnollinen virtausregiimi tarkoittaa, että jääprosessit — jäätyminen, keskitalven dynamiikka ja kevään jäidenlähtö — etenevät ilman patojen sääntelyä, tarjoten tutkijoille luonnollisen laboratorion jokijään tutkimiseen.\n\n" +
      "Jäätulvat Kiiminkijoella ovat historiallisesti vaikuttaneet jokivarren yhteisöihin, maatalousmaahan ja metsäalueisiin. Paikallisilla asukkailla on sukupolvien tietämys jään käyttäytymisestä joella, ja juuri tämän tiedon kerääminen ja dokumentointi on CrowdICE-hankkeen tavoite.\n\n" +
      "CrowdICE-tutkimusalue\n" +
      "Kiiminkijoki on CrowdICE-hankkeen ensisijainen tutkimusjoki. Havainnot koko sen pituudelta — latvoilta joen suulle — auttavat tutkijoita rakentamaan kattavan kuvan siitä, miten jää muodostuu, liikkuu ja hajoaa saman jokijärjestelmän eri osissa.\n\n" +
      "Lähde: Oulun yliopiston HEM-tutkimusryhmä; Suomen ympäristökeskus (SYKE).",
  },

  /* ── id 100 — River ice winter cycle ───────────────────── */
  100: {
    _localOnly: true,
    title_en: "River ice winter cycle",
    title_fi: "Jokijään talvisykli",
    content_en:
      "The river ice winter cycle describes the seasonal progression of ice formation and decay on rivers in cold climates. Understanding this cycle helps observers identify what stage the river is at and what to expect next.\n\n" +
      "Early winter — Freeze-up\n" +
      "As air temperatures drop below freezing, the river begins to cool. The first ice to appear is typically skim ice near calm riverbanks, followed by border ice growing outward from the shore. In turbulent reaches, frazil ice crystals form throughout the water column. Pancake ice may develop as frazil slush consolidates. Eventually, border ice from both banks and accumulated frazil merge to form a continuous ice cover.\n\n" +
      "Mid-winter — Full ice cover\n" +
      "Once the ice cover is established, it thickens through thermal growth from above and frazil deposition from below. Flow beneath the ice is restricted as the effective channel narrows. Hanging dams and anchor ice can develop during this period, potentially causing mid-winter flooding. Snow on top of the ice insulates it and can slow further thickening.\n\n" +
      "Late winter — Breakup\n" +
      "As temperatures rise in spring, thermal melting weakens the ice from above and below. Rising water levels from snowmelt lift and fracture the ice cover. The breakup can be thermal (gradual, in-place melting) or mechanical (dynamic, with large ice slabs moving downstream). Mechanical breakups are more likely to cause ice jams and flooding. Eventually, the last ice clears and the river returns to open water conditions.\n\n" +
      "Source: Toerroenen 2025 (CrowdICE thesis); Prowse & Gridley 1993; Beltaos 2008.",
    content_fi:
      "Jokijään talvisykli kuvaa jään muodostumisen ja hajoamisen vuodenaikaiskulkua kylmän ilmaston joissa. Syklin ymmärtäminen auttaa havainnoijia tunnistamaan, missä vaiheessa joki on ja mitä seuraavaksi tapahtuu.\n\n" +
      "Alkutalvi — Jäätyminen\n" +
      "Ilman lämpötilan laskiessa pakkasen puolelle joki alkaa jäähtyä. Ensimmäisenä ilmestyy tyypillisesti jääkalvo rauhallisille joenrannoille, jonka jälkeen rantajää kasvaa rannalta ulospäin. Turbulentissa virtauksessa suppojääkiteitä muodostuu koko vesipatsaaseen. Lautasjäätä voi kehittyä suppojäösohjon tiivistyessä. Lopulta molempien rantojen rantajää ja kasautunut suppojää yhdistyvät yhtenäiseksi jääpeitteeksi.\n\n" +
      "Keskitalvi — Täysi jääpeite\n" +
      "Kun jääpeite on muodostunut, se paksuuntuu termisesti ylhäältä ja suppojään kerrostumisesta alhaalta. Virtaus jään alla rajoittuu tehokkaan uoman kaventuessa. Riippupatoja ja pohjajäätä voi kehittyä tänä aikana, mahdollisesti aiheuttaen keskitalven tulvia. Lumi jään päällä eristää sitä ja voi hidastaa lisäpaksuuntumista.\n\n" +
      "Lopputalvi — Jäidenlähtö\n" +
      "Lämpötilojen noustessa keväällä terminen sulaminen heikentää jäätä ylhäältä ja alhaalta. Lumensulamisen aiheuttama vedenpinnan nousu nostaa ja murtaa jääpeitteen. Jäidenlähtö voi olla terminen (asteittainen, paikallaan sulaminen) tai mekaaninen (dynaaminen, suuret jäälaatat liikkuvat alavirtaan). Mekaaninen jäidenlähtö aiheuttaa todennäköisemmin jääpatoja ja tulvia. Lopulta viimeiset jäät häviävät ja joki palaa avovesiolosuhteisiin.\n\n" +
      "Lähde: Törrönen 2025 (CrowdICE-tutkielma); Prowse & Gridley 1993; Beltaos 2008.",
  },

  /* ── id 101 — Citizen science in environmental monitoring ── */
  101: {
    _localOnly: true,
    title_en: "Citizen science",
    title_fi: "Kansalaistiede",
    content_en:
      "[LOCALIMG:citizen_science|Citizen science brings people together to contribute to scientific research (AI-generated illustration)]\n\n" +
      "Citizen science can be defined in various ways, but two common points are the involvement of non-scientists into research and the scientific benefit gained from their monitoring efforts.\n\n" +
      "Environmental monitoring\n" +
      "Citizen science related environmental monitoring includes many different kinds of activities that engage volunteers to observe, record and share data about the natural world. From birdwatching and water quality sampling to river ice observation, volunteers provide data at scales and frequencies that professional monitoring networks alone cannot achieve.\n\n" +
      "Why citizen science matters\n" +
      "Professional monitoring stations are expensive and sparse — they cannot cover every stretch of every river. Citizen observers fill the gaps, providing ground-truth data from locations that would otherwise go unmonitored. The data is especially valuable when combined with remote sensing and professional measurements.\n\n" +
      "Citizen science in CrowdICE\n" +
      "In the CrowdICE project, volunteers photograph river ice, identify ice types, and share their knowledge of past and present ice conditions through questionnaires. This combination of visual documentation and local knowledge creates a rich dataset that helps researchers understand river ice dynamics across time and space.\n\n" +
      "Every observation counts — even a single photo from a location that has never been monitored before adds to the scientific record.\n\n" +
      "Source: University of Oulu HEM research group.",
    content_fi:
      "[LOCALIMG:citizen_science|Kansalaistiede tuo ihmiset yhteen edistämään tieteellistä tutkimusta (tekoälyn tuottama kuvitus)]\n\n" +
      "Kansalaistiede voidaan määritellä monin tavoin, mutta kaksi yhteistä piirrettä ovat ei-tutkijoiden osallistuminen tutkimukseen ja seurantatyöstä saatava tieteellinen hyöty.\n\n" +
      "Ympäristön seuranta\n" +
      "Kansalaistieteen ympäristöseuranta sisältää monenlaisia toimintoja, joissa vapaaehtoiset havainnoivat, tallentavat ja jakavat tietoa luonnonympäristöstä. Lintuhavainnointia, vedenlaadun seurantaa ja jokijään havainnointia — vapaaehtoiset tuottavat dataa mittakaavoissa ja tiheyksillä, joita ammattimaiset seurantaverkostot eivät yksin voi saavuttaa.\n\n" +
      "Miksi kansalaistiede on tärkeää\n" +
      "Ammattimaiset seuranta-asemat ovat kalliita ja harvassa — ne eivät voi kattaa jokaista jokiosuutta. Kansalaishavainnoijat täyttävät aukot tarjoten maanpintatason dataa paikoista, jotka muuten jäisivät ilman seurantaa. Data on erityisen arvokasta yhdistettynä kaukokartoitukseen ja ammattimaisiin mittauksiin.\n\n" +
      "Kansalaistiede CrowdICEssa\n" +
      "CrowdICE-hankkeessa vapaaehtoiset valokuvaavat jokijäätä, tunnistavat jäätyyppejä ja jakavat tietämystään menneistä ja nykyisistä jääolosuhteista kyselyiden kautta. Tämä visuaalisen dokumentoinnin ja paikallisen tietämyksen yhdistelmä luo rikkaan aineiston, joka auttaa tutkijoita ymmärtämään jokijään dynamiikkaa ajassa ja paikassa.\n\n" +
      "Jokainen havainto on arvokas — yksittäinenkin kuva aiemmin seuraamattomasta paikasta lisää tieteellistä tietopohjaa.\n\n" +
      "Lähde: Oulun yliopiston HEM-tutkimusryhmä.",
  },

  /* ── id 102 — Helpful websites ─────────────────────────── */
  102: {
    _localOnly: true,
    title_en: "Helpful websites",
    title_fi: "Hyödyllisiä verkkosivustoja",
    content_en:
      "Here are useful websites for river ice information, water levels, and safety in Finland.\n\n" +
      "Water and ice conditions\n" +
      "• Waterinfo.fi — Real-time water level data and flood forecasts from the Finnish Environment Institute (SYKE). Covers rivers and lakes across Finland including the Kiiminkijoki.\n" +
      "• SYKE Open Data — Downloadable hydrological datasets including water levels, flow rates and ice observations.\n\n" +
      "Ice safety\n" +
      "• Finnish Border Guard (Rajavartiolaitos) — Official ice safety guidelines, ice thickness recommendations, and instructions on what to do if you fall through the ice.\n" +
      "• Finnish Meteorological Institute (FMI) — Weather forecasts and frost warnings that help predict ice formation and breakup timing.\n\n" +
      "Research and education\n" +
      "• University of Oulu HEM group — The research group behind CrowdICE. Publications, project updates, and contact information for the river ice research team.\n" +
      "• CrowdICE website (crowdice.fi) — Project background, blog posts, downloadable material, and links to the app and questionnaires.\n\n" +
      "Source: CrowdICE project.",
    content_fi:
      "Tässä hyödyllisiä verkkosivustoja jokijäätietoihin, vesitilanteeseen ja turvallisuuteen Suomessa.\n\n" +
      "Vesi- ja jääolosuhteet\n" +
      "• Waterinfo.fi — Reaaliaikaiset vedenkorkeudet ja tulvaennusteet Suomen ympäristökeskukselta (SYKE). Kattaa joet ja järvet ympäri Suomea, mukaan lukien Kiiminkijoen.\n" +
      "• SYKE Avoin data — Ladattavat hydrologiset aineistot sisältäen vedenkorkeudet, virtaamat ja jäähavainnot.\n\n" +
      "Jääturvallisuus\n" +
      "• Rajavartiolaitos — Viralliset jääturvallisuusohjeet, jään paksuussuositukset ja ohjeet tilanteeseen, jossa putoat jäihin.\n" +
      "• Ilmatieteen laitos (FMI) — Sääennusteet ja pakkasvaroitukset, jotka auttavat ennustamaan jäätymisen ja jäidenlähdön ajankohtaa.\n\n" +
      "Tutkimus ja koulutus\n" +
      "• Oulun yliopiston HEM-ryhmä — CrowdICE-hankkeen takana oleva tutkimusryhmä. Julkaisut, hankkeen kuulumiset ja yhteystiedot jokijään tutkimustiimille.\n" +
      "• CrowdICE-verkkosivusto (crowdice.fi) — Hankkeen tausta, blogikirjoitukset, ladattavat materiaalit ja linkit sovellukseen ja kyselyihin.\n\n" +
      "Lähde: CrowdICE-hanke.",
  },
};

export default LOCAL_BLOGS;
