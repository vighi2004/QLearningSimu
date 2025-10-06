import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Play, Loader, ChevronLeft, ChevronRight, Target, X, Star, Trophy, BookOpen, BrainCircuit,
    ArrowUp, ArrowDown, ArrowLeft, ArrowRight, BarChart2
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Import our CSS file
import './App.css';

// --- Helper Components ---
const StyledImage = ({ src, alt }) => (
    <img src={src} alt={alt} className="styled-image" />
);

// --- Page Components ---
const HomePage = () => {
    return (
        <div className="learn-page">
            <section className="learn-section">
                <h1 className="learn-title">A Deep Dive into Q-Learning</h1>
                <p className="learn-subtitle">An in-depth guide exploring the concepts, components, and implementation of Q-Learning.</p>
            </section>
            
            <section>
                <h2 className="learn-section-title">What is Q-Learning?</h2>
                <p className="learn-text">Q-Learning is a popular model-free reinforcement learning algorithm that helps an agent learn how to make the best decisions by interacting with its environment. Instead of needing a model of the environment the agent learns purely from experience by trying different actions and seeing their results.</p>
                <StyledImage src="/image1.png" alt="Q-Learning Concept" />
                <p className="learn-text">The core idea is that the agent builds a Q-table which stores Q-values. Each Q-value estimates how good it is to take a specific action in a given state in terms of the expected future rewards. Over time the agent updates this table using the feedback it receives.</p>
            </section>

            <section>
  <h2 className="learn-section-title">Key Components of Q-Learning</h2>
  <ul className="learn-list">
    <li>
      <strong>Q-Values or Action-Values:</strong> Q-values represent the expected rewards for taking an action in a specific state. 
      These values are updated over time using the Temporal Difference (TD) update rule.
    </li>
    <br/>
    <li>
      <strong>Rewards and Episodes:</strong> The agent moves through different states by taking actions and receiving rewards. 
      The process continues until the agent reaches a terminal state which ends the episode.
    </li>
    <br/>
    <li>
      <strong>Temporal Difference or TD-Update:</strong> The agent updates Q-values using the formula:
      <div className="bellman-box">
        Q(s, a) := Q(s, a) + α [ R + γ Q(s', a') − Q(s, a) ]
      </div>
      <p> Where:</p>
      <ul>
        <li>S is the current state.</li>
        <li>A is the action taken by the agent.</li>
        <li>S' is the next state the agent moves to.</li>
        <li>A' is the best next action in state S'.</li>
        <li>R is the reward received for taking action A in state S.</li>
        <li>γ (Gamma) is the discount factor which balances immediate rewards with future rewards.</li>
        <li>α (Alpha) is the learning rate determining how much new information affects the old Q-values.</li>
         </ul>
        </li>
         <br/>
          <li>
           <strong>ϵ-greedy Policy (Exploration vs. Exploitation):</strong>
           <ul>
            <p>The ϵ-greedy policy helps the agent decide which action to take based on the current Q-value estimates:-</p>
            <li><strong>Exploitation:</strong> The agent picks the action with the highest Q-value with probability (1 − ϵ), 
             using its current knowledge to maximize rewards.</li>
            <li><strong>Exploration:</strong> With probability ϵ, the agent picks a random action, exploring new possibilities 
             to learn if there are better ways to get rewards. This allows the agent to discover new strategies and improve 
             its decision-making over time.</li>
             </ul>
            </li>
           </ul>
           </section>


            <section>
    <h2 className="learn-section-title">How does Q-Learning works?</h2>
     <p className="learn-text">
      Q-learning models follow an iterative process where different components work together to train the agent. Here's how it works step-by-step:
     </p>
    <StyledImage src="/image2.png" alt="Components of Q-Learning" />
    <ul className="learn-list">
        <li><strong>Start at a State (S):</strong> The environment provides the agent with a starting state which describes the current situation or condition.</li>
        
        <li><strong>Agent Selects an Action (A):</strong> Based on the current state, the agent chooses an action using its policy. This decision is guided by a Q-table which estimates the potential rewards for different state-action pairs. The agent typically uses an ε-greedy strategy:
            <ul>
                <li>It sometimes explores new actions (random choice).</li>
                <li>It mostly exploits known good actions (based on current Q-values).</li>
            </ul>
        </li>

        <li><strong>Action is Executed and Environment Responds:</strong> The agent performs the selected action, and the environment provides:
            <ul>
                <li>A new state (S′) — the result of the action.</li>
                <li>A reward (R) — feedback on the action's effectiveness.</li>
            </ul>
        </li>

        <li><strong>Learning Algorithm Updates the Q-Table:</strong> The agent updates the Q-table using the new experience:
            <ul>
                <li>It adjusts the value for the state-action pair based on the received reward and the new state.</li>
                <li>This helps the agent better estimate which actions are more beneficial over time.</li>
            </ul>
        </li>

        <li><strong>Bellman Update:</strong> The core formula for learning.
            <div className="bellman-box">Q(s, a) := Q(s, a) + α [ R(s, a) + γ max<sub>a'</sub> Q(s', a') − Q(s, a) ]</div>
        </li>

        <li><strong>Policy is Refined and the Cycle Repeats:</strong> With updated Q-values, the agent:
            <ul>
                <li>Improves its policy to make better future decisions.</li>
                <li>Continues this loop — observing states, taking actions, receiving rewards, and updating Q-values across many episodes.</li>
            </ul>
            Over time, the agent learns the optimal policy that consistently yields the highest possible reward in the environment.
        </li>
    </ul>
</section>
<section>
    <h2 className="learn-section-title">Implementation of Q-Learning</h2>
    <p>
        Here, we implement a basic Q-Learning algorithm where the agent learns the optimal 
        action-selection strategy to reach a goal state in a grid-like environment.
    </p>

    <h3>Step 1: Define the Environment</h3>
    <p>
        Set up the environment parameters including the number of states and actions, and initialize the Q-table.
        In this example, each state represents a position in the environment, and actions move the agent within it.
    </p>
    <div className="code-card">
<pre><code>{`import numpy as np

n_states = 16  
n_actions = 4  
goal_state = 15  

Q_table = np.zeros((n_states, n_actions))
`}</code></pre>
    </div>

    <h3>Step 2: Set Hyperparameters</h3>
    <p>
        Define the parameters for the Q-learning algorithm which include the learning rate, discount factor, 
        exploration probability, and the number of training epochs.
    </p>
    <div className="code-card">
<pre><code>{`learning_rate = 0.8
discount_factor = 0.95
exploration_prob = 0.2
epochs = 1000
`}</code></pre>
    </div>

    <h3>Step 3: Implement the Q-Learning Algorithm</h3>
    <p>
        Perform the Q-learning algorithm over multiple epochs. Each epoch involves:
    </p>
    <ul className="learn-list">
        <li>Selecting actions based on an ε-greedy strategy.</li>
        <li>Updating Q-values based on rewards received.</li>
        <li>Transitioning to the next state until the goal is reached.</li>
    </ul>
    <div className="code-card">
<pre><code>{`for epoch in range(epochs):
    current_state = np.random.randint(0, n_states)  
    while current_state != goal_state:
        if np.random.rand() < exploration_prob:
            action = np.random.randint(0, n_actions)  
        else:
            action = np.argmax(Q_table[current_state])  

        next_state = (current_state + 1) % n_states
        reward = 1 if next_state == goal_state else 0

        Q_table[current_state, action] += learning_rate * (
            reward + discount_factor *
            np.max(Q_table[next_state]) - Q_table[current_state, action]
        )

        current_state = next_state  
`}</code></pre>
    </div>

    <h3>Step 4: Output the Learned Q-Table</h3>
    <p>
        After training, print the Q-table to examine the learned Q-values, which represent the expected rewards 
        for taking specific actions in each state. We also visualize these values as a grid heatmap.
    </p>
    <div className="code-card">
<pre><code>{`q_values_grid = np.max(Q_table, axis=1).reshape((4, 4)) 

# Plot the grid of Q-values
plt.figure(figsize=(6, 6))
plt.imshow(q_values_grid, cmap='coolwarm', interpolation='nearest')
plt.colorbar(label='Q-value')
plt.title('Learned Q-values for each state')
plt.xticks(np.arange(4), ['0', '1', '2', '3'])
plt.yticks(np.arange(4), ['0', '1', '2', '3'])
plt.gca().invert_yaxis()  # To match grid layout
plt.grid(True)

# Annotating the Q-values on the grid
for i in range(4):
    for j in range(4):
        plt.text(j, i, f'{q_values_grid[i, j]:.2f}', ha='center', va='center', color='black')

plt.show()

# Print learned Q-table
print("Learned Q-table:")
print(Q_table)
`}</code></pre>
    </div>

    <h3>Output</h3>
    <p>
        The resulting Q-values heatmap and the printed Q-table are shown below:
    </p>
   <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '20px' }}>
    <StyledImage src="/imge4.png" alt="Learned Q-values heatmap" style={{ width: '45%', height: 'auto', borderRadius: '8px' }} />
    <StyledImage src="/image3.png" alt="Learned Q-table" style={{ width: '45%', height: 'auto', borderRadius: '8px' }} />
</div>

</section>


            
            <section>
                <h2 className="learn-section-title">Advantages and Disadvantages</h2>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left'}}>
                    <div>
                        <h3 style={{color: '#4ade80'}}>Advantages</h3>
                        <ul className="learn-list">
                            <li>Model-free: Doesn't need a model of the environment.</li>
                            <li>Flexible: Can handle stochastic environments.</li>
                            <li>Off-policy: Can learn the optimal policy regardless of the agent's exploration strategy.</li>
                        </ul>
                    </div>
                    <div>
                        <h3 style={{color: '#f87171'}}>Disadvantages</h3>
                        <ul className="learn-list">
                            <li>Scalability: Q-tables become huge for large state spaces.</li>
                            <li>Continuous Spaces: Does not work for continuous actions without modification.</li>
                            <li>Slow Convergence: Can take many episodes to learn.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section>
  <h2 className="learn-section-title">References & Further Reading</h2>
  <ul className="learn-list">
    <li>
      <a
        href="https://www.geeksforgeeks.org/machine-learning/q-learning-in-python/"
        target="_blank"
        rel="noreferrer"
      >
        GeeksforGeeks: Q-Learning in Python
      </a>
    </li>
    <li>
      <a
        href="https://en.wikipedia.org/wiki/Q-learning"
        target="_blank"
        rel="noreferrer"
      >
        Wikipedia: Q-Learning
      </a>
    </li>
    <li>
      <a
        href="https://www.youtube.com/watch?v=qhRNvCVVJaA"
        target="_blank"
        rel="noreferrer"
      >
        YouTube: Q-Learning Explained (FreeCodeCamp)
      </a>
    </li>
    <li>
      <a
        href="https://www.youtube.com/watch?v=nyjbcRQ-uQ8"
        target="_blank"
        rel="noreferrer"
      >
        YouTube: Q-Learning Tutorial with Example
      </a>
    </li>
    <li>
      <a
        href="https://www.cs.toronto.edu/~vmnih/docs/dqn.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Research Paper: Playing Atari with Deep Reinforcement Learning (Mnih et al.)
      </a>
    </li>
    <li>
      <a
        href="https://arxiv.org/abs/1509.06461"
        target="_blank"
        rel="noreferrer"
      >
        Research Paper: Deep Reinforcement Learning with Double Q-learning
      </a>
    </li>
  </ul>
</section>

        </div>
    );
};

