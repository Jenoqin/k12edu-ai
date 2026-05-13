import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Brain, Target, Trophy, Play, Star, BookText, ChevronRight, CheckCircle2 } from 'lucide-react';
import './Views.css';

const HomeView = ({ setView }) => {
  const [activeSubject, setActiveSubject] = useState('math'); // math, chinese, english

  return (
    <motion.div 
      className="view-container home-view"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <header className="home-header">
        <div className="user-info">
          <div className="avatar">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
          </div>
          <div className="greeting">
            <h1>早上好, 小明 👋</h1>
            <p>今天是我们一起学习的第 <strong>24</strong> 天</p>
          </div>
        </div>
        
        {/* Subject Selector (Math, Chinese, English) */}
        <div className="subject-selector">
          <button 
            className={`subject-tab ${activeSubject === 'math' ? 'active math' : ''}`}
            onClick={() => setActiveSubject('math')}
          >
            数学
          </button>
          <button 
            className={`subject-tab ${activeSubject === 'chinese' ? 'active chinese' : ''}`}
            onClick={() => setActiveSubject('chinese')}
          >
            语文
          </button>
          <button 
            className={`subject-tab ${activeSubject === 'english' ? 'active english' : ''}`}
            onClick={() => setActiveSubject('english')}
          >
            英语
          </button>
        </div>

        <div className="daily-stats">
          <div className="stat-card">
            <Star className="text-warning" size={24} />
            <div>
              <span className="stat-val">120</span>
              <span className="stat-label">学力值</span>
            </div>
          </div>
        </div>
      </header>

      <div className="main-content">
        <div className="left-column">
          
          {/* New Prominent Feature: Textbook Sync Assessment */}
          {activeSubject === 'math' ? (
            <div className="textbook-sync-card glass-panel" onClick={() => setView('lessonList')}>
              <div className="sync-header">
                <div className="badge badge-primary">教材同步</div>
                <span className="textbook-version">人教版 · 五年级上册</span>
              </div>
              <div className="sync-body">
                <div className="sync-icon-wrapper">
                  <BookText size={40} className="text-primary" />
                </div>
                <div className="sync-info">
                  <h2>第一单元：小数乘法</h2>
                  <p>当前学习进度：第1课《小数乘整数》</p>
                </div>
                <button className="btn-primary">
                  课后知识点评测 <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : (
             <div className="textbook-sync-card glass-panel disabled-state">
               <div className="sync-body">
                 <div className="sync-info" style={{textAlign: 'center', width: '100%'}}>
                   <h2 style={{color: '#999'}}>功能即将开放</h2>
                   <p>{activeSubject === 'chinese' ? '语文' : '英语'}同步教材内容正在紧锣密鼓制作中...</p>
                 </div>
               </div>
             </div>
          )}

          <div className="hero-card glass-panel mt-4" onClick={() => setView('assessment')}>
            <div className="hero-content">
              <h2>AI 全局学情诊断</h2>
              <p>只需5分钟，测出跨章节知识薄弱点，定制专属学习计划。</p>
              <button className="btn-outline" style={{marginTop: '12px', background: 'white'}}>开始诊断 <Brain size={18} /></button>
            </div>
            <div className="hero-image">
              <Brain size={100} className="text-primary opacity-20" />
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="action-grid">
            <div className="action-btn glass-panel" onClick={() => setView('path')}>
              <div className="icon-wrapper bg-primary-light">
                <BookOpen size={28} className="text-primary" />
              </div>
              <span>专属课程</span>
            </div>
            <div className="action-btn glass-panel" onClick={() => setView('practice')}>
              <div className="icon-wrapper bg-secondary-light">
                <Target size={28} className="text-secondary" />
              </div>
              <span>靶向练习</span>
            </div>
            <div className="action-btn glass-panel">
              <div className="icon-wrapper bg-success-light" style={{backgroundColor: '#e3f9ed'}}>
                <Trophy size={28} style={{color: 'var(--color-success)'}} />
              </div>
              <span>错题本</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HomeView;
