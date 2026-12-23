"use strict";
const KEY="ctb-rb-v1";
let S=JSON.parse(localStorage.getItem(KEY)||"{}");
S.done=S.done||{};S.answers=S.answers||{};S.reviews=S.reviews||[];S.plan=S.plan||null;S.essay=S.essay||"";S.doe=S.doe||{};S.edital=S.edital||null;
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const localDate=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

/* Navegação */
const TABS=[["hoje","Hoje"],["ctb","CTB"],["questoes","Questões"],["materias","Matérias"],["edital","Edital"],["cronograma","Cronograma"],["diario","Diário e notícias"]];
$("nav").innerHTML=TABS.map(([id,t],i)=>`<button data-t="${id}" class="${i===0?"on":""}">${t}</button>`).join("");
$("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x===b));
document.querySelectorAll("main section").forEach(s=>s.classList.toggle("on",s.id===b.dataset.t));});
document.querySelector("main section").classList.add("on");

/* CTB — capítulos (títulos oficiais da Lei 9.503/1997) */
const CHAPTERS=[
"I — Disposições Preliminares","II — Do Sistema Nacional de Trânsito","III — Das Normas Gerais de Circulação e Conduta",
"IV — Dos Pedestres e Condutores de Veículos Não Motorizados","V — Do Cidadão","VI — Da Educação para o Trânsito",
"VII — Da Sinalização de Trânsito","VIII — Da Engenharia de Tráfego, da Operação, da Fiscalização e do Policiamento Ostensivo de Trânsito",
"IX — Dos Veículos","X — Do Registro de Veículos","XI — Do Licenciamento","XII — Da Habilitação",
"XIII — Das Infrações","XIV — Das Penalidades","XV — Das Medidas Administrativas",
"XVI — Do Processo Administrativo","XVII — Dos Crimes de Trânsito","XVIII — Disposições Finais e Transitórias",
"Anexo I — Dos Conceitos e Definições","Anexo II — Da Sinalização"];

/* Matérias — conteúdo programático do Edital 001/2024 (resumo fiel) */
const SUBJECTS=[
["Língua Portuguesa (10 questões)",["Compreensão e interpretação de texto","Tipologia e gêneros textuais; figuras de linguagem","Significação, sinonímia e antonímia","Ortografia, acentuação e crase","Fonética e fonologia","Morfologia: classes de palavras","Funções do “que” e do “se”; formação de palavras","Sintaxe: período simples e composto","Concordância e regência verbal e nominal","Colocação pronominal e pontuação","Coesão e variação linguística"]],
["Raciocínio Lógico e Matemático (5)",["Frações, conjuntos e porcentagens","Sequências numéricas, de figuras e de palavras","Proposições e conectivos","Equivalência, implicação lógica e argumentos válidos"]],
["Informática (5)",["Conceitos e fundamentos básicos","Softwares utilitários (compactadores, e-mail, antivírus)","Hardware: placa-mãe, memórias, CPU e periféricos","Windows 10 e 11 (uso básico)","Editor de texto, planilha e apresentação"]],
["Realidade do Acre — História e Geografia (5)",["Formação econômica do Acre: industrialização, infraestrutura e planejamento","Aspectos físicos: vegetação, hidrografia, clima e relevo","História política: colonização, coronelismo, Revolução de 1930 e 1930 até hoje","História sociocultural do Acre","Revolução Acreana, Plácido de Castro e Tratado de Petrópolis (1903)","De Território a Estado (Lei nº 4.070/1962) e capital Rio Branco"]],
["Direito Constitucional e Administrativo (10)",["Direitos e garantias fundamentais","Organização do Estado e Administração Pública","Princípios da Administração Pública","Poderes administrativos","Atos administrativos: requisitos, atributos e invalidação","Controle da Administração e responsabilidade civil do Estado"]],
["Conhecimentos Específicos (25, peso 2)",["CTB — Lei nº 9.503/1997 e Anexo I, atualizados","Resoluções CONTRAN do edital: 789/2020, 849/2021, 911/2022, 941/2022, 960/2022, 969/2022, 973/2022, 977/2022, 985/2022, 993/2023, 996/2023, 1001/2023, 1003/2023 e 1004/2023","Decreto Estadual nº 11.301/2023 — estrutura do DETRAN/AC","Portaria DETRAN/AC nº 1.723/2023"]]];