const SimulatorPage = () => {
    const [gridSize, setGridSize] = useState(8);
    const [episodes, setEpisodes] = useState(1000);
    const [learningRate, setLearningRate] = useState(0.1);
    const [discountFactor, setDiscountFactor] = useState(0.9);
    const [epsilon, setEpsilon] = useState(1.0);
    const [speed, setSpeed] = useState(1.5);
    const [obstacles, setObstacles] = useState([{ r: 2, c: 2 }, { r: 5, c: 6 }]);
    const [startPos, setStartPos] = useState({ r: 0, c: 0 });
    const [goalPos, setGoalPos] = useState({ r: 7, c: 7 });
    const [mode, setMode] = useState('obstacle');
    const [qTable, setQTable] = useState([]);
    const [heatmap, setHeatmap] = useState([]);
    const [agentHistory, setAgentHistory] = useState([]);
    const [rewardChartData, setRewardChartData] = useState([]);
    const [exploreChartData, setExploreChartData] = useState([]);
    const [agentPos, setAgentPos] = useState({ r: 0, c: 0 });
    const [isSimulating, setIsSimulating] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [error, setError] = useState(null);
    const [showViz, setShowViz] = useState(false);
    const animationIntervalRef = useRef(null);

    const toggleCell = (r, c) => {
        if (isSimulating || isAnimating) return;
        if (mode === 'obstacle') {
            const isStart = r === startPos.r && c === startPos.c;
            const isGoal = r === goalPos.r && c === goalPos.c;
            if (isStart || isGoal) return;
            const existing = obstacles.find(obs => obs.r === r && obs.c === c);
            if (existing) setObstacles(obstacles.filter(obs => !(obs.r === r && obs.c === c)));
            else setObstacles([...obstacles, { r, c }]);
        } else if (mode === 'start') {
            if (r === goalPos.r && c === goalPos.c) return;
            setStartPos({ r, c });
            setObstacles(obstacles.filter(obs => !(obs.r === r && obs.c === c)));
        } else if (mode === 'goal') {
            if (r === startPos.r && c === startPos.c) return;
            setGoalPos({ r, c });
            setObstacles(obstacles.filter(obs => !(obs.r === r && obs.c === c)));
        }
    };

    const handleStartSimulation = async () => {
        setIsSimulating(true);
        setError(null);
        setAgentHistory([]);
        if (animationIntervalRef.current) clearInterval(animationIntervalRef.current);
        const params = { gridSize, episodes, learningRate, gamma: discountFactor, epsilon, obstacles, startPos, goalPos };
        try {
            const response = await fetch('http://127.0.0.1:5001/simulate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(params),
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            setQTable(data.qTable);
            setHeatmap(data.heatmap);
            setAgentHistory(data.agentHistory || []);
            setRewardChartData(data.rewardChartData.map((reward, i) => ({ episode: i + 1, reward })));
            setExploreChartData(data.exploreChartData || []);
        } catch (e) {
            setError('Failed to contact simulator backend. Is Flask running on port 5001?');
        } finally {
            setIsSimulating(false);
        }
    };

    useEffect(() => {
        if (agentHistory.length > 0) {
            setIsAnimating(true);
            let step = 0;
            setAgentPos({ r: agentHistory[0][0], c: agentHistory[0][1] });
            animationIntervalRef.current = setInterval(() => {
                step++;
                if (step < agentHistory.length) {
                    setAgentPos({ r: agentHistory[step][0], c: agentHistory[step][1] });
                } else {
                    clearInterval(animationIntervalRef.current);
                    setIsAnimating(false);
                }
            }, 200 / speed);
        }
        return () => clearInterval(animationIntervalRef.current);
    }, [agentHistory, speed]);

    const getBestActionIcon = (stateIndex) => {
        if (!qTable || qTable.length === 0 || !qTable[stateIndex]) return null;
        const row = qTable[stateIndex];
        const best = row.indexOf(Math.max(...row));
        if (best === 0) return <ArrowUp size={16} />;
        if (best === 1) return <ArrowDown size={16} />;
        if (best === 2) return <ArrowLeft size={16} />;
        if (best === 3) return <ArrowRight size={16} />;
        return null;
    };
    
    const pathSet = useMemo(() => new Set(agentHistory.map(p => `${p[0]}_${p[1]}`)), [agentHistory]);

    const rewardForPos = (r, c) => {
        if (r === goalPos.r && c === goalPos.c) return 100;
        if (pathSet.has(`${r}_${c}`)) return -1;
        return null;
    };

    if (showViz) {
        return (
            <div className="results-container">
                <button onClick={() => setShowViz(false)} className="sim-button start" style={{maxWidth: '200px', marginBottom: '1rem'}}>Back to Simulator</button>
                <div className="insights-container">
                    <div className="result-card">
                        <h3 className="card-label">Q-Table Heatmap</h3>
                        <div className="grid-world" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
                            {Array.from({ length: gridSize * gridSize }).map((_, i) => {
                                const qValues = qTable[i] || [0,0,0,0];
                                const maxQ = Math.max(...qValues);
                                const intensity = Math.min(1, Math.abs(maxQ) / 100);
                                const color = `rgba(34,197,94, ${0.1 + intensity * 0.9})`;
                                return <div key={i} className="grid-cell" style={{ backgroundColor: color }}></div>;
                            })}
                        </div>
                    </div>
                    <div className="result-card">
                        <h3 className="card-label">Policy Arrows</h3>
                        <div className="grid-world" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
                            {Array.from({ length: gridSize * gridSize }).map((_, i) => <div key={i} className="grid-cell">{getBestActionIcon(i)}</div>)}
                        </div>
                    </div>
                </div>
                <div className="charts-container">
                    <div className="result-card">
                        <h3 className="card-label">Reward Per Episode</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={rewardChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2b2f36" />
                                <XAxis dataKey="episode" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <RechartsTooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }} />
                                <Line dataKey="reward" stroke="#60a5fa" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="result-card">
                        <h3 className="card-label">Exploration vs Exploitation</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={exploreChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2b2f36" />
                                <XAxis dataKey="episode" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <RechartsTooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }} />
                                <Bar dataKey="exploration" stackId="a" fill="#34d399" />
                                <Bar dataKey="exploitation" stackId="a" fill="#67e8f9" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="simulator-page">
            <div className="controls-panel">
                <h2 className="controls-title">Simulator Controls</h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className={`mode-button ${mode === 'obstacle' ? 'active' : ''}`} onClick={() => setMode('obstacle')}>Obstacle</button>
                    <button className={`mode-button ${mode === 'start' ? 'active' : ''}`} onClick={() => setMode('start')}>Start</button>
                    <button className={`mode-button ${mode === 'goal' ? 'active' : ''}`} onClick={() => setMode('goal')}>Goal</button>
                </div>
                <button onClick={handleStartSimulation} disabled={isSimulating || isAnimating} className="sim-button start">
                    {isSimulating ? <Loader className="animate-spin" /> : <Play />}
                    <span>{isSimulating ? 'Training...' : (isAnimating ? 'Animating...' : 'Run Simulation')}</span>
                </button>
                <div className="speed-controls">
                    {[1, 1.5, 2].map(s => (
                        <button key={s} onClick={() => setSpeed(s)} className={`speed-button ${speed === s ? 'active' : ''}`}>{s}x</button>
                    ))}
                </div>
                <div className="parameter-slider">
                    <div className="label-container"><span className="label">Grid Size</span><span className="value">{gridSize}x{gridSize}</span></div>
                    <input type="range" min="4" max="15" value={gridSize} onChange={e => setGridSize(Number(e.target.value))} />
                </div>
                <div className="parameter-slider">
                    <div className="label-container"><span className="label">Episodes</span><span className="value">{episodes}</span></div>
                    <input type="range" min="50" max="5000" step="50" value={episodes} onChange={e => setEpisodes(Number(e.target.value))} />
                </div>
                <div className="parameter-slider">
                    <div className="label-container"><span className="label">Learning Rate (α)</span><span className="value">{learningRate}</span></div>
                    <input type="range" min="0.01" max="1" step="0.01" value={learningRate} onChange={e => setLearningRate(Number(e.target.value))} />
                </div>
                <div className="parameter-slider">
                    <div className="label-container"><span className="label">Discount Factor (γ)</span><span className="value">{discountFactor}</span></div>
                    <input type="range" min="0.1" max="0.99" step="0.01" value={discountFactor} onChange={e => setDiscountFactor(Number(e.target.value))} />
                </div>
                <div className="parameter-slider">
                    <div className="label-container"><span className="label">Exploration Rate (ε)</span><span className="value">{epsilon}</span></div>
                    <input type="range" min="0.1" max="1" step="0.1" value={epsilon} onChange={e => setEpsilon(Number(e.target.value))} />
                </div>
            </div>
            <div className="results-container">
                {error && <div className="error-message">{error}</div>}
                <div className="result-card wide-card">
                    <h3 className="result-title">Interactive Grid & Agent Visualization</h3>
                    <div className="grid-world" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
                        {Array.from({ length: gridSize * gridSize }).map((_, i) => {
                            const r = Math.floor(i / gridSize);
                            const c = i % gridSize;
                            const isObstacle = obstacles.some(o => o.r === r && o.c === c);
                            const isStart = r === startPos.r && c === startPos.c;
                            const isGoal = r === goalPos.r && c === goalPos.c;
                            const isAgent = agentPos.r === r && agentPos.c === c;
                            return (
                                <div key={i} className={`grid-cell interactive ${isObstacle ? 'obstacle' : ''}`} onClick={() => toggleCell(r, c)}>
                                    {isStart && <Play className="icon" style={{ color: '#a78bfa' }} />}
                                    {isGoal && <Target className="icon" style={{ color: '#22c55e' }} />}
                                    {isObstacle && <X className="icon" style={{ color: '#ef4444' }} />}
                                    {isAgent && <div className="agent"></div>}
                                </div>
                            );
                        })}
                    </div>
                    {qTable.length > 0 && 
                        <div className="status-bar">
                            <div className="status-item"><div className="status-label">Current Reward</div><div className="status-value">{rewardForPos(agentPos.r, agentPos.c) ?? 'N/A'}</div></div>
                            <div className="status-item"><div className="status-label">Path Length</div><div className="status-value">{agentHistory?.length || 0}</div></div>
                            <div className="status-item"><div className="status-label">Obstacles</div><div className="status-value">{obstacles.length}</div></div>
                        </div>
                    }
                </div>
                {qTable.length > 0 && (
                    <button onClick={() => setShowViz(true)} className="sim-button start" style={{maxWidth: '300px'}}>
                        <BarChart2 /> Show Detailed Visualizations
                    </button>
                )}
            </div>
        </div>
    );
};

