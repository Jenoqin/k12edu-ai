import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, FileWarning, Medal } from 'lucide-react';
import './Views.css';

// 课本同步测试：五年级数学上册 - 第一课《小数乘整数》
const testQuestions = [
  {
    id: 1,
    knowledgePoint: "小数乘整数的算理",
    text: "计算 0.8 × 3 时，可以把 0.8 看作 8 个（ ），8个（ ）乘3等于24个（ ），也就是（ ）。",
    options: ["一，一，一，24", "十分之一，十分之一，十分之一，2.4", "百分之一，百分之一，百分之一，0.24", "十，十，十，240"],
    correctIndex: 1,
    hint: "提示：0.8 是一位小数，表示十分之八。"
  },
  {
    id: 2,
    knowledgePoint: "小数乘整数的竖式计算",
    text: "用竖式计算 2.5 × 4 时，先按 25 × 4 计算，算出积是 100，然后再从积的右边起数出（ ）位，点上小数点。",
    options: ["一", "两", "三", "不需要点"],
    correctIndex: 0,
    hint: "提示：因数中共有几位小数，就从积的右边起数出几位点上小数点。"
  },
  {
    id: 3,
    knowledgePoint: "实际应用",
    text: "一本笔记本 3.5 元，小明买了 4 本，一共需要多少钱？",
    options: ["12元", "14元", "1.4元", "140元"],
    correctIndex: 1,
    hint: "提示：3.5 × 4 = 14"
  }
];

const LessonTestView = ({ setView }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [testFinished, setTestFinished] = useState(false);

  const question = testQuestions[currentQ];

  const handleSubmit = () => {
    if (selectedOption !== null && !isSubmitted) {
      setIsSubmitted(true);
      if (selectedOption === question.correctIndex) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentQ < testQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setTestFinished(true);
    }
  };

  if (testFinished) {
    const accuracy = Math.round((score / testQuestions.length) * 100);
    return (
      <motion.div 
        className="view-container practice-view"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <header className="page-header">
          <button className="back-btn" onClick={() => setView('home')}>
            <ArrowLeft size={24} />返回首页
          </button>
        </header>
        <div className="practice-content flex-col-center">
          <div className="test-result-card glass-panel text-center">
            <Medal size={80} className={accuracy === 100 ? "text-warning" : "text-primary"} style={{margin: '0 auto 20px'}} />
            <h2>本节课知识点掌握度评测完成！</h2>
            <div className="score-display">
              <span className="score-number" style={{color: accuracy === 100 ? 'var(--color-warning)' : 'var(--color-primary)'}}>{accuracy}</span>
              <span className="score-unit">分</span>
            </div>
            
            <div className="knowledge-summary">
              <h3>《小数乘整数》 掌握情况分析</h3>
              <ul className="text-left">
                {testQuestions.map((q, i) => (
                  <li key={q.id} style={{marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                    {i < score ? <CheckCircle2 size={18} className="text-success"/> : <XCircle size={18} className="text-danger"/>}
                    <span>知识点 {i+1}: {q.knowledgePoint}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="btn-primary mt-4" onClick={() => setView('home')}>
              完成并返回
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="view-container practice-view"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      <header className="page-header">
        <button className="back-btn" onClick={() => setView('home')}>
          <ArrowLeft size={24} />
          <span>退出评测</span>
        </button>
        <div className="progress-indicator">
          <span>{`第1课《小数乘整数》应知应会 (${currentQ + 1}/${testQuestions.length})`}</span>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{width: `${((currentQ + 1) / testQuestions.length) * 100}%`}}></div>
          </div>
        </div>
      </header>

      <div className="practice-content">
        <div className="question-card glass-panel">
          <div className="badge badge-primary mb-4" style={{display: 'inline-block', marginBottom: '16px'}}>
            考查知识点：{question.knowledgePoint}
          </div>
          <div className="question-text">
            {currentQ + 1}. {question.text}
          </div>
          
          <div className="options-grid">
            {question.options.map((opt, index) => {
              let btnClass = "option-btn";
              if (selectedOption === index) btnClass += " selected";
              if (isSubmitted) {
                if (index === question.correctIndex) btnClass += " correct";
                else if (selectedOption === index) btnClass += " wrong";
              }

              return (
                <button 
                  key={index} 
                  className={btnClass}
                  onClick={() => !isSubmitted && setSelectedOption(index)}
                  disabled={isSubmitted}
                >
                  <span className="option-label">{String.fromCharCode(65 + index)}</span>
                  {opt}
                  {isSubmitted && index === question.correctIndex && <CheckCircle2 className="result-icon" size={20} />}
                  {isSubmitted && selectedOption === index && index !== question.correctIndex && <XCircle className="result-icon" size={20} />}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {isSubmitted && selectedOption !== question.correctIndex && (
              <motion.div 
                className="hint-box" style={{background: 'rgba(255, 71, 87, 0.1)', borderLeft: '4px solid var(--color-danger)'}}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
              >
                <FileWarning size={20} className="text-danger" />
                <div>
                  <strong>知识点解析：</strong>
                  <p>{question.hint}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="practice-actions">
            {!isSubmitted ? (
              <button 
                className="btn-primary" 
                disabled={selectedOption === null}
                onClick={handleSubmit}
              >
                确认答案
              </button>
            ) : (
              <button className="btn-primary" onClick={handleNext}>
                {currentQ < testQuestions.length - 1 ? '下一题' : '查看评测报告'}
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LessonTestView;
