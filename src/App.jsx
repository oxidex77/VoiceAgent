import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';

const App = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeDemo, setActiveDemo] = useState(null);
  const [callInProgress, setCallInProgress] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  // Parallax transforms
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  useEffect(() => {
    setIsLoaded(true);
    
    // Auto-cycle through demo steps
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % 4);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const industries = [
    { 
      name: 'Dental Practices', 
      icon: '🦷', 
      color: '#00d4ff',
      use: 'Appointment booking, patient follow-ups, insurance verification'
    },
    { 
      name: 'Marketing Agencies', 
      icon: '📈', 
      color: '#8b5cf6',
      use: 'Lead qualification, client onboarding, campaign updates'
    },
    { 
      name: 'Real Estate', 
      icon: '🏠', 
      color: '#06ffa5',
      use: 'Property inquiries, showings, client follow-ups'
    },
    { 
      name: 'Law Firms', 
      icon: '⚖️', 
      color: '#ff0080',
      use: 'Consultation booking, case updates, client communication'
    },
    { 
      name: 'Med Spas', 
      icon: '💆', 
      color: '#ffb000',
      use: 'Treatment bookings, post-care follow-ups, promotions'
    },
    { 
      name: 'Fitness Centers', 
      icon: '💪', 
      color: '#ff4081',
      use: 'Membership inquiries, class bookings, retention calls'
    }
  ];

  const demoSteps = [
    { text: 'Incoming lead from website...', action: 'DETECTING', color: '#00d4ff' },
    { text: 'Agent analyzing customer intent...', action: 'PROCESSING', color: '#8b5cf6' },
    { text: 'Booking appointment automatically...', action: 'BOOKING', color: '#06ffa5' },
    { text: 'Sending confirmation & follow-up...', action: 'COMPLETE', color: '#ff0080' }
  ];

  // Voice Wave Animation Component
  const VoiceWave = ({ isActive, color = '#00d4ff' }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '40px' }}>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            width: '3px',
            backgroundColor: color,
            borderRadius: '2px'
          }}
          animate={{
            height: isActive ? [5, Math.random() * 35 + 5, 5] : [5, 5, 5],
            opacity: isActive ? [0.3, 1, 0.3] : [0.3, 0.3, 0.3]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.05,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );

  // Floating Phone Component
  const FloatingPhone = () => (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-10, 10, -10] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={{
        position: 'absolute',
        right: '10%',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 2
      }}
    >
      <div style={{
        width: '200px',
        height: '400px',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        borderRadius: '30px',
        border: '3px solid #333',
        position: 'relative',
        boxShadow: '0 20px 60px rgba(0,212,255,0.3)',
        overflow: 'hidden'
      }}>
        {/* Phone Screen */}
        <div style={{
          margin: '20px',
          height: 'calc(100% - 40px)',
          background: '#000',
          borderRadius: '20px',
          padding: '20px',
          position: 'relative'
        }}>
          {/* Incoming Call UI */}
          <div style={{ textAlign: 'center', paddingTop: '40px' }}>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(45deg, #00d4ff, #8b5cf6)',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px'
              }}
            >
              🤖
            </motion.div>
            <h6 style={{ color: 'white', margin: '10px 0', fontFamily: 'Orbitron, sans-serif' }}>
              VoiceAgent Pro
            </h6>
            <p style={{ color: '#888', fontSize: '12px' }}>Calling new lead...</p>
            
            <div style={{ margin: '30px 0' }}>
              <VoiceWave isActive={callInProgress} />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCallInProgress(!callInProgress)}
              style={{
                background: callInProgress ? '#ff4444' : '#00d4ff',
                border: 'none',
                borderRadius: '50%',
                width: '60px',
                height: '60px',
                color: 'white',
                fontSize: '20px',
                cursor: 'pointer',
                margin: '20px auto'
              }}
            >
              {callInProgress ? '📞' : '📱'}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div ref={containerRef} style={{ 
      background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #1a0a1a 100%)',
      color: 'white',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Animated Background Elements */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: '2px',
              height: '2px',
              background: '#00d4ff',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Hero Section - Full Screen Experience */}
      <section style={{ 
        height: '100vh', 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}>
        <motion.div style={{ y: heroY }} className="container">
          <div className="row" style={{ margin: 0 }}>
            <div className="col s12 l6" style={{ zIndex: 3 }}>
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <h1 style={{
                  fontSize: 'clamp(3rem, 8vw, 6rem)',
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: '900',
                  lineHeight: '1.1',
                  margin: '0 0 2rem 0',
                  background: 'linear-gradient(135deg, #00d4ff 0%, #8b5cf6 50%, #06ffa5 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% 200%',
                  animation: 'gradientShift 3s ease infinite'
                }}>
                  VOICE
                  <br />
                  <span style={{ color: 'white' }}>AGENTS</span>
                  <br />
                  REVOLUTION
                </h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  style={{
                    fontSize: '1.4rem',
                    color: '#888',
                    marginBottom: '3rem',
                    fontWeight: '300',
                    maxWidth: '500px'
                  }}
                >
                  Autonomous AI agents that{' '}
                  <span style={{ color: '#00d4ff', fontWeight: 'bold' }}>book</span>,{' '}
                  <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>confirm</span>,{' '}
                  <span style={{ color: '#06ffa5', fontWeight: 'bold' }}>follow-up</span> and{' '}
                  <span style={{ color: '#ff0080', fontWeight: 'bold' }}>convert</span> leads 
                  while you sleep.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,212,255,0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      background: 'linear-gradient(45deg, #00d4ff, #8b5cf6)',
                      border: 'none',
                      padding: '15px 30px',
                      borderRadius: '50px',
                      color: 'white',
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontFamily: 'Orbitron, sans-serif'
                    }}
                  >
                    DEPLOY NOW
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveDemo('live')}
                    style={{
                      background: 'transparent',
                      border: '2px solid #00d4ff',
                      padding: '15px 30px',
                      borderRadius: '50px',
                      color: '#00d4ff',
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontFamily: 'Orbitron, sans-serif'
                    }}
                  >
                    SEE LIVE DEMO
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <FloatingPhone />

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{
            position: 'absolute',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3
          }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '30px',
              height: '50px',
              border: '2px solid #00d4ff',
              borderRadius: '25px',
              position: 'relative'
            }}
          >
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: '4px',
                height: '10px',
                background: '#00d4ff',
                borderRadius: '2px',
                position: 'absolute',
                left: '50%',
                top: '8px',
                transform: 'translateX(-50%)'
              }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Live Demo Visualization */}
      <section style={{ 
        minHeight: '100vh', 
        padding: '100px 0',
        position: 'relative'
      }}>
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontSize: '4rem',
              textAlign: 'center',
              marginBottom: '4rem',
              fontFamily: 'Orbitron, sans-serif',
              background: 'linear-gradient(45deg, #ff0080, #00d4ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            AGENTS IN ACTION
          </motion.h2>

          {/* Real-time Demo Interface */}
          <div style={{
            background: 'rgba(0,0,0,0.8)',
            border: '1px solid #333',
            borderRadius: '20px',
            padding: '3rem',
            margin: '0 auto',
            maxWidth: '1000px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Terminal Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '2rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #333'
            }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff4444' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffaa00' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00ff00' }} />
              </div>
              <span style={{ 
                marginLeft: '20px', 
                fontFamily: 'JetBrains Mono, monospace',
                color: '#888' 
              }}>
                agent_control_center.exe
              </span>
            </div>

            {/* Live Process Visualization */}
            <div style={{ marginBottom: '3rem' }}>
              {demoSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0.3, scale: 0.95 }}
                  animate={{ 
                    opacity: currentStep >= index ? 1 : 0.3,
                    scale: currentStep === index ? 1.02 : 0.95,
                    color: currentStep === index ? step.color : '#666'
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1rem',
                    margin: '0.5rem 0',
                    borderLeft: `3px solid ${currentStep >= index ? step.color : '#333'}`,
                    background: currentStep === index ? `${step.color}10` : 'transparent',
                    fontFamily: 'JetBrains Mono, monospace'
                  }}
                >
                  <div style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: currentStep >= index ? step.color : '#333',
                    marginRight: '1rem',
                    boxShadow: currentStep === index ? `0 0 10px ${step.color}` : 'none'
                  }} />
                  
                  <span style={{ flex: 1 }}>{step.text}</span>
                  
                  <span style={{
                    padding: '0.3rem 0.8rem',
                    background: currentStep === index ? step.color : '#333',
                    color: currentStep === index ? '#000' : '#666',
                    borderRadius: '15px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    {step.action}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Real-time Metrics */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}>
              {[
                { label: 'Calls Today', value: '247', color: '#00d4ff' },
                { label: 'Appointments Set', value: '89', color: '#06ffa5' },
                { label: 'Success Rate', value: '94%', color: '#8b5cf6' },
                { label: 'Revenue Generated', value: '$12.4K', color: '#ff0080' }
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  style={{
                    textAlign: 'center',
                    padding: '2rem',
                    background: `${metric.color}10`,
                    border: `1px solid ${metric.color}30`,
                    borderRadius: '15px'
                  }}
                >
                  <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                    color: metric.color,
                    fontFamily: 'Orbitron, sans-serif'
                  }}>
                    {metric.value}
                  </div>
                  <div style={{ color: '#888', marginTop: '0.5rem' }}>
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries Carousel */}
      <section style={{ 
        padding: '100px 0',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 100%)'
      }}>
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontSize: '4rem',
              textAlign: 'center',
              marginBottom: '4rem',
              fontFamily: 'Orbitron, sans-serif',
              color: 'white'
            }}
          >
            DOMINATING EVERY
            <br />
            <span style={{
              background: 'linear-gradient(45deg, #06ffa5, #00d4ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              INDUSTRY
            </span>
          </motion.h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '4rem'
          }}>
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  boxShadow: `0 20px 40px ${industry.color}30`
                }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                style={{
                  background: `linear-gradient(135deg, ${industry.color}20 0%, transparent 100%)`,
                  border: `1px solid ${industry.color}40`,
                  borderRadius: '20px',
                  padding: '3rem 2rem',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
              >
                {/* Glow effect */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${industry.color}, transparent)`
                }} />

                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  {industry.icon}
                </div>
                
                <h4 style={{
                  color: industry.color,
                  textAlign: 'center',
                  marginBottom: '1rem',
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '1.5rem'
                }}>
                  {industry.name}
                </h4>
                
                <p style={{
                  color: '#ccc',
                  textAlign: 'center',
                  fontSize: '0.9rem',
                  lineHeight: '1.6'
                }}>
                  {industry.use}
                </p>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    background: industry.color,
                    color: '#000',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '25px',
                    textAlign: 'center',
                    marginTop: '2rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontFamily: 'Orbitron, sans-serif'
                  }}
                >
                  AUTOMATE NOW
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action - Final Impact */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(180deg, #000 0%, #0a0a2a 50%, #2a0a2a 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Grid Background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }} />

        <div className="container" style={{ textAlign: 'center', zIndex: 2 }}>
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              marginBottom: '2rem',
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: '900',
              background: 'linear-gradient(45deg, #ff0080, #00d4ff, #06ffa5)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 3s ease infinite'
            }}
          >
            STOP LOSING
            <br />
            LEADS TODAY
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{
              fontSize: '1.5rem',
              color: '#888',
              marginBottom: '4rem',
              maxWidth: '600px',
              margin: '0 auto 4rem'
            }}
          >
            Join 500+ businesses already using our AI agents to{' '}
            <span style={{ color: '#00d4ff', fontWeight: 'bold' }}>10x their conversion rates</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              flexWrap: 'wrap',
              marginBottom: '4rem'
            }}
          >
            <motion.button
              whileHover={{ 
                scale: 1.1, 
                boxShadow: '0 20px 40px rgba(0,212,255,0.6)',
                background: 'linear-gradient(45deg, #00d4ff, #06ffa5)'
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'linear-gradient(45deg, #00d4ff, #8b5cf6)',
                border: 'none',
                padding: '20px 40px',
                borderRadius: '50px',
                color: 'white',
                fontSize: '1.3rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontFamily: 'Orbitron, sans-serif',
                minWidth: '250px'
              }}
            >
              🚀 GET STARTED NOW
            </motion.button>
            
            <motion.button
              whileHover={{ 
                scale: 1.1,
                borderColor: '#06ffa5',
                color: '#06ffa5',
                boxShadow: '0 20px 40px rgba(6,255,165,0.3)'
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'transparent',
                border: '2px solid #00d4ff',
                padding: '20px 40px',
                borderRadius: '50px',
                color: '#00d4ff',
                fontSize: '1.3rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontFamily: 'Orbitron, sans-serif',
                minWidth: '250px'
              }}
            >
              📞 BOOK DEMO CALL
            </motion.button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '3rem',
              flexWrap: 'wrap',
              color: '#666',
              fontSize: '0.9rem'
            }}
          >
            <div>✅ 99.9% Uptime Guaranteed</div>
            <div>✅ GDPR & HIPAA Compliant</div>
            <div>✅ 24/7 Support</div>
            <div>✅ No Setup Fees</div>
          </motion.div>
        </div>
      </section>

      {/* Live Demo Modal */}
      <AnimatePresence>
        {activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.9)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
            onClick={() => setActiveDemo(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
                border: '1px solid #333',
                borderRadius: '20px',
                padding: '3rem',
                maxWidth: '800px',
                width: '100%',
                maxHeight: '80vh',
                overflow: 'auto'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 style={{
                  color: '#00d4ff',
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '2rem',
                  marginBottom: '1rem'
                }}>
                  LIVE AGENT DEMO
                </h3>
                <p style={{ color: '#888' }}>
                  Watch our AI agent handle a real customer call
                </p>
              </div>

              <div style={{
                background: '#000',
                borderRadius: '15px',
                padding: '2rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '2rem'
                }}>
                  <div>
                    <div style={{ color: '#00d4ff', fontWeight: 'bold' }}>Customer: Sarah M.</div>
                    <div style={{ color: '#888', fontSize: '0.9rem' }}>Dental appointment inquiry</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ color: '#06ffa5' }}>● LIVE</div>
                    <div style={{ color: '#888' }}>2:34</div>
                  </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <VoiceWave isActive={true} color="#06ffa5" />
                </div>

                <div style={{ 
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.9rem',
                  lineHeight: '1.6'
                }}>
                  <div style={{ color: '#8b5cf6', marginBottom: '1rem' }}>
                    🤖 AI Agent: "Hello Sarah! I see you're interested in scheduling a dental cleaning. I can check our availability right now."
                  </div>
                  <div style={{ color: '#00d4ff', marginBottom: '1rem' }}>
                    👤 Customer: "Yes, I need something next week if possible."
                  </div>
                  <div style={{ color: '#8b5cf6', marginBottom: '1rem' }}>
                    🤖 AI Agent: "Perfect! I have Tuesday at 2 PM or Thursday at 10 AM available. Which works better for you?"
                  </div>
                  <div style={{ color: '#06ffa5', marginBottom: '1rem' }}>
                    ✅ Appointment booked for Tuesday 2 PM
                  </div>
                  <div style={{ color: '#06ffa5' }}>
                    ✅ Confirmation sent via SMS & Email
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveDemo(null)}
                  style={{
                    background: '#00d4ff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '25px',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Get This for My Business
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveDemo(null)}
                  style={{
                    background: 'transparent',
                    border: '1px solid #666',
                    padding: '12px 24px',
                    borderRadius: '25px',
                    color: '#666',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=JetBrains+Mono:wght@400;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .float {
          animation: float 6s ease-in-out infinite;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #00d4ff, #8b5cf6);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(45deg, #8b5cf6, #06ffa5);
        }
      `}</style>
    </div>
  );
};

export default App;