const QuizPage = () => {
    const [quizQuestions, setQuizQuestions] = useState([]);
    const [difficultyLabel, setDifficultyLabel] = useState('Easy');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchQuiz = async (prevScore = 0) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`http://localhost:4000/quiz?score=${prevScore}`);
            if (!res.ok) throw new Error('Network error');
            const data = await res.json();
            let label = 'Easy';
            if (prevScore >= 9) label = 'Hard';
            else if (prevScore >= 6) label = 'Medium';
            setDifficultyLabel(label);
            setQuizQuestions(data);
            setUserAnswers(Array(data.length).fill(null));
            setCurrentQuestion(0);
            setSelectedOption(null);
            setShowResult(false);
        } catch (e) {
            setError('Failed to fetch quiz questions. Ensure Node server is running on port 4000.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuiz(0);
    }, []);

    if (loading) return <div className="loading-spinner"><Loader className="animate-spin" size={48} /></div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!quizQuestions.length) return <div>No questions available.</div>;

    const handleAnswer = (option) => {
        if (selectedOption) return;
        setSelectedOption(option);
        const arr = [...userAnswers];
        arr[currentQuestion] = option;
        setUserAnswers(arr);
    };

    const handleNext = () => {
        if (currentQuestion < quizQuestions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
        } else {
            setShowResult(true);
        }
    };

    const retrySame = () => {
        setUserAnswers(Array(quizQuestions.length).fill(null));
        setCurrentQuestion(0);
        setSelectedOption(null);
        setShowResult(false);
    };

    const proceedNextDifficulty = () => {
        const score = userAnswers.filter((a, i) => a === quizQuestions[i].answer).length;
        if (score >= 7) {
            fetchQuiz(score);
        } else {
            alert('You must score at least 7 / 10 to unlock the next difficulty. Retry to improve your score.');
        }
    };

    if (showResult) {
        const score = userAnswers.filter((a, i) => a === quizQuestions[i].answer).length;
        const getFeedback = () => {
            if (score >= 9) return { text: 'Excellent — you mastered this level!', icon: <Trophy size={64} style={{ color: '#facc15' }} /> };
            if (score >= 6) return { text: 'Good — keep practicing!', icon: <Star size={64} style={{ color: '#4ade80' }} /> };
            return { text: 'Needs improvement — review the Learn section and retry.', icon: <X size={64} style={{ color: '#f87171' }} /> };
        };
        const fb = getFeedback();
        return (
            <div className="quiz-page">
                <div className="quiz-card quiz-results-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', justifyContent: 'center' }}>
                        <div className={`difficulty-badge ${difficultyLabel.toLowerCase()}`}>{difficultyLabel}</div>
                    </div>
                    <h2>Quiz Completed</h2>
                    {fb.icon}
                    <p className="score">{score} / {quizQuestions.length}</p>
                    <p className="feedback">{fb.text}</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
                        <button onClick={retrySame} className="restart-button">Retry Same Level</button>
                        <button onClick={proceedNextDifficulty} className="restart-button" style={{ backgroundColor: '#22c55e' }}>Get Next Level</button>
                    </div>
                </div>
            </div>
        );
    }

    const q = quizQuestions[currentQuestion];
    return (
        <div className="quiz-page">
            <div className="quiz-card">
                <div className="quiz-question-header">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <p>Question {currentQuestion + 1} of {quizQuestions.length}</p>
                        <div className={`difficulty-badge ${difficultyLabel.toLowerCase()}`}>{difficultyLabel}</div>
                    </div>
                    <h2 dangerouslySetInnerHTML={{ __html: q.question }} />
                </div>
                <div className="quiz-options centered-options">
                    {q.options.map(opt => {
                        const isSel = selectedOption === opt;
                        let cls = 'quiz-option-button';
                        if (selectedOption) {
                            if (opt === q.answer) cls += ' correct';
                            else if (isSel) cls += ' incorrect';
                        }
                        return (
                            <button key={opt} onClick={() => handleAnswer(opt)} disabled={!!selectedOption} className={cls} dangerouslySetInnerHTML={{ __html: opt }} />
                        );
                    })}
                </div>
                <div className="quiz-navigation">
                    <button className="quiz-nav-button" disabled>
                        <ChevronLeft /> Previous
                    </button>
                    <button onClick={handleNext} disabled={!selectedOption} className="quiz-nav-button quiz-next-button">
                        <span>{currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next'}</span> <ChevronRight />
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Main App Component ---
export default function App() {
    const [page, setPage] = useState('home');

    const NavButton = ({ pageName, children, icon: Icon }) => (
        <button onClick={() => setPage(pageName.toLowerCase())} className={`nav-button ${page === pageName.toLowerCase() ? 'active' : ''}`}>
            <Icon size={20} />
            {children}
        </button>
    );

    const renderPage = () => {
        if (page === 'simulator') return <SimulatorPage />;
        if (page === 'quiz') return <QuizPage />;
        return <HomePage />;
    };

    return (
        <div className="app-container">
            <div className="background-gradient"></div>
            <header className="header">
                <nav className="nav">
                    <div className="logo-container">
                        <BrainCircuit size={32} style={{ color: '#67e8f9' }} />
                        <h1 className="logo-text">Q-Learning Simulator</h1>
                    </div>
                    <div className="nav-buttons">
                        <NavButton pageName="Home" icon={BookOpen}>Learn</NavButton>
                        <NavButton pageName="Simulator" icon={BrainCircuit}>Simulator</NavButton>
                        <NavButton pageName="Quiz" icon={Trophy}>Quiz</NavButton>
                    </div>
                </nav>
            </header>
            <main className="main-content">
                <AnimatePresence mode="wait">
                    <motion.div key={page} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }}>
                        {renderPage()}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}