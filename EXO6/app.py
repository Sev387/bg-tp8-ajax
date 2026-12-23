from flask import Flask, request, jsonify, make_response, render_template #import flask core helpers
from flaskext.mysql import MySQL #importing MySQL extension from Flask

app = Flask (__name__) # Create the Flask application 

mysql = MySQL()   # Initialize the MySQL extension object
app.config['MYSQL_DATABASE_HOST'] = 'localhost' #setting server name 
app.config['MYSQL_DATABASE_PORT'] = 3306
app.config['MYSQL_DATABASE_USER'] = 'root' # username
app.config['MYSQL_DATABASE_PASSWORD'] = 'pass_root'        #password
app.config['MYSQL_DATABASE_DB'] = 'db_persons' #target database name 

mysql.init_app(app) #binding MySQL to the flask app


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/api/persons', methods=["GET"])
def selectPersons():

    # Connection a la BD
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requete SQL SELECT

    cursor.execute("SELECT id, nom,prenom, points from person")

    #preparer le fichier JSON 

    data = cursor.fetchall()
    row_headers=[x[0] for x in cursor.description]

    cursor.close()

    json_data=[]

    for result in data:
        json_data.append(dict(zip(row_headers,result)))

    # Envoi des donnees sous format JSON
    # from flask import Jsonify
    #from flask import make_response

    return make_response(jsonify(json_data), 200)




@app.route('/api/persons', methods=["POST"])
def insertPersons():


    # Recuperation des donnees du formulaire 

    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # connexion a la BD

    conn = mysql.connect()
    cursor = conn.cursor()

    # Récupérer le max BD

    cursor.execute("SELECT max(id) from person")
    max_ID = cursor.fetchall()[0][0]
    if max_ID is None:
        max_ID = 0
    new_ID = str(max_ID + 1)

    # Requete SQL INSERT

    req = "INSERT INTO person VALUES("+new_ID+', "'+nom+'" , "'+prenom+'", '+points+')'

    cursor.execute(req)
    #on confirme notre requete 
    conn.commit()
    cursor.close()

    #je peux retourner le ID de la peronne créée

    json_data=[{'id':int(new_ID)}]

    return make_response(jsonify(json_data), 201)




@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePersons(id):

    #Recuperation des donnes du formulaire
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # connexion a la BD

    conn = mysql.connect()
    cursor = conn.cursor()

    # Requete SQL UPDATE 

    cursor.execute ("UPDATE person set " 'nom="'+nom+'"'', prenom="'+prenom+'"'',points='+points+' where id=' + id)

    # on conrifmre notre requete 

    conn.commit()
    cursor.close()

    return make_response("Record updated",200)


@app.route('/api/persons/<string:id>', methods=["DELETE"])
def deletePersons(id):



    # connexion a la BD

    conn = mysql.connect()
    cursor = conn.cursor()

    # Requete SQL DELETE 

    cursor.execute("DELETE FROM person where id="+id)
    conn.commit()
    cursor.close()

    return make_response("Record deleted",204)


# Lancer un serveur 

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000,debug=True)


    