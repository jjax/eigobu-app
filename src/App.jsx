import { useState, useEffect, useCallback, useRef } from "react";

const LEVELS = {
  beginner: { label: "初級", emoji: "☆", color: "#FF69B4", time: 180 },
  intermediate: { label: "中級", emoji: "★", color: "#FFD700", time: 240 },
  advanced: { label: "上級", emoji: "♛", color: "#FF4500", time: 300 },
};

const CATEGORIES = [
  { id: "business", label: "ﾋﾞｼﾞﾈｽ", emoji: "💼" },
  { id: "smalltalk", label: "雑談", emoji: "☕" },
  { id: "opinions", label: "意見", emoji: "💬" },
  { id: "culture", label: "文化", emoji: "🌏" },
  { id: "career", label: "ｷｬﾘｱ", emoji: "🚀" },
  { id: "random", label: "ｼｬｯﾌﾙ", emoji: "🎲" },
];

const TOPICS = {
  business: {
    beginner: [
      { topic: "Describe your typical workday.", phrases: ["I usually start by…", "My main task is…", "I work with…", "After that, I…"], followUp: "What part of your day do you enjoy the most?" },
      { topic: "What does your company do?", phrases: ["We provide…", "Our main product is…", "We serve customers in…", "The company was founded in…"], followUp: "How would you explain it to a 10-year-old?" },
      { topic: "Talk about a recent meeting you had.", phrases: ["We discussed…", "The main point was…", "I suggested that…", "We decided to…"], followUp: "Was it productive? Why or why not?" },
      { topic: "What tools or apps do you use at work?", phrases: ["I mainly use…", "It helps me to…", "I can't work without…", "Recently I started using…"], followUp: "Is there a tool you wish existed?" },
    ],
    intermediate: [
      { topic: "How do you handle disagreements with colleagues?", phrases: ["I try to understand their perspective by…", "One approach that works is…", "I think the key is to…", "In my experience…"], followUp: "Can you share a specific example?" },
      { topic: "What makes a great leader in your industry?", phrases: ["From what I've seen…", "A strong leader should…", "The most effective managers I've worked with…", "It's crucial to…"], followUp: "Who is someone you look up to professionally?" },
      { topic: "Describe a project you're proud of.", phrases: ["The challenge was…", "My role involved…", "What made it successful was…", "Looking back, I learned…"], followUp: "What would you do differently if you could start over?" },
      { topic: "How has remote work changed your company culture?", phrases: ["One major shift has been…", "We've had to adapt by…", "The biggest challenge is…", "On the positive side…"], followUp: "Do you prefer remote, in-office, or hybrid?" },
    ],
    advanced: [
      { topic: "How should companies balance profit and social responsibility?", phrases: ["There's a growing expectation that…", "While profitability is essential…", "Stakeholders increasingly demand…", "A sustainable approach would be…"], followUp: "Can you name a company doing this well?" },
      { topic: "Is your industry being disrupted by AI? How should professionals respond?", phrases: ["The impact so far has been…", "What concerns me is…", "I believe the opportunity lies in…", "Professionals need to pivot toward…"], followUp: "What skills will be most valuable in 5 years?" },
      { topic: "Debate: Should companies require employees to return to the office full-time?", phrases: ["The argument for returning is…", "However, data suggests…", "A nuanced position would be…", "It ultimately depends on…"], followUp: "What policy would you implement if you were CEO?" },
      { topic: "How do you navigate cross-cultural communication challenges in business?", phrases: ["In my experience with international teams…", "A common misunderstanding is…", "One strategy I've found effective is…", "Cultural intelligence requires…"], followUp: "Share a specific cross-cultural moment that surprised you." },
    ],
  },
  smalltalk: {
    beginner: [
      { topic: "What did you do last weekend?", phrases: ["I went to…", "I spent time…", "It was really…", "I enjoyed…"], followUp: "What are your plans for this weekend?" },
      { topic: "What's your favorite food?", phrases: ["I really like…", "My go-to meal is…", "I love it because…", "Have you tried…?"], followUp: "Can you cook it yourself?" },
      { topic: "How do you spend your free time?", phrases: ["In my free time, I…", "I'm into…", "Lately I've been…", "I find it relaxing to…"], followUp: "Is there a new hobby you want to try?" },
      { topic: "What kind of music do you listen to?", phrases: ["I'm a fan of…", "I usually listen to…", "My favorite artist is…", "Music helps me…"], followUp: "What song always puts you in a good mood?" },
    ],
    intermediate: [
      { topic: "What's the best trip you've ever taken?", phrases: ["The highlight was…", "What made it special was…", "I'd recommend it because…", "One unforgettable moment was…"], followUp: "Where do you want to go next?" },
      { topic: "Are you a morning person or a night owl?", phrases: ["I tend to be more productive when…", "My ideal schedule would be…", "It affects my work because…", "I've tried to change by…"], followUp: "What does your morning routine look like?" },
      { topic: "What's the most interesting thing you've read or watched recently?", phrases: ["I came across…", "What struck me was…", "It changed my perspective on…", "I'd recommend it to anyone who…"], followUp: "Why did it resonate with you?" },
      { topic: "If you could live in any city for a year, where would you choose?", phrases: ["I've always been drawn to…", "The appeal for me is…", "I think living there would…", "The only downside might be…"], followUp: "What would you do on your first day there?" },
    ],
    advanced: [
      { topic: "How has social media changed the way we form relationships?", phrases: ["There's been a fundamental shift in…", "Research suggests that…", "On one hand… but on the other…", "The long-term implications might be…"], followUp: "Has it changed any of your own relationships?" },
      { topic: "What does 'work-life balance' really mean in today's world?", phrases: ["The traditional concept of…", "I'd argue that…", "It varies significantly across…", "A more realistic framework might be…"], followUp: "Is 'balance' even the right word?" },
      { topic: "Do you think people are becoming more isolated despite being more connected?", phrases: ["The paradox is that…", "Studies have shown…", "It depends largely on…", "What we're really lacking is…"], followUp: "What do you do to maintain genuine connections?" },
      { topic: "Is the concept of 'hustle culture' healthy or harmful?", phrases: ["Proponents argue that…", "Critics point out that…", "The cultural context matters because…", "A balanced perspective would be…"], followUp: "How does Japanese work culture compare?" },
    ],
  },
  opinions: {
    beginner: [
      { topic: "Do you prefer working alone or in a team?", phrases: ["I prefer… because…", "The good thing about… is…", "Sometimes I like to…", "It depends on…"], followUp: "Has this changed over time?" },
      { topic: "Is it important to learn other languages?", phrases: ["I think it's important because…", "Learning a language helps you…", "The hardest part is…", "In my opinion…"], followUp: "Besides English, what language would you learn?" },
      { topic: "What makes a good friend?", phrases: ["A good friend is someone who…", "I value… in friendships", "The most important thing is…", "For example…"], followUp: "How do you maintain long-term friendships?" },
      { topic: "Is it better to save money or spend it on experiences?", phrases: ["I believe that…", "The advantage of… is…", "On the other hand…", "For me personally…"], followUp: "What's the best thing you've spent money on?" },
    ],
    intermediate: [
      { topic: "Should companies monitor employees' productivity when working from home?", phrases: ["There's a tension between…", "From the employer's perspective…", "However, employees might feel…", "A better approach would be…"], followUp: "Where do you draw the line?" },
      { topic: "Is it ethical to use AI-generated content at work?", phrases: ["It raises questions about…", "The key consideration is…", "I think it's acceptable when…", "But we need to be careful about…"], followUp: "Do you use AI tools in your daily work?" },
      { topic: "Should there be a 4-day work week?",  phrases: ["Experiments have shown that…", "The main argument for it is…", "Skeptics would say…", "It might work best in…"], followUp: "How would your company handle the transition?" },
      { topic: "Is job-hopping a good career strategy?", phrases: ["Traditionally, loyalty was valued because…", "The new generation tends to…", "The benefit of staying is…", "It really depends on…"], followUp: "What's your own approach to career changes?" },
    ],
    advanced: [
      { topic: "Should governments regulate social media companies more strictly?", phrases: ["The case for regulation rests on…", "However, free speech advocates argue…", "International examples show…", "The challenge lies in…"], followUp: "What specific regulation would you propose?" },
      { topic: "Is meritocracy a myth?", phrases: ["The ideal of meritocracy suggests…", "Structural barriers include…", "Research indicates that…", "A more equitable system would…"], followUp: "How does this play out in Japan specifically?" },
      { topic: "Should universal basic income replace traditional welfare systems?", phrases: ["Proponents argue that…", "The economic implications include…", "Pilot programs have demonstrated…", "The philosophical question is whether…"], followUp: "Would it change how you think about work?" },
      { topic: "Are we morally obligated to reduce our carbon footprint, even at personal cost?", phrases: ["Individual responsibility versus systemic change…", "The data suggests that…", "Critics of individual action argue…", "A pragmatic approach might be…"], followUp: "What personal changes have you made, if any?" },
    ],
  },
  culture: {
    beginner: [
      { topic: "What's a Japanese custom you'd like to share with the world?", phrases: ["In Japan, we have…", "It's special because…", "People usually…", "I think it's nice because…"], followUp: "Is there a foreign custom you'd like Japan to adopt?" },
      { topic: "What's a popular holiday in your country?", phrases: ["We celebrate… in…", "People usually…", "The tradition is to…", "My favorite part is…"], followUp: "How do you personally celebrate?" },
      { topic: "Have you experienced culture shock?", phrases: ["I was surprised when…", "I didn't expect…", "It was different because…", "I learned that…"], followUp: "How did you adapt?" },
      { topic: "What Japanese food would you recommend to a foreign visitor?", phrases: ["You should try…", "It's made with…", "The best place to eat it is…", "People love it because…"], followUp: "Is there a dish that foreigners often misunderstand?" },
    ],
    intermediate: [
      { topic: "How do business manners differ between Japan and Western countries?", phrases: ["One key difference is…", "In Japan, it's expected to…", "Whereas in Western culture…", "This can lead to misunderstandings when…"], followUp: "Have you ever had a cross-cultural mishap?" },
      { topic: "Is globalization making cultures more similar?", phrases: ["There's evidence that…", "However, local traditions still…", "The tension between global and local…", "I think the key is to…"], followUp: "How has Japanese culture changed in your lifetime?" },
      { topic: "What can Japan learn from other countries?", phrases: ["Japan excels at…", "We could improve by adopting…", "Other countries admire Japan's…", "But there's room for growth in…"], followUp: "Which country's approach do you admire most?" },
      { topic: "How important is it to maintain traditions in a modern world?", phrases: ["Traditions serve the purpose of…", "The risk of losing them is…", "But some traditions should evolve because…", "The balance lies in…"], followUp: "Which tradition do you hope never disappears?" },
    ],
    advanced: [
      { topic: "Is 'polite' Japanese society a strength or a constraint?", phrases: ["The concept of 'tatemae' functions as…", "While social harmony provides…", "Critics argue it suppresses…", "A nuanced view would recognize…"], followUp: "How do you navigate this personally?" },
      { topic: "How should Japan address its aging population and declining birth rate?", phrases: ["The demographic challenge presents…", "Policy options include…", "Cultural factors play a role because…", "Looking at other countries' approaches…"], followUp: "What's the most controversial solution you'd support?" },
      { topic: "Does language shape how we think? Compare thinking in Japanese vs English.", phrases: ["The Sapir-Whorf hypothesis suggests…", "When I switch languages, I notice…", "Japanese structure encourages…", "This has practical implications for…"], followUp: "Do you feel like a different person when speaking English?" },
      { topic: "Should Japan accept more immigrants to solve labor shortages?", phrases: ["The economic argument centers on…", "Social integration challenges include…", "Countries like Canada have shown…", "Japan's unique situation requires…"], followUp: "What would successful integration look like?" },
    ],
  },
  career: {
    beginner: [
      { topic: "Why did you choose your current job?", phrases: ["I chose it because…", "I was interested in…", "The opportunity came when…", "I enjoy… about it"], followUp: "Is it what you expected?" },
      { topic: "What skills are important in your job?", phrases: ["You need to be good at…", "Communication is important because…", "I use… every day", "The most useful skill is…"], followUp: "Which skill took the longest to develop?" },
      { topic: "Where do you see yourself in 5 years?", phrases: ["I hope to…", "My goal is to…", "I want to improve my…", "I'm working toward…"], followUp: "What's one step you can take this month?" },
      { topic: "Tell me about your first job.", phrases: ["My first job was…", "I learned that…", "The best part was…", "It taught me…"], followUp: "What advice would you give to new graduates?" },
    ],
    intermediate: [
      { topic: "How do you stay motivated during difficult periods at work?", phrases: ["What keeps me going is…", "I've found that… helps", "When things get tough, I…", "My strategy is to…"], followUp: "What's the most challenging period you've overcome?" },
      { topic: "What's the most valuable career advice you've received?", phrases: ["Someone once told me…", "It changed my approach because…", "I've applied it by…", "I'd add to that advice…"], followUp: "Would you give the same advice to someone starting out today?" },
      { topic: "How do you develop your professional network?", phrases: ["I try to… regularly", "The most effective way I've found is…", "Networking in Japan tends to…", "Online networking has changed things by…"], followUp: "Has your network ever led to an unexpected opportunity?" },
      { topic: "Should you follow your passion or be practical when choosing a career?", phrases: ["The ideal scenario is…", "Reality often requires…", "I think the balance is…", "Japanese society tends to value…"], followUp: "If money were no object, what would you do?" },
    ],
    advanced: [
      { topic: "How will automation change the job market in the next decade?", phrases: ["Industries most at risk include…", "New opportunities will emerge in…", "The education system needs to…", "The social safety net should…"], followUp: "How are you personally preparing for these changes?" },
      { topic: "Is the concept of 'lifetime employment' in Japan dead? Should it be?", phrases: ["Historically, the system provided…", "Economic pressures have led to…", "Younger generations increasingly…", "The transition requires…"], followUp: "What should replace it?" },
      { topic: "Debate: Is an MBA worth the investment in today's economy?", phrases: ["The traditional value proposition was…", "However, alternative paths now include…", "The ROI depends heavily on…", "For Japanese professionals specifically…"], followUp: "What would you invest in instead for career growth?" },
      { topic: "How should companies rethink 'career development' for the modern workforce?", phrases: ["The linear career path is giving way to…", "Companies that retain talent tend to…", "Employee expectations have shifted toward…", "A forward-thinking approach would…"], followUp: "What would your ideal career development program look like?" },
    ],
  },
};