/* Questões reais verificadas (enunciado resumido; gabarito conferido na norma) */
const QUESTIONS=[
{src:"Instituto AOCP · DETRAN-AC 2024 · Agente de Autoridade de Trânsito",topic:"CTB, art. 1º",
q:"Segundo o CTB, o que se considera “trânsito”?",
alts:["A utilização das vias por pessoas, veículos e animais, isolados ou em grupos, conduzidos ou não, para circulação, parada, estacionamento e carga/descarga.",
"A utilização das vias apenas por pessoas e veículos, excluídos estacionamento e carga/descarga.",
"A utilização das vias apenas por veículos automotores e elétricos.",
"A utilização das vias por pessoas, veículos e animais, desde que os animais sejam conduzidos por tutores.",
"A utilização das vias para circulação, parada e estacionamento, mas nunca para carga/descarga."],
ans:0,why:"Art. 1º, § 1º, do CTB: trânsito é a utilização das vias por pessoas, veículos e animais, isolados ou em grupos, conduzidos ou não, para fins de circulação, parada, estacionamento e operação de carga ou descarga."},
{src:"Instituto AOCP · DETRAN-AC 2024 · Agente de Autoridade de Trânsito",topic:"CTB, art. 40 — uso das luzes",
q:"Sobre o uso das luzes do veículo, assinale a alternativa correta.",
alts:["Em vias não iluminadas, mantém-se a luz alta mesmo ao cruzar com outro veículo.",
"É permitido piscar farol para avisar sobre fiscalização/radar no sentido contrário.",
"De dia, em túneis e sob chuva, neblina ou cerração, dispensa-se o farol aceso.",
"De dia, em túneis e sob chuva, neblina ou cerração, os faróis devem ficar apagados.",
"A troca intermitente de luz baixa/alta só serve para indicar ultrapassagem ou risco à segurança no sentido contrário."],
ans:4,why:"Art. 40, III, do CTB. E atenção: de dia em túneis e sob chuva/neblina/cerração o farol deve ficar aceso (art. 40, I)."},
{src:"Instituto AOCP · DETRAN-AC 2024 · Agente de Autoridade de Trânsito",topic:"CTB, art. 24 — competências municipais",
q:"Qual alternativa NÃO corresponde a competência dos órgãos executivos de trânsito dos Municípios?",
alts:["Cumprir e fazer cumprir a legislação e as normas de trânsito.",
"Implantar, manter e operar estacionamento rotativo pago nas vias.",
"Coletar dados estatísticos e elaborar estudos sobre sinistros e suas causas.",
"Planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais.",
"Fiscalizar estacionamentos privados e interditar o estabelecimento em caso de irregularidade."],
ans:4,why:"As competências municipais estão no art. 24 do CTB; fiscalizar/interditar estacionamento privado não consta do rol."},
{src:"Instituto AOCP · DETRAN-AC 2024 · Agente de Autoridade de Trânsito",topic:"Resolução CONTRAN nº 789/2020",
q:"No processo de obtenção da ACC/CNH, como é o exame teórico-técnico após o curso de formação?",
alts:["Prova de no mínimo 40 questões, com aprovação a partir de 70% de acertos.",
"Prova de no mínimo 30 questões, com aprovação a partir de 50% de acertos.",
"Prova de no mínimo 30 questões, com aprovação a partir de 70% de acertos.",
"Prova de 30 questões (5 dissertativas e 25 objetivas), com aprovação a partir de 80%.",
"Prova de 30 questões (5 objetivas e 25 dissertativas), com aprovação a partir de 85%."],
ans:2,why:"Resolução CONTRAN nº 789/2020, art. 11: prova convencional ou eletrônica de, no mínimo, trinta questões; aprovação com, no mínimo, setenta por cento de acertos."},
{src:"IGEDUC · Prefeitura de Paulista/PE 2026 · Agente Municipal de Trânsito",topic:"CTB, art. 281 — Notificação da Autuação",
q:"Qual é o prazo e a consequência quanto à expedição da Notificação da Autuação (NA)?",
alts:["Se a NA não for expedida ao proprietário em até 30 dias da infração, o auto é arquivado e seu registro julgado insubsistente.",
"O prazo é de 60 dias e, descumprido, a multa é aplicada automaticamente.",
"O prazo de 30 dias vale só para infrações gravíssimas; nas demais, é de 90 dias.",
"Não há prazo legal para expedir a NA."],
ans:0,why:"Art. 281, § 1º, II, do CTB: se a notificação da autuação não for expedida no prazo máximo de 30 dias, o auto será arquivado e o registro julgado insubsistente."},
{src:"Instituto AOCP · DETRAN-AC 2024 · questão 3359949",topic:"CTB, art. 61 — velocidades sem sinalização",
q:"Em rodovia de pista simples sem sinalização regulamentadora, qual é a velocidade máxima para automóveis, camionetas, caminhonetes e motocicletas?",
alts:["80 km/h.","90 km/h.","100 km/h.","110 km/h.","120 km/h."],
ans:2,why:"Art. 61, § 1º, II, b, do CTB: nas rodovias de pista simples, o limite é 100 km/h para automóveis, camionetas, caminhonetes e motocicletas."},
{src:"Instituto AOCP · DETRAN-AC 2024 · questão 3359950",topic:"CTB, Anexo I — conceitos e definições",
q:"Como se chama a distância entre o plano vertical que passa pelos centros das rodas traseiras extremas e o ponto mais recuado do veículo?",
alts:["Catadióptrico.","Balanço traseiro.","Faixa de domínio.","Ilha.","Interseção."],
ans:1,why:"O Anexo I do CTB define balanço traseiro como essa distância, considerando os elementos rigidamente fixados ao veículo."}];

