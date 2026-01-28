
import React from 'react';
import { ResumeData, TemplateId } from '../types';

interface TemplateProps {
  data: ResumeData;
}

const ModernTemplate: React.FC<TemplateProps> = ({ data }) => (
  <div className="template-modern bg-white p-8 shadow-sm min-h-[1056px]">
    <header className="border-b-2 border-pink-600 pb-4 mb-6">
      <h1 className="text-4xl font-bold uppercase tracking-tight text-slate-900">{data.fullName}</h1>
      <div className="text-slate-600 mt-2 flex flex-wrap gap-x-4 text-sm font-medium">
        <span className="text-pink-700">{data.email}</span>
        <span>{data.phone}</span>
        <span>{data.location}</span>
        {data.linkedin && <span className="text-green-600">LinkedIn: {data.linkedin}</span>}
      </div>
    </header>

    <section className="mb-6">
      <h2 className="text-lg font-bold text-pink-700 uppercase mb-2 border-b border-green-100">Summary</h2>
      <p className="text-slate-700 text-sm leading-relaxed">{data.summary}</p>
    </section>

    <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2">
        <section className="mb-6">
          <h2 className="text-lg font-bold text-pink-700 uppercase mb-3 border-b border-green-100">Professional Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-800">{exp.position}</h3>
                <span className="text-xs text-pink-500 font-medium bg-pink-50 px-2 py-0.5 rounded">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="text-sm italic text-slate-600 mb-1">{exp.company}, {exp.location}</div>
              <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </section>
      </div>

      <div className="col-span-1">
        <section className="mb-6">
          <h2 className="text-lg font-bold text-pink-700 uppercase mb-2 border-b border-green-100">Skills</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.skills.map((skill, i) => (
              <span key={i} className="px-2 py-1 bg-pink-50 text-pink-800 text-xs rounded font-medium border border-pink-100">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-bold text-pink-700 uppercase mb-2 border-b border-green-100">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="text-sm font-bold text-slate-800">{edu.degree} in {edu.field}</div>
              <div className="text-xs text-slate-600">{edu.school}</div>
              <div className="text-xs text-green-600 italic">{edu.graduationDate}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  </div>
);

const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => (
  <div className="template-classic bg-white p-12 shadow-sm min-h-[1056px] text-center">
    <header className="mb-8 border-b-2 border-double border-pink-200 pb-4">
      <h1 className="text-3xl font-bold uppercase mb-2 text-slate-900 tracking-widest">{data.fullName}</h1>
      <p className="text-sm text-pink-700 uppercase tracking-widest">
        {data.location} | {data.phone} | {data.email}
      </p>
    </header>

    <div className="text-left">
      <section className="mb-8">
        <h2 className="text-sm font-bold border-b border-pink-600 mb-2 uppercase tracking-widest text-pink-800">Professional Summary</h2>
        <p className="text-sm leading-relaxed text-slate-800">{data.summary}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-bold border-b border-pink-600 mb-2 uppercase tracking-widest text-pink-800">Experience</h2>
        {data.experience.map((exp) => (
          <div key={exp.id} className="mb-5">
            <div className="flex justify-between font-bold text-sm">
              <span className="text-pink-800">{exp.company}</span>
              <span className="text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
            </div>
            <div className="flex justify-between text-sm italic mb-1 text-slate-600">
              <span className="text-green-700 font-semibold">{exp.position}</span>
              <span>{exp.location}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-800">{exp.description}</p>
          </div>
        ))}
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-bold border-b border-pink-600 mb-2 uppercase tracking-widest text-pink-800">Skills</h2>
        <p className="text-sm leading-relaxed text-slate-800">{data.skills.join(', ')}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-bold border-b border-pink-600 mb-2 uppercase tracking-widest text-pink-800">Education</h2>
        {data.education.map((edu) => (
          <div key={edu.id} className="flex justify-between text-sm mb-2">
            <div>
              <span className="font-bold text-pink-800">{edu.school}</span>, {edu.degree} in {edu.field}
            </div>
            <span className="italic text-slate-500">{edu.graduationDate}</span>
          </div>
        ))}
      </section>
    </div>
  </div>
);

const CreativeTemplate: React.FC<TemplateProps> = ({ data }) => (
  <div className="template-modern bg-white shadow-sm min-h-[1056px] flex">
    <aside className="w-1/3 bg-gradient-to-b from-pink-700 to-green-600 text-white p-8 shadow-inner">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-black mb-1 drop-shadow-md">{data.fullName}</h1>
        <p className="text-pink-200 font-bold uppercase tracking-widest text-[10px]">{data.jobTitle}</p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase text-white/70 mb-2 border-b border-white/20 pb-1">Contact</h3>
          <div className="text-xs space-y-1">
            <p className="hover:text-pink-200 transition-colors">{data.email}</p>
            <p>{data.phone}</p>
            <p>{data.location}</p>
            {data.website && <p className="truncate">{data.website}</p>}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase text-white/70 mb-2 border-b border-white/20 pb-1">Skills</h3>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((s, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 bg-white/10 rounded text-pink-100 backdrop-blur-sm border border-white/10">{s}</span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase text-white/70 mb-2 border-b border-white/20 pb-1">Education</h3>
          {data.education.map(edu => (
            <div key={edu.id} className="mb-3 text-xs">
              <p className="font-bold text-pink-200">{edu.degree}</p>
              <p className="text-white/90">{edu.school}</p>
              <p className="text-white/60 italic">{edu.graduationDate}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>

    <main className="w-2/3 p-10 bg-white text-slate-900">
      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
          <span className="w-8 h-1 bg-pink-600 inline-block"></span>
          Profile
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">{data.summary}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-1 bg-green-500 inline-block"></span>
          Experience
        </h2>
        <div className="space-y-6">
          {data.experience.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-900 text-sm">{exp.position}</h4>
                <span className="text-[10px] font-bold text-pink-700 uppercase tracking-tighter bg-pink-50 px-2 py-0.5 rounded">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-xs font-bold text-pink-600 mb-2 uppercase">{exp.company}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {data.projects.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-1 bg-pink-400 inline-block"></span>
            Key Projects
          </h2>
          <div className="space-y-4">
            {data.projects.map(p => (
              <div key={p.id}>
                <h4 className="font-bold text-sm text-slate-900">{p.name}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  </div>
);

const TemplateRenderer: React.FC<{ data: ResumeData, templateId: TemplateId }> = ({ data, templateId }) => {
  switch (templateId) {
    case 'modern': return <ModernTemplate data={data} />;
    case 'classic': return <ClassicTemplate data={data} />;
    case 'creative': return <CreativeTemplate data={data} />;
    default: return <ModernTemplate data={data} />;
  }
};

export default TemplateRenderer;