function getRandomTopic(category, level) {
  let pool;
  if (category === "random") {
    const allCats = Object.keys(TOPICS);
    pool = TOPICS[allCats[Math.floor(Math.random() * allCats.length)]][level];
  } else {
    pool = TOPICS[category][level];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

const GalaStars = () => (
  <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
    {[...Array(25)].map((_,i) => (
      <span key={i} style={{
        position:"absolute",
        left:`${Math.random()*100}%`,
        top:`${Math.random()*100}%`,
        fontSize:`${8+Math.random()*14}px`,
        color:["#FF69B4","#FFD700","#00FFFF","#FF4500","#ADFF2F","#FF1493","#7FFFD4"][i%7],
        animation:`galaSpin ${2+Math.random()*4}s linear infinite`,
        opacity: 0.4 + Math.random()*0.4,
      }}>
        {["✧","✦","☆","♪","♡","✿","◆","○","★","❤"][i%10]}
      </span>
    ))}
  </div>
);

const Marquee = ({ children, color = "#FFD700" }) => (
  <div style={{overflow:"hidden",whiteSpace:"nowrap",width:"100%",padding:"2px 0"}}>
    <div style={{display:"inline-block",animation:"marqueeScroll 12s linear infinite",color,fontSize:"11px",fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif"}}>
      {children}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{children}
    </div>
  </div>
);

const Divider = ({ char = "☆", color = "#FF69B4" }) => (
  <div style={{textAlign:"center",color,fontSize:"10px",letterSpacing:"4px",padding:"4px 0",fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif"}}>
    {(char+" ").repeat(18)}
  </div>
);

const GalaBox = ({ children, borderColor = "#FF69B4", title, titleColor = "#FFD700" }) => (
  <div style={{
    border:`2px solid ${borderColor}`,
    borderRadius:"0",
    padding:"0",
    margin:"6px 0",
    background:"rgba(0,0,0,0.6)",
  }}>
    {title && (
      <div style={{
        background: borderColor,
        color:"#000",
        textAlign:"center",
        padding:"3px 8px",
        fontSize:"12px",
        fontWeight:"bold",
        fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif",
      }}>
        {title}
      </div>
    )}
    <div style={{padding:"8px"}}>{children}</div>
  </div>
);

function AccessCounter({ count }) {
  const digits = String(count).padStart(6,"0");
  return (
    <div style={{display:"flex",justifyContent:"center",gap:"1px",margin:"4px 0"}}>
      {digits.split("").map((d,i)=>(
        <span key={i} style={{
          background:"#111",
          color:"#0F0",
          border:"1px solid #333",
          fontFamily:"'Courier New',monospace",
          fontSize:"14px",
          fontWeight:"bold",
          padding:"2px 5px",
          minWidth:"18px",
          textAlign:"center",
          display:"inline-block",
        }}>{d}</span>
      ))}
    </div>
  );
}

function TimerDisplay({ timeLeft, totalTime, isRunning, color, shareMode }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const pct = totalTime > 0 ? Math.round((timeLeft / totalTime) * 100) : 100;
  const barWidth = totalTime > 0 ? (timeLeft / totalTime) * 100 : 100;
  const urgent = timeLeft <= 30 && timeLeft > 0;
  const blinkStyle = timeLeft <= 10 && timeLeft > 0 && isRunning ? { animation: "galaBlink 0.5s step-end infinite" } : {};

  return (
    <div style={{textAlign:"center"}}>
      <div style={{
        fontSize: shareMode ? "72px" : "36px",
        fontFamily:"'Courier New',monospace",
        fontWeight:"bold",
        color: urgent ? "#FF0000" : color,
        textShadow: urgent ? "0 0 10px #FF0000" : `0 0 8px ${color}`,
        letterSpacing: shareMode ? "8px" : "4px",
        ...blinkStyle,
      }}>
        {minutes}:{seconds.toString().padStart(2,"0")}
      </div>
      <div style={{margin:"6px auto",width:"80%",height: shareMode ? "20px" : "10px",border:"1px solid #555",background:"#111"}}>
        <div style={{
          width:`${barWidth}%`,
          height:"100%",
          background: urgent
            ? "repeating-linear-gradient(90deg,#FF0000,#FF0000 4px,#AA0000 4px,#AA0000 8px)"
            : `linear-gradient(90deg,${color},#FFD700)`,
          transition:"width 1s linear",
        }} />
      </div>
      <div style={{fontSize: shareMode ? "18px" : "10px",color:"#999",fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif"}}>
        ﾉｺﾘ {pct}% {urgent && "⚠️ﾓｳｽｸﾞ終了!!"}
      </div>
    </div>
  );
}

function GalaButton({ onClick, children, color = "#FF69B4", big = false }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        background: hover ? color : "transparent",
        color: hover ? "#000" : color,
        border: `2px solid ${color}`,
        borderRadius: "0",
        padding: big ? "10px 24px" : "6px 16px",
        fontSize: big ? "14px" : "12px",
        fontWeight: "bold",
        fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif",
        cursor: "pointer",
        transition: "all 0.15s",
        textShadow: hover ? "none" : `0 0 6px ${color}`,
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
      }}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [level, setLevel] = useState("intermediate");
  const [category, setCategory] = useState("random");
  const [currentTopic, setCurrentTopic] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [topicCount, setTopicCount] = useState(0);
  const [totalTopics, setTotalTopics] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [shareMode, setShareMode] = useState(false);
  const timerRef = useRef(null);
  const audioRef = useRef(null);

  const playBeep = useCallback(() => {
    try {
      if (!audioRef.current) audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 1200; gain.gain.value = 0.3;
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.stop(ctx.currentTime + 0.3);
    } catch(e){}
  },[]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { setIsRunning(false); playBeep(); return 0; }
          if (t === 31) playBeep();
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, playBeep]);

  const startSession = () => {
    const topic = getRandomTopic(category, level);
    setCurrentTopic(topic);
    setTimeLeft(LEVELS[level].time);
    setIsRunning(true);
    setTopicCount(1);
    setTotalTopics(t => t + 1);
    setScreen("session");
  };

  const nextTopic = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const topic = getRandomTopic(category, level);
      setCurrentTopic(topic);
      setTimeLeft(LEVELS[level].time);
      setIsRunning(true);
      setTopicCount(c => c + 1);
      setTotalTopics(t => t + 1);
      setIsFlipping(false);
    }, 300);
  };

  const toggleTimer = () => {
    if (timeLeft === 0) { setTimeLeft(LEVELS[level].time); setIsRunning(true); }
    else setIsRunning(r => !r);
  };

  const goHome = () => {
    setIsRunning(false); clearInterval(timerRef.current);
    setScreen("home"); setCurrentTopic(null); setTopicCount(0); setShareMode(false);
  };

  const baseStyle = {
    minHeight:"100vh",
    background:"linear-gradient(180deg,#000010 0%,#0A001A 30%,#1A0030 60%,#0A001A 100%)",
    color:"#FFF",
    fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif",
    fontSize:"12px",
    maxWidth:"480px",
    margin:"0 auto",
    padding:"0 8px",
    position:"relative",
    overflowX:"hidden",
  };

  if (screen === "home") {
    return (
      <div style={baseStyle}>
        <style>{`
          @keyframes marqueeScroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          @keyframes galaSpin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
          @keyframes galaBlink { 50%{opacity:0} }
          @keyframes galaRainbow { 0%{color:#FF0000} 16%{color:#FF8800} 33%{color:#FFFF00} 50%{color:#00FF00} 66%{color:#0088FF} 83%{color:#8800FF} 100%{color:#FF0000} }
        `}</style>
        <GalaStars />

        {/* Header */}
        <div style={{textAlign:"center",padding:"16px 0 4px",position:"relative",zIndex:1}}>
          <div style={{fontSize:"10px",color:"#FF69B4"}}>━━━☆ Welcome to ☆━━━</div>
          <h1 style={{
            fontSize:"32px",
            fontWeight:"bold",
            background:"linear-gradient(180deg,#FFD700,#FF69B4,#00FFFF)",
            WebkitBackgroundClip:"text",
            WebkitTextFillColor:"transparent",
            margin:"4px 0",
            fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif",
            letterSpacing:"6px",
          }}>
            ★英語部★
          </h1>
          <div style={{fontSize:"10px",color:"#00FFFF"}}>
            ～ﾐﾝﾅで英会話ﾚｯｽﾝ♪～
          </div>
          <div style={{fontSize:"9px",color:"#999",marginTop:"2px"}}>
            Since 2025.02.14 ♡ HAPPY VALENTINE ♡
          </div>
        </div>

        <Marquee color="#ADFF2F">
          ♪♪♪ 英語部へようこそ!! ﾋﾞﾃﾞｵ通話しながらみんなで英会話練習しよう☆ ﾄﾋﾟｯｸはﾗﾝﾀﾞﾑで出るよ♪ 2～4人がﾍﾞｽﾄ!! ♪♪♪
        </Marquee>

        <Divider char="♡" color="#FF1493" />

        {/* Counter */}
        <div style={{textAlign:"center",position:"relative",zIndex:1}}>
          <div style={{fontSize:"10px",color:"#999"}}>☆ﾄﾋﾟｯｸ消化ｶｳﾝﾀｰ☆</div>
          <AccessCounter count={totalTopics} />
          <div style={{fontSize:"9px",color:"#666"}}>ｷﾘ番ｹﾞｯﾄおめでとう!!(嘘)</div>
        </div>

        <Divider char="★" color="#FFD700" />

        {/* Level Select */}
        <GalaBox borderColor="#FFD700" title="◆ ﾚﾍﾞﾙを選んでね ◆">
          <div style={{display:"flex",flexDirection:"column",gap:"4px"}}>
            {Object.entries(LEVELS).map(([key, val]) => (
              <div
                key={key}
                onClick={() => setLevel(key)}
                style={{
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"space-between",
                  padding:"6px 8px",
                  cursor:"pointer",
                  background: level === key ? "rgba(255,255,255,0.1)" : "transparent",
                  border: level === key ? `1px solid ${val.color}` : "1px solid transparent",
                  transition:"all 0.2s",
                }}
              >
                <span style={{color: val.color, fontSize:"13px"}}>
                  {level === key ? "▶" : "　"} {val.emoji} {val.label}
                </span>
                <span style={{color:"#888",fontSize:"10px"}}>{val.time / 60}分/ﾄﾋﾟｯｸ</span>
              </div>
            ))}
          </div>
        </GalaBox>

        {/* Category Select */}
        <GalaBox borderColor="#00FFFF" title="◆ ｶﾃｺﾞﾘｰ ◆">
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"4px"}}>
            {CATEGORIES.map(cat => (
              <div
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  textAlign:"center",
                  padding:"8px 4px",
                  cursor:"pointer",
                  border: category === cat.id ? "1px solid #00FFFF" : "1px solid #333",
                  background: category === cat.id ? "rgba(0,255,255,0.08)" : "transparent",
                  transition:"all 0.2s",
                }}
              >
                <div style={{fontSize:"18px"}}>{cat.emoji}</div>
                <div style={{fontSize:"10px",color: category === cat.id ? "#00FFFF" : "#999",marginTop:"2px"}}>
                  {cat.label}
                </div>
              </div>
            ))}
          </div>
        </GalaBox>

        <Divider char="◆" color="#ADFF2F" />

        {/* Start Button */}
        <div style={{textAlign:"center",padding:"8px 0",position:"relative",zIndex:1}}>
          <div
            onClick={startSession}
            style={{
              display:"inline-block",
              padding:"14px 48px",
              border:"3px solid #FF69B4",
              background:"linear-gradient(180deg,#FF69B4 0%,#C71585 100%)",
              color:"#FFF",
              fontSize:"18px",
              fontWeight:"bold",
              cursor:"pointer",
              fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif",
              letterSpacing:"4px",
              textShadow:"0 0 10px #FFF",
              boxShadow:"0 0 20px rgba(255,105,180,0.5),inset 0 1px 0 rgba(255,255,255,0.3)",
              position:"relative",
            }}
          >
            ▶ START !!
          </div>
          <div style={{fontSize:"10px",color:"#FF69B4",marginTop:"6px"}}>
            ↑ﾀｯﾌﾟしてね♡
          </div>
        </div>

        <Divider char="♪" color="#7FFFD4" />

        {/* Footer */}
        <div style={{textAlign:"center",padding:"8px 0 20px",fontSize:"10px",color:"#666",position:"relative",zIndex:1}}>
          <div>☆参加者全員このﾍﾟｰｼﾞを開いてね☆</div>
          <div>2～4人がﾍﾞｽﾄだよ(´∀｀)</div>
          <div style={{marginTop:"8px",color:"#444"}}>
            ━━━━━━━━━━━━━━━━━
          </div>
          <div style={{color:"#555"}}>
            (C)英語部 2025 | ﾘﾝｸﾌﾘｰ(直ﾘﾝ禁止)
          </div>
          <div style={{color:"#444",marginTop:"2px"}}>
            ﾍﾞｽﾄ閲覧環境: ﾊﾟｿｺﾝ+ﾋﾞﾃﾞｵ通話
          </div>
        </div>
      </div>
    );
  }

  // === SESSION SCREEN ===
  const lv = LEVELS[level];
  const catData = CATEGORIES.find(c => c.id === category);

  const sessionBaseStyle = shareMode
    ? { ...baseStyle, maxWidth: "100%", padding: "0 24px", fontSize: "16px" }
    : baseStyle;

  return (
    <div style={sessionBaseStyle}>
      <style>{`
        @keyframes marqueeScroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes galaSpin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
        @keyframes galaBlink { 50%{opacity:0} }
        @keyframes cardFlipGala {
          0% { transform:scaleX(1); opacity:1; }
          40% { transform:scaleX(0); opacity:0.5; }
          60% { transform:scaleX(0); opacity:0.5; }
          100% { transform:scaleX(1); opacity:1; }
        }
      `}</style>
      {!shareMode && <GalaStars />}

      {/* Session Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",position:"relative",zIndex:1}}>
        <span onClick={goHome} style={{color:"#00FFFF",cursor:"pointer",fontSize: shareMode ? "16px" : "11px",textDecoration:"underline"}}>
          ←ﾄｯﾌﾟに戻る
        </span>
        <span style={{fontSize: shareMode ? "14px" : "10px",color:"#999"}}>
          {catData?.emoji} {catData?.label} │ ﾄﾋﾟｯｸ #{topicCount}
        </span>
        <span
          onClick={() => setShareMode(m => !m)}
          style={{
            cursor:"pointer",
            fontSize: shareMode ? "14px" : "11px",
            color: shareMode ? "#FFD700" : "#555",
            border: `1px solid ${shareMode ? "#FFD700" : "#444"}`,
            padding:"2px 8px",
            fontFamily:"'MS PGothic','ＭＳ Ｐゴシック',Osaka,sans-serif",
            userSelect:"none",
          }}
        >
          {shareMode ? "📺 共有中" : "📺"}
        </span>
      </div>

      {!shareMode && (
        <div style={{textAlign:"center",position:"relative",zIndex:1}}>
          <div style={{fontSize:"10px",color:lv.color}}>
            ━━━ {lv.emoji} {lv.label} ━━━
          </div>
        </div>
      )}

      {!shareMode && (
        <Marquee color="#FF69B4">
          ♪ 英語で話そう!! ♪ Don't be afraid of making mistakes!! ♪ ﾐｽしても大丈夫!! ♪ Let's enjoy English conversation!! ♪
        </Marquee>
      )}

      {/* Timer */}
      <GalaBox borderColor={lv.color} title={shareMode ? null : `⏰ ﾀｲﾏｰ ⏰`} titleColor={lv.color}>
        <TimerDisplay timeLeft={timeLeft} totalTime={lv.time} isRunning={isRunning} color={lv.color} shareMode={shareMode} />
      </GalaBox>

      {/* Topic Card */}
      {currentTopic && (
        <div style={{animation: isFlipping ? "cardFlipGala 0.4s ease" : "none"}}>
          <GalaBox borderColor="#FFD700" title={shareMode ? null : `★ 本日のﾄﾋﾟｯｸ ★`}>
            <div style={{
              fontSize: shareMode ? "32px" : "16px",
              fontWeight:"bold",
              color:"#FFD700",
              textAlign:"center",
              padding: shareMode ? "16px 8px" : "8px 4px",
              lineHeight:"1.5",
              textShadow:"0 0 8px rgba(255,215,0,0.4)",
            }}>
              {currentTopic.topic}
            </div>
          </GalaBox>

          <GalaBox borderColor="#00FFFF" title={shareMode ? null : "💡 使えるﾌﾚｰｽﾞ集"}>
            <div style={{display:"flex",flexDirection:"column",gap: shareMode ? "8px" : "3px"}}>
              {currentTopic.phrases.map((phrase, i) => (
                <div key={i} style={{
                  padding: shareMode ? "10px 16px" : "4px 8px",
                  background:"rgba(0,255,255,0.05)",
                  border:"1px solid #1a3a3a",
                  fontSize: shareMode ? "20px" : "12px",
                  color:"#7FFFD4",
                }}>
                  ☞ {phrase}
                </div>
              ))}
            </div>
          </GalaBox>

          {currentTopic.followUp && (
            <GalaBox borderColor="#FF69B4" title={shareMode ? null : "🔄 ﾌｫﾛｰｱｯﾌﾟ質問"}>
              <div style={{
                fontSize: shareMode ? "22px" : "13px",
                color:"#FF69B4",
                textAlign:"center",
                fontStyle:"italic",
                padding: shareMode ? "12px 8px" : "4px",
              }}>
                "{currentTopic.followUp}"
              </div>
            </GalaBox>
          )}
        </div>
      )}

      {!shareMode && <Divider char="★" color="#FFD700" />}

      {/* Controls */}
      <div style={{display:"flex",gap:"8px",justifyContent:"center",padding: shareMode ? "16px 0" : "4px 0",position:"relative",zIndex:1}}>
        <GalaButton onClick={toggleTimer} color="#00FFFF" big={shareMode}>
          {timeLeft === 0 ? "🔄ﾘｽﾀｰﾄ" : isRunning ? "⏸一時停止" : "▶再開"}
        </GalaButton>
        <GalaButton onClick={nextTopic} color="#FF69B4" big>
          次のﾄﾋﾟｯｸ→→
        </GalaButton>
      </div>

      {!shareMode && (
        <>
          <Divider char="♡" color="#FF1493" />
          <div style={{textAlign:"center",padding:"8px 0 20px",position:"relative",zIndex:1}}>
            <div style={{fontSize:"9px",color:"#555"}}>
              ☆英語部☆ ｾｯｼｮﾝ中… ♪ﾌｧｲﾄ♪
            </div>
            <AccessCounter count={totalTopics} />
          </div>
        </>
      )}
    </div>
  );
}
