// Questions étudiantes du PROSIT Sciences de l’atmosphère ; numérotation locale à chaque séance.
const prompts = {
  "1": [
    [
      "Comment les molécules de l'air exercent-elles une pression, même en l'absence de vent ? Quel rôle joue la gravitation dans la distribution de l'air autour de la Terre ?",
      "Pourquoi la pression diminue-t-elle avec l'altitude ? Expliquez ce que subirait une bouteille souple fermée au niveau de la mer puis transportée en altitude.",
      "À partir du tableau, comparez qualitativement les variations de pression et de densité. En distinguant ces deux grandeurs, expliquez ce que la raréfaction de l'air avec l'altitude implique pour la quantité de dioxygène présente dans un même volume d'air.",
      "Pourquoi la température ne suit-elle pas la même évolution que la pression ? Proposez une explication qualitative du changement de tendance dans la stratosphère."
    ],
    [
      "Pourquoi la surface terrestre et les plans d'eau ne se réchauffent-ils pas et ne se refroidissent-ils pas de la même manière ?",
      "Dans la situation de l'après-midi, quelle masse d'air est susceptible de s'élever ? Quel rôle les différences de densité jouent-elles ?",
      "Comment les différences de pression peuvent-elles mettre l'air en mouvement horizontalement ? Proposez un schéma de circulation incluant un mouvement de retour en altitude.",
      "Pourquoi la direction de la brise peut-elle s'inverser durant la nuit ? Adaptez votre schéma à cette situation.",
      "Comment les mouvements de l'air peuvent-ils redistribuer l'énergie et l'humidité entre des régions qui ne sont pas chauffées de la même manière ? En prenant l'exemple du pollen libéré dans l'air, expliquez comment le vent peut aussi modifier la répartition de matière dans l'environnement."
    ],
    [
      "D'où proviennent les gouttelettes sur la paroi extérieure du verre froid ? Quel changement d'état s'est produit ?",
      "À partir du graphique, expliquez comment le refroidissement peut rapprocher l'air humide de la saturation, même sans ajout de vapeur d'eau (considérez d'abord un refroidissement à pression approximativement constante).",
      "Pourquoi une parcelle d'air qui monte et se détend peut-elle se refroidir sans échanger de chaleur avec son environnement ? Une explication qualitative suffit.",
      "Comment relier ce refroidissement à la formation d'un nuage ? La formation de gouttelettes suffit-elle nécessairement à produire une pluie ?",
      "En vous appuyant sur le schéma de la montagne, expliquez pourquoi le versant opposé au vent peut être plus sec. Quelles conséquences cette différence pourrait-elle avoir sur les conditions de vie de la végétation ?"
    ]
  ],
  "2": [
    [
      "Que représente un spectre de rayonnement solaire ? Situez approximativement l'ultraviolet, le visible et le proche infrarouge sur la figure.",
      "Comparez les deux spectres. Pourquoi certains domaines du rayonnement solaire sont-ils particulièrement atténués au sol ? Distinguez absorption et diffusion.",
      "Pourquoi un ciel dégagé paraît-il souvent bleu tandis que le Soleil près de l'horizon peut paraître rouge ou orangé ? Que révèle la photographie ?",
      "Quel rôle joue l'ozone atmosphérique dans le rayonnement ultraviolet reçu à la surface ? Donnez un exemple de l'importance écologique de cette sélection spectrale."
    ],
    [
      "Qu'est-ce que l'albédo d'une surface ? Comparez qualitativement les deux surfaces du tableau et interprétez l'image du Groenland.",
      "Pour deux surfaces opaques recevant le même flux solaire, laquelle absorbe davantage d'énergie dans l'exemple ? Expliquez sans calcul.",
      "Une surface absorbant davantage de rayonnement solaire doit-elle toujours atteindre une température plus élevée ? Identifiez d'autres échanges d'énergie à considérer.",
      "Si, dans un milieu enneigé, une partie de la neige disparaît et laisse place à une surface plus sombre, comment cela peut-il modifier la suite de la fonte et les conditions physiques du milieu ?"
    ],
    [
      "Pourquoi la Terre émet-elle un rayonnement même durant la nuit ? Comparez les domaines spectraux dominants du Soleil et de la surface terrestre dans la figure.",
      "À partir des trois premiers flux du tableau, décrivez qualitativement le bilan radiatif de la planète au sommet de l'atmosphère. Pourquoi ces valeurs ne représentent-elles pas les flux reçus par un organisme à un instant donné ?",
      "Comment les gaz à effet de serre interagissent-ils avec le rayonnement infrarouge terrestre ? Expliquez le mécanisme sans supposer que l'atmosphère agit comme un miroir.",
      "Pourquoi le rayonnement infrarouge émis par la surface peut-il être supérieur à celui qui sort vers l'espace ? Que signifie le flux infrarouge dirigé vers la surface ?",
      "Que signifie l'écart entre la température effective d'environ −18 °C et la température moyenne de surface d'environ 15 °C ? Quel lien peut-on établir avec les conditions physiques du vivant ?"
    ]
  ],
  "3": [
    [
      "Que représente la grandeur exprimée en ppm sur le graphique de Mauna Loa ? Décrivez l'évolution du CO₂ atmosphérique entre 1959 et 2024 et distinguez la concentration des émissions.",
      "Quelles activités humaines contribuent à l'augmentation du CO₂ atmosphérique ? Pourquoi les échanges naturels de carbone entre l'atmosphère, les océans et les organismes n'empêchent-ils pas cette augmentation ?",
      "En quoi l'augmentation du CO₂ peut-elle renforcer l'effet de serre naturel ? Expliquez comment cette perturbation modifie le bilan radiatif terrestre.",
      "Pourquoi les deux observations du dossier ne suffisent-elles pas à établir à elles seules l'origine du réchauffement ? Que montrent les travaux scientifiques sur son attribution, et donnez un exemple de condition physique du vivant susceptible d'en être modifiée."
    ],
    [
      "Que désigne le terme PM₂.₅ ? Distinguez particules en suspension et gaz, puis identifiez quelques sources anthropiques de particules ou de leurs précurseurs.",
      "Pourquoi deux zones émettant la même masse de particules par unité de temps peuvent-elles présenter des concentrations différentes près du sol ? Identifiez les mécanismes qui dispersent ou éliminent les particules.",
      "Comparez les profils A et B du dossier. Dans quelle situation le mélange vertical serait-il généralement moins efficace, et pourquoi ? Expliquez un mécanisme de formation d'une telle situation.",
      "En quoi une accumulation de particules peut-elle modifier les conditions d'exposition des organismes ? Expliquez un effet sur la visibilité et un exemple de transfert ou d'exposition du vivant."
    ],
    [
      "Que représentent les axes des deux spectres SAND ? Repérez les longueurs d'onde des principales structures et comparez qualitativement leur intensité en tenant compte des échelles.",
      "Recherchez les signatures spectrales typiques des lampes au sodium, au mercure et des DEL blanches. Quelles hypothèses peut-on formuler à partir des deux spectres et quelles sont les limites de cette identification ?",
      "Comment la lumière émise par un éclairage urbain peut-elle être détectée en regardant le ciel à distance des lampes ? Distinguez émission, réflexion et diffusion atmosphérique.",
      "Pourquoi la pollution lumineuse ne se résume-t-elle pas à une augmentation de la quantité totale de lumière ? Donnez un exemple de conséquence écologique possible liée au moment ou à la composition spectrale de l'éclairage.",
      "Proposez deux ou trois moyens physiques de réduire la pollution lumineuse tout en conservant un éclairage utile. Justifiez-les en vous appuyant sur les mécanismes étudiés."
    ]
  ]
};
const bySession = Object.fromEntries(Object.entries(prompts).map(([session,panels])=>{
 let n=0;
 return [session,Object.freeze(panels.flatMap((qs,i)=>qs.map(text=>{
  const number=++n,id='Q'+number;
  return Object.freeze({id,field:id.toLowerCase(),panel:(Number(session)-1)*3+i+1,text,label:id+' — '+text});
 })))];
}));
export const legacyFields=Object.freeze({facts:'Faits, observations et termes à clarifier',hypotheses:'Hypothèses et questions de recherche',results:'Résultats — réponse au défi du comité'});
export function sessionQuestions(session){return bySession[session]||[];}
export function panelQuestions(session,panel){return sessionQuestions(session).filter(q=>q.panel===Number(panel));}
export function questionFields(session,panel){return Object.fromEntries(panelQuestions(session,panel).map(q=>[q.field,q.label]));}
export function allWorkbookFields(session){return [...sessionQuestions(session).map(q=>q.field),...Object.keys(legacyFields)];}
export function questionById(session,id){return sessionQuestions(session).find(q=>q.id===String(id).toUpperCase())||null;}
