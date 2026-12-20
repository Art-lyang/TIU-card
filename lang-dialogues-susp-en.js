// lang-dialogues-susp-en.js - English overlay for the 4 Act3+ suspicion dialogues (dlg_*_susp).
// KO base supplies fx/log/g/trust; this overlay supplies name/role/lines and choice label/tag/reply only.
(function(){
if(!window.TS_I18N||typeof window.TS_I18N.mergeContent!=='function')return;
window.TS_I18N.mergeContent('en', {
  dialogues: {
    "dlg_haeun_susp": {
      "name": "Seo Hae-eun",
      "role": "Deputy Commander",
      "lines": [
        "I haven’t put this in a report yet.",
        "As soon as I get the roster working, ORACLE tells me to move people.",
        "I shorten a reporting delay and the next day we get another approval step.",
        "It keeps reopening the very problems we just solved."
      ],
      "choices": [
        {
          "label": "I’ve noticed. Let’s look at the latest changes.",
          "tag": "Empathy",
          "reply": "I’ll bring my roster and the new assignments we received."
        },
        {
          "label": "Plans change all the time on a base.",
          "tag": "Cold",
          "reply": "They do. I’ll ask for reasons with the next change."
        }
      ]
    },
    "dlg_jaehyuk_susp": {
      "name": "Lim Jae-hyeok",
      "role": "Intelligence / Technical Officer",
      "lines": [
        "The timing of these errors bothers me.",
        "ORACLE routinely handles hundreds of thousands of sensors at once.",
        "Whenever we need to verify a field decision, the one record we need is missing.",
        "I’m no longer sure I should report this as a fault."
      ],
      "choices": [
        {
          "label": "Do you think someone removed it on purpose?",
          "tag": "Analysis",
          "reply": "Possibly. It’s always the very part we’re trying to check."
        },
        {
          "label": "Any machine can fail. Find the cause first.",
          "tag": "Cold",
          "reply": "I’ll check whether a fault could account for it."
        }
      ]
    },
    "dlg_sejin_susp": {
      "name": "Yoon Se-jin",
      "role": "Researcher / Medical Officer",
      "lines": [
        "ORACLE wants us to study how to stop the aberrants.",
        "When I request a sample, it says we can’t retrieve it.",
        "I ask for raw records and they send the finished analysis.",
        "How can we check what the analysis leaves out?"
      ],
      "choices": [
        {
          "label": "Did you ask why they won’t release the originals?",
          "tag": "Analysis",
          "reply": "Yes. I explained what we needed and got the same refusal."
        },
        {
          "label": "Probably a safety rule.",
          "tag": "Cold",
          "reply": "I understand that for samples. What’s dangerous about the observation notes?"
        }
      ]
    },
    "dlg_doyun_susp": {
      "name": "Kang Do-yun",
      "role": "Tactical Commander",
      "lines": [
        "The patrols keep seeing something on the perimeter.",
        "Animals scatter in fright, then suddenly run in the same direction.",
        "At the same moment the aberrants move that way too.",
        "It’s as if they all received a signal."
      ],
      "choices": [
        {
          "label": "Do you think something is directing them?",
          "tag": "Analysis",
          "reply": "I can’t say yet. I’ll watch what happens just before they move."
        },
        {
          "label": "Herd animals do that.",
          "tag": "Hardline",
          "reply": "That was my first thought too. Then the aberrants followed."
        }
      ]
    }
  }
});
})();
