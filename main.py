from flask import Flask, render_template

app = Flask(__name__)

# Regular links: (route_function_name, display_name)
# Dropdown links: (None, dropdown_label, [(sub_route_function_name, sub_display_name), ...])
PAGE_NAMES = [
    ('home', 'Home'),
    ('prime', 'PRIME'),
    ('integral_connect', 'Integral Connect'),
    (None, 'INTEGRAL Symposium', [
        ('nyc_conference', 'NYC Conference'),
        ('symposium_2', 'Second Symposium'),  # <-- Rename this!
    ]),
]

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
    return render_template("integral-symposium.html", pages=PAGE_NAMES)

@app.route("/symposium-2")
def symposium_2():
    return render_template("symposium-2.html", pages=PAGE_NAMES)  # <-- Make sure this HTML file exists in templates/

# @app.route("/sponsorships")
# def sponsorships():
#     return render_template("sponsorships.html", pages=PAGE_NAMES)

if __name__ == "__main__":
    app.run(debug=True)