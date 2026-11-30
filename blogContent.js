/**
 * Local blog content — matches crowdice.fi website content (Appendix 3
 * of Törrönen 2025, CC BY 4.0).
 *
 * IDs 4, 10 correspond to backend /blogs entries.
 * IDs 100+ are local-only articles.
 *
 * Images tagged [LOCALIMG:key|caption] are bundled in ./assets/ and
 * mapped below in LOCAL_IMAGES.
 * Ice-type photographs: Knut Alfredsen, NTNU.
 * Kiiminkijoki map: CC BY 4.0, Maanmittauslaitos / Syke.
 * Anchor-ice diagram: reproduced from Huusko et al. 2007.
 */

// Local image map — keys used by [LOCALIMG:key|caption] tags in content
export const LOCAL_IMAGES = {
  citizen_science: require("./assets/citizen_science.png"),
  // Ice types (Photo: Knut Alfredsen, NTNU)
  ice_skim: require("./assets/ice_skim.jpg"),
  ice_border_frazil_1: require("./assets/ice_border_frazil_1.jpg"),
  ice_border_frazil_2: require("./assets/ice_border_frazil_2.jpg"),
  ice_pancake: require("./assets/ice_pancake.jpg"),
  // Ice-related flooding
  ice_anchor_hanging_dam: require("./assets/ice_anchor_hanging_dam.png"),
  ice_anchor: require("./assets/ice_anchor.jpg"),
  ice_jam: require("./assets/ice_jam.jpg"),
  // Kiiminkijoki
  kiiminkijoki_map: require("./assets/kiiminkijoki_map.jpg"),
};

