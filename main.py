from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")
@app.route("/prime")
def prime():
    return render_template("prime.html")
@app.route("/integral-connect")
def integral_connect():
    return render_template("integral-connect.html")
@app.route("/nyc-conference")
def nyc_conference():
    return render_template("nyc-conference.html")
@app.route("/sponsorships")
def sponsorships():
    return render_template("sponsorships.html")
@app.route("/about-integral")
def about_integral():
    return render_template("about-integral.html") #undecided whether to keep or not
if __name__ == "__main__":
    app.run(debug=True)