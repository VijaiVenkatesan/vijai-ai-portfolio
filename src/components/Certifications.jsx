import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, FileBadge, ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

const Certifications = () => {
  return (
    <section className="section-container" style={{ paddingBottom: '8rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '2rem' }}>
        
        {/* Certifications Card */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ color: 'var(--accent-purple)' }}><FileBadge size={28}/></div>
            <h3 style={{ fontSize: '1.5rem' }}>Licenses & Certifications</h3>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1.2rem', color: 'var(--text-muted)' }}>
            {portfolioConfig.certifications.map((cert, i) => {
              if (typeof cert === 'string') {
                return <li key={i}>{cert}</li>;
              }
              return (
                <li key={i} style={{ lineHeight: '1.5' }}>
                  <span>{cert.title}</span>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginLeft: '0.5rem',
                        color: 'var(--accent-cyan)',
                        fontSize: '0.82rem',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        verticalAlign: 'baseline'
                      }}
                    >
                      Verify <ExternalLink size={12} />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>

        <div>
          {/* Awards Card */}
          <motion.div
            className="glass-card"
            style={{ marginBottom: '2rem' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ color: 'var(--accent-cyan)' }}><Award size={28}/></div>
              <h3 style={{ fontSize: '1.5rem' }}>Honors & Awards</h3>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1.2rem', color: 'var(--text-muted)' }}>
              {portfolioConfig.awards.map((award, i) => (
                <li key={i}>{award}</li>
              ))}
            </ul>
          </motion.div>

          {/* Education Card */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ color: 'var(--text-main)' }}><GraduationCap size={28}/></div>
              <h3 style={{ fontSize: '1.5rem' }}>Education</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {Array.isArray(portfolioConfig.education) ? (
                portfolioConfig.education.map((edu, i) => (
                  <div key={i} style={{ borderLeft: '2px solid rgba(0, 242, 254, 0.3)', paddingLeft: '1rem' }}>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)', margin: '0 0 0.2rem' }}>{edu.degree}</h4>
                    <p style={{ color: 'var(--text-muted)', margin: '0 0 0.2rem', fontSize: '0.9rem' }}>{edu.institution}</p>
                    <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>
                      {edu.grade && <span>{edu.grade}</span>}
                      {edu.period && <span>• {edu.period}</span>}
                    </div>
                  </div>
                ))
              ) : (
                <div>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>{portfolioConfig.education.degree}</h4>
                  <p style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>{portfolioConfig.education.institution}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Certifications;