/* Renderização de itens marcáveis */
function itemHTML(id,label){
const d=S.done[id]||{};
return `<div class="item"><div><span class="tag ${d.studied?"done":""}">${d.studied?"estudado":d.seen?"visitado":"não visitado"}</span>
<div style="margin-top:6px">${esc(label)}</div></div>
<div class="row"><label class="chk"><input type="checkbox" data-seen="${id}" ${d.seen?"checked":""}> visitado</label>
<label class="chk"><input type="checkbox" data-studied="${id}" ${d.studied?"checked":""}> estudado</label></div></div>`;
}
function renderChapters(){$("chapters").innerHTML=CHAPTERS.map((c,i)=>itemHTML("ctb"+i,"Capítulo "+c)).join("");}
function renderSubjects(){$("subjects").innerHTML=SUBJECTS.map(([name,topics],si)=>
`<div class="card"><h2>${esc(name)}</h2>${topics.map((t,ti)=>itemHTML("sub"+si+"-"+ti,t)).join("")}</div>`).join("");}

function scheduleReviews(id,label){
S.reviews=S.reviews.filter(r=>r.id!==id);
[1,7,30].forEach(days=>{const d=new Date();d.setDate(d.getDate()+days);
S.reviews.push({id,label,days,date:localDate(d)});});
}
document.body.addEventListener("change",e=>{
const seen=e.target.dataset&&e.target.dataset.seen, st=e.target.dataset&&e.target.dataset.studied;
if(seen){S.done[seen]=S.done[seen]||{};S.done[seen].seen=e.target.checked;save();refresh();}
if(st){S.done[st]=S.done[st]||{};S.done[st].studied=e.target.checked;if(e.target.checked){S.done[st].seen=true;
const label=e.target.closest(".item").querySelector("div div").textContent;scheduleReviews(st,label);}save();renderAll();}
});

/* Questões */
function renderQuestions(){
$("qs").innerHTML=QUESTIONS.map((q,qi)=>{
const a=S.answers[qi];
return `<div class="card"><span class="tag">${esc(q.src)}</span> <span class="tag">${esc(q.topic)}</span>
<p><strong>${qi+1}.</strong> ${esc(q.q)}</p>
${q.alts.map((alt,ai)=>`<button class="alt ${a!==undefined?(ai===q.ans?"right":ai===a?"wrong":""):""}" data-q="${qi}" data-a="${ai}">${"ABCDE"[ai]}) ${esc(alt)}</button>`).join("")}
<div class="feedback" style="display:${a!==undefined?"block":"none"}"><strong>${a===q.ans?"Correto.":"Gabarito: "+"ABCDE"[q.ans]+"."}</strong> ${esc(q.why)}</div></div>`;}).join("");
}
$("qs").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;
S.answers[b.dataset.q]=Number(b.dataset.a);save();renderQuestions();refresh();});

