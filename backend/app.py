from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tasks = []
users = []

@app.route('/')
def home():
    return jsonify({
        'message': 'Smart Study Planner API',
        'status': 'running'
    })

@app.route('/tasks', methods=['GET'])
def get_tasks():
    return jsonify({'tasks': tasks})

@app.route('/tasks', methods=['POST'])
def add_task():
    data = request.json
    task = {
        'id': len(tasks) + 1,
        'text': data['text'],
        'priority': data['priority']
    }
    tasks.append(task)
    return jsonify({'message': 'Task added!', 'task': task})

@app.route('/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    global tasks
    tasks = [t for t in tasks if t['id'] != task_id]
    return jsonify({'message': 'Task deleted!'})

@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    user = {
        'name': data['name'],
        'password': data['password']
    }
    users.append(user)
    return jsonify({'message': 'User created!'})

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    for user in users:
        if user['name'] == data['name'] and \
        user['password'] == data['password']:
            return jsonify({
                'message': 'Login successful!',
                'name': user['name']
            })
    return jsonify({'message': 'Wrong credentials!'}), 401

if __name__ == '__main__':
    app.run(debug=True, port=5000)