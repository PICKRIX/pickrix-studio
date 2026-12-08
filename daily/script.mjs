/**
 * PICKRIX DAILY — guion de los 5 análisis (voz en off) y de saludo/despedida.
 * Cada análisis usa SOLO los datos del partido (probabilidades, forma, goles esperados,
 * mercados) y explica POR QUÉ. Nunca: «seguro», «garantizado», «apuesta».
 */
export const GREETINGS={
 CRACKS:{saludo:'¡Qué onda, cracks! Ustedes ponen la pasión, nosotros ponemos los números. Hoy tenemos cinco partidazos bajo la lupa. ¡Esto es PICKRIX y arrancamos!',
  despedida:'¡Y listo, cracks! Ya tienen los números, ahora toca disfrutar los partidazos. Encuentren más análisis en pickrixapp punto com. Nos vemos mañana y recuerden… ¡No adivinen, analicen!'},
 PICKXERS:{saludo:'¡Hey, Pickxers! Ya saben que aquí no usamos la bola de cristal, usamos las estadísticas. Tenemos cinco encuentros que no se pueden perder. ¡Vamos con el análisis!',
  despedida:'¡Eso es todo por hoy, Pickxers! La acción está por comenzar, pero nuestro análisis no se detiene. Descubran mucho más en pickrixapp punto com. Y recuerden nuestro lema: ¡No adivines, analiza!'},
 AMANTES_DEL_DEPORTE:{saludo:'¡Qué tal, amantes del deporte! Antes de que comience la acción, veamos qué nos cuentan los números. Estos son los cinco encuentros que hoy están en el radar de PICKRIX. ¡Comenzamos!',
  despedida:'¡Hasta aquí nuestro radar deportivo de hoy! Porque disfrutar del deporte también es entenderlo. Encuentren más estadísticas y análisis en pickrixapp punto com. Nos vemos en la próxima jornada. ¡No adivines, analiza!'},
};
/** Lunes=1 … Domingo=0, tabla oficial. */
const ROTATION={1:'CRACKS',2:'PICKXERS',3:'AMANTES_DEL_DEPORTE',4:'CRACKS',5:'PICKXERS',6:'AMANTES_DEL_DEPORTE',0:'PICKXERS'};
export function greetingFor(date){return ROTATION[new Date(date+'T12:00:00Z').getUTCDay()];}

