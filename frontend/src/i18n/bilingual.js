import { getLocale } from "@/i18n/index.js";

/**
 * Simplified English & natural Sinhala labels for all 39 canonical observation fields.
 * Canonical API keys & CLIPS values remain untouched so base_digest never changes.
 */
export const FIELD_TRANSLATIONS = {
  documentation: {
    en: "Do you have a record showing what type of metal this is?",
    si: "මෙය කුමන ලෝහ වර්ගයක්දැයි පෙන්වන ලේඛනගත වාර්තාවක් තිබේද?",
  },
  composition: {
    en: "Do you have a chemical composition report (element percentages)?",
    si: "ලෝහයේ රසායනික සංයුතිය (මූලද්‍රව්‍ය ප්‍රතිශත) දැක්වෙන වාර්තාවක් තිබේද?",
  },
  provenance: {
    en: "Does this test report belong to the exact piece of metal being examined?",
    si: "මෙම පරීක්ෂණ වාර්තාව පරීක්ෂා කරන මෙම ලෝහ කොටසටම අදාළද?",
  },
  conflicting_records: {
    en: "Do two or more available records disagree with each other?",
    si: "පවතින වාර්තා දෙකක් හෝ වැඩි ගණනක් එකිනෙකට පරස්පරද?",
  },
  surface_hardness_required: {
    en: "Does the component need a hard, wear-resistant outer surface?",
    si: "මෙම උපකරණයට ගෙවීමට ඔරොත්තු දෙන දැඩි මතුපිටක් (Surface hardness) අවශ්‍යද?",
  },
  core_toughness_required: {
    en: "Does the component need a tough inner core that resists sudden shock?",
    si: "කම්පන හා පහරවල්වලට නොකැඩී ඔරොත්තු දෙන ශක්තිමත් අභ්‍යන්තරයක් (Tough core) අවශ්‍යද?",
  },
  cast_iron_documented: {
    en: "Does a report identify this metal as cast iron?",
    si: "වාර්තාවක මෙය වාත්තු යකඩ (Cast iron) පවුලේ ලෝහයක් ලෙස හඳුන්වා තිබේද?",
  },
  graphite_flakes_reported: {
    en: "Did a microscope (metallography) report find flake-shaped graphite?",
    si: "අන්වීක්ෂ පරීක්ෂාවේදී පතුරු හැඩැති ග්‍රැෆයිට් (Flake graphite) වාර්තා වී තිබේද?",
  },
  graphite_spheroids_reported: {
    en: "Did a microscope (metallography) report find round/nodular graphite?",
    si: "අන්වීක්ෂ පරීක්ෂාවේදී ගෝලාකාර ග්‍රැෆයිට් (Spheroidal graphite) වාර්තා වී තිබේද?",
  },
  magnetic_attraction: {
    en: "Does this metal stick to a magnet?",
    si: "මෙම ලෝහය කාන්දමකට (Magnet) ඇදී යයිද?",
  },
  file_skates: {
    en: "When a metal file was used, did it slide over the surface without noticeably scraping it?",
    si: "ලෝහ පීරක් භාවිත කළ විට, එය මතුපිට නොකැපී ලිස්සා ගියේද?",
  },
  spark_dense_bursts: {
    en: "Did you observe many branching, star-shaped sparks when this metal was previously ground?",
    si: "මීට පෙර ග්‍රයින්ඩරයකින් කැපීමේදී/මුවහත් කිරීමේදී අතු බෙදුණු තරු වැනි ගිනිපුපුරු රාශියක් දුටුවේද?",
  },
  recycled_leaf_spring: {
    en: "Was this metal taken from an old vehicle's suspension leaf spring?",
    si: "මෙම ලෝහය පැරණි වාහනයක දුනු කොළයකින් (Leaf spring) ලබාගත්තක්ද?",
  },
  published_source: {
    en: "Is there a published book or historical record mentioning this term or practice?",
    si: "මෙම පදය හෝ ක්‍රමය සඳහන් වන ප්‍රකාශිත පොතක් හෝ ඓතිහාසික මූලාශ්‍රයක් තිබේද?",
  },
  historical_context: {
    en: "Is the historical time period documented in the source?",
    si: "මූලාශ්‍රයේ ඓතිහාසික කාල පරිච්ඡේදය සඳහන් වී තිබේද?",
  },
  locality: {
    en: "Is the geographic village or region (locality) documented?",
    si: "අදාළ ප්‍රදේශය හෝ ගම (Locality) ලේඛනගත වී තිබේද?",
  },
  oil_claim: {
    en: "Is coconut-oil quenching/cooling (පොල් තෙල්වලින් නිවීම) reported in this case?",
    si: "මෙම අවස්ථාවේදී පොල් තෙල් මගින් සිසිල් කිරීම (නිවීම) ගැන සඳහන් වේද?",
  },
  thermal_history: {
    en: "Is there a record of how the metal was heated and cooled (thermal history)?",
    si: "ලෝහය රත් කළ හා සිසිල් කළ ආකාරය (තාප පිරියම් ඉතිහාසය) පිළිබඳ වාර්තාවක් තිබේද?",
  },
  microstructure: {
    en: "Do you have a microscope (metallography) report of the metal's internal grain structure?",
    si: "ලෝහයේ අන්වීක්ෂීය අභ්‍යන්තර ව්‍යුහය (Microstructure) පිළිබඳ රසායනාගාර වාර්තාවක් තිබේද?",
  },
  hardness: {
    en: "Do you have a measured hardness test result (e.g., HRC, HV, HBW)?",
    si: "මනින ලද දෘඪතා (Hardness) පරීක්ෂණ ප්‍රතිඵලයක් තිබේද?",
  },
  toughness: {
    en: "Do you have a separate impact/toughness test result?",
    si: "වෙනම කම්පන ඔරොත්තු දීමේ (Toughness) පරීක්ෂණ වාර්තාවක් තිබේද?",
  },
  martensite_reported: {
    en: "Did a laboratory report identify martensite (hard quenched steel structure)?",
    si: "රසායනාගාර වාර්තාවක මාටෙන්සයිට් (Martensite) ව්‍යුහය ඇති බව හඳුනාගෙන තිබේද?",
  },
  tempering_recorded: {
    en: "Was a tempering step (reheating after quenching to reduce brittleness) recorded?",
    si: "නිවීමෙන් පසු බිඳෙන සුළු බව අඩු කිරීමට නැවත රත් කර පදම් කිරීම (Tempering) වාර්තා වී තිබේද?",
  },
  alloy_identity_known: {
    en: "Is the exact steel alloy identity documented?",
    si: "වානේ මිශ්‍ර ලෝහයේ නිවැරදි වර්ගය (Alloy identity) ලේඛනගත වී තිබේද?",
  },
  annealed_or_normalized: {
    en: "Was the forged metal slow-cooled in ashes/furnace (annealed) or cooled in still air (normalized)?",
    si: "තැලීමෙන් පසු ලෝහය අළු තුළ සෙමින් (Annealing) හෝ සාමාන්‍ය වාතයේ (Normalizing) සිසිල් කළේද?",
  },
  method: {
    en: "Is the laboratory test method documented (e.g., Rockwell, Vickers, Brinell)?",
    si: "භාවිත කළ පරීක්ෂණ ක්‍රමය (උදා: Rockwell, Vickers) ලේඛනගත වී තිබේද?",
  },
  scale: {
    en: "Is the hardness measurement scale documented (e.g., HRC, HV)?",
    si: "දෘඪතා මිනුම් පරිමාණය (උදා: HRC, HV) ලේඛනගත වී තිබේද?",
  },
  same_scale: {
    en: "Were the test result and requirement measured using the exact same method, scale, and conditions?",
    si: "පරීක්ෂණ ප්‍රතිඵලය සහ ප්‍රමිතිය එකම ක්‍රමය, පරිමාණය හා තත්ත්ව යටතේ මනින ලද්දේද?",
  },
  specification: {
    en: "Is there a documented acceptance requirement or specification?",
    si: "ලේඛනගත ප්‍රමිතියක් හෝ පිළිගැනීමේ සීමාවක් (Specification) තිබේද?",
  },
  corrosion: {
    en: "Do you observe rusting or chemical surface deterioration (Corrosion)?",
    si: "මතුපිට මලකඩ කෑමක් හෝ රසායනික විඛාදනයක් (Corrosion) දක්නට ලැබේද?",
  },
  abrasion: {
    en: "Do you observe surface wear from rubbing or scraping (Abrasion)?",
    si: "ඇතිල්ලීම හෝ සීරීම නිසා මතුපිට ගෙවී යාමක් (Abrasion) දක්නට ලැබේද?",
  },
  roughness_parameter: {
    en: "Are the surface roughness parameter (e.g., Ra) and units documented?",
    si: "මතුපිට රළු බව (Ra වැනි) සහ ඒකක ලේඛනගත වී තිබේද?",
  },
  moisture: {
    en: "Was the metal exposed to dampness, water, or wet soil?",
    si: "ලෝහය තෙතමනයට, ජලයට හෝ තෙත් පසට නිරාවරණය වී තිබේද?",
  },
  ferrous: {
    en: "Is it documented that the part is iron or steel?",
    si: "මෙම කොටස යකඩ හෝ වානේ බව ලේඛනගත වී තිබේද?",
  },
  crack: {
    en: "Is there a visible crack on the metal?",
    si: "ලෝහයේ දෘශ්‍ය පැල්මක් (Crack) තිබේද?",
  },
  deformation: {
    en: "Has the metal bent or changed shape?",
    si: "ලෝහය නැමී හෝ හැඩය වෙනස් වී තිබේද?",
  },
  persistent: {
    en: "Does the metal remain bent after the force is removed?",
    si: "බලය/බර ඉවත් කළ පසුවත් ලෝහය නැමුණු හැඩයෙන්ම පවතීද?",
  },
  process_records: {
    en: "Are records of the forging, heating, or manufacturing steps available?",
    si: "තැලීම, රත් කිරීම හෝ නිෂ්පාදන පියවර පිළිබඳ වාර්තා තිබේද?",
  },
  prior_inspection: {
    en: "Was there a previous inspection record before the crack or bend appeared?",
    si: "මෙම දෝෂය ඇති වීමට පෙර සිදු කළ පරීක්ෂණ වාර්තාවක් තිබේද?",
  },
  crop: {
    en: "Associated crop",
    si: "අදාළ බෝගය",
  },
  size: {
    en: "Relative size",
    si: "සාපේක්ෂ ප්‍රමාණය",
  },
};

