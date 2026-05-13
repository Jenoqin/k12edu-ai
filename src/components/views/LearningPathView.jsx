import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, PlayCircle, Lock } from 'lucide-react';
import './Views.css';

const courses = [
  { id: 1, title: '认识长方体和正方体', duration: '12 min', type: '知识精讲', status: 'ready', color: 'var(--color-primary)' },
  { id: 2, title: '表面积的计算秘籍', duration: '15 min', type: '方法大招', status: 'locked', color: 'var(--color-secondary)' },
  { id: 3, title: '空间思维拓展训练', duration: '20 min', type: '综合应用', status: 'locked', color: 'var(--color-success)' },
];

const LearningPathView = ({ setView }) => {
  return (
    <motion.div 
      className="view-container path-view"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      <header className="page-header">
        <button className="back-btn" onClick={() => setView('home')}>
          <ArrowLeft size={24} />
          <span>返回</span>
        </button>
        <h2>你的专属学习计划</h2>
      </header>

      <div className="path-content">
        <div className="path-intro glass-panel">
          <h3>针对「空间与图形」的突破路线</h3>
          <p>小希AI为你精选了3节提分课程，预计耗时47分钟，完成后该模块掌握度可提升至 85%！</p>
        </div>

        <div className="course-timeline">
          {courses.map((course, index) => (
            <motion.div 
              className={`timeline-item ${course.status}`}
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="timeline-marker" style={{ backgroundColor: course.status === 'ready' ? course.color : '#ccc' }}>
                {index + 1}
              </div>
              <div className="course-card-large glass-panel">
                <div className="course-img-placeholder" style={{ backgroundColor: `${course.color}20` }}>
                  {course.status === 'ready' ? (
                    <PlayCircle size={48} color={course.color} />
                  ) : (
                    <Lock size={48} color="#999" />
                  )}
                </div>
                <div className="course-details">
                  <span className="course-type" style={{ color: course.color }}>{course.type}</span>
                  <h4>{course.title}</h4>
                  <p>时长: {course.duration}</p>
                  {course.status === 'ready' && (
                    <button className="btn-primary small mt-2">马上学习</button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default LearningPathView;
