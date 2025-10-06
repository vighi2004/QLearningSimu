const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 4000;

const QUESTION_BANK = {
  Easy: [
    {"question":"What is the primary goal of Q-Learning?","options":["To find the shortest path in a graph","To learn a policy for an agent","To classify data","To model the environment"],"answer":"To learn a policy for an agent"},
    {"question":"What does the 'Q' in Q-Learning stand for?","options":["Quality","Quantity","Query","Quantum"],"answer":"Quality"},
    {"question":"In epsilon-greedy, epsilon controls what?","options":["Learning rate","Exploration vs exploitation","Discount factor","Reward scale"],"answer":"Exploration vs exploitation"},
    {"question":"A reward signal helps the agent to:","options":["Pick the longest path","Change the environment","Learn which actions are desirable","Restart the episode"],"answer":"Learn which actions are desirable"},
    {"question":"Q-table stores values for which pairs?","options":["State-NextState","State-Action","Action-Reward","Episode-Step"],"answer":"State-Action"},
    {"question":"What is an episode in RL?","options":["A single step","A sequence ending in terminal state","The Q-table update","The reward function"],"answer":"A sequence ending in terminal state"},
    {"question":"Which of these is a typical exploration strategy?","options":["Greedy only","Epsilon-greedy","Always exploit","Never update Q-values"],"answer":"Epsilon-greedy"},
    {"question":"If alpha (learning rate) is 0, what happens?","options":["Agent learns instantly","Q-values never change","Agent explores only","Simulation crashes"],"answer":"Q-values never change"},
    {"question":"What does a discount factor close to 1 mean?","options":["Future rewards are important","Only immediate rewards matter","No rewards considered","Learning rate is high"],"answer":"Future rewards are important"},
    {"question":"Q-learning is classified as:","options":["On-policy","Off-policy","Unsupervised","Supervised"],"answer":"Off-policy"}
  ],
  Medium: [
    {"question":"In the Bellman equation, what is 'γ'?","options":["Learning Rate","Exploration Rate","Discount Factor","Initial Q"],"answer":"Discount Factor"},
    {"question":"What does the TD update use?","options":["Monte Carlo returns only","Bootstrapped estimate of future value","No future value","Environment model"],"answer":"Bootstrapped estimate of future value"},
    {"question":"Which is a limitation of a Q-table approach?","options":["Works for continuous states","Memory explosion for large state spaces","Always converges fast","No need for reward"],"answer":"Memory explosion for large state spaces"},
    {"question":"What is Double Q-Learning used for?","options":["Faster predictions","Reduce overestimation bias","Reduce computation","Increase epsilon"],"answer":"Reduce overestimation bias"},
    {"question":"Which parameter helps trade-off learning speed vs stability?","options":["Epsilon","Gamma","Alpha","Action set"],"answer":"Alpha"},
    {"question":"What is a 'greedy policy' with respect to Q-values?","options":["Random actions","Always choose max Q action","Always choose min Q action","Never update Q"],"answer":"Always choose max Q action"},
    {"question":"Which method helps when the state space is huge?","options":["Tabular Q","Function approximation (e.g. neural nets)","Ignore states","Increase episodes indefinitely"],"answer":"Function approximation (e.g. neural nets)"},
    {"question":"Exploration decay over episodes helps to:","options":["Keep exploring forever","Gradually exploit learned policy","Reset learning","Increase rewards"],"answer":"Gradually exploit learned policy"},
    {"question":"Off-policy means:","options":["Policy being learned is different from behaviour policy","Agent does not use Q-table","No policy exists","Policy equals environment"],"answer":"Policy being learned is different from behaviour policy"},
    {"question":"What is the greedy backup in a Q-update?","options":["Using average future Q","Using max future Q","Using min future Q","Using random future Q"],"answer":"Using max future Q"}
  ],
  Hard: [
    {"question":"Q-learning convergence requires:","options":["Infinite exploration and decaying learning rate","Fixed learning rate >0.5","No exploration","Negative rewards only"],"answer":"Infinite exploration and decaying learning rate"},
    {"question":"Why might Q-values be overestimated?","options":["Using max operator on noisy estimates","Because of epsilon","Alpha too small","No rewards"],"answer":"Using max operator on noisy estimates"},
    {"question":"Double Q-Learning uses:","options":["Two Q-tables to reduce bias","A single Q-table","No Q-table","An environment model"],"answer":"Two Q-tables to reduce bias"},
    {"question":"Function approximation in RL can cause:","options":["Instability and divergence","Perfect tabular learning","No need for reward","No need for exploration"],"answer":"Instability and divergence"},
    {"question":"When is off-policy learning beneficial?","options":["When learning from historical data","When data must be fresh only","When state space is tiny","When rewards are zero"],"answer":"When learning from historical data"},
    {"question":"Prioritized Experience Replay focuses on:","options":["Most recently seen transitions","Transitions with high TD-error","Random transitions","Only successful episodes"],"answer":"Transitions with high TD-error"},
    {"question":"Which trick stabilizes deep Q-learning?","options":["Target networks and replay buffer","Single Q-table","No replay buffer","No target network"],"answer":"Target networks and replay buffer"},
    {"question":"Why use reward shaping carefully?","options":["It can introduce unintended bias","It always improves learning","It removes exploration","It reduces gamma"],"answer":"It can introduce unintended bias"},
    {"question":"How is Expected SARSA different from Q-learning?","options":["It uses expected value under the policy rather than max","It ignores rewards","It is unsupervised","It is offline-only"],"answer":"It uses expected value under the policy rather than max"},
    {"question":"Which is a remedy for unstable function approximation?","options":["Gradient clipping and smaller learning rate","Large alpha","Large epsilon","No experience replay"],"answer":"Gradient clipping and smaller learning rate"}
  ]
};

function pickRandom(arr, n) {
  const copy = [...arr];
  const out = [];
  while (out.length < n && copy.length) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

app.get('/quiz', async (req, res) => {
  try {
    const scoreRaw = req.query.score;
    const score = scoreRaw ? parseInt(scoreRaw, 10) : 0;
    
    let difficulty = 'Easy';
    if (score >= 9) difficulty = 'Hard';
    else if (score >= 6) difficulty = 'Medium';

    let questions = pickRandom(QUESTION_BANK[difficulty] || [], 10);
    
    res.json(questions.slice(0, 10));
  } catch (err) {
    console.error('Quiz API error:', err);
    res.status(500).json({ error: 'Failed to provide quiz questions.' });
  }
});

app.listen(PORT, () => console.log(`Quiz API server running on http://localhost:${PORT}`));