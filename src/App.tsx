import React, { useState, useMemo } from 'react';

// --- 스타일 컴포넌트 (CSS-in-JS) ---
const GameStyles = () => (
  <style>{`
    /* --- Global Styles & Body --- */
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
        'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
        sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      background-color: #f1f5f9;
      color: #334155;
      font-size: 20px; /* Base font size increased */
    }

    .main-container {
      min-height: 100vh;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      position: relative;
      overflow: hidden;
      box-sizing: border-box;
    }

    /* --- Buttons --- */
    .btn {
      padding: 0.9rem 1.8rem;
      border: none;
      border-radius: 0.5rem;
      font-weight: 700;
      cursor: pointer;
      transition: background-color 0.2s;
      background-color: #e2e8f0;
      color: #334155;
      box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
      font-size: 1.2rem;
    }
    .btn:hover {
      background-color: #cbd5e1;
    }

    .btn-primary {
      background-color: #4f46e5;
      color: white;
    }
    .btn-primary:hover {
      background-color: #4338ca;
    }

    .btn-correct {
      background-color: #22c55e;
      color: white;
    }
    .btn-correct:hover {
      background-color: #16a34a;
    }

    .reset-button {
      position: absolute;
      top: 1rem;
      right: 1rem;
      padding: 0.6rem 1.2rem;
      background-color: #ef4444;
      color: white;
      font-weight: 600;
      border-radius: 0.5rem;
      border: none;
      cursor: pointer;
      box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
      transition: background-color 0.2s;
      z-index: 10;
    }
    .reset-button:hover {
      background-color: #dc2626;
    }

    /* --- Layout & Content --- */
    .game-content {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: padding-left 0.5s ease-in-out;
    }
    .game-content.shifted {
      padding-left: 320px; /* Scoreboard width + padding */
    }

    .content-container {
      text-align: center;
      width: 100%;
      max-width: 896px;
    }

    .content-container h1 {
        font-size: 4.5rem;
        font-weight: 700;
        margin-bottom: 1rem;
        color: #1e293b;
    }

    .content-container p {
        font-size: 1.5rem;
        color: #475569;
        margin-bottom: 2rem;
    }

    /* --- Cards & Containers --- */
    .card {
      width: 100%;
      max-width: 768px;
      background-color: white;
      padding: 2.5rem;
      border-radius: 0.75rem;
      box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
      text-align: center;
    }
    .rules-list {
      text-align: left;
      list-style-position: inside;
      list-style-type: decimal;
      font-size: 1.4rem;
      line-height: 2.2;
      color: #334155;
    }
    .card-title {
      font-size: 2.8rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      color: #1e293b;
    }
    .card-subtitle {
      font-size: 2.2rem;
      font-weight: 700;
      color: #475569;
      margin-bottom: 1rem;
    }

    /* --- Question Screen --- */
    .question-number {
      font-size: 2rem;
      font-weight: 700;
      color: #6366f1;
      margin-bottom: 1rem;
    }
    .question-image-container {
      margin: 0 auto 1rem auto;
      height: 240px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .question-image-container:empty {
      height: 0;
      margin: 0;
    }
    
    .question-text {
      font-size: 2.8rem;
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 2.5rem;
      min-height: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .button-group {
      display: flex;
      gap: 1.2rem;
      justify-content: center;
    }
    .answer-box {
      margin-top: 2rem;
      padding: 1.2rem;
      background-color: #fefce8;
      border-left: 4px solid #facc15;
      border-radius: 0.25rem;
    }
    .answer-box p {
      font-size: 2rem;
      font-weight: 700;
      color: #854d0e;
      margin: 0;
    }

    /* --- Card Selection Screen --- */
    .card-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.2rem;
    }
    .card-button {
      aspect-ratio: 3 / 2;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.5rem;
      font-weight: 700;
      border-radius: 0.75rem;
      transition: all 0.3s;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      border: none;
    }
    .card-button.available {
      background-color: #6366f1;
      color: white;
      cursor: pointer;
    }
    .card-button.available:hover {
      background-color: #4f46e5;
      transform: scale(1.05);
    }
    .card-button.unavailable {
      background-color: #e2e8f0;
      color: #64748b;
      cursor: not-allowed;
      opacity: 0.5;
    }

    /* --- Card Ability Screen --- */
    .card-ability {
      animation: fadeIn 0.5s ease-in-out;
      max-width: 680px;
      margin-left: auto;
      margin-right: auto;
      min-height: 420px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .ability-name {
      font-size: 9rem;
      font-weight: 800;
      color: #4f46e5;
      margin-bottom: 1rem;
      line-height: 1;
    }
    .ability-description {
      font-size: 1.8rem;
      color: #334155;
      margin-bottom: 2.5rem;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }

    /* --- Scoreboard --- */
    .scoreboard {
      position: absolute;
      top: 50%;
      left: 1rem;
      transform: translateY(-50%);
      background-color: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(4px);
      padding: 1.2rem;
      border-radius: 0.75rem;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      width: 280px;
      border: 1px solid #e2e8f0;
    }
    .scoreboard-title {
      font-size: 2rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 1rem;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 0.5rem;
      color: #334155;
    }
    .scoreboard-teams {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .team-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      align-items: center;
      gap: 0.6rem;
    }
    .team-name {
      font-weight: 600;
      font-size: 1.4rem;
      grid-column: span 1 / span 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .score-controls {
      grid-column: span 2 / span 2;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.35rem;
    }
    .score-button {
      width: 2.2rem;
      height: 2.2rem;
      color: white;
      font-size: 1.35rem;
      font-weight: 700;
      border-radius: 0.375rem;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }
    .score-button.minus {
      background-color: #f87171;
    }
    .score-button.minus:hover {
      background-color: #ef4444;
    }
    .score-button.plus {
      background-color: #60a5fa;
    }
    .score-button.plus:hover {
      background-color: #3b82f6;
    }
    .score-display {
      font-size: 2rem;
      font-weight: 700;
      width: 4rem;
      text-align: center;
      color: #1e293b;
    }
  `}</style>
);


