#importing Json

import json

#importing Flask helpers
from flask import Flask, render_template, redirect, url_for

#creating the FLask app
app = Flask(__name__)

#starting dataset displayed first

PERSONS = [
    {"id" :1, "nom": "JOHN", "prenom": "DOE", "points":15},
    {"id" :2, "nom": "BOB", "prenom": "CARLTON", "points":9},
    {"id" :3, "nom": "RAYANE", "prenom": "SMITH", "points":13},
]

#Home route to the landing page 

@app.route("/")
def index():
    return render_template("index.html")

#return Persons as Json instead of data.html

@app.route("/getData")

def doGetData():
    persons_json = json.dumps(PERSONS)
    return persons_json


#old template path back to home route

@app.route("/EXO1/Templates/index.html")
def back_index():
    return redirect(url_for("index"))

#starting local sever port 5000

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)