export function fieldLabel(key, fallback = "", locale = getLocale()) {
  const entry = FIELD_TRANSLATIONS[key];
  if (entry) return locale === "si" ? entry.si : entry.en;
  return fallback || key;
}

export function questionText(q, locale = getLocale()) {
  if (!q) return "";
  if (q.code === "crop") {
    return locale === "si"
      ? "එකතු කිරීමේ වාර්තාවේ මෙම උපකරණය කුමන බෝගයකට සම්බන්ධ කර තිබේද?"
      : "Which crop is associated with the implement in the collection record?";
  }
  if (q.code === "size") {
    return locale === "si"
      ? "වාර්තාවේ මෙය කුඩා ප්‍රමාණයේ දෑකැති වර්ගයක් ලෙස සඳහන් වේද?"
      : "Does the collection record describe the smaller sickle form?";
  }
  const entry = FIELD_TRANSLATIONS[q.code];
  if (entry) return locale === "si" ? entry.si : entry.en;
  return q.text || "";
}

/**
 * Optional contextual learning help for unfamiliar workshop or laboratory questions.
 */
export const QUESTION_HELP = {
  documentation: {
    en: {
      meaning: "Asks if you already have a reliable tag, invoice, or lab certificate naming the steel/iron grade.",
      why: "If no record exists, KO14 switches to practical workshop checks (magnet, file, spark, salvaged origin) instead of assuming a grade.",
      equipment: "No laboratory equipment needed.",
      yesVsUnknown: "Answer Yes only if a reliable grade document exists; answer No if you are starting with an unknown piece.",
    },
    si: {
      meaning: "මෙම ලෝහය කුමන වර්ගයක්/ශ්‍රේණියක්දැයි පෙන්වන විශ්වාසදායක වාර්තාවක් ඔබ සතුව තිබේදැයි විමසයි.",
      why: "වාර්තාවක් නොමැති නම්, KO14 පද්ධතිය කාන්දම්, පීරි සහ ගිනිපුපුරු වැනි ප්‍රායෝගික කම්මල් පරීක්ෂණ වෙත යොමු වේ.",
      equipment: "රසායනාගාර උපකරණ අවශ්‍ය නොවේ.",
      yesVsUnknown: "නිවැරදි වාර්තාවක් ඇත්නම් 'ඔව්' ද, නොදන්නා ලෝහයක් නම් 'නොදනී' හෝ 'නැත' තෝරන්න.",
    },
  },
  magnetic_attraction: {
    en: {
      meaning: "Checks whether an ordinary magnet sticks to the clean metal surface.",
      why: "Separates ordinary iron/carbon steel (magnetic) from aluminium, brass, copper, or austenitic 304/316 stainless steel (non-magnetic).",
      equipment: "Ordinary hand magnet only (non-destructive). Note: a Yes answer does not measure magnetic strength.",
      yesVsUnknown: "Answer Yes if a magnet sticks; answer Unknown if no magnet was tested.",
    },
    si: {
      meaning: "සාමාන්‍ය කාන්දමක් පිරිසිදු ලෝහ මතුපිටට ඇලෙන්නේදැයි පරීක්ෂා කරයි.",
      why: "සාමාන්‍ය යකඩ/වානේ (කාන්දමට ඇදෙන) සහ ඇලුමිනියම්, පිත්තල හෝ 304 මල නොබැඳෙන වානේ වෙන් කිරීමට උපකාරී වේ.",
      equipment: "සාමාන්‍ය කාන්දමක් පමණි. (කාන්දමට ඇලීමෙන් කාන්දම් බලයේ ප්‍රමාණය මැනෙන්නේ නැත.)",
      yesVsUnknown: "කාන්දම ඇලේ නම් 'ඔව්' තෝරන්න; පරීක්ෂා කර නැත්නම් 'නොදනී' තෝරන්න.",
    },
  },
  file_skates: {
    en: {
      meaning: "Checks if a hardened steel workshop file slides smoothly without biting into clean metal.",
      why: "Indicates high surface hardness (hardened steel, chilled cast iron, or a thin case-hardened skin).",
      equipment: "Supervised workshop file on a clean spot; do not damage finished surfaces. Answer Unknown if untested.",
      yesVsUnknown: "Yes = file skates (very hard surface); No = file cuts/bites; Unknown = not tested.",
    },
    si: {
      meaning: "දැඩි ලෝහ පීරක් මතුපිට නොකැපී ලිස්සා යයිදැයි විමසයි.",
      why: "මතුපිට ඉතා දැඩි බව (දැඩි කළ වානේ හෝ මතුපිට පමණක් දැඩි කළ Case-hardened ස්ථරයක්) හඳුනා ගැනීමට උපකාරී වේ.",
      equipment: "පුහුණු අධීක්ෂණය යටතේ පීරකින් පරීක්ෂා කළ නිරීක්ෂණ භාවිත කරන්න.",
      yesVsUnknown: "පීර ලිස්සා යයි නම් 'ඔව්' ද, පීරට කැපේ නම් 'නැත' ද, පරීක්ෂා නොකළේ නම් 'නොදනී' ද තෝරන්න.",
    },
  },
  spark_dense_bursts: {
    en: {
      meaning: "Asks whether previous grinding produced many branching, star-like carbon bursts rather than long clean yellow lines.",
      why: "Higher carbon in steel produces more carbon-oxygen bursts during grinding, helping separate mild steel from medium/high-carbon candidates.",
      equipment: "Uses previously observed or properly supervised bench-grinder spark observations (eye protection required; never guess).",
      yesVsUnknown: "Yes = dense star bursts observed; No = long straight sparks; Unknown = not safely observed.",
    },
    si: {
      meaning: "මීට පෙර ග්‍රයින්ඩරයකින් කැපීමේදී තරු වැනි අතු බෙදුණු ගිනිපුපුරු බහුලව දුටුවේදැයි විමසයි.",
      why: "වානේවල කාබන් ප්‍රමාණය වැඩි වන විට ගිනිපුපුරු පිපිරීම් වැඩි වන බැවින් මෘදු වානේ සහ ඉහළ කාබන් වානේ වෙන් කිරීමට උදව් වේ.",
      equipment: "ආරක්ෂිතව පෙර නිරීක්ෂණය කළ ගිනිපුපුරු පමණක් භාවිත කරන්න; අනතුරුදායක ලෙස අත්හදා නොබලන්න.",
      yesVsUnknown: "තරු වැනි පිපිරීම් දුටුවේ නම් 'ඔව්' ද, නොදුටුවේ නම් 'නොදනී' ද තෝරන්න.",
    },
  },
  recycled_leaf_spring: {
    en: {
      meaning: "Asks whether the metal came from an automotive suspension leaf spring.",
      why: "Sri Lankan smiths often forge agricultural blades from salvaged leaf springs (typically medium-carbon spring steel), though salvaged steel may carry old fatigue cracks.",
      equipment: "Visual/workshop origin knowledge only.",
      yesVsUnknown: "Yes = known leaf-spring origin; Unknown = scrap origin not known.",
    },
    si: {
      meaning: "මෙම ලෝහය වාහනයක පැරණි දුනු කොළයකින් (Leaf spring) ලබාගත්තක්දැයි විමසයි.",
      why: "ශ්‍රී ලංකාවේ කම්මල්වල දෑකැති හා පිහි සඳහා දුනු කොළ බහුලව භාවිත කරන අතර, එහි පැරණි සියුම් පැලීම් තිබිය හැකි බවට අනතුරු ඇඟවීමට මෙය වැදගත් වේ.",
      equipment: "විද්‍යාගාර උපකරණ අවශ්‍ය නොවේ.",
      yesVsUnknown: "දුනු කොළයකින් ගත් බව දනී නම් 'ඔව්' තෝරන්න; නොදනී නම් 'නොදනී' තෝරන්න.",
    },
  },
  microstructure: {
    en: {
      meaning: "Asks whether a polished and etched specimen was examined under a metallurgical microscope (not ordinary eyesight).",
      why: "Crystal phases like martensite or graphite flakes cannot be seen with the naked eye.",
      equipment: "Requires laboratory metallography.",
      yesVsUnknown: "Answer Yes only if you have a lab metallography report; otherwise answer No or Unknown.",
    },
    si: {
      meaning: "ලෝහය ඔප දමා අන්වීක්ෂයකින් පරීක්ෂා කළ රසායනාගාර වාර්තාවක් තිබේදැයි විමසයි (පියවි ඇසින් මෙය දැකිය නොහැක).",
      why: "මාටෙන්සයිට් හෝ ග්‍රැෆයිට් වැනි අභ්‍යන්තර ව්‍යුහයන් පියවි ඇසින් හඳුනාගත නොහැකි බැවිනි.",
      equipment: "රසායනාගාර අන්වීක්ෂ පරීක්ෂණයක් අවශ්‍ය වේ.",
      yesVsUnknown: "අන්වීක්ෂ වාර්තාවක් ඇත්නම් පමණක් 'ඔව්' තෝරන්න; නැත්නම් 'නැත' හෝ 'නොදනී' තෝරන්න.",
    },
  },
  oil_claim: {
    en: {
      meaning: "Asks whether coconut-oil cooling (quenching) is mentioned in the case or traditional account.",
      why: "Allows KO14 to explain the real cooling physics of vegetable oil vs water while keeping historical claims separate from verified recipes.",
      equipment: "No laboratory equipment needed.",
      yesVsUnknown: "Answer Yes if coconut-oil quenching was claimed or reported.",
    },
    si: {
      meaning: "මෙම අවස්ථාවේදී රත් කළ ලෝහය පොල් තෙල්වල ගිල්වා නිවීම ගැන සඳහන් වේදැයි විමසයි.",
      why: "පොල් තෙල් සහ ජලය අතර සිසිල් වීමේ වේගයේ විද්‍යාත්මක වෙනස පැහැදිලි කිරීමට සහ සාම්ප්‍රදායික මතය වෙන් කර දැක්වීමට මෙය අවශ්‍ය වේ.",
      equipment: "රසායනාගාර උපකරණ අවශ්‍ය නොවේ.",
      yesVsUnknown: "පොල් තෙල් නිවීම ගැන සඳහන් නම් 'ඔව්' තෝරන්න.",
    },
  },
  process_records: {
    en: {
      meaning: "Asks if you know or recorded how the metal was forged, heated, welded, or cooled during manufacture.",
      why: "Helps distinguish manufacturing thermal/residual stress from service overload or fatigue.",
      equipment: "Workshop or manufacturing log only.",
      yesVsUnknown: "Answer Yes if manufacturing steps are recorded; Unknown if history is missing.",
    },
    si: {
      meaning: "භාණ්ඩය සෑදීමේදී රත් කළ, තැලූ හෝ නිවා දැමූ ආකාරය පිළිබඳ තොරතුරු තිබේදැයි විමසයි.",
      why: "නිෂ්පාදන ක්‍රියාවලියේදී ඇති වූ අභ්‍යන්තර තාප ආතතිය සහ භාවිතයේදී සිදු වූ හානිය වෙන් කිරීමට උදව් වේ.",
      equipment: "රසායනාගාර උපකරණ අවශ්‍ය නොවේ.",
      yesVsUnknown: "නිෂ්පාදන පියවර දන්නේ නම් 'ඔව්' ද, නොදනී නම් 'නොදනී' ද තෝරන්න.",
    },
  },
};

