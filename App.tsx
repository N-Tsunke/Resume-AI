
import React, { useState, useCallback, useEffect } from 'react';
import { ResumeData, AtsAnalysis, TemplateId, Experience, Education, Project } from './types';
import { analyzeResumeMatching, optimizeResumeContent } from './services/geminiService';
import TemplateRenderer from './components/TemplateRenderer';
import { 
  Plus, Trash2, Wand2, FileText, Layout, CheckCircle2, 
  AlertCircle, Download, ChevronRight, ChevronLeft, 
  Target, Settings, Send, BarChart3
} from 'lucide-react';

const INITIAL_DATA: ResumeData = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
  summary: '',
  jobTitle: '',
  industry: '',
  careerGoals: '',
  skills: [],
  experience: [],
  education: [],
  projects: []
};

const App: React.FC = () => {
  const [data, setData] = useState<ResumeData>(INITIAL_DATA);
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<AtsAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'experience' | 'skills' | 'analysis'>('info');
  const [template, setTemplate] = useState<TemplateId>('modern');
  const [newSkill, setNewSkill] = useState('');

  const handleInputChange = (field: keyof ResumeData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    setData(prev => ({ ...prev, experience: [newExp, ...prev.experience] }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const deleteExperience = (id: string) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      field: '',
      graduationDate: ''
    };
    setData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    setData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const addSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (newSkill.trim() && !data.skills.includes(newSkill.trim())) {
      setData(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const handleAnalyze = async () => {
    if (!jobDescription) return alert('Please enter a job description first.');
    setIsAnalyzing(true);
    try {
      const result = await analyzeResumeMatching(data, jobDescription);
      setAnalysis(result);
      setActiveTab('analysis');
    } catch (error) {
      console.error(error);
      alert('Analysis failed. Check your API key or connection.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleOptimize = async () => {
    if (!jobDescription) return alert('Please enter a job description first.');
    setIsOptimizing(true);
    try {
      const optimized = await optimizeResumeContent(data, jobDescription);
      setData(optimized);
      const result = await analyzeResumeMatching(optimized, jobDescription);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
      alert('Optimization failed.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleExportHtml = () => {
    const content = document.getElementById('resume-preview')?.innerHTML;
    if (!content) return;
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${data.fullName.replace(/\s+/g, '_')}_Resume.html`;
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30 no-print shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-100">
              <FileText className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-pink-700 to-green-600 bg-clip-text text-transparent leading-none">IntelliResume Pro</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Smart ATS Optimized</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-slate-100 p-1 rounded-lg">
              {(['modern', 'classic', 'creative'] as TemplateId[]).map(t => (
                <button
                  key={t}
                  onClick={() => setTemplate(t)}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                    template === t ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            <button 
              onClick={handlePrint}
              className="px-6 py-2 bg-gradient-to-r from-pink-600 to-green-600 text-white rounded-xl text-sm font-bold hover:from-pink-700 hover:to-green-700 transition-all flex items-center gap-2 shadow-lg shadow-green-100"
            >
              <Download className="w-4 h-4" /> Export PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Editor */}
        <div className="space-y-6 no-print">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-slate-100 bg-slate-50/50">
              <button 
                onClick={() => setActiveTab('info')}
                className={`flex-1 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'info' ? 'border-pink-600 text-pink-700 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                <Target className="w-4 h-4" /> Profile
              </button>
              <button 
                onClick={() => setActiveTab('experience')}
                className={`flex-1 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'experience' ? 'border-green-500 text-green-600 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                <Layout className="w-4 h-4" /> History
              </button>
              <button 
                onClick={() => setActiveTab('skills')}
                className={`flex-1 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'skills' ? 'border-pink-600 text-pink-700 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                <Settings className="w-4 h-4" /> Skills
              </button>
              <button 
                onClick={() => setActiveTab('analysis')}
                className={`flex-1 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'analysis' ? 'border-green-500 text-green-600 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                <BarChart3 className="w-4 h-4" /> Analysis
              </button>
            </div>

            <div className="p-8">
              {/* Profile Information */}
              {activeTab === 'info' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-2">
                      <label className="block text-[10px] font-black text-pink-600 uppercase tracking-widest mb-2">Full Name</label>
                      <input 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none transition-all" 
                        value={data.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-pink-600 uppercase tracking-widest mb-2">Email</label>
                      <input 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none transition-all" 
                        value={data.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-pink-600 uppercase tracking-widest mb-2">Phone</label>
                      <input 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none transition-all" 
                        value={data.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 234 567 890"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-pink-600 uppercase tracking-widest mb-2">Professional Summary</label>
                    <textarea 
                      rows={5}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none resize-none transition-all" 
                      value={data.summary}
                      onChange={(e) => handleInputChange('summary', e.target.value)}
                      placeholder="Experienced professional with expertise in..."
                    />
                  </div>
                </div>
              )}

              {/* Work Experience */}
              {activeTab === 'experience' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-green-600 uppercase tracking-widest">Experience History</h3>
                    <button 
                      onClick={addExperience}
                      className="px-4 py-2 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase hover:bg-green-100 transition-colors flex items-center gap-1.5"
                    >
                      <Plus className="w-3 h-3" /> Add Position
                    </button>
                  </div>
                  {data.experience.map((exp) => (
                    <div key={exp.id} className="p-6 border border-slate-200 rounded-2xl space-y-4 group relative bg-slate-50/30">
                      <button 
                        onClick={() => deleteExperience(exp.id)}
                        className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <label className="block text-[10px] font-black text-green-500 uppercase tracking-widest mb-1.5">Job Title</label>
                          <input 
                            className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm" 
                            value={exp.position}
                            onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                            placeholder="Senior Developer"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[10px] font-black text-green-500 uppercase tracking-widest mb-1.5">Company</label>
                          <input 
                            className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm" 
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                            placeholder="Tech Corp"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[10px] font-black text-green-500 uppercase tracking-widest mb-1.5">Dates</label>
                          <div className="flex items-center gap-2">
                            <input 
                              className="w-full px-2 py-2 bg-white border border-slate-200 rounded-xl text-xs" 
                              value={exp.startDate}
                              onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                              placeholder="Start"
                            />
                            <span className="text-slate-300">—</span>
                            <input 
                              className="w-full px-2 py-2 bg-white border border-slate-200 rounded-xl text-xs" 
                              value={exp.endDate}
                              onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                              disabled={exp.current}
                              placeholder="End"
                            />
                          </div>
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[10px] font-black text-green-500 uppercase tracking-widest mb-1.5">Achievement & Roles</label>
                          <textarea 
                            rows={4}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm resize-none" 
                            value={exp.description}
                            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                            placeholder="Quantify your impact..."
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills and Education */}
              {activeTab === 'skills' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                  <div>
                    <h3 className="text-xs font-black text-pink-700 uppercase tracking-widest mb-4">Competencies</h3>
                    <form onSubmit={addSkill} className="flex gap-2 mb-6">
                      <input 
                        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-400" 
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Press Enter to add skill"
                      />
                      <button 
                        type="submit"
                        className="px-6 py-2 bg-pink-600 text-white rounded-xl text-sm font-black uppercase hover:bg-pink-700 transition-colors shadow-lg shadow-pink-100"
                      >
                        Add
                      </button>
                    </form>
                    <div className="flex flex-wrap gap-2">
                      {data.skills.map(skill => (
                        <span key={skill} className="px-4 py-1.5 bg-pink-50 text-pink-800 rounded-full text-xs font-bold flex items-center gap-2 group border border-pink-200 hover:bg-white transition-all">
                          {skill}
                          <button onClick={() => removeSkill(skill)} className="text-pink-400 group-hover:text-green-500">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xs font-black text-pink-700 uppercase tracking-widest">Education</h3>
                      <button 
                        onClick={addEducation}
                        className="px-4 py-2 bg-pink-50 text-pink-600 rounded-lg text-[10px] font-black uppercase hover:bg-pink-100 transition-colors flex items-center gap-1.5"
                      >
                        <Plus className="w-3 h-3" /> Add
                      </button>
                    </div>
                    <div className="space-y-4">
                      {data.education.map(edu => (
                        <div key={edu.id} className="p-4 border border-slate-200 rounded-2xl bg-slate-50/30 grid grid-cols-2 gap-4">
                          <div className="col-span-2">
                            <input 
                              className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm" 
                              value={edu.school}
                              onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                              placeholder="University Name"
                            />
                          </div>
                          <div>
                            <input 
                              className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm" 
                              value={edu.degree}
                              onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                              placeholder="Degree (e.g. Bachelor's)"
                            />
                          </div>
                          <div>
                            <input 
                              className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm" 
                              value={edu.graduationDate}
                              onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                              placeholder="Graduation Year"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Analysis & Job Matching */}
              {activeTab === 'analysis' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="bg-pink-50 border border-pink-100 rounded-2xl p-6 flex gap-4 items-start shadow-inner">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                      <Target className="text-pink-600 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-pink-900 text-xs uppercase tracking-widest">Target Job Analysis</h4>
                      <p className="text-xs text-pink-700/70 mt-1 font-medium">Paste the job post text below to optimize your keywords and matching score.</p>
                    </div>
                  </div>

                  <textarea 
                    rows={8}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-pink-400 font-mono transition-all"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="[Job Description Content Here]"
                  />

                  <div className="flex gap-4">
                    <button 
                      onClick={handleAnalyze}
                      disabled={isAnalyzing || !jobDescription}
                      className="flex-1 h-14 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
                    >
                      {isAnalyzing ? <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> : <BarChart3 className="w-4 h-4" />}
                      ATS Check
                    </button>
                    <button 
                      onClick={handleOptimize}
                      disabled={isOptimizing || !jobDescription}
                      className="flex-1 h-14 bg-gradient-to-r from-pink-600 to-green-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:from-pink-700 hover:to-green-700 transition-all shadow-xl shadow-green-100 disabled:opacity-50"
                    >
                      {isOptimizing ? <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 className="w-4 h-4" />}
                      AI Rewrite
                    </button>
                  </div>

                  {analysis && (
                    <div className="pt-8 space-y-8 animate-in fade-in zoom-in-95 duration-500">
                      <div className="flex items-center gap-6">
                        <div className="relative w-32 h-32 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90">
                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364.4} strokeDashoffset={364.4 * (1 - analysis.score / 100)} className={`${analysis.score > 80 ? 'text-green-500' : 'text-pink-500'} transition-all duration-1000 ease-out`} />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-3xl font-black text-slate-900">{analysis.score}%</span>
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Match</span>
                          </div>
                        </div>
                        <div className="flex-1 space-y-4">
                           <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Title Alignment</span>
                            {analysis.jobTitleMatch ? <CheckCircle2 className="text-green-500 w-4 h-4" /> : <AlertCircle className="text-pink-500 w-4 h-4" />}
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase">
                              <span>Content Quality</span>
                              <span>{analysis.contentQuality}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div className="bg-pink-500 h-full rounded-full transition-all duration-1000" style={{ width: `${analysis.contentQuality}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 border border-green-100 bg-green-50/30 rounded-2xl">
                          <h5 className="text-[9px] font-black text-green-600 uppercase tracking-widest mb-4">Keywords Found</h5>
                          <div className="flex flex-wrap gap-1.5">
                            {analysis.matchingKeywords.map(kw => (
                              <span key={kw} className="px-2 py-0.5 bg-green-500 text-white text-[9px] font-black rounded uppercase">{kw}</span>
                            ))}
                          </div>
                        </div>
                        <div className="p-5 border border-pink-100 bg-pink-50/30 rounded-2xl">
                          <h5 className="text-[9px] font-black text-pink-600 uppercase tracking-widest mb-4">Keywords Missing</h5>
                          <div className="flex flex-wrap gap-1.5">
                            {analysis.missingKeywords.map(kw => (
                              <span key={kw} className="px-2 py-0.5 bg-pink-500 text-white text-[9px] font-black rounded uppercase">{kw}</span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-slate-900 rounded-3xl shadow-2xl">
                        <h5 className="text-[9px] font-black text-pink-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                           <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse"></div>
                           Strategic Suggestions
                        </h5>
                        <ul className="space-y-3">
                          {analysis.suggestions.map((s, i) => (
                            <li key={i} className="text-xs text-slate-300 flex gap-3 items-start leading-relaxed">
                              <span className="text-green-400 font-black mt-0.5 shrink-0">→</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between px-6">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Draft Auto-Saved</p>
            <div className="flex gap-2">
               <button 
                onClick={() => {
                  const tabs: ('info' | 'experience' | 'skills' | 'analysis')[] = ['info', 'experience', 'skills', 'analysis'];
                  const currentIndex = tabs.indexOf(activeTab);
                  if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1]);
                }}
                disabled={activeTab === 'info'}
                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 disabled:opacity-30 hover:border-pink-200 hover:text-pink-500 transition-all shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  const tabs: ('info' | 'experience' | 'skills' | 'analysis')[] = ['info', 'experience', 'skills', 'analysis'];
                  const currentIndex = tabs.indexOf(activeTab);
                  if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1]);
                }}
                disabled={activeTab === 'analysis'}
                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 disabled:opacity-30 hover:border-green-200 hover:text-green-500 transition-all shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Preview */}
        <div className="relative print-area">
          <div className="sticky top-24">
            <div className="mb-4 no-print flex justify-between items-center px-2">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Real-Time Preview</span>
               <div className="flex gap-1">
                 <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                 <div className="w-2 h-2 rounded-full bg-green-400"></div>
               </div>
            </div>
            <div 
              id="resume-preview"
              className="bg-white rounded-xl shadow-[0_32px_64px_-16px_rgba(236,72,153,0.1)] overflow-hidden ring-1 ring-slate-200 scale-[0.9] origin-top transition-all duration-500 hover:scale-[0.92]"
              style={{ width: '816px', margin: '0 auto' }}
            >
              <TemplateRenderer data={data} templateId={template} />
            </div>
            
            <div className="mt-8 flex justify-center no-print">
               <button 
                onClick={handleExportHtml}
                className="text-[10px] font-black text-slate-400 hover:text-pink-600 uppercase tracking-[0.2em] flex items-center gap-2 transition-colors py-2 px-4 border border-transparent hover:border-pink-100 rounded-full"
              >
                <Send className="w-3 h-3" /> Download Source (HTML)
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action for Mobiles */}
      <div className="fixed bottom-6 right-6 lg:hidden no-print">
        <button 
          onClick={handlePrint}
          className="w-16 h-16 bg-gradient-to-br from-pink-600 to-green-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-300 active:scale-95 transition-transform"
        >
          <Download className="w-6 h-6" />
        </button>
      </div>

      <footer className="py-10 border-t border-slate-100 bg-white no-print mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center">
              <FileText className="text-white w-4 h-4" />
            </div>
            <span className="text-xs font-black text-slate-900 uppercase tracking-widest">IntelliResume</span>
          </div>
          <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-pink-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-green-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-500 transition-colors">Help</a>
          </div>
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Designed for Career Success</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