const LOCAL_BLOGS = {
  /* ── id 4 — Ice types (matches Appendix 3, pp. 2–4) ───── */
  4: {
    title_en: "River Ice types",
    title_fi: "Jokijäätyypit",
    content_en:
      "Skim ice\n" +
      "A thin sheet of ice which is typically transparent and forms near riverbanks.\n\n" +
      "[LOCALIMG:ice_skim|River ice types: skim ice.]\n\n" +
      "Border ice\n" +
      "Formed as cooling temperatures thermally thicken skim ice.\n\n" +
      "[LOCALIMG:ice_border_frazil_1|River ice types: border ice and frazil ice. Photo: Knut Alfredsen, NTNU.]\n\n" +
      "Frazil ice\n" +
      "Small ice crystals formed in turbulent and supercooled waters (water temperature below 0 °C).\n\n" +
      "[LOCALIMG:ice_border_frazil_2|River ice types: border ice and frazil ice. Photo: Knut Alfredsen, NTNU.]\n\n" +
      "Pancake ice\n" +
      "Larger pans of ice formed as slush solidifies under persistent freezing conditions.\n\n" +
      "[LOCALIMG:ice_pancake|River ice types: pancake ice. Photo: Knut Alfredsen, NTNU.]\n\n" +
      "Sources:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23 (5), pp. 469–491. Available: https://doi.org/10.1002/rra.999 [Accessed 3 January 2025]\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting: A guide for practitioners and students. Cham: Springer International Publishing. ISBN 978-3-030-28679-8\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: National Hydrology Research Institute, Environment Canada. ISBN 0-662-20820-X",
    content_fi:
      "Riite\n" +
      "Ohut jäälevy, joka on tyypillisesti läpinäkyvä ja muodostuu lähelle joenrantoja.\n\n" +
      "[LOCALIMG:ice_skim|Jäätyypit: riite.]\n\n" +
      "Reunajää\n" +
      "Muodostuu lämpötilan laskiessa, kun riite paksuuntuu termisesti.\n\n" +
      "[LOCALIMG:ice_border_frazil_1|Jäätyypit: reunajää ja suppo. Kuva: Knut Alfredsen, NTNU.]\n\n" +
      "Suppo / hyyde\n" +
      "Pieniä jääkiteitä, joita muodostuu turbulenttisissa ja ylijäähtyneissä vesissä (veden lämpötila alle 0 °C).\n\n" +
      "[LOCALIMG:ice_border_frazil_2|Jäätyypit: reunajää ja suppo. Kuva: Knut Alfredsen, NTNU.]\n\n" +
      "Lautasjää\n" +
      "Suurempia jäälauttoja, jotka muodostuvat sohjosta jatkuvissa jäätymisolosuhteissa.\n\n" +
      "[LOCALIMG:ice_pancake|Jäätyypit: lautasjää. Kuva: Knut Alfredsen, NTNU.]\n\n" +
      "Lähteet:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23 (5), pp. 469–491. Available: https://doi.org/10.1002/rra.999 [Accessed 3 January 2025]\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting: A guide for practitioners and students. Cham: Springer International Publishing. ISBN 978-3-030-28679-8\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: National Hydrology Research Institute, Environment Canada. ISBN 0-662-20820-X",
  },

  /* ── id 10 — Ice-related flooding (Appendix 3, pp. 5–6) ── */
  10: {
    title_en: "Ice-related flooding",
    title_fi: "Jäätulvat",
    content_en:
      "Typical characteristics of ice-related flooding:\n" +
      "• Higher water levels compared to flooding in ice free conditions\n" +
      "• Damages caused by ice-related flooding are major\n" +
      "• Occurs due to ice jamming\n\n" +
      "[LOCALIMG:ice_anchor_hanging_dam|Formation of anchor ice and hanging dam (Reproduced from Huusko et al. 2007).]\n\n" +
      "Hanging dams\n" +
      "Accumulation of frazil ice beneath an intact ice cover.\n\n" +
      "Anchor ice dam\n" +
      "Frazil ice adheres to the riverbed.\n\n" +
      "[LOCALIMG:ice_anchor|Anchor ice. Photo: Knut Alfredsen, NTNU.]\n\n" +
      "Ice jam\n" +
      "Ice sheets accumulate for example at the edge of an intact ice cover obstructing water flow.\n\n" +
      "[LOCALIMG:ice_jam|Ice jam. Photo: Knut Alfredsen, NTNU.]\n\n" +
      "Sources:\n" +
      "Beltaos, S., 2008. Progress in the study and management of river ice jams. Cold regions science and technology, 51 (1), pp. 2–19. Available: https://doi.org/10.1016/j.coldregions.2007.09.001 [Accessed 8 January 2025]\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23 (5), pp. 469–491. Available: https://doi.org/10.1002/rra.999 [Accessed 3 January 2025]\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting: A guide for practitioners and students. Cham: Springer International Publishing. ISBN 978-3-030-28679-8\n" +
      "Pan, J., Shen, H.T. & Jasek, M., 2020. Anchor ice effects on river hydraulics. Cold regions science and technology, 174. Available: https://doi.org/10.1016/j.coldregions.2020.103062 [Accessed 7 January 2025]\n" +
      "Reiter, P. & Huokuna, M., 1989. Matemaattinen jokijäämalli: Jokijääprojektin loppuraportti. Helsinki: Vesi- ja ympäristöhallitus.\n" +
      "Senarathbandara, R., Clark, S.P. & Dow, K., 2023. Experimental Analysis on Hanging Dam Formation and Evolution. Water, 15 (24), 4242. Available: https://doi.org/10.3390/w15244242 [Accessed 7 January 2025]",
    content_fi:
      "Jäätulvien tyypillisiä piirteitä:\n" +
      "• Korkeammat vedenpinnat verrattuna avovesitulviin\n" +
      "• Jäätulvien aiheuttamat vahingot ovat merkittäviä\n" +
      "• Aiheutuu jääpadoista\n\n" +
      "[LOCALIMG:ice_anchor_hanging_dam|Pohjajään ja suppopadon muodostuminen (Huusko ym. 2007 mukaan).]\n\n" +
      "Suppopato / Hyydepato\n" +
      "Suppojään kasautuminen ehjän jääpeitteen alle.\n\n" +
      "Pohjajääpato\n" +
      "Suppojää tarttuu joen pohjaan.\n\n" +
      "[LOCALIMG:ice_anchor|Pohjajää. Kuva: Knut Alfredsen, NTNU.]\n\n" +
      "Jäätukos / Jääpato\n" +
      "Jäälevyt kasautuvat esimerkiksi ehjän jääpeitteen reunaan estäen veden virtausta.\n\n" +
      "[LOCALIMG:ice_jam|Jääpato. Kuva: Knut Alfredsen, NTNU.]\n\n" +
      "Lähteet:\n" +
      "Beltaos, S., 2008. Progress in the study and management of river ice jams. Cold regions science and technology, 51 (1), pp. 2–19. Available: https://doi.org/10.1016/j.coldregions.2007.09.001 [Accessed 8 January 2025]\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23 (5), pp. 469–491. Available: https://doi.org/10.1002/rra.999 [Accessed 3 January 2025]\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting: A guide for practitioners and students. Cham: Springer International Publishing. ISBN 978-3-030-28679-8\n" +
      "Pan, J., Shen, H.T. & Jasek, M., 2020. Anchor ice effects on river hydraulics. Cold regions science and technology, 174. Available: https://doi.org/10.1016/j.coldregions.2020.103062 [Accessed 7 January 2025]\n" +
      "Reiter, P. & Huokuna, M., 1989. Matemaattinen jokijäämalli: Jokijääprojektin loppuraportti. Helsinki: Vesi- ja ympäristöhallitus.\n" +
      "Senarathbandara, R., Clark, S.P. & Dow, K., 2023. Experimental Analysis on Hanging Dam Formation and Evolution. Water, 15 (24), 4242. Available: https://doi.org/10.3390/w15244242 [Accessed 7 January 2025]",
  },

  /* ── id 100 — River ice processes (Appendix 3, p. 2) ───── */
  100: {
    _localOnly: true,
    title_en: "River ice processes",
    title_fi: "Jokijääprosessit",
    content_en:
      "River ice winter cycle\n\n" +
      "Early winter: freeze-up\n" +
      "Various ice types are formed.\n\n" +
      "Mid-winter: ice cover\n" +
      "Forms when river flow is restricted, and thus floating ice consolidates into a continuous ice sheet.\n\n" +
      "Late winter: ice break-up\n" +
      "• Thermal break-up: ice melt due to rising temperatures\n" +
      "• Mechanical break-up: mechanical forces such as forces caused by water level rise make ice sheet to break\n\n" +
      "Sources:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23 (5), pp. 469–491. Available: https://doi.org/10.1002/rra.999 [Accessed 3 January 2025]\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting: A guide for practitioners and students. Cham: Springer International Publishing. ISBN 978-3-030-28679-8\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: National Hydrology Research Institute, Environment Canada. ISBN 0-662-20820-X",
    content_fi:
      "Jokijään talvikierto\n\n" +
      "Alkutalvi: jäätyminen\n" +
      "Erilaisia jäätyyppejä muodostuu.\n\n" +
      "Keskitalvi: jääpeite\n" +
      "Muodostuu, kun joen virtaus rajoittuu ja kelluva jää tiivistyy yhtenäiseksi jääpeitteeksi.\n\n" +
      "Lopputalvi: jäidenlähtö\n" +
      "• Terminen jäidenlähtö: jää sulaa lämpötilojen noustessa\n" +
      "• Mekaaninen jäidenlähtö: mekaaniset voimat, kuten vedenpinnan nousun aiheuttamat voimat, murtavat jääpeitteen\n\n" +
      "Lähteet:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23 (5), pp. 469–491. Available: https://doi.org/10.1002/rra.999 [Accessed 3 January 2025]\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting: A guide for practitioners and students. Cham: Springer International Publishing. ISBN 978-3-030-28679-8\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: National Hydrology Research Institute, Environment Canada. ISBN 0-662-20820-X",
  },

  /* ── id 101 — Citizen science (Appendix 3, p. 1) ────────── */
  101: {
    _localOnly: true,
    title_en: "Citizen science in environmental monitoring",
    title_fi: "Kansalaistiede ympäristöseurannassa",
    content_en:
      "[LOCALIMG:citizen_science|Sharing data between generations. Photo: Created with AI.]\n\n" +
      "Citizen science\n" +
      "Can be defined in various ways but two common points in citizen science are involvement of non-scientist into research and scientific benefit from monitoring.\n\n" +
      "Environmental monitoring\n" +
      "Citizen science related environmental monitoring includes a lot of different kind of activities engaging volunteers to observe, record and share data.\n\n" +
      "Sources:\n" +
      "Bonney, R. 2021. Expanding the Impact of Citizen Science. Bioscience, 71 (5), pp. 448–451. Available: https://doi.org/10.1093/biosci/biab041 [Accessed 10 January 2025]\n" +
      "Pocock, M.J.O., Chapman, D.S., Sheppard, L.J. & Roy H.E., 2014. Choosing and using citizen science: a guide to when and how to use citizen science to monitor biodiversity and the environment. Wallingford: Centre for ecology & hydrology. ISBN 978-1-906698-50-8",
    content_fi:
      "[LOCALIMG:citizen_science|Tiedon jakamista sukupolvien välillä. Kuva: Tekoälyn tuottama.]\n\n" +
      "Kansalaistiede\n" +
      "Voidaan määritellä monin tavoin, mutta kaksi yhteistä piirrettä ovat ei-tutkijoiden osallistuminen tutkimukseen ja seurantatyöstä saatava tieteellinen hyöty.\n\n" +
      "Ympäristöseuranta\n" +
      "Kansalaistieteen ympäristöseuranta sisältää monenlaisia toimintoja, joissa vapaaehtoiset havainnoivat, tallentavat ja jakavat tietoa.\n\n" +
      "Lähteet:\n" +
      "Bonney, R. 2021. Expanding the Impact of Citizen Science. Bioscience, 71 (5), pp. 448–451. Available: https://doi.org/10.1093/biosci/biab041 [Accessed 10 January 2025]\n" +
      "Pocock, M.J.O., Chapman, D.S., Sheppard, L.J. & Roy H.E., 2014. Choosing and using citizen science: a guide to when and how to use citizen science to monitor biodiversity and the environment. Wallingford: Centre for ecology & hydrology. ISBN 978-1-906698-50-8",
  },

  /* ── id 102 — Helpful websites ─────────────────────────── */
  102: {
    _localOnly: true,
    title_en: "Helpful websites",
    title_fi: "Hyödyllisiä verkkosivustoja",
    content_en:
      "Waterinfo.fi\n" +
      "• https://www.vesi.fi/en/water-topics/quick-start-guide-for-a-flood/\n" +
      "• https://www.vesi.fi/en/water-topics/am-i-living-in-a-flood-risk-area/\n\n" +
      "Finnish border guard\n" +
      "• https://raja.fi/en/instructions-for-walking-on-ice\n" +
      "• Weak ice — video (youtube.com)",
    content_fi:
      "Waterinfo.fi\n" +
      "• https://www.vesi.fi/en/water-topics/quick-start-guide-for-a-flood/\n" +
      "• https://www.vesi.fi/en/water-topics/am-i-living-in-a-flood-risk-area/\n\n" +
      "Rajavartiolaitos\n" +
      "• https://raja.fi/en/instructions-for-walking-on-ice\n" +
      "• Heikko jää — video (youtube.com)",
  },

  /* ── id 103 — CrowdICE project (Appendix 3, p. 1) ─────── */
  103: {
    _localOnly: true,
    title_en: "CrowdICE project",
    title_fi: "CrowdICE projekti",
    content_en:
      "Citizen science project to collect hydrological monitoring data regarding river ice and ice-related flooding. Through data collection extended knowledge of river ice history, current situation and future expectations is aimed to be achieved.\n\n" +
      "Website, app and material have been developed in cooperation with information technology student at University of Oulu and multiple experts of the area. Feedback is much appreciated and will be used to further develop website, application and questions.",
    content_fi:
      "Kansalaistieteellinen hanke hydrologisen seurantatiedon keräämiseksi jokijäästä ja jäästä johtuvista tulvista. Tiedonkeruun avulla pyritään saavuttamaan laaja tietämys jokijään historiasta, nykytilanteesta ja tulevaisuuden odotuksista.\n\n" +
      "Sivusto, sovellus ja materiaali on kehitetty yhteistyössä tietotekniikan opiskelijan ja useiden alueen asiantuntijoiden kanssa. Palautetta arvostetaan paljon, ja sitä käytetään sivuston, sovelluksen ja kysymysten kehittämiseen.",
  },

  /* ── id 11 — Kiiminkijoki (Appendix 3, p. 1) ──────────── */
  11: {
    title_en: "Kiiminkijoki",
    title_fi: "Kiiminkijoki",
    content_en:
      "[LOCALIMG:kiiminkijoki_map|Kiiminkijoki catchment area. CC BY 4.0, Maanmittauslaitos / Syke.]\n\n" +
      "Kiiminkijoki basin locates in Northern Ostrobothnia and Kainuu provinces (Finland) mainly at region of municipalities of Oulu, Pudasjärvi, Puolanka and Utajärvi. The catchment area of Kiiminkijoki basin is 3814 km². As Kiiminkijoki is relatively natural it is a scientifically valuable research object. Kiiminkijoki is a risk area for ice-related flooding and has multiple known locations prone to ice jamming. As Kiiminkijoki riverbanks are mainly in natural state and hardly any flood protection embankments have been built, the flood spreads widely beyond the main riverbank in many places.\n\n" +
      "Sources:\n" +
      "ELY centres, 2023. Kiiminkijoki. Ympäristö: Centre for Economic Development, Transport and the Environment. Available: https://www.ymparisto.fi/fi/luonto-vesistot-ja-meri/luonnon-monimuotoisuus/suojelu-ennallistaminen-ja-luonnonhoito/natura-2000-alueet/kiiminkijoki [Accessed 6 February 2025]\n" +
      "Räsänen, A., Kekkonen, H., Miettinen, J., Kärkkäinen, K., Sarkkola, S., Nieminen, M., Haanpää, O., Heikkinen, H.I., Sarkki, S., Yliperttula, K., Välimäki, M., Koukkari, V., Isolahti, M. & Rahkila, R., 2024. Kohti puhtaita vesiä, kestävää maankäyttöä ja elinvoimaista Kiiminkijokiseutua. Luonnonvarakeskus, 12s. http://urn.fi/URN:NBN:fi-fe2024050325439 [Accessed 6 February 2025]\n" +
      "Waterinfo 2024. Tulvariskien alustava arviointi Kiiminkijoen vesistö alueella. Helsinki: Waterinfo. Available: https://www.vesi.fi/tra_arviointi/tulvariskien-alustava-arviointi-kiiminkijoen-vesistoalueella [Accessed 6 February 2025]",
    content_fi:
      "[LOCALIMG:kiiminkijoki_map|Kiiminkijoen valuma-alue. CC BY 4.0, Maanmittauslaitos / Syke.]\n\n" +
      "Kiiminkijoen valuma-alue sijaitsee Pohjois-Pohjanmaan ja Kainuun maakunnissa (Suomi) pääasiassa Oulun, Pudasjärven, Puolangan ja Utajärven kuntien alueella. Kiiminkijoen valuma-alueen pinta-ala on 3814 km². Koska Kiiminkijoki on suhteellisen luonnontilainen, se on tieteellisesti arvokas tutkimuskohde. Kiiminkijoki on jäätulvien riskialue, ja siellä on useita tunnettuja jääpadoille alttiita paikkoja. Koska Kiiminkijoen rannat ovat pääosin luonnontilassa eikä tulvasuojapenkereitä juuri ole rakennettu, tulva leviää laajalle pääuoman rantojen yli monissa paikoissa.\n\n" +
      "Lähteet:\n" +
      "ELY-keskukset, 2023. Kiiminkijoki. Ympäristö: Elinkeino-, liikenne- ja ympäristökeskus. Saatavilla: https://www.ymparisto.fi/fi/luonto-vesistot-ja-meri/luonnon-monimuotoisuus/suojelu-ennallistaminen-ja-luonnonhoito/natura-2000-alueet/kiiminkijoki [Accessed 6 February 2025]\n" +
      "Räsänen, A., Kekkonen, H., Miettinen, J., Kärkkäinen, K., Sarkkola, S., Nieminen, M., Haanpää, O., Heikkinen, H.I., Sarkki, S., Yliperttula, K., Välimäki, M., Koukkari, V., Isolahti, M. & Rahkila, R., 2024. Kohti puhtaita vesiä, kestävää maankäyttöä ja elinvoimaista Kiiminkijokiseutua. Luonnonvarakeskus, 12s. http://urn.fi/URN:NBN:fi-fe2024050325439 [Accessed 6 February 2025]\n" +
      "Waterinfo 2024. Tulvariskien alustava arviointi Kiiminkijoen vesistö alueella. Helsinki: Waterinfo. Saatavilla: https://www.vesi.fi/tra_arviointi/tulvariskien-alustava-arviointi-kiiminkijoen-vesistoalueella [Accessed 6 February 2025]",
  },
};

export default LOCAL_BLOGS;