export function questionHelp(code, locale = getLocale()) {
  const entry = QUESTION_HELP[code];
  if (!entry) return null;
  return locale === "si" ? entry.si : entry.en;
}

/**
 * Learner-friendly finding & recommendation explanations in English & Sinhala.
 * Preserves the exact evidence state without exaggerating certainty.
 */
export const FINDING_NARRATIVES = {
  identity_unresolved: {
    en: "Visual appearance or recycled origin alone cannot prove an exact steel grade. A laboratory composition report linked to this specific piece is needed to confirm the grade.",
    si: "පිටත පෙනුම හෝ පැරණි ලෝහ සම්භවය පමණක් මත නිශ්චිත වානේ ශ්‍රේණිය තීරණය කළ නොහැකිය. නිවැරදි ශ්‍රේණිය තහවුරු කිරීමට මෙම කොටසටම අදාළ රසායනික සංයුති වාර්තාවක් අවශ්‍ය වේ.",
  },
  high_carbon_candidate: {
    en: "Your reported observations (magnetic attraction and dense star-like sparks) are consistent with certain medium-to-high carbon steels. However, they do not establish the exact metal grade.",
    si: "ඔබ ලබාදුන් නිරීක්ෂණ අනුව මෙය මධ්‍යම හෝ ඉහළ කාබන් අන්තර්ගතයක් සහිත වානේ වර්ගයක් විය හැකියි. නමුත් එහි නිශ්චිත වානේ ශ්‍රේණිය තවම තහවුරු වී නැහැ.",
  },
  nonmagnetic_or_austenitic: {
    en: "Because the metal did not stick to a magnet, ordinary carbon steel and cast iron are unlikely. It points toward non-ferrous metals (aluminium, brass, copper) or austenitic stainless steel (304/316).",
    si: "ලෝහය කාන්දමකට නොඇලෙන බැවින් මෙය සාමාන්‍ය කාබන් වානේ හෝ වාත්තු යකඩ විය නොහැකිය. එය ඇලුමිනියම්/පිත්තල වැනි යකඩ නොවන ලෝහයක් හෝ 304/316 මල නොබැඳෙන වානේ විය හැකිය.",
  },
  surface_hardening_caution: {
    en: "Because the file slid off without biting and no composition record exists, the surface is hard—but this could be through-hardened steel, chilled cast iron, or just a thin hardened outer skin over a soft core.",
    si: "පීර මතුපිටින් ලිස්සා යන බැවින් මතුපිට ඉතා දැඩි බව පෙනේ. නමුත් මෙය සම්පූර්ණයෙන්ම දැඩි කළ වානේද, නැතහොත් මෘදු ඇතුළතක් මත පිටත පමණක් දැඩි කළ ස්ථරයක්ද යන්න සංයුති වාර්තාවකින් තොරව කිව නොහැකිය.",
  },
  spring_steel_candidate: {
    en: "Old vehicle leaf springs are commonly made from medium-carbon spring steel suited for tough agricultural blades. However, salvaged springs can hide old fatigue micro-cracks and vary in exact alloy makeup.",
    si: "පැරණි වාහන දුනු කොළ සාමාන්‍යයෙන් කෘෂිකාර්මික තල සෑදීමට සුදුසු මධ්‍යම කාබන් දුනු වානේ (Spring steel) වේ. නමුත් පැරණි දුනු කොළවල නොපෙනෙන සියුම් පැලීම් තිබිය හැකි බැවින් පරීක්ෂාකාරී විය යුතුය.",
  },
  sickle: {
    en: "In Ananda Coomaraswamy's 1908 account of traditional Sinhalese smiths, 'de-keti' (දෑකැති) is the documented term for sickles.",
    si: "ආනන්ද කුමාරස්වාමිගේ 1908 ලේඛනයට අනුව සාම්ප්‍රදායික කම්මල්කරුවන් විසින් සාදන ලද දෑකැති 'දෑකැති (de-keti)' ලෙස හඳුන්වනු ලැබේ.",
  },
  kurakkan_form: {
    en: "The documented crop (kurakkan) and smaller relative size match the traditional smaller sickle form used for reaping kurakkan.",
    si: "වාර්තා වූ බෝගය (කුරක්කන්) සහ කුඩා ප්‍රමාණය, කුරක්කන් අස්වැන්න නෙළීම සඳහා භාවිත කළ සාම්ප්‍රදායික කුඩා දෑකැති වර්ගයට ගැළපේ.",
  },
  documented_context: {
    en: "A published source, historical period, and locality are recorded. These findings apply strictly to that documented historical context rather than unverified modern workshops.",
    si: "ප්‍රකාශිත මූලාශ්‍රය, ඓතිහාසික කාලය සහ ප්‍රදේශය ලේඛනගත වී ඇත. මෙම නිගමන අදාළ වන්නේ එම ලේඛනගත ඓතිහාසික සන්දර්භයට පමණි.",
  },
  oil_research_question: {
    en: "Claims that coconut-oil quenching is uniquely Sri Lankan or universally superior are treated as an open research question without a verified historical recipe.",
    si: "පොල් තෙල්වලින් නිවීම ශ්‍රී ලංකාවට පමණක් ආවේණික හෝ සැමවිටම විශිෂ්ට ක්‍රමයක් ලෙස සැලකීම සඳහා ඓතිහාසික සාක්ෂි ප්‍රමාණවත් නොවන බැවින් එය විවෘත පර්යේෂණ කරුණක් ලෙස සලකයි.",
  },
  oil_vs_water_cooling_physics: {
    en: "Scientifically, vegetable oils like coconut oil extract heat more gently than water, reducing thermal shock and cracking while still hardening medium-carbon steel. However, cool coconut oil thickens, smokes, and oxidizes over repeated use.",
    si: "විද්‍යාත්මකව පොල් තෙල් වැනි එළවළු තෙල් ජලයට වඩා මධ්‍යස්ථ වේගයකින් තාපය ඉවත් කරන බැවින් ලෝහය පැලීම හා ඇදවීම අඩු කරයි. නමුත් සිසිල් විට ඝන වීම, දුමාරය සහ තෙල් නරක් වීම එහි ප්‍රායෝගික සීමාවන් වේ.",
  },
  crack_symptom: {
    en: "A visible crack is a symptom—not a single confirmed cause. Forging/heat-treatment history, microstructure, and prior inspection records must be checked before blaming the material or process.",
    si: "ලෝහයේ පැල්මක් දැකීම රෝග ලක්ෂණයක් මිස අවසන් හේතුව නොවේ. නිවැරදි හේතුව තීරණය කිරීමට පෙර නිෂ්පාදන ඉතිහාසය, අන්වීක්ෂ ව්‍යුහය සහ පෙර පරීක්ෂණ වාර්තා සලකා බැලිය යුතුය.",
  },
  thermal_residual_stress_candidate: {
    en: "Because manufacturing records exist alongside a crack, uneven heating/cooling and internal residual stress across thick-to-thin sections are a candidate mechanism—though fractography or metallography is still needed to confirm it over service fatigue.",
    si: "නිෂ්පාදන වාර්තා සහ පැල්මක් පවතින බැවින්, රත් කිරීමේ හා සිසිල් කිරීමේ අසමානතා නිසා ඇති වූ අභ්‍යන්තර ආතතිය (Residual stress) මෙයට හැකි හේතුවක් විය හැකිය. නමුත් එය ස්ථිර කිරීමට රසායනාගාර පරීක්ෂණ අවශ්‍ය වේ.",
  },
  corrosion_possible: {
    en: "Surface rusting/electrochemical corrosion remains a possible explanation; check damp exposure and whether the metal is iron or steel.",
    si: "මතුපිට මලකඩ කෑම (විඛාදනය) හැකි හේතුවක් ලෙස පවතී; තෙතමනයට නිරාවරණය වීම සහ යකඩ/වානේ බව පරීක්ෂා කරන්න.",
  },
  abrasion_possible: {
    en: "Mechanical surface wear (abrasion) is evaluated against reported rubbing evidence.",
    si: "ඇතිල්ලීම නිසා මතුපිට ගෙවී යාම (Abrasion) පිළිබඳ සාක්ෂි සලකා බලන ලදී.",
  },
  overlap: {
    en: "The measurement interval (reported value ± uncertainty) crosses the specification limit, so conformance cannot be settled without tighter measurement.",
    si: "මිනුම් අවිනිශ්චිතතා පරාසය (value ± uncertainty) ප්‍රමිති සීමාව හරහා යන බැවින් සමත් හෝ අසමත් බව ස්ථිර කළ නොහැකිය.",
  },
  evidence_limited: {
    en: "The current inputs are not enough for a substantive conclusion. Supply additional workshop or laboratory observations to narrow the explanation.",
    si: "දැනට සපයා ඇති තොරතුරු නිගමනයකට ළඟා වීමට ප්‍රමාණවත් නොවේ. වැඩිදුර ප්‍රායෝගික හෝ රසායනාගාර නිරීක්ෂණ ලබා දෙන්න.",
  },
};

