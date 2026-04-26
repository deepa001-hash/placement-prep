import json
from flask import send_from_directory
from flask import Flask, render_template
from flask import Flask, render_template, request, redirect, send_from_directory

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    return render_template('index.html')

@app.route('/data/<path:filename>')
def data_files(filename):
    return send_from_directory('data', filename)

@app.route('/quiz')
def quiz():
    with open('data/questions.json') as f:
        questions = json.load(f)

    return render_template('quiz.html', question=questions[0])

@app.route('/interview')
def interview():
    import json
    with open('data/interview.json') as f:
        questions = json.load(f)
    return render_template('interview.html', questions=questions)

if __name__ == '__main__':
    app.run(debug=True)