const OPENERS=['Arrancamos con un partidazo','Seguimos','Ojo con este duelo','Aquí los números se ponen interesantes','Y cerramos con todo'];
const pct=v=>Math.round(Number(v));
const wins=r=>r.filter(x=>x.outcome==='G').length;
const gf=r=>r.reduce((n,x)=>n+x.goalsFor,0);
/** Nombre corto de la competición para la narración. */
export function shortLeague(l){
 const t=String(l||'');
 return /afc champions/i.test(t)?'Champions de Asia':/s[üu]per lig/i.test(t)?'Superliga de Turquía':/^primera a$|colombia/i.test(t)?'Liga de Colombia':/championship/i.test(t)?'Championship':/primeira liga/i.test(t)?'Liga de Portugal':/brasileir/i.test(t)?'Brasileirão':/champions/i.test(t)?'Champions':/europa league/i.test(t)?'Europa League':/conference/i.test(t)?'Conference League':
  /premier/i.test(t)?'Premier League':/la ?liga/i.test(t)?'LaLiga':/liga mx/i.test(t)?'Liga MX':/serie a/i.test(t)?'Serie A':
  /bundesliga/i.test(t)?'Bundesliga':/ligue 1/i.test(t)?'Ligue 1':/major league soccer|^mls$|·\s*mls/i.test(t)?'MLS':t.replace(/^[^·]*·\s*/,'');
}
const leagueSpoken=l=>{const n=shortLeague(l);if(n==='Brasileirão')return 'el Brasileirão';if(['Championship','Liga de Portugal','Champions de Asia','Superliga de Turquía','Liga de Colombia'].includes(n))return 'la '+n;return /^(Champions|Europa League|Conference League|Premier League|Liga MX|Serie A|Bundesliga|Ligue 1)$/.test(n)||n==='MLS'?'la '+(n==='Champions'||n==='Premier League'?n.replace(' League',''):n):n;};
/** Nombre corto del equipo para decirlo (la tarjeta muestra el nombre completo). */
/** Cómo se DICEN los equipos en México (la tarjeta muestra el nombre oficial). */
const SPOKEN={'club brugge kv':'Brujas','club brugge':'Brujas','bayern münchen':'Bayern','bayern munich':'Bayern','club america':'América','america':'América',
 'vfb stuttgart':'Stuttgart','paris saint germain':'PSG','manchester united':'Manchester United','manchester city':'Manchester City',
 'borussia dortmund':'Dortmund','atletico madrid':'Atlético de Madrid','inter':'Inter','ac milan':'Milan','guadalajara':'Chivas',
 'u.n.a.m. - pumas':'Pumas','pumas unam':'Pumas','tigres uanl':'Tigres','cruz azul':'Cruz Azul','sporting cp':'Sporting de Lisboa','fc porto':'Porto','slavia praha':'Slavia Praga','rb leipzig':'Leipzig','sc paderborn 07':'Paderborn','celta vigo':'Celta','fc schalke 04':'Schalke','paris saint germain':'PSG','bayern münchen':'Bayern','america de cali':'América de Cali','famalicao':'Famalicão','deportivo la coruna':'Deportivo de La Coruña','johor darul takzim fc':'Johor','johor darul takzim':'Johor','bayer leverkusen':'Leverkusen','malaga':'Málaga','athletic club':'Athletic','alaves':'Alavés','hamburger sv':'Hamburgo','real betis':'Betis','stade brestois 29':'Brest','paris fc':'París FC','maritimo':'Marítimo','vancouver whitecaps':'Vancouver','real salt lake':'Real Salt Lake','borussia mönchengladbach':'Gladbach','borussia monchengladbach':'Gladbach','racing santander':'Racing de Santander','columbus crew':'Columbus','nottingham forest':'Nottingham Forest','werder bremen':'Werder Bremen',
 'olympiakos piraeus':'Olympiakos','guadalajara chivas':'Chivas','cf pachuca':'Pachuca','leon':'León','club leon':'León','club queretaro':'Querétaro',
 'atletico san luis':'Atlético de San Luis','santos laguna':'Santos','fc juarez':'Juárez','mazatlán':'Mazatlán','plzen':'Plzen','omonia nicosia':'Omonia'};
export const shortTeam=t=>SPOKEN[String(t).toLowerCase()]||String(t).replace(/^(FC|CF|AC|AS|SS|SC|CD|Club|Real Club)\s+/i,'').replace(/\s+(FC|CF|SC|KV)$/i,'');
const nWord=n=>['ninguno','uno','dos','tres','cuatro','cinco'][n]??String(n);

/** Pronóstico PICKRIX por mercado: resultado final, doble oportunidad y el mercado de goles más probable
 *  (Over/Under 2.5, ambos marcan o el combinado ambos marcan + Over/Under). */
export function marketPicks(m){
 const p=m.oneXtwo,mk=m.markets||{},H=shortTeam(m.home),A=shortTeam(m.away);
 const homeWins=p.home>=p.away,w=homeWins?H:A,pw=homeWins?p.home:p.away,po=homeWins?p.away:p.home;
 const result={team:w,side:homeWins?'home':'away',p:pct(pw),clear:pw-Math.max(po,p.draw)>=8};
 const dc={label:`${w} o empate`,code:homeWins?'1X':'X2',p:pct(pw+p.draw)};
 const ok=v=>Number.isFinite(v);
 const singles=[['Over 2.5',mk.over25],['Under 2.5',mk.under25],['ambos marcan',mk.btts_yes],['que no anoten ambos',mk.btts_no]].filter(([,v])=>ok(v)).sort((a,b)=>b[1]-a[1]);
 const combos=[['ambos marcan y Over 2.5',mk.bo_yes_over],['que no anoten ambos y Under 2.5',mk.bo_no_under]].filter(([,v])=>ok(v)).sort((a,b)=>b[1]-a[1]);
 const goals=combos[0]&&combos[0][1]>=50?{label:combos[0][0],p:pct(combos[0][1]),combo:true}:singles[0]?{label:singles[0][0],p:pct(singles[0][1]),combo:false}:null;
 return {result,dc,goals};
}

