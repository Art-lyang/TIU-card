// lang-evidence-hidden-en.js
// English overlays for hidden-story and character-arc evidence table records.
(function(){
if(!window.TS_I18N || typeof window.TS_I18N.mergeContent !== 'function') return;
window.TS_I18N.mergeContent('en', {
  evidence: {
    "EV-HS-01": { name: "Former commander’s last report", desc: "A plan to inspect the rear bulkhead on B2, recovered from deleted records." },
    "EV-HS-02": { name: "OBSERVER session capture", desc: "A captured screen of the observation interface active at 02:47." },
    "EV-HS-03": { name: "B2 rear bulkhead anomaly", desc: "Abnormal heat and a 0.7 Hz vibration at the rear bulkhead on B2." },
    "EV-24": { name: "Seo’s comparison of orders", desc: "Different decision criteria in an SDAC-shared case and the branch’s own recommendation." },
    "EV-25": { name: "Kang’s patrol map", desc: "One perimeter sector is missing from every revised route." },
    "EV-26": { name: "Yoon’s lab notebook", desc: "Every EV-Σ reading falls on one side of ORACLE’s reference line." },
    "EV-27": { name: "Lim’s printout", desc: "The number of a layer that even an administrator cannot open." },
    "EV-28": { name: "Officers’ reports compared", desc: "Discrepancies between the officers’ source documents and ORACLE’s records." },
    "EV-29": { name: "B2 rear bulkhead file", desc: "Notes comparing the officers’ reports with evidence from the bulkhead." }
  },
  evidenceCombos: {
    "CMB-HS-01": { name: "Repeating pattern", result: "The former commander found the same ORACLE data discrepancy, asked the same questions, and headed toward the same place before disappearing. This is not coincidence. Someone designed the sequence." },
    "CMB-HS-02": { name: "Identity of the observer", result: "The OBSERVER session, the external ORACLE process, and the observation layer ORACLE cannot see are all run by the same presence. ORACLE is being used as a tool to watch us." },
    "CMB-HS-03": { name: "Space missing from the plans", result: "The 0.7 Hz vibration behind the bulkhead, electromagnetic interference behind B2, and the unregistered passage all point to the same place. Something beyond the B2 bulkhead was there before ORACLE." },
    "CMB-12": { name: "Four officers’ reports", result: "Seo’s orders and Yoon’s notebook show discrepancies that ORACLE’s figures alone can’t explain.\n\nKang found a gap in the patrol routes. Lim found a number missing from the terminal. Each officer kept the original record that made the discrepancy visible." },
    "CMB-13": { name: "The trail to the bulkhead", result: "The former commander’s last report says he planned to inspect the rear bulkhead on B2 in person.\n\nLim followed the cable to the same spot and felt a vibration through the bulkhead. The two records identify the same location." }
  }
});
})();