// --- 타입 정의 (Type Definitions) ---
type GameState = 'start' | 'rules' | 'question' | 'cardSelection' | 'cardAbility' | 'end';

interface Question {
  id: number;
  question: string;
  answer: string;
  svgImage?: React.ReactNode; // SVG 이미지 컴포넌트용
}

interface Card {
  id: number;
  ability: string;
  description: string;
}

interface Team {
  name: string;
  score: number;
}

// --- 이미지 컴포넌트 ---
const CircleRadius = () => (
    <svg viewBox="0 0 150 150" height="200" className="question-image">
      <circle cx="75" cy="75" r="60" stroke="#334155" strokeWidth="2" fill="#e0e7ff" />
      <line x1="75" y1="75" x2="135" y2="75" stroke="#ef4444" strokeWidth="2" strokeDasharray="4" />
      <circle cx="75" cy="75" r="3" fill="#334155" />
      <text x="95" y="70" fontSize="16" fill="#1e293b" fontWeight="bold">6cm</text>
    </svg>
);
  
const CircleDiameter = () => (
    <svg viewBox="0 0 150 150" height="200" className="question-image">
      <circle cx="75" cy="75" r="60" stroke="#334155" strokeWidth="2" fill="#e0e7ff" />
      <line x1="15" y1="75" x2="135" y2="75" stroke="#ef4444" strokeWidth="2" strokeDasharray="4"/>
      <circle cx="75" cy="75" r="3" fill="#334155" />
      <text x="65" y="70" fontSize="16" fill="#1e293b" fontWeight="bold">54cm</text>
    </svg>
);


