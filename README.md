# Vlog - IT
Un website unde peroanele din departamentul de IT isi pot incarca side quest-rile primit reacti si apreceri in forma de "testoase" 

## TEHNOLOCI FOLOSITE
Am folosit Express, React, MongoDB si Node.js si am folosit JavaScript pentru Backend si pentru Frontend.

- <b>Frontend:</b> am folosit React, Vite, React Router Dom, CSS Modules
- <b>Backend:</b> am folosit Expres, si Node.js
- <b>Baza de date:</b> am folosit MongoDB

 ## Cum instalezi si rulezi aplicatia 

Pentru a rula proiectul local, ai nevoie de Node.js instalat si de un server de MongoDB.
### 1. Clonare si instalare

Deschide terminalul si ruleaza comenzile:
``` Bash
git clone https://github.com/alex-PM10/ProbaIT.git 
cd Proba_IT
```

Instalare dependinte Backend:

``` Bash
cd BACKEND
npm install
```
Instalare dependinte Frontend:

``` Bash
cd FRONTEND/frontend
npm install
```
### 2. Configurare .env

In folderul BACKEND, creeaza un fisier numit ```.env``` si adauga urmatoarele variabile (fara ele nu merge auth-ul sau upload-ul):
``` Bash
MONGODB_URI=mongodb://localhost:27017/pimpyourgrill
```
### 3. Configurare package.json
In folderul BACKEND, trebuie sa modifici dupa instalarea in ```package.json```   tipup in module pentru ca Node.js să folosească ES Modules functie necesara pentru import si export
```Bash
"type": "module",
```
### 4. Pornire

Ai nevoie de doua terminale deschise.

In primul terminal (Backend):

``` Bash
cd BACKEND
node server.js
```

In al doilea terminal (Frontend):

``` Bash
cd FRONTEND/frontend
npm run dev
```
Aplicatia va fi accesibila la http://localhost:5173

## Aplicatia
- Pe baza de frontend am ralizat legatura intre toate paginile necesare cu ajutorul rutelor oferite de expres ```{ BrowserRouter, Routes, Route }```
- Pe baza de backend am relizat functia de signup si login folosind ca baza de date MongoDB
- Pentru incarcarea videoclipurilor nu am foacut nimic ne reusind sa termin implementarea si sa inteleg cum as reusi incarc in baza de date  

## Probleme intampinate
- Focusate pe partea de frontend prima problema a fost parte de rute find prima data cand lucrez au fost probleme pana am reusit sa implementez
- Alta problema a fost paginile de profil si pagina de vloguri find mult mai complexe ca celelalte, reusint sa implementez doar aspectul lor far functionalitate
- Focusat pe partea de backend am avut incurcaturi cu tot ce am lucrat, find prima data lucrand cu astfel de functionalitate , implementand doar lucrurile basic  

