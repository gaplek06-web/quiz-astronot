const POIN=10;
let skor={1:0,2:0,3:0};
let giliran=1;
let waktu=10;
let timer;

// Buat soal perkalian 2x2 sampai 5x9
let pertanyaanData=[];
for(let i=2;i<=5;i++){
  for(let j=2;j<=9;j++){
    let jawabanBenar=i*j;
    let jawaban=[jawabanBenar];
    while(jawaban.length<4){
      let acak=Math.floor(Math.random()*41)+2; // 2-42
      if(!jawaban.includes(acak)) jawaban.push(acak);
    }
    jawaban.sort(()=>Math.random()-0.5);
    pertanyaanData.push({tanya:`${i} x ${j} = ?`, jawaban:jawaban, benar:jawaban.indexOf(jawabanBenar)});
  }
}

// Copy pertanyaan untuk tiap grup
let sisaSoal={1:[...pertanyaanData],2:[...pertanyaanData],3:[...pertanyaanData]};

document.getElementById("mulaiBtn").addEventListener("click",()=>{
  document.getElementById("mulaiBtn").style.display="none";
  document.getElementById("gameArea").style.display="block";
  tampilkanPertanyaan();
});

function acakArray(arr){return arr.sort(()=>Math.random()-0.5);}

function tampilkanPertanyaan(){
  if(sisaSoal[1].length===0 && sisaSoal[2].length===0 && sisaSoal[3].length===0){
    clearInterval(timer); tentukanPemenang(); return;
  }
  let soalGrup=sisaSoal[giliran];
  if(soalGrup.length===0){nextTurn(); return;}
  soalGrup=acakArray(soalGrup);
  let p=soalGrup[0];

  document.getElementById("pertanyaan").innerText=p.tanya;
  let buttons=document.querySelectorAll(".jawaban button");
  buttons.forEach((btn,i)=>btn.innerText=p.jawaban[i]);
  document.getElementById("giliran").innerText=`Grup ${giliran}`;

  waktu=10;
  document.getElementById("waktu").innerText=waktu;
  document.getElementById("barWaktu").style.width='100%';
  document.getElementById("barWaktu").style.background='green';
  clearInterval(timer);
  timer=setInterval(()=>{
    waktu--;
    document.getElementById("waktu").innerText=waktu;
    document.getElementById("barWaktu").style.width=(waktu*10)+'%';
    if(waktu<=5) document.getElementById("barWaktu").style.background='orange';
    if(waktu<=2) document.getElementById("barWaktu").style.background='red';
    if(waktu<=0){ clearInterval(timer); hapusSoal(p); nextTurn(); }
  },1000);
}

function cekJawaban(i){
  let p=sisaSoal[giliran][0];
  if(i===p.benar){ skor[giliran]+=POIN; animasiAstronot(giliran,POIN); }
  hapusSoal(p); nextTurn();
}

function hapusSoal(soal){
  for(let g=1;g<=3;g++){ sisaSoal[g]=sisaSoal[g].filter(s=>s.tanya!==soal.tanya); }
}

function nextTurn(){ giliran = giliran===3?1:giliran+1; tampilkanPertanyaan(); }

function animasiAstronot(grup,poin){
  let astro=document.getElementById(`astronaut${grup}`);
  let scoreSpan=astro.querySelector(".score");
  let posisiAwal=parseInt(astro.style.left) || 0;
  let lebarTrack=document.getElementById("raceTrack").offsetWidth-100;
  let posisiBaru=Math.min((skor[grup]/POIN)*40, lebarTrack);
  let start=posisiAwal;
  
  let anim=setInterval(()=>{
    if(start<posisiBaru){
      start+=5;
      astro.style.left=start+'px';
      scoreSpan.innerText=skor[grup];
      buatTrailVarian(astro);
    } else { clearInterval(anim); if(posisiBaru>=lebarTrack-2) ledakanSpektakulerVarian(astro); }
  },15);
}

function buatTrailVarian(astro){
  let particlesContainer=document.getElementById("particles");
  let part=document.createElement("div"); 
  let jenis=Math.random()<0.5?"trail":"trail-star";
  part.classList.add(jenis);
  let x=astro.offsetLeft;
  let y=astro.offsetTop+10;
  part.style.left=x+'px';
  part.style.top=y+'px';
  part.style.setProperty('--dx',`${-Math.random()*40}px`);
  part.style.setProperty('--dy',`${Math.random()*20-10}px`);
  particlesContainer.appendChild(part);
  setTimeout(()=>{ part.remove(); },500);
}

function ledakanSpektakulerVarian(astro){
  for(let i=0;i<25;i++){
    let part=document.createElement("div");
    let jenis=Math.random()<0.5?"explosion":"explosion-star";
    part.classList.add(jenis);
    let x=astro.offsetLeft+10+Math.random()*30-15;
    let y=astro.offsetTop+10+Math.random()*30-15;
    part.style.left=x+'px';
    part.style.top=y+'px';
    document.getElementById("particles").appendChild(part);
    setTimeout(()=>{ part.remove(); },800);
  }
}

function tentukanPemenang(){
  let max=Math.max(skor[1],skor[2],skor[3]);
  let pemenang=[];
  for(let g in skor){ if(skor[g]===max) pemenang.push(`Grup ${g}`); }
  document.getElementById("pemenang").innerText=`🏆 Pemenang: ${pemenang.join(", ")} 🏆`;
}
let planet1=document.getElementById("planet1");
let planet2=document.getElementById("planet2");
let planet3=document.getElementById("planet3");

planet1.style.left='0px';
planet2.style.left='50%';
planet3.style.left='80%';

function animasiPlanet(){
  [planet1, planet2, planet3].forEach((p, i)=>{
    let pos=parseFloat(p.style.left) || 0;
    pos-=0.2+i*0.1;
    if(pos<-100)p.style.left='100%';
    else p.style.left=pos+'%';
  });
  requestAnimationFrame(animasiPlanet);
}
animasiPlanet();
