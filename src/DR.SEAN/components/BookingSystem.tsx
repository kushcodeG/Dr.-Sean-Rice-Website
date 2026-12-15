import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CONSULTATION_TYPES,
  TIME_SLOTS,
} from '../data/clinicData';

interface BookingSystemProps {
  selectedConsultId: string;
  onChangeConsultId: (id: string) => void;
}

interface StoredBooking {
  referenceCode: string;
  procedureLabel: string;
  visitMode: 'in-clinic' | 'virtual';
  dateLabel: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  email: string;
  contactPref: 'text' | 'call' | 'email';
  notes: string;
}

const STORAGE_KEY = 'dr_sean_rice_consultation_booking_v1';

function getUpcomingClinicDays(count: number) {
  const days: { iso: string; dayName: string; dateShort: string; fullLabel: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      const iso = cursor.toISOString().split('T')[0];
      const dayName = cursor.toLocaleDateString('en-CA', { weekday: 'short' });
      const dateShort = cursor.toLocaleDateString('en-CA', {
        month: 'short',
        day: 'numeric',
      });
      const fullLabel = cursor.toLocaleDateString('en-CA', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
      days.push({ iso, dayName, dateShort, fullLabel });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export const BookingSystem: React.FC<BookingSystemProps> = ({
  selectedConsultId,
  onChangeConsultId,
}) => {
  const upcomingDays = useMemo(() => getUpcomingClinicDays(8), []);

  const [visitMode, setVisitMode] = useState<'in-clinic' | 'virtual'>('in-clinic');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(upcomingDays[0].iso);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contactPref, setContactPref] = useState<'text' | 'call' | 'email'>('text');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<StoredBooking | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as StoredBooking) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (confirmedBooking) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confirmedBooking));
      } catch {
        // Ignore storage write errors in restricted contexts
      }
    }
  }, [confirmedBooking]);

  const activeConsult =
    CONSULTATION_TYPES.find((c) => c.id === selectedConsultId) ??
    CONSULTATION_TYPES[0];
  const activeDayObj =
    upcomingDays.find((d) => d.iso === selectedDateIso) ?? upcomingDays[0];

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const codeSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const booking: StoredBooking = {
      referenceCode: `SR-YK-${codeSuffix}`,
      procedureLabel: activeConsult.label,
      visitMode,
      dateLabel: activeDayObj.fullLabel,
      timeSlot: selectedTime,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      contactPref,
      notes: notes.trim(),
    };
    setConfirmedBooking(booking);
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <section
      id="booking"
      className="py-16 lg:py-24 bg-white border-t border-[#D6E0D8]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D6E0D8]">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#14533C]">
              Private Scheduling · {CLINIC_INFO.addressLine1}
            </p>
            <h2
              className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2B20] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Reserve Your Private Consultation
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-1 text-sm">
            <span className="text-[#52635A]">Prefer immediate concierge scheduling?</span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="font-semibold text-[#14533C] hover:underline tabular-nums"
            >
              Call or Text {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Booking Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Yorkville Clinic Info + Selected Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-[#0C2B20] text-white p-7 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#D6C098]">
                  Toronto Flagship Practice
                </p>
                <h3 className="font-serif-display text-3xl font-semibold">
                  {CLINIC_INFO.doctorName}
                </h3>
                <p className="text-sm text-[#C5D8CB]">
                  {CLINIC_INFO.title} · {CLINIC_INFO.specialtyTag}
                </p>
              </div>

              <div className="pt-5 border-t border-white/15 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D6C098] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-white">
                      {CLINIC_INFO.addressLine1}
                    </p>
                    <p className="text-[#C5D8CB]">{CLINIC_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D6C098] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-white tabular-nums">
                      {CLINIC_INFO.phoneDisplay}
                    </p>
                    <p className="text-[#C5D8CB]">
                      Direct Call or Text Concierge Line
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D6C098] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-white tabular-nums">
                      {CLINIC_INFO.hours}
                    </p>
                    <p className="text-[#C5D8CB]">
                      Discreet Floor 3 private arrival
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white text-[#0C2B20] hover:bg-[#E9EFEA] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={CLINIC_INFO.smsHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#14533C] hover:bg-[#19664A] text-white border border-white/20 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Text Concierge</span>
                </a>
              </div>
            </div>

            {/* Live Selection Summary Box */}
            <div className="rounded-xl border border-[#D6E0D8] bg-[#F6F8F6] p-6 space-y-3">
              <p className="text-xs font-semibold text-[#14533C]">
                Consultation Summary
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#52635A]">Procedure</span>
                  <span className="font-semibold text-[#0C2B20] text-right">
                    {activeConsult.label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#52635A]">Format</span>
                  <span className="font-medium text-[#0C2B20]">
                    {visitMode === 'in-clinic'
                      ? '129 Yorkville Ave, Floor 3'
                      : 'Private Video Assessment'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#52635A]">Requested Slot</span>
                  <span className="font-semibold text-[#14533C] tabular-nums">
                    {activeDayObj.dateShort} · {selectedTime}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#D6E0D8] text-xs text-[#52635A]">
                  <span>Session Length</span>
                  <span>
                    {activeConsult.duration} · {activeConsult.feeNote}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form OR Confirmed Reservation */}
          <div className="lg:col-span-7">
            {confirmedBooking ? (
              <div className="rounded-xl border border-[#14533C]/35 bg-[#F6F8F6] p-7 sm:p-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#14533C] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#14533C] tabular-nums">
                      Request Confirmed · Reference {confirmedBooking.referenceCode}
                    </p>
                    <h3 className="font-serif-display text-3xl font-semibold text-[#0C2B20]">
                      Your Consultation Request Is Reserved
                    </h3>
                    <p className="text-sm text-[#41544A]">
                      Our Yorkville patient coordinator will confirm your intake via{' '}
                      <span className="font-semibold text-[#0C2B20]">
                        {confirmedBooking.contactPref === 'text'
                          ? 'SMS text message'
                          : confirmedBooking.contactPref === 'call'
                          ? 'phone call'
                          : 'email'}
                      </span>{' '}
                      from <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#D6E0D8] bg-white p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#52635A]">Patient</p>
                    <p className="font-semibold text-[#0C2B20] mt-0.5">
                      {confirmedBooking.fullName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#52635A]">Procedure Focus</p>
                    <p className="font-semibold text-[#0C2B20] mt-0.5">
                      {confirmedBooking.procedureLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#52635A]">Date &amp; Time</p>
                    <p className="font-semibold text-[#14533C] mt-0.5 tabular-nums">
                      {confirmedBooking.dateLabel} at {confirmedBooking.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#52635A]">Location</p>
                    <p className="font-semibold text-[#0C2B20] mt-0.5">
                      {confirmedBooking.visitMode === 'in-clinic'
                        ? '129 Yorkville Ave, Floor 3, Toronto'
                        : 'Private Video Consultation'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleResetBooking}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0C2B20] bg-white hover:bg-[#E9EFEA] border border-[#D6E0D8] rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-[#14533C]" />
                    <span>Modify or Book Another Time</span>
                  </button>

                  <a
                    href={CLINIC_INFO.smsHref}
                    className="text-sm font-semibold text-[#14533C] hover:underline tabular-nums"
                  >
                    Text Concierge: {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={validateAndSubmit}
                noValidate
                className="rounded-xl border border-[#D6E0D8] bg-[#F6F8F6] p-6 sm:p-8 space-y-7"
              >
                {/* Step 1: Consultation Procedure */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-[#0C2B20]">
                    1. Select Consultation Focus
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CONSULTATION_TYPES.map((item) => {
                      const active = item.id === selectedConsultId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onChangeConsultId(item.id)}
                          className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0C2B20] border-[#0C2B20] text-white'
                              : 'bg-white border-[#D6E0D8] text-[#111C17] hover:border-[#14533C]'
                          }`}
                        >
                          <p className="text-sm font-semibold">{item.label}</p>
                          <p
                            className={`text-xs mt-0.5 ${
                              active ? 'text-[#C5D8CB]' : 'text-[#52635A]'
                            }`}
                          >
                            {item.duration} · {item.feeNote}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Visit Format + Date + Time */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-[#0C2B20]">
                      2. Choose Date, Time &amp; Format
                    </label>
                    <div className="inline-flex p-1 bg-[#E9EFEA] rounded-lg border border-[#D6E0D8]">
                      <button
                        type="button"
                        onClick={() => setVisitMode('in-clinic')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          visitMode === 'in-clinic'
                            ? 'bg-white text-[#0C2B20] shadow-sm'
                            : 'text-[#52635A] hover:text-[#0C2B20]'
                        }`}
                      >
                        In-Clinic (Yorkville)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisitMode('virtual')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          visitMode === 'virtual'
                            ? 'bg-white text-[#0C2B20] shadow-sm'
                            : 'text-[#52635A] hover:text-[#0C2B20]'
                        }`}
                      >
                        Virtual Assessment
                      </button>
                    </div>
                  </div>

                  {/* Date Selector Strip */}
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {upcomingDays.map((day) => {
                      const active = day.iso === selectedDateIso;
                      return (
                        <button
                          key={day.iso}
                          type="button"
                          onClick={() => setSelectedDateIso(day.iso)}
                          className={`py-2.5 px-2 rounded-lg border text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#14533C] border-[#14533C] text-white'
                              : 'bg-white border-[#D6E0D8] text-[#111C17] hover:border-[#14533C]'
                          }`}
                        >
                          <p
                            className={`text-[11px] ${
                              active ? 'text-[#C5D8CB]' : 'text-[#52635A]'
                            }`}
                          >
                            {day.dayName}
                          </p>
                          <p className="text-xs font-semibold mt-0.5 tabular-nums whitespace-nowrap">
                            {day.dateShort}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Time Slots */}
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = slot === selectedTime;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`px-4 py-2 rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0C2B20] border-[#0C2B20] text-white'
                              : 'bg-white border-[#D6E0D8] text-[#111C17] hover:border-[#14533C]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Patient Contact Details */}
                <div className="space-y-4 pt-2 border-t border-[#D6E0D8]">
                  <p className="text-xs font-semibold text-[#0C2B20]">
                    3. Confidential Patient Details
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#374B41] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6E0D8] rounded-lg focus:outline-none focus:border-[#14533C]"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#374B41] mb-1.5"
                      >
                        Mobile Phone (for Call/Text) *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="647-555-0192"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6E0D8] rounded-lg focus:outline-none focus:border-[#14533C] tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium text-[#374B41] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6E0D8] rounded-lg focus:outline-none focus:border-[#14533C]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#374B41] mb-1.5">
                        Preferred Confirmation Method
                      </span>
                      <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#E9EFEA] rounded-lg border border-[#D6E0D8]">
                        {(['text', 'call', 'email'] as const).map((pref) => (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => setContactPref(pref)}
                            className={`py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                              contactPref === pref
                                ? 'bg-white text-[#0C2B20] shadow-sm'
                                : 'text-[#52635A] hover:text-[#0C2B20]'
                            }`}
                          >
                            {pref}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#374B41] mb-1.5"
                    >
                      Aesthetic Goals or Questions (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your preferred timeline or areas of focus..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6E0D8] rounded-lg focus:outline-none focus:border-[#14533C]"
                    />
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#14533C] hover:bg-[#0E3E2D] text-white text-sm sm:text-base font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Consultation Request</span>
                  </button>

                  <p className="text-xs text-[#52635A]">
                    Private &amp; confidential · PHIPA compliant intake
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
