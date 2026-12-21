import { forwardRef } from 'react';
import { ASSETS, CONTACT_INFO, type Language } from '../data/portfolioData';

interface CvDocumentProps {
  lang: Language;
}

interface CvLocaleData {
  nameFirst: string;
  nameLast: string;
  role: string;
  summary: string[];
  contactHeading: string;
  competencesHeading: string;
  competences: string[];
  researchHeading: string;
  research: string[];
  experienceHeading: string;
  experiences: {
    header: string;
    period: string;
    bullets: string[];
  }[];
  educationHeading: string;
  education: {
    header: string;
    period: string;
    note?: string;
  }[];
  languageHeading: string;
  languages: string[];
}

const CV_DATA: Record<Language, CvLocaleData> = {
  en: {
    nameFirst: 'JUNHEE',
    nameLast: 'LEE',
    role: 'VERIFICATION ENGINEER',
    summary: [
      'Verification Engineer with 6 years of professional growth at Samsung Electronics. Expert in digital hardware verification with a strength for problem-solving and technology integration.',
      'Currently transitioning into the energy sector to specialize in power electronics and future power systems.',
    ],
    contactHeading: 'CONTACT',
    competencesHeading: 'COMPETENCES',
    competences: [
      'Programming Languages\n(SystemVerilog, Verilog, C/C++)',
      'Universal Verification\nMethodology (UVM)',
    ],
    researchHeading: 'RESEARCH INTERESTS',
    research: [
      'Control Engineering',
      'Energy System',
      'Power Electronics & Control',
      'Power System',
    ],
    experienceHeading: 'PROFESSIONAL EXPERIENCE',
    experiences: [
      {
        header: 'SAMSUNG Electronics / Verification engineer',
        period: 'Feb 2019 - Aug 2025 (6 years)',
        bullets: [
          'Proven understanding of digital hardware design and verification (Verilog/SystemVerilog HDL).',
          'Architecting and developing SystemVerilog/Verilog test benches and debugging to test failures and issues.',
          'Experience in SoC, Mobile CIS, Auto CIS, IP verification using UVM and Embedded Low-level programming experience including C/C++.',
        ],
      },
      {
        header: 'SAMSUNG Electronics / Electronic circuit designer, internship',
        period: 'Jul 2018 - Sep 2018',
        bullets: ['Experience in Digital TV SoC IP design using Verilog/C.'],
      },
    ],
    educationHeading: 'EDUCATION',
    education: [
      {
        header: 'Hongik University / Bachelor (Electrical and Electronic Engineering)',
        period: 'Mar 2013 - Feb 2019',
        note: 'Relevant Coursework: Control Theory, Power System Analysis, Physical Electronics, Energy System Engineering',
      },
      {
        header: 'IIEF Strasbourg / French Language Studies DUEF B2',
        period: 'Sep 2025 - Jul 2026',
      },
      {
        header: 'Toulouse INP / Master of Science (Electrical Energy System)',
        period: 'Sep 2026 - In Progress',
      },
    ],
    languageHeading: 'LANGUAGE',
    languages: [
      'English : Advanced ( IELTS Academic : Band 7.0 )',
      'French : Intermediate ( DELF B2 )',
      'Korean : Native',
    ],
  },

  fr: {
    nameFirst: 'JUNHEE',
    nameLast: 'LEE',
    role: 'INGÉNIEUR VÉRIFICATION',
    summary: [
      'Ingénieur Vérification fort de 6 années d’expérience chez Samsung Electronics. Spécialiste de la vérification matérielle numérique, reconnu pour sa rigueur d’analyse, sa résolution de problèmes et l’intégration technologique.',
      'Actuellement en transition vers le secteur de l’énergie afin de me spécialiser en électronique de puissance et systèmes électriques futurs.',
    ],
    contactHeading: 'CONTACT',
    competencesHeading: 'COMPÉTENCES',
    competences: [
      'Langages de programmation\n(SystemVerilog, Verilog, C/C++)',
      'Universal Verification\nMethodology (UVM)',
    ],
    researchHeading: 'INTÉRÊTS DE RECHERCHE',
    research: [
      'Automatique & Commande',
      'Systèmes Énergétiques',
      'Électronique de Puissance & Contrôle',
      'Réseaux Électriques',
    ],
    experienceHeading: 'EXPÉRIENCE PROFESSIONNELLE',
    experiences: [
      {
        header: 'SAMSUNG Electronics / Ingénieur Vérification',
        period: 'Fév 2019 - Août 2025 (6 ans)',
        bullets: [
          'Maîtrise éprouvée de la conception et de la vérification matérielle numérique (Verilog/SystemVerilog HDL).',
          'Architecture et développement de bancs de test SystemVerilog/Verilog et débogage des défaillances et anomalies.',
          'Expérience en vérification SoC, Mobile CIS, Auto CIS et IP avec UVM, ainsi qu’en programmation embarquée bas niveau C/C++.',
        ],
      },
      {
        header: 'SAMSUNG Electronics / Concepteur de circuits électroniques (Stage)',
        period: 'Juil 2018 - Sep 2018',
        bullets: ['Conception d’IP SoC pour télévision numérique en Verilog/C.'],
      },
    ],
    educationHeading: 'FORMATION',
    education: [
      {
        header: 'Hongik University / Licence (Génie Électrique et Électronique)',
        period: 'Mar 2013 - Fév 2019',
        note: 'Cours principaux : Automatique, Analyse des réseaux électriques, Électronique physique, Ingénierie des systèmes énergétiques',
      },
      {
        header: 'IIEF Strasbourg / Études de langue française DUEF B2',
        period: 'Sep 2025 - Juil 2026',
      },
      {
        header: 'Toulouse INP - ENSEEIHT / Master of Science (Electrical Energy System)',
        period: 'Sep 2026 - En cours',
      },
    ],
    languageHeading: 'LANGUES',
    languages: [
      'Anglais : Avancé ( IELTS Academic : Band 7.0 )',
      'Français : Intermédiaire ( DELF B2 )',
      'Coréen : Langue maternelle',
    ],
  },

  kr: {
    nameFirst: '이준희',
    nameLast: 'JUNHEE LEE',
    role: '검증 엔지니어 (VERIFICATION ENGINEER)',
    summary: [
      '삼성전자에서 6년간 디지털 하드웨어 검증 엔지니어로 성장했습니다. 문제 해결과 기술 통합에 강점을 가진 디지털 하드웨어 검증 전문가입니다.',
      '현재 전력전자 및 미래 전력 시스템을 전문으로 연구하고 실무에 기여하기 위해 에너지 분야로 전환하고 있습니다.',
    ],
    contactHeading: '연락처',
    competencesHeading: '핵심 역량',
    competences: [
      '프로그래밍 언어\n(SystemVerilog, Verilog, C/C++)',
      'Universal Verification\nMethodology (UVM)',
    ],
    researchHeading: '연구 관심 분야',
    research: [
      '제어공학 (Control Engineering)',
      '에너지 시스템 (Energy System)',
      '전력전자 및 제어 (Power Electronics)',
      '전력 시스템 (Power System)',
    ],
    experienceHeading: '경력 사항',
    experiences: [
      {
        header: 'SAMSUNG Electronics (삼성전자) / 검증 엔지니어',
        period: '2019년 2월 – 2025년 8월 (6년)',
        bullets: [
          '디지털 하드웨어 설계 및 검증 (Verilog / SystemVerilog HDL)에 대한 탄탄한 실무 이해.',
          'SystemVerilog/Verilog 테스트벤치 설계·개발 및 오류/이슈 디버깅 수행.',
          'UVM 기반 SoC, Mobile CIS, Auto CIS, IP 검증 및 C/C++ 저수준 임베디드 프로그래밍 경험.',
        ],
      },
      {
        header: 'SAMSUNG Electronics (삼성전자) / 전자회로 설계 (인턴)',
        period: '2018년 7월 – 2018년 9월',
        bullets: ['Verilog/C를 활용한 디지털 TV SoC IP 설계 실무 경험.'],
      },
    ],
    educationHeading: '학력 사항',
    education: [
      {
        header: '홍익대학교 (Hongik University) / 학사 (전기전자공학부)',
        period: '2013년 3월 – 2019년 2월',
        note: '주요 이수 과목: 제어공학, 전력계통해석, 물리전자, 에너지시스템공학',
      },
      {
        header: 'IIEF Strasbourg (스트라스부르 대학교) / 프랑스어 과정 DUEF B2',
        period: '2025년 9월 – 2026년 7월',
      },
      {
        header: 'Toulouse INP - ENSEEIHT / 석사 (Electrical Energy System)',
        period: '2026년 9월 – 진행 중',
      },
    ],
    languageHeading: '어학 능력',
    languages: [
      '영어 : 상급 ( IELTS Academic : Band 7.0 )',
      '프랑스어 : 중급 ( DELF B2 )',
      '한국어 : 원어민',
    ],
  },
};

