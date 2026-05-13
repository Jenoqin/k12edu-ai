import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import './Views.css';

const mockData = [
  { subject: '数与代数', A: 80, fullMark: 100 },
  { subject: '空间与图形', A: 45, fullMark: 100 },
  { subject: '统计与概率', A: 90, fullMark: 100 },
  { subject: '实践与应用', A: 60, fullMark: 100 },
  { subject: '逻辑推理', A: 75, fullMark: 100 },
];

const AssessmentView = ({ setView }) => {
  const [step, setStep] = useState(0); // 0: analyzing, 1: result

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => {
        setStep(1);
      }, 3000); // Simulate 3 seconds of AI analysis
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <motion.div 
      className="view-container assessment-view"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <header className="page-header">
        <button className="back-btn" onClick={() => setView('home')}>
          <ArrowLeft size={24} />
          <span>返回首页</span>
        </button>
        <h2>AI 学情诊断报告</h2>
      </header>

      <div className="assessment-content">
        {step === 0 ? (
          <div className="analyzing-state">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="ai-loader"
            >
              <Sparkles size={48} className="text-primary" />
            </motion.div>
            <h3>小希 AI 正在为您深度分析...</h3>
            <p>基于您近期的作业和测试数据</p>
            <div className="analyzing-steps">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>✓ 收集学习数据</motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>✓ 构建知识图谱</motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>✓ 生成专属方案</motion.div>
            </div>
          </div>
        ) : (
          <div className="result-state glass-panel">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={mockData}>
                  <PolarGrid stroke="#e0e0e0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#4A90E2', fontSize: 14, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="能力值" dataKey="A" stroke="#4A90E2" fill="#4A90E2" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="diagnosis-details">
              <h3>诊断结果：五年级数学</h3>
              <div className="weakness-alert">
                <span className="badge badge-warning">发现薄弱项</span>
                <p>在<strong>“空间与图形”</strong>及<strong>“实践与应用”</strong>模块存在知识漏洞，建议重点突破。</p>
              </div>
              
              <div className="action-buttons">
                <button className="btn-primary large" onClick={() => setView('path')}>
                  生成专属学习计划
                </button>
                <button className="btn-outline large" onClick={() => setView('practice')}>
                  直接进行靶向练习
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AssessmentView;
