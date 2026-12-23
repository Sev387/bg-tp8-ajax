let httpRequest

function getData(){
  //la logique AJAX

  //etape 1

    httpRequest = new XMLHttpRequest();


  // etape 2 parametre de ma requete HTTP methode=get, route = /getdata

    httpRequest.open("GET", "getData", true);

  // etape 3 : quoi faire quand la reponse arrive

  httpRequest.onreadystatechange = doAfficherData;

//etape 4 : l'envoi de la requete
    httpRequest.send();
}



function doAfficherData() {
    //ce que je fait quand la réponse arrive

// Etape 1: Je vérifie que ma requête est satisfaite entièrement
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

     //etape 2 traiter la reponse
     if (httpRequest.status === 200) {
        //reponse bien reçu
        //etape 3 : Extraire le contenu de la reponse JSON

        const reponse = httpRequest.responseText;

        // Etape 4: Parser JSON en Tableau JS nommé persons

        const persons = JSON.parse(reponse);

        // Etape 5: Créer un élément TABLE
        // Le code createTable() est donné dans les slides suivants

        const table = createTable();

        // Etape 6: Parcourir le tableau persons, et insérer autant de ligne tr avec les données de persons

        for (const person of persons ) {
            insertRow(person, table);
        }

        document.body.append(table);

     }else {
        //Données non reçues
        alert ("Petit souci");
     }
    }
}


function createTable() {
    //Vérifie si le tableau existe déja 
    // si oui, supprimer 

    if (typeof table !== "undefined" && table !== null) {
        table.remove();
    }

    //creation d'un tableau 
    table = document.createElement("table");
    table.setAttribute("border",1);

    //creation d'une ligne 

    const row = document.createElement("tr");

    //creation 'dune entetes

    const th_id = document.createElement("th");
    const th_nom = document.createElement("th");
    const th_prenom = document.createElement("th");
    const th_points = document.createElement("th");

    th_id.innerText = "id";
    th_nom.innerText = "nom";
    th_prenom.innerText = "prenom";
    th_points.innerText = "points";

    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);
    table.append(row);

    return table;

}


function insertRow(person, table) {
    // creation d'une ligne 

    row = document.createElement("tr");


    //creation des colonnes 

    td_id = document.createElement("td");
    td_nom = document.createElement("td");
    td_prenom = document.createElement("td");
    td_points = document.createElement("td");

    td_id.innerText = person["id"];
    td_nom.innerText = person["nom"];
    td_prenom.innerText = person["prenom"];
    td_points.innerText = person["points"];

    row.append(td_id);
    row.append(td_nom);
    row.append(td_prenom);
    row.append(td_points);
    
    table.append(row);

}