// --- 상수 데이터 (Constant Data) ---
const QUESTIONS: Question[] = [
    { id: 1, question: '한 원에서 지름은 반지름 길이의 절반이다.', answer: 'X' },
    { id: 2, question: '원의 중심과 원 위의 한 점을 이은 선분을 무엇이라고 하나요?', answer: '반지름' },
    { id: 3, question: '반지름이 8cm인 원의 지름은 몇 cm인가요?', answer: '16cm' },
    { id: 4, question: '한 원에서 지름은 반지름 길이의 몇 배인가요?', answer: '2배' },
    { id: 5, question: '지름은 원을 똑같이 둘로 나눈다.', answer: 'O' },
    { id: 6, question: '원 안에서 그을 수 있는 가장 긴 선분은 무엇인가요?', answer: '지름' },
    { id: 7, question: '한 원 안에는 반지름을 딱 두 개만 그을 수 있다.', answer: 'X' },
    { id: 8, question: '원의 중심을 지나도록 원 위의 두 점을 이은 선분은 무엇인가요?', answer: '지름' },
    { id: 9, question: '이 원의 지름은 몇 cm인가요?', answer: '12cm', svgImage: <CircleRadius /> },
    { id: 10, question: '반지름은 원 위의 두 점을 이은 선분이다.', answer: 'X' },
    { id: 11, question: '지름이 32cm인 원의 반지름은 몇 cm인가요?', answer: '16cm' },
    { id: 12, question: '이 원의 반지름은 몇 cm인가요?', answer: '27cm', svgImage: <CircleDiameter /> },
];

const CARDS: Card[] = [
    { id: 1, ability: '+50점', description: '점수가 50점 추가됩니다!' },
    { id: 2, ability: '꽝', description: '아무 일도 일어나지 않습니다...' },
    { id: 3, ability: '점수 바꾸기', description: '상대방과 점수를 바꿉니다!' },
    { id: 4, ability: '점수 뺏기 (20점)', description: '상대방의 점수 20점을 뺏어옵니다!' },
    { id: 5, ability: '+30점', description: '점수가 30점 추가됩니다!' },
    { id: 6, ability: '점수 주기 (10점)', description: '상대방에게 10점을 줍니다.' },
    { id: 7, ability: '-20점', description: '점수가 20점 감점됩니다.' },
    { id: 8, ability: '+30점', description: '점수가 30점 추가됩니다!' },
    { id: 9, ability: '점수 뺏기 (20점)', description: '상대방의 점수 20점을 뺏어옵니다!' },
    { id: 10, ability: '-10점', description: '점수가 10점 감점됩니다.' },
    { id: 11, ability: '꽝', description: '아무 일도 일어나지 않습니다...' },
    { id: 12, ability: '점수 바꾸기', description: '상대방과 점수를 바꿉니다!' },
];

const INITIAL_TEAMS: Team[] = [
  { name: '최강자', score: 0 },
  { name: '밤하늘', score: 0 },
  { name: '신비', score: 0 },
  { name: '1004', score: 0 },
  { name: '3-1', score: 0 },
];

