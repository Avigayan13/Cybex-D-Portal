import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  Crown, 
  GraduationCap, 
  Globe2, 
  Award,
  Terminal,
  BookOpen
} from 'lucide-react';

const DEFAULT_MEMBERS = [
  {
    id: "avigayan-jana",
    name: "AVIGAYAN JANA",
    shortName: "Avigayan",
    role: "Class Representative • Lead Portal Architect",
    department: "B.Tech CSE (Cyber Security) • 2024–2028",
    rollNumber: "AP26110090265",
    email: "avigayan_jana@srmap.edu.in",
    badge: "HEAD CR",
    badgeIcon: Crown,
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    glowColor: "rgba(56, 189, 248, 0.4)",
    borderColor: "border-sky-400/40",
    bio: "Driving section technology operations, student portal development, timetable tracking, and grievance management.",
    skills: ["Full Stack", "System Architecture", "Leadership", "Security"],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "rajdeep-paudel",
    name: "RAJDEEP PAUDEL",
    shortName: "Rajdeep",
    role: "Class Representative • Academic & Exam Coordinator",
    department: "B.Tech CSE (Cyber Security) • 2024–2028",
    rollNumber: "AP26110090269",
    email: "rajdeep_paudel@srmap.edu.in",
    badge: "ACADEMIC CR",
    badgeIcon: BookOpen,
    gradient: "from-purple-400 via-indigo-500 to-pink-500",
    glowColor: "rgba(168, 85, 247, 0.4)",
    borderColor: "border-purple-400/40",
    bio: "Liaison between faculty and Section-D students, managing exam timelines, syllabus updates, and peer review schedules.",
    skills: ["Faculty Liaison", "Curriculum", "Exam Coordination"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "maxwel-moonga",
    name: "MAXWEL MOONGA",
    shortName: "Maxwel",
    role: "Student Representative • Global & Community Outreach",
    department: "B.Tech CSE (Cyber Security) • 2024–2028",
    rollNumber: "AP26110090271",
    email: "maxwel_moonga@srmap.edu.in",
    badge: "GLOBAL REP",
    badgeIcon: Globe2,
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    glowColor: "rgba(52, 211, 153, 0.4)",
    borderColor: "border-emerald-400/40",
    bio: "Fostering cross-cultural peer learning, cyber security study sprints, and seamless onboarding for international students.",
    skills: ["Community Building", "Cyber Studies", "Peer Mentorship"],
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "faculty-mentors",
    name: "FACULTY ADVISORY",
    shortName: "Faculty",
    role: "Academic Guidance • Department of CSE",
    department: "School of Engineering & Sciences • SRM AP",
    rollNumber: "SRMAP-CSE-DEPT",
    email: "cse.dept@srmap.edu.in",
    badge: "FACULTY MENTOR",
    badgeIcon: GraduationCap,
    gradient: "from-amber-400 via-orange-500 to-red-500",
    glowColor: "rgba(251, 191, 36, 0.4)",
    borderColor: "border-amber-400/40",
    bio: "Guiding CSE Section D across C programming fundamentals, calculus, engineering physics, and cyber defense foundations.",
    skills: ["C Programming", "Discrete Math", "Physics", "Academic Mentorship"],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  }
];

export default function HoverMember({
  defaultName = "CYBEX D COUNCIL",
  defaultSubtitle = "Official Class Representatives & Section Coordinators",
  teamMembers = DEFAULT_MEMBERS
}) {
  const [activeMember, setActiveMember] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (email, id, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const currentDisplay = activeMember || {
    name: defaultName,
    role: defaultSubtitle,
    department: "SRM University AP • CSE Section D",
    rollNumber: "58 Students Strong",
    email: "contact@cybex-d.srmap.edu.in",
    badge: "CLASS LEADERSHIP",
    badgeIcon: ShieldCheck,
    gradient: "from-white via-zinc-200 to-zinc-400",
    glowColor: "rgba(255, 255, 255, 0.25)",
    borderColor: "border-white/20"
  };

  const DisplayBadgeIcon = currentDisplay.badgeIcon || ShieldCheck;

  return (
    <section className="relative w-full py-16 sm:py-24 overflow-hidden border-t border-white/10 bg-black selection:bg-white selection:text-black">
      {/* Background Ambient Aura */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full blur-[130px] opacity-25 pointer-events-none transition-all duration-700 ease-out"
        style={{
          background: activeMember 
            ? activeMember.glowColor 
            : "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(56,189,248,0.1) 60%, transparent 100%)"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Typography Showcase Header (Skiper6 Signature Effect) */}
        <div className="text-center mb-12 sm:mb-16">
          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass border border-white/15 text-xs font-black uppercase tracking-widest text-zinc-300 mb-6 transition-all duration-500">
            <DisplayBadgeIcon className="w-3.5 h-3.5 text-white animate-pulse" />
            <span className="bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              {currentDisplay.badge}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </div>

          {/* Kinetic Big Name Typography */}
          <div className="h-24 sm:h-32 flex items-center justify-center overflow-hidden">
            <h2 
              key={currentDisplay.name}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase transition-all duration-500 transform animate-in fade-in slide-in-from-bottom-4"
              style={{
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
              }}
            >
              <span className={`bg-gradient-to-r ${currentDisplay.gradient} bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(255,255,255,0.2)]`}>
                {currentDisplay.name}
              </span>
            </h2>
          </div>

          {/* Dynamic Role & Meta Information */}
          <div className="min-h-[56px] flex flex-col items-center justify-center space-y-1 mt-2">
            <p className="text-sm sm:text-base md:text-lg text-zinc-300 font-semibold tracking-wide flex items-center justify-center gap-2">
              <span>{currentDisplay.role}</span>
            </p>
            <p className="text-xs text-zinc-500 font-mono tracking-wider flex items-center justify-center gap-3">
              <span>{currentDisplay.department}</span>
              <span className="text-zinc-700">•</span>
              <span className="text-zinc-400 font-bold">{currentDisplay.rollNumber}</span>
            </p>
          </div>
        </div>

        {/* Members Cards Row / Grid (Hover to Reveal) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {teamMembers.map((member) => {
            const isActive = activeMember?.id === member.id;
            const isAnyActive = activeMember !== null;
            const isFaded = isAnyActive && !isActive;
            const MemberIcon = member.badgeIcon;

            return (
              <div
                key={member.id}
                onMouseEnter={() => setActiveMember(member)}
                onMouseLeave={() => setActiveMember(null)}
                onClick={() => setActiveMember(isActive ? null : member)}
                className={`group relative rounded-3xl p-5 cursor-pointer transition-all duration-500 ease-out select-none
                  ${isActive 
                    ? "liquid-glass-interactive -translate-y-3 scale-[1.03] shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-20" 
                    : isFaded 
                    ? "liquid-glass opacity-40 scale-[0.97] blur-[0.3px]" 
                    : "liquid-glass hover:-translate-y-1.5"
                  }
                  border ${isActive ? member.borderColor : "border-white/10"}
                `}
                style={{
                  boxShadow: isActive ? `0 0 35px ${member.glowColor}` : undefined
                }}
              >
                {/* Active Member Top Glow Bar */}
                <div 
                  className={`absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r ${member.gradient} rounded-full transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Card Header: Role Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                    isActive 
                      ? "bg-white/10 text-white border-white/30" 
                      : "bg-white/5 text-zinc-400 border-white/10"
                  } transition-colors`}>
                    <MemberIcon className="w-3 h-3 text-zinc-300" />
                    <span>{member.badge}</span>
                  </span>

                  <span className="text-[11px] font-mono text-zinc-500 font-semibold group-hover:text-zinc-300 transition-colors">
                    Sec-D
                  </span>
                </div>

                {/* Avatar Portrait with Glass Frame & Image Reveal */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-zinc-900 border border-white/10 group-hover:border-white/25 transition-all">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                      isActive 
                        ? "scale-110 filter contrast-110 brightness-105" 
                        : "scale-100 filter grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105"
                    }`}
                    onError={(e) => {
                      // Fallback stylized SVG avatar if image fails to load
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />

                  {/* Fallback stylized avatar box */}
                  <div 
                    style={{ display: 'none' }} 
                    className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-black text-white p-4`}
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-black font-black text-xl mb-2 shadow-lg`}>
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span className="text-xs font-bold text-zinc-300">{member.shortName}</span>
                  </div>

                  {/* Glass Shimmer Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Corner Accent Badge */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-white/90 backdrop-blur-md bg-black/40 px-2.5 py-1 rounded-xl border border-white/15">
                    <span className="font-mono text-[10px] text-zinc-300">{member.rollNumber}</span>
                    <span className="text-[10px] font-bold text-white flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Active
                    </span>
                  </div>
                </div>

                {/* Member Identity & Bio */}
                <div className="space-y-2">
                  <h3 className="text-base font-black text-white tracking-tight group-hover:text-white flex items-center justify-between">
                    <span>{member.shortName}</span>
                    <span className="text-xs text-zinc-500 font-normal">→</span>
                  </h3>

                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed font-normal">
                    {member.bio}
                  </p>

                  {/* Skills / Focus Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {member.skills.slice(0, 3).map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-zinc-400 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Drawer (Copy Email / Contact) */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={(e) => handleCopy(member.email, member.id, e)}
                    className="flex-1 py-1.5 px-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    title="Copy official institutional email"
                  >
                    {copiedId === member.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 text-[11px] font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-[11px]">Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${member.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition cursor-pointer"
                    title={`Email ${member.shortName}`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Interactive Helper Instruction */}
        <div className="text-center mt-10">
          <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-3 h-3 text-white/40" />
            <span>Hover or tap to reveal coordinator profiles • Instant email access</span>
          </p>
        </div>

      </div>
    </section>
  );
}
