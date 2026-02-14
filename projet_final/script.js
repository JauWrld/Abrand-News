/* ================= STORAGE ================= */
const KEY_PENDING = "abrand_pending";
const KEY_VALID   = "abrand_valid";

function getPending(){ return JSON.parse(localStorage.getItem(KEY_PENDING)) || []; }
function savePending(a){ localStorage.setItem(KEY_PENDING, JSON.stringify(a)); }

function getValid(){ return JSON.parse(localStorage.getItem(KEY_VALID)) || []; }
function saveValid(a){ localStorage.setItem(KEY_VALID, JSON.stringify(a)); }


/* ================= LOGIN ================= */
function loginBlogueur(){
 const u = document.getElementById("user").value;
 const p = document.getElementById("pass").value;

 if(u==="blog" && p==="123"){
   window.location.href="blogueur.html";
 } else {
   alert("Accès refusé");
 }
}

function loginAdmin(){
 const u = document.getElementById("adminUser").value;
 const p = document.getElementById("adminPass").value;

 if(u==="admin" && p==="admin123"){
   window.location.href="admin.html";
 } else {
   alert("Accès refusé");
 }
}


/* ================= BLOGUEUR ================= */
function soumettreArticle(){

 const titre     = document.getElementById("titre").value.trim();
 const auteur    = document.getElementById("auteur").value.trim();
 const categorie = document.getElementById("categorie").value;
 const contenu   = document.getElementById("contenu").value.trim();

 if(!titre || !contenu){
   alert("Remplis tous les champs");
   return;
 }

 const arr = getPending();
 arr.unshift({
   titre,
   auteur,
   categorie,
   contenu,
   date:new Date().toLocaleDateString()
 });

 savePending(arr);

 alert("Article envoyé à l'admin !");
 window.location.href="index.html";
}


/* ================= ADMIN ================= */
if(document.getElementById("adminList")) afficherAdmin();

function afficherAdmin(){

 const arr = getPending();
 const div = document.getElementById("adminList");

 if(arr.length===0){
   div.innerHTML="<p class='text-gray-500'>Aucun article en attente</p>";
   return;
 }

 div.innerHTML = arr.map((a,i)=>`
 <div class="bg-white p-8 shadow rounded-xl mb-10">

 <h2 class="text-2xl font-bold mb-4">${a.titre}</h2>
 <p class="text-gray-500 mb-6">${a.auteur} • ${a.categorie}</p>

 <h3 class="font-bold text-lg mb-2">Balises SEO principales</h3>
 <input id="seoTitle${i}" class="border p-3 w-full mb-3" placeholder="Titre SEO (60 caractères)">
 <textarea id="metaDesc${i}" class="border p-3 w-full mb-3" placeholder="Meta description"></textarea>
 <input id="mainKey${i}" class="border p-3 w-full mb-3" placeholder="Mot-clé principal">
 <input id="secondKey${i}" class="border p-3 w-full mb-3" placeholder="Mots-clés secondaires">

 <h3 class="font-bold text-lg mt-6 mb-2">Structure & lisibilité</h3>
 <input id="slug${i}" class="border p-3 w-full mb-3" placeholder="Slug URL optimisée">
 <textarea id="hTags${i}" class="border p-3 w-full mb-3" placeholder="H1, H2, H3"></textarea>

 <h3 class="font-bold text-lg mt-6 mb-2">Liens</h3>
 <input id="internal${i}" class="border p-3 w-full mb-3" placeholder="Liens internes">
 <input id="external${i}" class="border p-3 w-full mb-3" placeholder="Liens externes">

 <h3 class="font-bold text-lg mt-6 mb-2">Images</h3>
 <input id="alt${i}" class="border p-3 w-full mb-3" placeholder="Texte alt image">
 <input id="imgName${i}" class="border p-3 w-full mb-3" placeholder="Nom fichier image">

 <h3 class="font-bold text-lg mt-6 mb-2">Indexation</h3>
 <select id="index${i}" class="border p-3 w-full mb-3">
  <option>index</option>
  <option>noindex</option>
 </select>

 <select id="follow${i}" class="border p-3 w-full mb-3">
  <option>follow</option>
  <option>nofollow</option>
 </select>

 <input id="canonical${i}" class="border p-3 w-full mb-3" placeholder="URL canonique">

 <h3 class="font-bold text-lg mt-6 mb-2">Contexte</h3>
 <input id="authorValid${i}" class="border p-3 w-full mb-3" placeholder="Auteur validé">
 <input id="cible${i}" class="border p-3 w-full mb-3" placeholder="Public cible">
 <input id="zone${i}" class="border p-3 w-full mb-3" placeholder="Zone géographique">
 <input id="lang${i}" class="border p-3 w-full mb-3" placeholder="Langue">

 <button onclick="valider(${i})"
 class="bg-green-600 text-white px-6 py-3 rounded mt-6">
 Valider & publier l'article
 </button>

 </div>
 `).join("");
}


/* ================= VALIDER ADMIN ================= */
function valider(i){

 const pend = getPending();
 const valid = getValid();
 const a = pend[i];

 a.seoTitle   = document.getElementById("seoTitle"+i).value;
 a.metaDesc   = document.getElementById("metaDesc"+i).value;
 a.mainKey    = document.getElementById("mainKey"+i).value;
 a.secondKey  = document.getElementById("secondKey"+i).value;
 a.slug       = document.getElementById("slug"+i).value;
 a.hn         = document.getElementById("hTags"+i).value;
 a.internal   = document.getElementById("internal"+i).value;
 a.external   = document.getElementById("external"+i).value;
 a.alt        = document.getElementById("alt"+i).value;
 a.img        = document.getElementById("imgName"+i).value;
 a.index      = document.getElementById("index"+i).value;
 a.follow     = document.getElementById("follow"+i).value;
 a.canonical  = document.getElementById("canonical"+i).value;
 a.authorValid= document.getElementById("authorValid"+i).value;
 a.cible      = document.getElementById("cible"+i).value;
 a.zone       = document.getElementById("zone"+i).value;
 a.lang       = document.getElementById("lang"+i).value;

 valid.unshift(a);
 saveValid(valid);

 pend.splice(i,1);
 savePending(pend);

 afficherAdmin();
 alert("Article publié !");
}


/* ================= PORTAIL ================= */
if(document.getElementById("articles")) afficherArticles();

function afficherArticles(){

 const arr = getValid();
 const div = document.getElementById("articles");

 if(arr.length===0){
  div.innerHTML="<p class='text-gray-500'>Aucun article publié</p>";
  return;
 }

 div.innerHTML = arr.map((a,i)=>`
 <div class="bg-white p-5 shadow rounded-xl">
   <h2 class="text-xl font-bold">${a.titre}</h2>
   <p class="text-gray-500 mb-3">${a.metaDesc || ""}</p>
   <a href="article.html?id=${i}" class="text-blue-600 font-semibold">Lire →</a>
 </div>
 `).join("");
}


/* ================= PAGE ARTICLE ================= */
if(document.getElementById("titre")){

 const id = new URLSearchParams(location.search).get("id");
 const a  = getValid()[id];

 if(a){
  document.getElementById("titre").innerText = a.titre;
  document.getElementById("meta").innerText  = a.auteur+" • "+a.date;
  document.getElementById("contenu").innerText = a.contenu;
 }
}