const App: React.FC = () => {
    // --- 상태 관리 (State Management) ---
    const [gameState, setGameState] = useState<GameState>('start');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [availableCardIds, setAvailableCardIds] = useState<number[]>(() => Array.from({ length: 12 }, (_, i) => i + 1));
    const [lastSelectedCard, setLastSelectedCard] = useState<Card | null>(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);

    const currentQuestion = useMemo(() => QUESTIONS[currentQuestionIndex], [currentQuestionIndex]);

    // --- 이벤트 핸들러 (Event Handlers) ---
    const handleScoreChange = (index: number, delta: number) => {
      setTeams(currentTeams =>
        currentTeams.map((team, i) =>
          i === index
            ? { ...team, score: team.score + delta }
            : team
        )
      );
    };

    const handleReset = () => {
        setGameState('start');
        setCurrentQuestionIndex(0);
        setAvailableCardIds(Array.from({ length: 12 }, (_, i) => i + 1));
        setLastSelectedCard(null);
        setShowAnswer(false);
        setTeams(INITIAL_TEAMS);
    };

    const handleCardSelect = (cardId: number) => {
        const selectedCard = CARDS.find(c => c.id === cardId);
        if (!selectedCard) return;

        setLastSelectedCard(selectedCard);
        setAvailableCardIds(ids => ids.filter(id => id !== cardId));
        setGameState('cardAbility');
    };

    const goToNextQuestion = () => {
        setShowAnswer(false);
        if (currentQuestionIndex < QUESTIONS.length - 1) {
            setCurrentQuestionIndex(i => i + 1);
            setGameState('question');
        } else {
            setGameState('end');
        }
    };

    const handleStart = () => setGameState('rules');
    const handleRulesConfirm = () => setGameState('question');
    const handleGoToCardSelection = () => {
        setShowAnswer(false);
        setGameState('cardSelection');
    };
    
    // --- 렌더링 함수 (Render Functions) ---
    const Scoreboard = () => (
      <aside className="scoreboard">
        <h2 className="scoreboard-title">점수판</h2>
        <div className="scoreboard-teams">
          {teams.map((team, index) => (
            <div key={team.name} className="team-row">
              <span className="team-name" title={team.name}>{team.name}</span>
              <div className="score-controls">
                <button onClick={() => handleScoreChange(index, -10)} className="score-button minus">-</button>
                <span className="score-display">{team.score}</span>
                <button onClick={() => handleScoreChange(index, 10)} className="score-button plus">+</button>
              </div>
            </div>
          ))}
        </div>
      </aside>
    );

    const renderContent = () => {
        switch (gameState) {
            case 'start':
                return (
                    <div className="content-container">
                        <h1>도전! 원의 성질 퀴즈</h1>
                        <p>PPT 내용을 바탕으로 만든 웹 퀴즈 게임입니다.</p>
                        <button onClick={handleStart} className="btn btn-primary">
                            게임 시작
                        </button>
                    </div>
                );
            case 'rules':
                return (
                    <div className="card">
                        <h2 className="card-title">게임 규칙</h2>
                        <ul className="rules-list">
                            <li>선생님이 낸 문제의 답을 맞힙니다.</li>
                            <li>정답을 맞히면 카드 뽑기 기회가 주어집니다.</li>
                            <li>카드를 뽑으면 다양한 능력이 나타납니다.</li>
                            <li>한 번 뽑은 카드는 다시 나오지 않습니다.</li>
                        </ul>
                         <div style={{textAlign: 'center', marginTop: '32px'}}>
                            <button onClick={handleRulesConfirm} className="btn btn-primary">
                                확인
                            </button>
                        </div>
                    </div>
                );
            case 'question':
                return (
                    <div className="card">
                        <p className="question-number">문제 {currentQuestion.id}</p>
                        <div className="question-image-container">
                           {currentQuestion.svgImage}
                        </div>
                        <p className="question-text">{currentQuestion.question}</p>
                        <div className="button-group">
                            <button onClick={() => setShowAnswer(!showAnswer)} className="btn">
                                {showAnswer ? '정답 숨기기' : '정답 보기'}
                            </button>
                            <button onClick={handleGoToCardSelection} className="btn btn-correct">
                                정답! 카드 뽑기
                            </button>
                        </div>
                        {showAnswer && (
                            <div className="answer-box">
                                <p>정답: {currentQuestion.answer}</p>
                            </div>
                        )}
                    </div>
                );
            case 'cardSelection':
                return (
                    <div className="content-container">
                        <h2 className="card-title">카드를 선택하세요!</h2>
                        <div className="card-grid">
                            {Array.from({ length: 12 }, (_, i) => i + 1).map(id => {
                                const isAvailable = availableCardIds.includes(id);
                                return (
                                    <button 
                                        key={id} 
                                        disabled={!isAvailable} 
                                        onClick={() => handleCardSelect(id)}
                                        className={`card-button ${isAvailable ? 'available' : 'unavailable'}`}
                                    >
                                        {isAvailable ? id : 'X'}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            case 'cardAbility':
                 return (
                    <div className="content-container">
                        <div className="card card-ability">
                            <h2 className="card-subtitle">선택한 카드 능력!</h2>
                            <p className="ability-name">{lastSelectedCard?.ability}</p>
                            <p className="ability-description">{lastSelectedCard?.description}</p>
                            <button onClick={goToNextQuestion} className="btn btn-primary">
                                다음 문제로
                            </button>
                        </div>
                    </div>
                );
            case 'end':
                return (
                    <div className="content-container">
                        <h1>게임 종료!</h1>
                        <button onClick={handleReset} className="btn btn-primary">
                            다시하기
                        </button>
                    </div>
                );
        }
    };

    return (
        <>
            <GameStyles />
            <main className="main-container">
                <button onClick={handleReset} className="reset-button">
                    게임 초기화
                </button>

                {gameState !== 'start' && <Scoreboard />}
                
                <div className={`game-content ${gameState !== 'start' ? 'shifted' : ''}`}>
                    {renderContent()}
                </div>
            </main>
        </>
    );
};

export default App;

