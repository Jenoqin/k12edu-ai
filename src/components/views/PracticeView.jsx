import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import './Views.css';

const question = {
  id: 1,
  text: "一个长方体的长、宽、高分别是 5cm, 4cm, 3cm，它的表面积是多少平方厘米？",
  options: ["47", "94", "60", "120"],
  correctIndex: 1,
  hint: "提示：长方体表面积公式 = 2 × (长×宽 + 长×高 + 宽×高)"
};

const PracticeView = ({ setView }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = () => {
    if (selectedOption !== null) {
      setIsSubmitted(true);
    }
  };

  return (
    <motion.div 
      className="view-container practice-view"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.3 }}
    >
      <header className="page-header">
        <button className="back-btn" onClick={() => setView('home')}>
          <ArrowLeft size={24} />
          <span>结束练习</span>
        </button>
        <div className="progress-indicator">
          <span>靶向练习：空间与图形 (1/5)</span>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{width: '20%'}}></div>
          </div>
        </div>
      </header>

      <div className="practice-content">
        <div className="question-card glass-panel">
          <div className="question-text">
            {question.text}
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
            {showHint && (
              <motion.div 
                className="hint-box"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Lightbulb size={20} className="text-warning" />
                <span>{question.hint}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="practice-actions">
            {!isSubmitted ? (
              <>
                <button className="btn-outline" onClick={() => setShowHint(true)}>
                  获取 AI 提示
                </button>
                <button 
                  className="btn-primary" 
                  disabled={selectedOption === null}
                  onClick={handleSubmit}
                >
                  提交答案
                </button>
              </>
            ) : (
              <button className="btn-primary" onClick={() => {
                setSelectedOption(null);
                setIsSubmitted(false);
                setShowHint(false);
                setView('home'); // For demo, just go home after 1 question
              }}>
                下一题
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PracticeView;
