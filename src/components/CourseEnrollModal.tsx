import React, { useState } from 'react';
import { X, GraduationCap, Calendar, Clock, CheckCircle, MessageCircle, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CookingCourse } from '../types';
import { businessInfo } from '../data/businessData';

interface CourseEnrollModalProps {
  course: CookingCourse | null;
  onClose: () => void;
}

export const CourseEnrollModal: React.FC<CourseEnrollModalProps> = ({
  course,
  onClose
}) => {
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [preferredSchedule, setPreferredSchedule] = useState('Weekday Morning Cohort');
  const [priorExperience, setPriorExperience] = useState('Complete Beginner');
  const [submitted, setSubmitted] = useState(false);

  if (!course) return null;

  const handleSubmitEnrollment = (e: React.FormEvent) => {
    e.preventDefault();

    confetti({
      particleCount: 60,
      spread: 55,
      origin: { y: 0.6 }
    });

    const message = `*GODWIN COOKING SCHOOL ENROLLMENT INQUIRY*
*Course:* ${course.title}
*Fee:* UGX ${course.priceUGX.toLocaleString()}
*Student Name:* ${studentName}
*Phone / WhatsApp:* ${studentPhone}
*Preferred Timing:* ${preferredSchedule}
*Experience Level:* ${priorExperience}

Please provide admission requirements and payment details for the upcoming intake in Kampala.`;

    const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="course-enroll-modal">
      <div className="absolute inset-0 bg-[#1A1A1A]/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#F7F3EE] max-w-lg w-full p-8 sm:p-10 shadow-2xl space-y-6 border border-[#1A1A1A]/15 overflow-y-auto max-h-[90vh] text-[#1A1A1A]">
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
          <div>
            <span className="text-[9px] uppercase font-sans tracking-[0.25em] opacity-40 block">Godwin Cooking School</span>
            <h3 className="text-2xl font-light font-serif text-[#1A1A1A]">
              Course Enrollment
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 bg-[#2E4A31] text-[#F7F3EE] flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-light font-serif text-[#1A1A1A]">Application Transmitted</h4>
            <p className="text-xs font-sans text-[#1A1A1A]/70 max-w-sm mx-auto leading-relaxed">
              Your inquiry for <strong>{course.title}</strong> has been sent to Chef Godwin at <strong>0754 845995</strong>. We look forward to welcoming you to our Kampala kitchen!
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans font-medium"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Course Summary Box */}
            <div className="bg-[#EBE7E0] p-5 border border-[#1A1A1A]/10 space-y-2">
              <h4 className="font-serif text-base text-[#1A1A1A]">{course.title}</h4>
              <div className="flex flex-wrap gap-2 text-xs font-sans">
                <span className="bg-[#F7F3EE] px-2.5 py-1 border border-[#1A1A1A]/10 text-[10px] uppercase tracking-wider text-[#1A1A1A]/80">
                  {course.duration}
                </span>
                <span className="bg-[#2E4A31] text-white px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold">
                  Intake: {course.nextIntake}
                </span>
                <span className="bg-[#F7F3EE] px-2.5 py-1 border border-[#1A1A1A]/10 font-mono text-[#2E4A31] font-bold text-xs">
                  UGX {course.priceUGX.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitEnrollment} className="space-y-4 text-xs font-sans">
              <div>
                <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Student Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Ssentongo"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Phone / WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0754 000000"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none font-mono text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Preferred Cohort Timing</label>
                <select
                  value={preferredSchedule}
                  onChange={(e) => setPreferredSchedule(e.target.value)}
                  className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none text-xs"
                >
                  <option value="Weekday Morning Cohort (9:00 AM - 1:00 PM)">Weekday Morning Cohort (9:00 AM - 1:00 PM)</option>
                  <option value="Weekday Afternoon Cohort (2:00 PM - 5:00 PM)">Weekday Afternoon Cohort (2:00 PM - 5:00 PM)</option>
                  <option value="Weekend Saturday Intensive (9:30 AM - 3:30 PM)">Weekend Saturday Intensive (9:30 AM - 3:30 PM)</option>
                  <option value="Private 1-on-1 Masterclass with Chef Godwin">Private 1-on-1 Masterclass with Chef Godwin</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1.5">Prior Culinary Experience</label>
                <select
                  value={priorExperience}
                  onChange={(e) => setPriorExperience(e.target.value)}
                  className="w-full p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none text-xs"
                >
                  <option value="Complete Beginner (Looking to learn from scratch)">Complete Beginner (Looking to learn from scratch)</option>
                  <option value="Home Cook (Looking to refine culinary skills)">Home Cook (Looking to refine culinary skills)</option>
                  <option value="Working Cook / Hotel Staff (Seeking Professional Certification)">Working Cook / Hotel Staff (Seeking Professional Certification)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white font-sans text-[10px] uppercase tracking-widest transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send Enrollment Inquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
