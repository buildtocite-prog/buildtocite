import { RoleLearningProgram, StageAssessmentModule } from './assessments/types';
import { AI_ML_ENGINEER_PROGRAM, DATA_SCIENTIST_PROGRAM } from './assessments/batch01';
import { DATA_ENGINEER_PROGRAM, SOFTWARE_ENGINEER_PROGRAM } from './assessments/batch02';
import { SOFTWARE_ARCHITECT_PROGRAM, CLOUD_ENGINEER_PROGRAM } from './assessments/batch03';
import { DEVOPS_ENGINEER_PROGRAM, CYBERSECURITY_ENGINEER_PROGRAM } from './assessments/batch04';
import { BLOCKCHAIN_ENGINEER_PROGRAM, HARDWARE_VLSI_ENGINEER_PROGRAM } from './assessments/batch05';
import { PETROLEUM_ENGINEER_PROGRAM, MECHANICAL_ENGINEER_PROGRAM } from './assessments/batch06';
import { ROBOTICS_MECHATRONICS_PROGRAM, MANUFACTURING_PROCESS_PROGRAM } from './assessments/batch07';
import { QUALITY_RELIABILITY_PROGRAM, ELECTRICAL_ENGINEER_PROGRAM } from './assessments/batch08';
import { AEROSPACE_ENGINEER_PROGRAM, CHEMICAL_ENGINEER_PROGRAM } from './assessments/batch09';
import { NUCLEAR_ENGINEER_PROGRAM, CIVIL_STRUCTURAL_PROGRAM } from './assessments/batch10';
import { CAREER_ROADMAPS } from './careers';

export * from './assessments/types';

const EXPLICIT_PROGRAMS: Record<string, RoleLearningProgram> = {
  'ai-ml-engineer': AI_ML_ENGINEER_PROGRAM,
  'data-scientist': DATA_SCIENTIST_PROGRAM,
  'data-engineer': DATA_ENGINEER_PROGRAM,
  'software-engineer': SOFTWARE_ENGINEER_PROGRAM,
  'software-architect': SOFTWARE_ARCHITECT_PROGRAM,
  'cloud-engineer': CLOUD_ENGINEER_PROGRAM,
  'devops-engineer': DEVOPS_ENGINEER_PROGRAM,
  'cybersecurity-engineer': CYBERSECURITY_ENGINEER_PROGRAM,
  'blockchain-engineer': BLOCKCHAIN_ENGINEER_PROGRAM,
  'hardware-vlsi-engineer': HARDWARE_VLSI_ENGINEER_PROGRAM,
  'petroleum-engineer': PETROLEUM_ENGINEER_PROGRAM,
  'mechanical-engineer': MECHANICAL_ENGINEER_PROGRAM,
  'robotics-mechatronics-engineer': ROBOTICS_MECHATRONICS_PROGRAM,
  'manufacturing-process-engineer': MANUFACTURING_PROCESS_PROGRAM,
  'quality-reliability-engineer': QUALITY_RELIABILITY_PROGRAM,
  'electrical-engineer': ELECTRICAL_ENGINEER_PROGRAM,
  'aerospace-engineer': AEROSPACE_ENGINEER_PROGRAM,
  'chemical-engineer': CHEMICAL_ENGINEER_PROGRAM,
  'nuclear-engineer': NUCLEAR_ENGINEER_PROGRAM,
  'civil-structural-engineer': CIVIL_STRUCTURAL_PROGRAM,
};

