const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
// Content checks run for both explanation-language packs (englisch/de, englisch/fr).
const LANG={
  de:{meta:/App übt|Übungen verlangen|Zielgröße|kein automatisches|Signalwörter helfen|Damit verknüpfst|Selbstbewertung|nicht automatisch ein besserer/,ruleMax:900,strategy:/Multiple-Choice|Was prüfst du|E-Mail-Aufgabe|Textzeile/},
  fr:{meta:/L’application|les exercices exigent|ne remplace|autoévaluation|c’est le sens qui décide/,ruleMax:1000,strategy:/QCM|vérifies-tu|quatre notes|ligne de texte/}
};
function load(lang){
  const window={EN_EXPL:lang,byLang:(de,fr)=>lang==='fr'?fr:de};const context=vm.createContext({window,byLang:window.byLang,EN_EXPL:lang});
  for(const name of ['b1-quiz-distractors','b1-course','b1-course-2','b1-course-3','b1-course-4','b1-skills','b1-skills-2','b1-skills-3','b1-skills-4','b1-runtime','b1-exam-content']){
    const file=name==='b1-runtime'?name+'.js':lang+'/'+name+'.js';
    vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),context);
  }
  return context.window;
}
module.exports={LANG,load};