/**
 * Exact A4 (794x1123px at 96dpi) printable/exportable CV document styled
 * faithfully after Junhee Lee's original uploaded PDF layout.
 * Uses explicit hex colors so html2canvas-pro PDF generation never hits
 * Tailwind v4 oklch parsing edge cases.
 */
export const CvDocument = forwardRef<HTMLDivElement, CvDocumentProps>(
  function CvDocument({ lang }, ref) {
    const data = CV_DATA[lang];
    const isKorean = lang === 'kr';

    return (
      <div
        ref={ref}
        style={{
          width: '794px',
          height: '1123px',
          display: 'flex',
          backgroundColor: '#FFFFFF',
          color: '#2B3340',
          fontFamily: isKorean
            ? "'Noto Sans KR', 'DM Sans', sans-serif"
            : "'DM Sans', 'Noto Sans KR', sans-serif",
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Left Slate-Navy Sidebar (matches original CV PDF aesthetic) */}
        <div
          style={{
            width: '266px',
            flexShrink: 0,
            backgroundColor: '#2E3746',
            color: '#F1F5F9',
            padding: '44px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '34px',
            boxSizing: 'border-box',
          }}
        >
          {/* Circular B&W Portrait */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '176px',
                height: '176px',
                borderRadius: '9999px',
                overflow: 'hidden',
                backgroundColor: '#1E2530',
                border: '3px solid rgba(255,255,255,0.14)',
              }}
            >
              <img
                src={ASSETS.portrait}
                alt="Junhee Lee"
                crossOrigin="anonymous"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 28%',
                  filter: 'grayscale(100%) contrast(1.06)',
                }}
              />
            </div>
          </div>

          {/* Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.09em',
                color: '#FFFFFF',
                borderBottom: '1px solid rgba(255,255,255,0.45)',
                paddingBottom: '6px',
              }}
            >
              {data.contactHeading}
            </div>
            <div
              style={{
                fontSize: '12px',
                lineHeight: 1.65,
                color: '#E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <span>{CONTACT_INFO.address}</span>
              <span>{CONTACT_INFO.phoneDisplay}</span>
              <span>{CONTACT_INFO.email}</span>
              <span style={{ fontSize: '10.5px', color: '#CBD5E1', wordBreak: 'break-all', marginTop: '4px' }}>
                linkedin.com/in/junhee-lee-8809a9303
              </span>
            </div>
          </div>

          {/* Competences */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.09em',
                color: '#FFFFFF',
                borderBottom: '1px solid rgba(255,255,255,0.45)',
                paddingBottom: '6px',
              }}
            >
              {data.competencesHeading}
            </div>
            <div
              style={{
                fontSize: '12px',
                lineHeight: 1.65,
                color: '#E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {data.competences.map((item, i) => (
                <div key={i} style={{ whiteSpace: 'pre-line' }}>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Research Interests */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.09em',
                color: '#FFFFFF',
                borderBottom: '1px solid rgba(255,255,255,0.45)',
                paddingBottom: '6px',
              }}
            >
              {data.researchHeading}
            </div>
            <div
              style={{
                fontSize: '12px',
                lineHeight: 1.7,
                color: '#E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              {data.research.map((item, i) => (
                <div key={i}>{item}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Clean White Main Content */}
        <div
          style={{
            flex: 1,
            padding: '50px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            boxSizing: 'border-box',
            backgroundColor: '#FFFFFF',
          }}
        >
          {/* Header Name & Role */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                fontFamily: isKorean
                  ? "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif"
                  : "'Plus Jakarta Sans', sans-serif",
                fontSize: isKorean ? '38px' : '42px',
                lineHeight: 1.05,
                letterSpacing: isKorean ? '0.02em' : '0.06em',
                color: '#252F3F',
                display: 'flex',
                alignItems: 'baseline',
                gap: '12px',
              }}
            >
              <span style={{ fontWeight: 700, fontStyle: isKorean ? 'normal' : 'italic' }}>
                {data.nameFirst}
              </span>
              <span
                style={{
                  fontWeight: 400,
                  fontSize: isKorean ? '24px' : '42px',
                  fontStyle: isKorean ? 'normal' : 'italic',
                  color: '#5B6474',
                }}
              >
                {data.nameLast}
              </span>
            </div>

            <div
              style={{
                fontSize: '12.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#1F2937',
              }}
            >
              {data.role}
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                marginTop: '6px',
                fontSize: '12.5px',
                lineHeight: 1.65,
                color: '#3E4652',
              }}
            >
              {data.summary.map((p, i) => (
                <p key={i} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#252F3F',
                borderBottom: '1.5px solid #2E3746',
                paddingBottom: '6px',
              }}
            >
              {data.experienceHeading}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.experiences.map((exp, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#1F2937' }}>
                    {exp.header}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#525B6B', fontWeight: 500 }}>
                    {exp.period}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                      marginTop: '4px',
                      fontSize: '12px',
                      lineHeight: 1.6,
                      color: '#3E4652',
                    }}
                  >
                    {exp.bullets.map((b, bi) => (
                      <div key={bi}>{b}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#252F3F',
                borderBottom: '1.5px solid #2E3746',
                paddingBottom: '6px',
              }}
            >
              {data.educationHeading}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {data.education.map((edu, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#1F2937', lineHeight: 1.45 }}>
                    {edu.header}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#525B6B' }}>{edu.period}</div>
                  {edu.note && (
                    <div
                      style={{
                        fontSize: '11.5px',
                        lineHeight: 1.55,
                        color: '#4B5563',
                        marginTop: '2px',
                      }}
                    >
                      {edu.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Language */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: 'auto' }}>
            <div
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#252F3F',
                borderBottom: '1.5px solid #2E3746',
                paddingBottom: '6px',
              }}
            >
              {data.languageHeading}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
                fontSize: '12px',
                color: '#2B3340',
                fontWeight: 500,
              }}
            >
              {data.languages.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
