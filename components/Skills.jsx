'use client'
import React, { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';


function Skills() {
    const skills = [
    {label: 'HTML', percent: 90, color: 'text-orange-300'},
    {label: 'CSS', percent: 80, color: 'text-orange-300'},
    {label: 'JAVASCRIPT', percent: 75, color: 'text-orange-300'},
    {label: 'JAVA', percent: 85, color: 'text-orange-300'},
    {label: 'C++', percent: 75, color: 'text-orange-300'},
    {label: 'REACT NATIVE', percent: 70, color: 'text-orange-300'},
  ]

  return (
    <section className='pt-20'>
      <div className='flex flex-col items-center gap-4'>
        <h2 className='text-lg font-serif'>What I can do?</h2>
        <h1 className='text-3xl font-semibold'>My <span className='underline underline-offset-4 decoration-1 text-gray-500'>Skills</span></h1>
        <p className='text-lg'>I am knowledgeable in the following languages.: Html, css javascript, React.js, Next.js, React Native, Node.js, Java, C++, Express.js, node.js, C#.</p>
      </div>
      <div className='pt-6 grid sm:grid-cols-2 sm:ml-5 xl:grid-cols-3 justify-center xl:ml-16 gap-4 px-1'>
        {skills.map((skill, index) => (
            <div key={index} className='bg-gray-700 w-[20rem] sm:w-[90%] xl:w-[75%] rounded-3xl h-ful'>
                <CircularProgress label={skill.label}
            percent={skill.percent}
            color={skill.color} />
            </div>
            
        ))}
      </div>
    </section>
  )
}
{/*---Defining circularprogress---*/}
      const CircularProgress = ({label, percent, color}) => {
          const radius = 45;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;

  const [offset, setOffset] = useState(circumference);
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      // Animate stroke
      const progressOffset = circumference - (percent / 100) * circumference;
      setOffset(progressOffset);

      // Animate number
      let current = 0;
      const step = percent / 50;
      const interval = setInterval(() => {
        current += step;
        if (current >= percent) {
          setCount(percent);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
       }
      },20);
    return () => clearInterval(interval);
    }
  }, [inView]);

        return (
            <motion.div ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center m-4">
                    <svg className='w-24 h-24'>
                        <circle 
                           stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}

                        />
                        <circle 
                           stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                        />
                    </svg>
                    <div className="text-center mt-2">
                        <p className="text-lg text-orange-300">{count}%</p>
                        <p className="font-semibold text-white text-xl">{label}</p>
                    </div>
            </motion.div>
        )
      }

export default Skills
