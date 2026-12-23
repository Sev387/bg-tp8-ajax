
var persons = []; //storing the list persons
var lignes =0; // track the total number or rows
var total_points =0; // track the sum of the points

init(); //initial setup when the script loads

function init() { // Define the initialization function
    getPersons(); // Fetch initial persons data from the API
}



function actualiser() {
    getPersons(); //recupere les données du serveur
}

function getPersons(){
    //requete AJAX getPersons
    
    var httpRequest = new XMLHttpRequest(); //Create a new XHR object
    httpRequest.open('GET','/api/persons'); // prepare a get to flask route
    httpRequest.onreadystatechange = function () { doAfficherPersons(httpRequest); };  //function calls as the request progresses
    httpRequest.send(); //sends the request

}


function doAfficherPersons(httpRequest) {
    //etape 1 verifier que la requete est terminée
    if(httpRequest.readyState === XMLHttpRequest.DONE) {

        // etape 2 traiter la reponse 

    if (httpRequest.status === 200) {

        const table = document.getElementsByTagName("table")[0];
        var rows = table.getElementsByClassName("row");
        while (rows.length>0) {
            rows[0].remove();
        }

        // reinitialiser les compteurs 

        lignes = 0;
        total_points = 0;


        // etape 3 extraire le contenu de la reponse 

        var reponse = httpRequest.responseText;

        // Etape 4  convertir le JSON en tableau JS
        persons = JSON.parse(reponse);

        //etape 5 parcourir le tableay et maj le DOM

        for (let person of persons) {
            doInsert(person.id, person.nom , person.prenom, person.points);

        }
        update_summary();

    } else {
        // données non reçues

        alert('petit soucis')

      }
   }

}

//ajouter une person dans le tableau html
function doInsert(id,nom,prenom,points) { // Insert one person and recalculate summary
    lignes++; //incrementer par 1

    total_points =total_points + points; // Add this person's points to the running total

    doInsertRowTable(id,nom,prenom,points)// Append the new row to the table DOM

    update_summary();

}


function doInsertRowTable(id,nom,prenom,points) {
    
    const table = document.getElementsByTagName("table")[0];


    var row = document.createElement("tr"); // Create a table row element
    row.setAttribute("class","row"); // Assign the "row" class for later cleanup

    var col1 = document.createElement("td"); // Create cell for ID
    var col2 = document.createElement("td"); // Create cell for nom
    var col3 = document.createElement("td"); // Create cell for prenom
    var col4 = document.createElement("td"); // Create cell for points
    var col5 = document.createElement("td");   // Create cell for chckbox
    var col6 = document.createElement("td"); // Create cell for edit btn
    
    


    col1.innerText = id; //Set ID cell text
    col2.innerText = nom; // Set nom cell text
    col3.innerText = prenom; //Set prenom cell text
    col4.innerText = points;  //Set points cell text


    var checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    col5.append(checkbox);

    var btnEdit = document.createElement("button");
    btnEdit.innerText= "Edit"; 
    btnEdit.setAttribute("class", "btn-edit-row")
    btnEdit.onclick = function () {
        editRow(btnEdit);
    };
    col6.append(btnEdit);


    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    col6.setAttribute("class", "col_edit");


    row.append(col1); //append cell to row 
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    row.append(col6);
    table.append(row);
}

function update_summary() {
    document.getElementById("p1").innerText = lignes + "ligne(s)"; //show row count
    document.getElementById("p3").innerText = "Total point(s)= " + total_points //show total points

}


function doNewData() {
 
    var elt_nom = document.getElementById("valNom"); // Get nom input element
    var elt_prenom = document.getElementById("valPrenom"); // Get prenom input element
    var elt_points = document.getElementById("valPoints"); // Get points input element

    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseFloat(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points)) { // Reject empty names or invalid points
        alert("form incomplete");
    } else {
        var httpRequest = new XMLHttpRequest();

        httpRequest.open("POST", "/api/persons"); // Configure POST to /api/persons
        httpRequest.setRequestHeader("content-type", "application/x-www-form-urlencoded");
        httpRequest.onreadystatechange = function() {

            if (httpRequest.readyState === 4) { // Check if request is finished (DONE)
                if(httpRequest.status === 201) {
                    var resp = JSON.parse(httpRequest.response);
                    var id = resp[0]["id"];
                    doInsert(id,nom,prenom,points); // Add new row and update counters
                    persons.push({id,nom,prenom,points});

             
                }else {
                    alert ("ERREUR") // Alert user that saving failed
                }
            }
        };

        var data = "valNom="+encodeURIComponent(nom) + "&valPrenom=" + encodeURIComponent(prenom) + "&valPoints=" + points;

        httpRequest.send(data);

        elt_nom.value ="";
        elt_prenom.value = "";
        elt_points.value = "";
    }

}