/** Guion de cada partido: un dato de forma + el pronóstico de PICKRIX en sus mercados (≈ 40–50 palabras). */
export function analyze(m){
 const p=m.oneXtwo,H=shortTeam(m.home),A=shortTeam(m.away);
 const hr=m.homeRecent||[],ar=m.awayRecent||[];
 const facts=[],highlights=[H,A];
 if(hr.length>=4&&ar.length>=4){
  const wh=wins(hr),wa=wins(ar);
  if(Math.abs(wh-wa)>=2){const [t,w,o,wo]=wh>wa?[H,wh,A,wa]:[A,wa,H,wh];facts.push(w===5?`${t} ganó sus últimos cinco; ${o}, ${nWord(wo)}.`:`${t} ganó ${nWord(w)} de sus últimos cinco; ${o}, ${nWord(wo)}.`);}
  else if(gf(hr)+gf(ar)>=16)facts.push(`Entre los dos suman ${gf(hr)+gf(ar)} goles en sus últimos cinco.`);
  else if((wh===0)!==(wa===0)){const [z,o,wo]=wh===0?[H,A,wa]:[A,H,wh];facts.push(`${z} no ganó en sus últimos cinco; ${o}, ${wo===1?'solo uno':nWord(wo)}.`);}
  else facts.push(wh===0&&wa===0?`Ninguno de los dos ganó en sus últimos cinco.`:`Llegan parejos: ${H} ganó ${nWord(wh)} de sus últimos cinco y ${A}, ${nWord(wa)}.`);
 }
 const k=marketPicks(m);
 facts.push(k.result.clear?`El pronóstico de PICKRIX: gana ${k.result.team}, con ${k.result.p} %.`:`Duelo parejo, pero el pronóstico de PICKRIX se inclina por ${k.result.team}, con ${k.result.p} %.`);
 facts.push(`Doble oportunidad: ${k.dc.label}, con ${k.dc.p} %.`);
 if(k.goals)facts.push(k.goals.combo?`Y el combinado: ${k.goals.label}, con ${k.goals.p} %.`:`Y en goles: ${k.goals.label}, con ${k.goals.p} %.`);
 highlights.push(`${k.result.p} %`,`${k.dc.p} %`);if(k.goals)highlights.push(`${k.goals.p} %`);
 const xg=m.expectedGoals,total=xg&&Number.isFinite(xg.home)&&Number.isFinite(xg.away)?Math.round((xg.home+xg.away)*10)/10:null;
 return {facts,highlights,favorite:k.result.team,top:{key:k.result.side,p:k.result.p},picks:k,xgTotal:total};
}

export function buildDaily({date,matches}){
 const key=greetingFor(date),g=GREETINGS[key];
 const segments=matches.map((m,i)=>{
  const a=analyze(m);
  const opener=OPENERS[i===matches.length-1&&matches.length>1?4:Math.min(i,3)];
  return {id:'match-'+(i+1),matchIndex:i,text:`${opener} en ${leagueSpoken(m.league)}: ${shortTeam(m.home)} contra ${shortTeam(m.away)}. ${a.facts.join(' ')}`,highlights:a.highlights,analysis:a};
 });
 return {date,greeting:key,saludo:g.saludo,despedida:g.despedida,segments};
}

const FORBIDDEN=/\b(segur[oa]|asegurad[oa]|garantizad[oa]|infalible|apuesta|dinero f[aá]cil)\b/i;
export function validateDaily(d){
 const problems=[];
 for(const s of d.segments){if(FORBIDDEN.test(s.text))problems.push('forbidden:'+s.id);if(s.text.split(/\s+/).length>55)problems.push('long:'+s.id);}
 return {ok:!problems.length,problems};
}
