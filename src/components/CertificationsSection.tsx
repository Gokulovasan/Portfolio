import React from 'react';
import { Award } from 'lucide-react';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  description?: string;
  skills: string[];
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'ibm-virtual-agents',
    title: 'IBM TechXchange Dev: Virtual Agents',
    issuer: 'IBM',
    issueDate: 'Jan 2025 – Feb 2025',
    description: 'Built and configured autonomous conversational virtual agents during the IBM TechXchange Dev Day workspace.',
    skills: ['IBM Watson', 'Virtual Agents', 'NLP', 'Conversational AI'],
  },
  {
    id: 'cisco-ccna',
    title: 'Cisco Certified Network Associate (CCNA 1, 2, 3)',
    issuer: 'Cisco Networking Academy',
    issueDate: '2023 – Present',
    description: 'Comprehensive mastery in enterprise networking, IP routing, switching, subnets, security fundamentals, and network automation.',
    skills: ['CCNA 1', 'CCNA 2', 'CCNA 3', 'Routing & Switching', 'TCP/IP Network Security'],
  },
  {
    id: 'oracle-foundations-associate',
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle',
    issueDate: 'Jan 2024 – Jan 2025',
    description: 'Demonstrated foundational knowledge of cloud concepts, core OCI architecture, databases, and security compliance.',
    skills: ['Oracle Cloud Infrastructure', 'Cloud Security', 'Database Management'],
  },
  {
    id: 'oci-sunbird-ed-specialty',
    title: 'Oracle Cloud Infrastructure for Sunbird Ed Specialty',
    issuer: 'Oracle',
    issueDate: 'Jan 2024 – May 2024',
    description: 'Specialized certification focused on deploying and optimizing Sunbird Ed architecture on Oracle Cloud Infrastructure.',
    skills: ['OCI Infrastructure', 'Cloud Architecture', 'DevOps Engine'],
  },
  {
    id: 'aicte-industrial-automation',
    title: 'Industrial Automation Virtual Internship',
    issuer: 'AICTE',
    issueDate: 'May 2024',
    description: 'Virtual industrial automation program covering low-level embedded controllers, telemetry systems, and automated workflows.',
    skills: ['Industrial Automation', 'Embedded Systems', 'Process Control'],
  },
];

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-16 bg-[#FBF9F5] text-[#191919]">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-serif font-bold text-[#191919] mb-8 flex items-center gap-2">
          <Award className="w-6 h-6 text-[#CC6B49]" />
          Certifications & Credentials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-2xl p-6 shadow-sm hover:border-[#D97757] transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg text-[#191919] leading-snug">
                  {cert.title}
                </h3>
              </div>
              <p className="text-xs font-mono text-[#D97757] mb-3">
                {cert.issuer} • {cert.issueDate}
              </p>
              {cert.description && (
                <p className="text-sm text-[#55524D] mb-4">
                  {cert.description}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center text-xs px-2.5 py-0.5 rounded-full bg-[#F4F1EA] text-[#55524D] border border-[#E5E0D8]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};