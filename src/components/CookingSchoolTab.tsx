import React from 'react';
import { 
  GraduationCap, 
  Clock, 
  Award, 
  Users, 
  BookOpen, 
  CheckCircle2, 
  Calendar, 
  Phone, 
  Sparkles, 
  UtensilsCrossed, 
  Layers
} from 'lucide-react';
import { cookingCourses, businessInfo } from '../data/businessData';
import { CookingCourse } from '../types';

interface CookingSchoolTabProps {
  onEnrollCourse: (course: CookingCourse) => void;
}

export const CookingSchoolTab: React.FC<CookingSchoolTabProps> = ({
  onEnrollCourse
}) => {
  return (
    <div className="space-y-12 py-8 text-[#1A1A1A]" id="cooking-school-tab-content">
      {/* Editorial Header Banner */}
      <div className="border border-[#1A1A1A]/10 bg-[#1A1A1A] text-[#F7F3EE] p-8 sm:p-14 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="bg-[#2E4A31] text-[#F7F3EE] px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-semibold">
              Academy & Masterclass
            </span>
            <span className="text-[10px] uppercase font-sans tracking-widest text-[#C5A059]">
              Kampala, Uganda
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light font-serif tracking-tight leading-tight">
            Godwin Cooking School
          </h2>

          <p className="text-[#F7F3EE]/75 text-sm sm:text-base font-sans leading-relaxed max-w-2xl">
            Kampala's premier culinary training studio led directly by Chef Godwin. Whether you are aiming for executive kitchen leadership, opening a boutique restaurant, or mastering traditional Ugandan Luwombo & pastry techniques.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#F7F3EE]/10">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans text-[#C5A059] block">Certification</span>
              <p className="font-serif text-sm text-[#F7F3EE]">Accredited Diplomas</p>
            </div>
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans text-[#C5A059] block">Class Size</span>
              <p className="font-serif text-sm text-[#F7F3EE]">Max 15 Students</p>
            </div>
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans text-[#C5A059] block">Methodology</span>
              <p className="font-serif text-sm text-[#F7F3EE]">100% Practical Stations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {cookingCourses.map((course) => (
          <div
            key={course.id}
            id={`course-card-${course.id}`}
            className="border border-[#1A1A1A]/10 bg-[#F7F3EE] flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all"
          >
            <div>
              {/* Image & Header */}
              <div className="relative h-60 overflow-hidden bg-stone-200">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                
                <span className="absolute top-4 left-4 bg-[#1A1A1A] text-[#F7F3EE] text-[9px] font-sans uppercase tracking-widest px-3 py-1">
                  {course.level} Level
                </span>

                <span className="absolute bottom-4 right-4 bg-[#F7F3EE]/95 text-[#1A1A1A] text-[10px] font-sans uppercase tracking-wider px-2.5 py-1 border border-[#1A1A1A]/10 font-semibold">
                  {course.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-light font-serif text-[#1A1A1A] leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-2 leading-relaxed font-sans">
                    {course.description}
                  </p>
                </div>

                {/* Key metadata grid */}
                <div className="grid grid-cols-2 gap-4 bg-[#EBE7E0] p-4 border border-[#1A1A1A]/10">
                  <div>
                    <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Course Duration</span>
                    <span className="font-serif text-sm text-[#1A1A1A] font-medium">{course.duration}</span>
                  </div>

                  <div>
                    <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Upcoming Intake</span>
                    <span className="font-serif text-sm text-[#2E4A31] font-medium">{course.nextIntake}</span>
                  </div>
                </div>

                {/* Course Modules */}
                <div>
                  <h4 className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#1A1A1A] opacity-50 mb-3 block">
                    Curriculum Highlights:
                  </h4>
                  <ul className="space-y-2 text-xs font-sans text-[#1A1A1A]/80">
                    {course.modules.map((module, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2E4A31] mt-1.5 shrink-0" />
                        <span>{module}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pricing & Enrollment Footer */}
            <div className="p-8 pt-0">
              <div className="pt-6 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Tuition & Kit Fee</span>
                  <p className="text-xl font-serif text-[#1A1A1A] font-medium">
                    UGX {course.priceUGX.toLocaleString()}
                  </p>
                  <span className="text-[10px] text-[#2E4A31] font-sans">
                    {course.maxCapacity - course.enrolledCount} slots remaining
                  </span>
                </div>

                <button
                  id={`enroll-btn-${course.id}`}
                  onClick={() => onEnrollCourse(course)}
                  className="px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white text-[10px] uppercase tracking-widest font-sans transition-colors active:scale-95"
                >
                  Enroll / Syllabus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Facilities & Location Note */}
      <div className="border border-[#1A1A1A]/10 bg-[#EBE7E0] p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <span className="text-[10px] font-mono text-[#2E4A31] font-bold block">01</span>
          <h4 className="font-serif text-lg text-[#1A1A1A]">Individual Workstations</h4>
          <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
            Every trainee is assigned their own commercial stainless-steel burner, knife kit, chopping station, and cookware.
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono text-[#2E4A31] font-bold block">02</span>
          <h4 className="font-serif text-lg text-[#1A1A1A]">Fresh Sourced Ingredients</h4>
          <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
            All meat cuts, smoked lake fish, Ankole ghee, organic matooke, and spices are fully provided with course fees.
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono text-[#2E4A31] font-bold block">03</span>
          <h4 className="font-serif text-lg text-[#1A1A1A]">Industry Apprenticeship</h4>
          <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
            Graduates gain placement opportunities with top Kampala hotels, private catering companies, and food export partners.
          </p>
        </div>
      </div>

      {/* Direct Call to Cooking School */}
      <div className="bg-[#2E4A31] text-[#F7F3EE] p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-[9px] uppercase font-sans tracking-widest text-[#C5A059] block">Campus Tour</span>
          <h3 className="text-2xl sm:text-3xl font-light font-serif">Visit Our Kampala Training Kitchen</h3>
          <p className="text-xs sm:text-sm text-[#F7F3EE]/80 font-sans">
            Call Godwin Cooking School at <strong>0754 845995</strong> to schedule a campus walkthrough or sample class.
          </p>
        </div>
        <a
          id="school-call-admission-btn"
          href={`tel:${businessInfo.phoneRaw}`}
          className="px-7 py-4 bg-[#F7F3EE] text-[#1A1A1A] hover:bg-[#C5A059] font-sans text-[10px] uppercase tracking-widest font-medium transition-colors shrink-0 flex items-center gap-2"
        >
          <Phone className="w-3.5 h-3.5 text-[#2E4A31]" />
          <span>Call 0754 845995</span>
        </a>
      </div>
    </div>
  );
};
