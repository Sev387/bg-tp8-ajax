#importing Flask helpers

from flask import Flask, render_template, redirect, url_for

#creating the FLask app
app = Flask(__name__)

#starting dataset displayed first

PERSONS = [
    {"no" :1, "nom": "JOHN", "prenom": "DOE", "points":15},
    {"no" :2, "nom": "BOB", "prenom": "CARLTON", "points":9},
    {"no" :3, "nom": "RAYANE", "prenom": "SMITH", "points":13},
]

#Home route to the landing page 

@app.route("/")
def index():
    return render_template("index.html")

#route that passes Perons into data.html 

@app.route("/getData")
def get_data():
    return render_template("data.html",persons=PERSONS)

#old template path back to home route

@app.route("/EXO1/Templates/index.html")
def back_index():
    return redirect(url_for("index"))

#starting local sever port 5000

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)