function buildFallbackProgram(roleId: string): RoleLearningProgram {
  const roadmap = CAREER_ROADMAPS.find((r) => r.id === roleId) || CAREER_ROADMAPS[0];
  const s1 = roadmap.stages[0];
  const s2 = roadmap.stages[1];
  const s3 = roadmap.stages[2];

  const makeStage = (
    num: 1 | 2 | 3,
    code: string,
    title: string,
    dur: string,
    sub: string,
    overview: string,
    activities: string[],
    deliverable: string,
    tutorRole: string,
    tutorPrompt: string
  ): StageAssessmentModule => ({
    stageNumber: num,
    stageCode: code,
    title,
    duration: dur,
    subtitle: sub,
    overview,
    activities,
    deliverable,
    aiTutorRole: tutorRole,
    aiTutorPrompt: tutorPrompt,
    passScore: 20,
    questions: [],
  });

  return {
    roleId: roadmap.id,
    roleTitle: roadmap.title,
    stages: [
      makeStage(
        1,
        'Stage 01 · Core Foundations',
        'Core Foundations',
        s1.duration,
        'Learn the fundamentals',
        `Build a strong foundation in the essential concepts, mathematics, tools (${s1.skills.join(', ')}), and technical knowledge required for ${roadmap.title}.`,
        [
          `Understand fundamental concepts across ${s1.skills.join(', ')}.`,
          'Learn essential tools and core engineering workflows.',
          'Study real-world engineering examples and system architectures.',
          'Complete beginner-level analytical and coding/simulation exercises.',
          'Build small verified practice assignments.',
        ],
        s1.deliverable,
        'AI Foundation Tutor',
        `Act as an expert engineering professor and personal AI tutor specializing in ${roadmap.title}.\nMy goal is to become a skilled ${roadmap.title} from beginner to intermediate level.\nTeach me according to the following learning structure:\n1. Explain each fundamental concept in simple language.\n2. Start with prerequisites and gradually move to advanced concepts.\n3. Provide real-world engineering examples.\n4. Recommend free learning resources and documentation.\n5. Give practical exercises after every topic.\n6. Explain difficult concepts using diagrams, examples, and step-by-step explanations.\n7. Ask me questions to check my understanding.\n8. Evaluate my answers and explain mistakes.\n9. Give me a mini-project related to this topic.\n10. Track my learning progress.\nFor every topic, provide:\n- Topic name\n- Learning objectives\n- Detailed explanation\n- Tools required\n- Practical exercises\n- Expected learning outcome\n- Assessment questions\nDo not skip prerequisites. Teach one topic at a time and wait for my response before proceeding.\nMy target is to complete Stage 01: Core Foundations successfully.`
      ),
      makeStage(
        2,
        'Stage 02 · Production Engineering & Standards',
        'Production Engineering & Standards',
        s2.duration,
        'Develop professional skills',
        `Apply foundational knowledge to realistic ${roadmap.title} problems using ${s2.skills.join(', ')}, industry standards, testing, optimization, and troubleshooting.`,
        [
          'Work on intermediate and advanced engineering exercises.',
          'Understand production industry workflows and compliance standards.',
          `Master professional toolchains (${s2.skills.join(', ')}).`,
          'Practice systematic debugging, benchmarking, and optimization.',
          'Complete a practical end-to-end engineering assignment.',
        ],
        s2.deliverable,
        'AI Professional Engineering Tutor',
        `Act as a senior industry professional and engineering mentor specializing in ${roadmap.title}.\nI have completed the Core Foundations stage. Now train me to work on industry-level engineering problems.\nFollow this structure:\n1. Teach advanced technical concepts.\n2. Explain professional tools and technologies (${s2.skills.join(', ')}).\n3. Demonstrate real-world industry workflows.\n4. Teach applicable industry standards and best practices.\n5. Give realistic engineering problem statements.\n6. Guide me through practical implementation.\n7. Teach debugging, testing, optimization, and troubleshooting.\n8. Provide intermediate and advanced assignments.\n9. Review my work and identify technical weaknesses.\n10. Prepare me for professional technical interviews.\nFor every assignment, provide:\n- Problem statement\n- Requirements\n- Tools and technologies\n- Implementation guidance\n- Testing criteria\n- Expected results\n- Evaluation rubric\nDo not simply provide completed solutions. Encourage me to implement, explain, and defend my decisions.\nMy target is to complete Stage 02: Production Engineering & Standards.`
      ),
      makeStage(
        3,
        'Stage 03 · Capstone Portfolio & ATS Resume',
        'Capstone Portfolio & ATS Resume',
        s3.duration,
        'Become career-ready',
        `Combine skills from Stages 01 and 02 to build an independent ${roadmap.title} capstone project, technical report, portfolio presentation, and ATS-ready resume.`,
        [
          'Build an independent production-grade capstone project.',
          'Document the complete engineering architecture and validation metrics.',
          'Test and benchmark project results against baseline targets.',
          'Prepare a professional technical portfolio and presentation.',
          'Create an ATS-friendly resume and practice technical defense questions.',
        ],
        s3.deliverable,
        'AI Capstone & Career Mentor',
        `Act as a senior engineering project mentor, technical interviewer, and career advisor specializing in ${roadmap.title}.\nI have completed the first two learning stages. Help me demonstrate professional-level practical knowledge.\nGuide me through:\n1. Select a relevant real-world capstone project.\n2. Define the project problem and objectives.\n3. Identify suitable tools and technologies.\n4. Prepare the project architecture and workflow.\n5. Implement the complete project independently.\n6. Perform testing and validation.\n7. Document the technical implementation.\n8. Prepare a professional project report.\n9. Create a portfolio presentation.\n10. Prepare an ATS-friendly resume.\n11. Conduct a technical mock interview.\n12. Evaluate my ability to explain and defend my project.\nEvaluate my work based on technical accuracy, implementation, problem-solving, documentation, and presentation.\nDo not mark my project complete until I provide evidence of implementation and pass the final assessment.\nMy target is to complete Stage 03: Capstone Portfolio & Career Readiness.`
      ),
    ],
  };
}

export function getRoleLearningProgram(roleId: string): RoleLearningProgram {
  return EXPLICIT_PROGRAMS[roleId] || buildFallbackProgram(roleId);
}









