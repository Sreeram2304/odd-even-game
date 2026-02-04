import random

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/play", methods=["POST"])
def play():
    data = request.get_json(silent=True) or {}
    choice = str(data.get("choice", "")).lower()
    number = data.get("number")

    if choice not in {"even", "odd"}:
        return jsonify({"error": "Choice must be even or odd."}), 400

    try:
        number = int(number)
    except (TypeError, ValueError):
        return jsonify({"error": "Number must be an integer between 0 and 10."}), 400

    if number < 0 or number > 10:
        return jsonify({"error": "Number must be between 0 and 10."}), 400

    computer_number = random.randint(0, 10)
    total = number + computer_number
    result = "even" if total % 2 == 0 else "odd"
    winner = "You win" if choice == result else "Computer wins"

    return jsonify(
        {
            "computer": computer_number,
            "total": total,
            "winner": winner,
        }
    )


if __name__ == "__main__":
    app.run(debug=True)
