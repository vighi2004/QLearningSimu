from flask import Flask, jsonify, request
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

def run_q_learning_simulation(params):
    # --- 1. Process All User Inputs ---
    grid_size = int(params.get('gridSize', 8))
    episodes = int(params.get('episodes', 1000))
    learning_rate = float(params.get('learningRate', 0.1))
    discount_factor = float(params.get('gamma', 0.9))
    exploration_rate_start = float(params.get('epsilon', 1.0))

    # optional reproducibility
    # seed = params.get('seed', None)
    # if seed is not None:
    #     np.random.seed(int(seed))

    # safety caps
    episodes = max(1, min(episodes, 20000))
    grid_size = max(3, min(grid_size, 50))

    obstacle_positions = [tuple(obs.values()) for obs in params.get('obstacles', [])]
    start_pos = tuple(params.get('startPos', {'r': 0, 'c': 0}).values())
    goal_pos = tuple(params.get('goalPos', {'r': grid_size - 1, 'c': grid_size - 1}).values())

    goal_reward = 100
    obstacle_reward = -100
    step_reward = -1

    # Initialize data structures
    q_table = np.zeros((grid_size * grid_size, 4))
    heatmap = np.zeros((grid_size, grid_size))
    rewards_per_episode = []
    exploration_vs_exploitation = []

    actions_map = {0: (-1, 0), 1: (1, 0), 2: (0, -1), 3: (0, 1)} # Up, Down, Left, Right
    pos_to_state = lambda pos: pos[0] * grid_size + pos[1]

    for episode in range(episodes):
        current_pos = start_pos
        done = False
        total_reward = 0
        exploration_rate = max(0.01, exploration_rate_start * (0.995 ** episode))
        exploit_count = 0
        explore_count = 0

        for step in range(grid_size * 50):
            current_state = pos_to_state(current_pos)
            heatmap[current_pos] += 1

            if np.random.uniform(0, 1) < exploration_rate:
                action = np.random.randint(0, 4)
                explore_count += 1
            else:
                action = np.argmax(q_table[current_state, :])
                exploit_count += 1

            move = actions_map[action]
            next_pos = (current_pos[0] + move[0], current_pos[1] + move[1])

            if not (0 <= next_pos[0] < grid_size and 0 <= next_pos[1] < grid_size):
                next_pos = current_pos

            reward = step_reward
            if next_pos == goal_pos:
                reward = goal_reward
                done = True
            elif next_pos in obstacle_positions:
                reward = obstacle_reward
                done = True

            total_reward += reward

            old_value = q_table[current_state, action]
            next_max = np.max(q_table[pos_to_state(next_pos), :])
            new_value = old_value + learning_rate * (reward + discount_factor * next_max - old_value)
            q_table[current_state, action] = new_value

            current_pos = next_pos
            if done:
                break

        rewards_per_episode.append(total_reward)
        exploration_vs_exploitation.append({"episode": episode + 1, "exploration": explore_count, "exploitation": exploit_count})

    # Generate final greedy path
    final_path = []
    current_pos = start_pos
    final_path.append(list(current_pos))
    for _ in range(grid_size * grid_size):
        if current_pos == goal_pos:
            break
        current_state = pos_to_state(current_pos)
        action = int(np.argmax(q_table[current_state, :]))
        move = actions_map[action]
        current_pos = (current_pos[0] + move[0], current_pos[1] + move[1])
        if not (0 <= current_pos[0] < grid_size and 0 <= current_pos[1] < grid_size) or current_pos in obstacle_positions:
             break
        final_path.append(list(current_pos))

    return {
        "qTable": q_table.tolist(),
        "heatmap": heatmap.tolist(),
        "agentHistory": final_path,
        "rewardChartData": rewards_per_episode,
        "exploreChartData": exploration_vs_exploitation
    }

@app.route('/simulate', methods=['POST'])
def simulate():
    params = request.json
    results = run_q_learning_simulation(params)
    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True, port=5001)
