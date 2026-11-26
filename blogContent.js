/**
 * Local blog content — matches Ritesh's provided content exactly.
 * Keyed by blog ID.
 *
 * IDs 4, 10 correspond to backend /blogs entries.
 * IDs 100+ are local-only articles.
 *
 * Sources as provided by Ritesh (from Toerroenen 2025 thesis):
 *   Huusko et al. 2007; Lindenschmidt 2020; Prowse & Gridley 1993;
 *   Beltaos 2008; Pan et al. 2020; Reiter & Huokuna 1989;
 *   Senarathbandara et al. 2023.
 */

// Local image map — keys used by [LOCALIMG:key|caption] tags in content
export const LOCAL_IMAGES = {
  citizen_science: require("./assets/citizen_science.png"),
};

const LOCAL_BLOGS = {
  /* ── id 4 — River ice types ────────────────────────────── */
  4: {
    title_en: "River ice types",
    title_fi: "Jokijäätyypit",
    content_en:
      "Skim ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg/640px-New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg|Skim ice (W.carter, CC BY-SA 4.0)]\n" +
      "A thin sheet of ice which is typically transparent and forms near riverbanks.\n\n" +
      "Border ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg/640px-Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg|Border ice (V. Argenberg, CC BY 4.0)]\n" +
      "Formed as cooling temperatures thermally thicken skim ice.\n\n" +
      "Frazil ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/3/3f/Frazil_ice_in_Yosemite_Creek.png|Frazil ice (Wikimedia Commons)]\n" +
      "Small ice crystals formed in turbulent and supercooled waters (water temperature below 0°C).\n\n" +
      "Pancake ice\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg/640px-Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg|Pancake ice (USGS, public domain)]\n" +
      "Larger pans of ice formed as slush solidifies under persistent freezing conditions.\n\n" +
      "Sources:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23(5), pp. 469–491.\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting. Cham: Springer International Publishing.\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: NHRI, Environment Canada.",
    content_fi:
      "Jääkalvo (Skim ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg/640px-New_ice_cracking_on_stone_as_tide_goes_out_at_Govik.jpg|Jääkalvo (W.carter, CC BY-SA 4.0)]\n" +
      "Ohut, tyypillisesti läpinäkyvä jääkalvo, joka muodostuu rantojen lähelle.\n\n" +
      "Rantajää (Border ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg/640px-Rostov-on-Don%2C_Don_River_in_ice%2C_Russia.jpg|Rantajää (V. Argenberg, CC BY 4.0)]\n" +
      "Muodostuu jäähtymisen paksuuntaessa jääkalvoa.\n\n" +
      "Suppojää (Frazil ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/3/3f/Frazil_ice_in_Yosemite_Creek.png|Suppojää (Wikimedia Commons)]\n" +
      "Pieniä jääkiteitä, jotka muodostuvat turbulentissa ja alijäähtyneessä vedessä (veden lämpötila alle 0°C).\n\n" +
      "Lautasjää (Pancake ice)\n" +
      "[IMG:https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg/640px-Pancake_ice_on_the_Missouri_River_%2831769475372%29.jpg|Lautasjää (USGS, public domain)]\n" +
      "Suurempia jäälauttoja, jotka muodostuvat sohjosta jatkuvassa pakkasessa.\n\n" +
      "Lähteet:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23(5), pp. 469–491.\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting. Cham: Springer International Publishing.\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: NHRI, Environment Canada.",
  },

  /* ── id 10 — Ice-related flooding ───────────────────────── */
  10: {
    title_en: "Ice-related flooding",
    title_fi: "Jäätulvat",
    content_en:
      "Typical characteristics of ice-related flooding:\n" +
      "• Higher water levels compared to flooding in ice free conditions\n" +
      "• Damages caused by ice-related flooding are major\n" +
      "• Occurs due to ice jamming\n\n" +
      "Hanging dams\n" +
      "Accumulation of frazil ice beneath an intact ice cover.\n\n" +
      "Anchor ice dam\n" +
      "Frazil ice adheres to the riverbed.\n\n" +
      "Ice jam\n" +
      "Ice sheets accumulate for example at the edge of an intact ice cover obstructing water flow.\n\n" +
      "Sources:\n" +
      "Beltaos, S., 2008. Progress in the study and management of river ice jams. Cold regions science and technology, 51(1), pp. 2–19.\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane. River research and applications, 23(5), pp. 469–491.\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting. Cham: Springer International Publishing.\n" +
      "Pan, J., Shen, H.T. & Jasek, M., 2020. Anchor ice effects on river hydraulics. Cold regions science and technology, 174.\n" +
      "Reiter, P. & Huokuna, M., 1989. Matemaattinen jokijäämalli: Jokijääprojektin loppuraportti. Helsinki: Vesi- ja ympäristöhallitus.\n" +
      "Senarathbandara, R., Clark, S.P. & Dow, K., 2023. Experimental Analysis on Hanging Dam Formation and Evolution. Water, 15(24), 4242.",
    content_fi:
      "Jäätulvien tyypillisiä piirteitä:\n" +
      "• Korkeammat vedenpinnat verrattuna avovesitulviin\n" +
      "• Jäätulvien aiheuttamat vahingot ovat merkittäviä\n" +
      "• Aiheutuu jääpadoista\n\n" +
      "Riippupato\n" +
      "Suppojään kasautuminen ehjän jääpeitteen alle.\n\n" +
      "Pohjajääpato\n" +
      "Suppojää tarttuu joen pohjaan.\n\n" +
      "Jääpato\n" +
      "Jäälevyt kasautuvat esimerkiksi ehjän jääpeitteen reunaan estäen veden virtausta.\n\n" +
      "Lähteet:\n" +
      "Beltaos, S., 2008. Progress in the study and management of river ice jams. Cold regions science and technology, 51(1), pp. 2–19.\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane. River research and applications, 23(5), pp. 469–491.\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting. Cham: Springer International Publishing.\n" +
      "Pan, J., Shen, H.T. & Jasek, M., 2020. Anchor ice effects on river hydraulics. Cold regions science and technology, 174.\n" +
      "Reiter, P. & Huokuna, M., 1989. Matemaattinen jokijäämalli: Jokijääprojektin loppuraportti. Helsinki: Vesi- ja ympäristöhallitus.\n" +
      "Senarathbandara, R., Clark, S.P. & Dow, K., 2023. Experimental Analysis on Hanging Dam Formation and Evolution. Water, 15(24), 4242.",
  },

  /* ── id 100 — River ice winter cycle ───────────────────── */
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
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23(5), pp. 469–491.\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting. Cham: Springer International Publishing.\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: NHRI, Environment Canada.",
    content_fi:
      "Jokijään talvisykli\n\n" +
      "Alkutalvi: jäätyminen\n" +
      "Erilaisia jäätyyppejä muodostuu.\n\n" +
      "Keskitalvi: jääpeite\n" +
      "Muodostuu, kun joen virtaus rajoittuu ja kelluva jää tiivistyy yhtenäiseksi jääpeitteeksi.\n\n" +
      "Lopputalvi: jäidenlähtö\n" +
      "• Terminen jäidenlähtö: jää sulaa lämpötilojen noustessa\n" +
      "• Mekaaninen jäidenlähtö: mekaaniset voimat, kuten vedenpinnan nousun aiheuttamat voimat, murtavat jääpeitteen\n\n" +
      "Lähteet:\n" +
      "Huusko, A., Greenberg, L., Stickler, M., Linnansaari, T., Nykänen, M., Vehanen, T., Koljonen, S., Louhi, P., & Alfredsen, K. 2007. Life in the ice lane: The winter ecology of stream salmonids. River research and applications, 23(5), pp. 469–491.\n" +
      "Lindenschmidt, K. 2020. River ice processes and ice flood forecasting. Cham: Springer International Publishing.\n" +
      "Prowse, T.D. & Gridley, N.C., 1993. Environmental aspects of river ice. Science Report No. 5. Saskatoon: NHRI, Environment Canada.",
  },

  /* ── id 101 — Citizen science in environmental monitoring ── */
  101: {
    _localOnly: true,
    title_en: "Citizen science in environmental monitoring",
    title_fi: "Kansalaistiede ympäristöseurannassa",
    content_en:
      "[LOCALIMG:citizen_science|Citizen science (AI-generated illustration)]\n\n" +
      "Citizen science\n" +
      "Can be defined in various ways but two common points in citizen science are involvement of non-scientist into research and scientific benefit from monitoring.\n\n" +
      "Environmental monitoring\n" +
      "Citizen science related environmental monitoring includes a lot of different kind of activities engaging volunteers to observe, record and share data.",
    content_fi:
      "[LOCALIMG:citizen_science|Kansalaistiede (tekoälyn tuottama kuvitus)]\n\n" +
      "Kansalaistiede\n" +
      "Voidaan määritellä monin tavoin, mutta kaksi yhteistä piirrettä ovat ei-tutkijoiden osallistuminen tutkimukseen ja seurantatyöstä saatava tieteellinen hyöty.\n\n" +
      "Ympäristöseuranta\n" +
      "Kansalaistieteen ympäristöseuranta sisältää monenlaisia toimintoja, joissa vapaaehtoiset havainnoivat, tallentavat ja jakavat tietoa.",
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
};

export default LOCAL_BLOGS;
