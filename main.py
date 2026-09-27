from flask import Flask, render_template

app = Flask(__name__)
PAGE_NAMES = [('home', 'Home'), ('prime', 'PRIME'), ('integral_connect', 'Integral Connect'), ('nyc_conference', 'NYC Conference'), ('sponsorships', 'Sponsorships')]

@app.route("/")
def home():
    return render_template("home.html", pages=PAGE_NAMES)
@app.route("/prime")
def prime():
    return render_template("prime.html", pages=PAGE_NAMES)
@app.route("/integral-connect")
def integral_connect():
    return render_template("integral-connect.html", pages=PAGE_NAMES)
@app.route("/nyc-conference")
def nyc_conference():
    return render_template("nyc-conference.html", pages=PAGE_NAMES)
@app.route("/sponsorships")
def sponsorships():
    return render_template("sponsorships.html", pages=PAGE_NAMES)
if __name__ == "__main__":
    app.run(debug=True)