/* Cronograma */
const ROTATION=[["CTB + Específicos",3],["Português",2],["Direito Constitucional/Administrativo",2],["Realidade do Acre",1],["Raciocínio Lógico",1],["Informática",1],["Questões de banca + revisão de erros",2],["Redação",1]];
function renderPlan(){
if(!S.plan){return;}
const {hours,days,weeks}=S.plan,total=ROTATION.reduce((s,r)=>s+r[1],0);
const rows=ROTATION.map(([name,w])=>`<tr><td>${esc(name)}</td><td>${(hours*days*w/total).toFixed(1).replace(".",",")} h/semana</td></tr>`).join("");
$("plan").innerHTML=`<h2>Seu ciclo de ${weeks} semanas</h2>
<p>${hours} h/dia × ${days} dias/semana = <strong>${(hours*days).toFixed(1).replace(".",",")} h/semana</strong>. Distribuição proporcional ao peso no edital:</p>
<table><tr><th>Bloco</th><th>Carga semanal</th></tr>${rows}</table>
<p><strong>Regra do ciclo:</strong> cada bloco = teoria curta → questões → anotar erros. Todo conteúdo marcado como “estudado” volta para revisão em 1, 7 e 30 dias (aba Hoje). A cada 4 semanas, faça um simulado de 60 questões no formato da AOCP e reajuste os blocos fracos.</p>`;
}
$("genPlan").addEventListener("click",()=>{
S.plan={hours:Number($("hours").value)||2,days:Number($("days").value)||5,weeks:Number($("weeks").value)||12};
save();renderPlan();});

/* Edital */
$("editalFile").addEventListener("change",e=>{
const f=e.target.files[0];if(!f)return;
const url=URL.createObjectURL(f);const fr=$("editalFrame");
fr.src=url;fr.style.display="block";
S.edital={name:f.name,size:f.size,date:localDate()};save();
$("editalInfo").innerHTML=`<p><span class="tag done">anexado</span> <strong>${esc(f.name)}</strong> (${(f.size/1024).toFixed(0)} KB) — registrado em ${S.edital.date}. <a href="${url}" download="${esc(f.name)}">Baixar cópia</a></p>`;
});
if(S.edital)$("editalInfo").innerHTML=`<p class="mut">Último edital anexado: <strong>${esc(S.edital.name)}</strong> em ${esc(S.edital.date)}. Reanexe o PDF para visualizar.</p>`;

/* Redação */
$("essay").value=S.essay||"";
$("saveEssay").addEventListener("click",()=>{S.essay=$("essay").value;save();
$("essayInfo").textContent="Salvo neste navegador · "+S.essay.trim().split(/\s+/).filter(Boolean).length+" palavras.";});

/* DOE */
const today=localDate();
$("doeSeen").checked=S.doe[today]===true;
$("doeInfo").textContent=S.doe[today]?"Conferido hoje ("+today+").":"Ainda não conferido hoje.";
$("doeSeen").addEventListener("change",e=>{S.doe[today]=e.target.checked;save();
$("doeInfo").textContent=e.target.checked?"Conferido hoje ("+today+").":"Ainda não conferido hoje.";});

/* Painel Hoje */
function refresh(){
const ids=[...CHAPTERS.map((_,i)=>"ctb"+i),...SUBJECTS.flatMap((s,si)=>s[1].map((_,ti)=>"sub"+si+"-"+ti))];
const studied=ids.filter(id=>S.done[id]&&S.done[id].studied).length;
const pct=ids.length?Math.round(studied/ids.length*100):0;
$("pct").textContent=pct+"%";$("bar").style.width=pct+"%";
$("pctTxt").textContent=studied+" de "+ids.length+" itens marcados como estudados";
const answered=Object.keys(S.answers).length;
const right=Object.entries(S.answers).filter(([qi,a])=>QUESTIONS[qi]&&a===QUESTIONS[qi].ans).length;
$("qScore").textContent=right+"/"+answered;
const due=S.reviews.filter(r=>r.date<=today).sort((a,b)=>a.date.localeCompare(b.date));
$("revToday").textContent=due.length;
const next=S.reviews.filter(r=>r.date>today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
$("revList").innerHTML=(due.length||next.length)
?[...due.map(r=>`<div class="item"><div><span class="tag done">revisar hoje</span><div style="margin-top:6px">${esc(r.label)}</div></div><small>revisão de ${r.days} dia(s) · ${r.date}</small></div>`),
...next.map(r=>`<div class="item"><div>${esc(r.label)}</div><small>revisão de ${r.days} dia(s) · ${r.date}</small></div>`)].join("")
:'<p class="mut">Marque um capítulo ou tópico como “estudado” para gerar revisões em 1, 7 e 30 dias.</p>';
}
function renderAll(){renderChapters();renderSubjects();renderQuestions();renderPlan();refresh();}
renderAll();