function consoleTableau() {
    console.log(persons); // affiche le contenu dans la console
}


function deleteRow() {
    if (confirm('voulez vous supprimer les lignes ? ')) {
        //recupere le tableau

        var table = document.getElementsByTagName("table")[0];
        var rows = table.getElementsByClassName("row");


        var supprimees = 0 //compteur des lignes supprimées
        var i =0 //index courant 

        while (i <rows.length) { 
            // La case à cocher est dans la 5ème colonne
            if (rows[i].childNodes[4].firstChild.checked) {
                total_points = total_points - parseFloat(rows[i].childNodes[3].innerText);

                // recupere l'identifiant dans la 1ère colonne et déclenche la suppression côté serveur

                var id = parseInt(rows[i].firstChild.innerText);
                deletePerson(id); 


                //supprime la ligne du dom 
                rows[i].remove();
                persons.splice(i,1);


                i--;
                lignes--;
                supprimees++;
            }
            i++;
        }
        if (supprimees >0) {
            alert("ligne supprime avec succes");
        }else {
            alert("aucune ligne selectioné");
        }
        update_summary();

        }
}



function deletePerson(id) {
    var httpRequest = new XMLHttpRequest();
    httpRequest.open('DELETE', '/api/persons/' + id);

     httpRequest.send();
}



function editRow(btnEdit) {
    //affiche le formulaire edit
    document.getElementById("edit_bar").hidden = false;

    //masque formulaire ajouter
    document.getElementById("add-bar").hidden = true;

    var tr = btnEdit.parentNode.parentNode;

//recuperer les colonnes 
    var td_id = tr.childNodes[0];
    var td_nom = tr.childNodes[1];
    var td_prenom = tr.childNodes[2];
    var td_points = tr.childNodes[3];

 
    // recuperer les champs du form edit 
    var elt_id = document.getElementById("editId");
    var elt_nom = document.getElementById("editNom");
    var elt_prenom = document.getElementById("editPrenom");
    var elt_points = document.getElementById("editPoints");




    elt_id.value = td_id.innerText;
    elt_nom.value = td_nom.innerText;
    elt_prenom.value = td_prenom.innerText;
    elt_points.value = td_points.innerText;

}

function annulerEdit() {
            document.getElementById("edit_bar").hidden=true;
            document.getElementById("add-bar").hidden=false;
}


function doEditData() {


    // recuperer les champs du form edit 
    var elt_id = document.getElementById("editId");
    var elt_nom = document.getElementById("editNom");
    var elt_prenom = document.getElementById("editPrenom");
    var elt_points = document.getElementById("editPoints");


    // lire les valeurs saisies
    var id = elt_id.value;
    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseFloat(elt_points.value);   




    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
    } else { //si les champs sont remplie

        var httpRequest = new XMLHttpRequest();    
        httpRequest.open("PUT", "/api/persons/" + id);
        httpRequest.setRequestHeader("content-type", "application/x-www-form-urlencoded");


        httpRequest.onreadystatechange = function () {
            if (httpRequest.readyState === 4 ) {
                if (httpRequest.status === 200) {
                    actualiser();
                } else {
                    alert ("ERREUR");
                }

            }
        };

             var data = "valNom=" + encodeURIComponent(nom)
            + "&valPrenom=" + encodeURIComponent(prenom)
            + "&valPoints=" + points;


            httpRequest.send(data);

            elt_nom.value ="";
            elt_prenom.value = "";
            elt_points.value = "";




            document.getElementById("edit_bar").hidden=true;
            document.getElementById("add-bar").hidden=false;

    }






}