export function findingNarrative(f, locale = getLocale()) {
  if (!f) return "";
  const entry = FINDING_NARRATIVES[f.code];
  if (entry) return locale === "si" ? entry.si : entry.en;
  return f.text || "";
}

export function localizedLimitations(text, locale = getLocale()) {
  if (locale !== "si") return text;
  return "මෙය වාර්තා කළ සාක්ෂි මත පදනම් වූ අර්ථකථනයක් පමණි. මෙමගින් වානේ ශ්‍රේණි සහතික කිරීමක්, නිෂ්පාදන වට්ටෝරුවක් හෝ ආරක්ෂක සහතිකයක් ලබා නොදේ.";
}

export function localizedStoppingReason(result, locale = getLocale()) {
  if (!result) return "";
  if (locale !== "si") return result.stopping_reason || "";
  if (result.questions?.length) return "මෙම ගැටලුව විසඳීමට තවත් ප්‍රශ්න ඉතිරිව ඇත.";
  if (result.deferred_questions?.length) {
    return "සමහර ප්‍රශ්න 'නොදනී' ලෙස කල් දමා ඇති බැවින් අවසන් තීරණය සඳහා තවත් සාක්ෂි අවශ්‍ය වේ.";
  }
  return "තෝරාගත් ප්‍රශ්න මාලාව අවසන්ය. හැකි හේතු සහ අදාළත්වය ස්වාධීනව සමාලෝචනය කළ යුතුය.";
}
