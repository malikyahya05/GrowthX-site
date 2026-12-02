import { Home, Stethoscope } from 'lucide-react';
import type { NichePageData } from '../components/NichePage';

export const realEstateData: NichePageData = {
  slug: 'real-estate',
  title: 'GrowthX for Real Estate — Enquiry & Follow-Up Systems',
  metaDescription: 'GrowthX builds ads, landing pages, lead capture, qualification and CRM workflows for real-estate teams. Give every seller enquiry a clear next step.',
  heroBadge: 'For Real Estate Teams',
  heroHeadline: 'Every seller enquiry gets',
  heroAccent: 'text-gradient-accent',
  heroAccentText: 'a clear next step.',
  heroSub: 'We build the ads, landing pages, lead capture, qualification and CRM workflows that stop real-estate enquiries from going cold.',
  icon: Home,
  iconColor: 'text-blue-400',
  iconBg: 'bg-blue-500/10',
  accentText: '',
  problems: [
    { title: 'Incomplete Seller Enquiries', description: 'Sellers submit partial information with no timeline, leaving your team to chase details manually.' },
    { title: 'Unclear Timelines', description: 'Without structured timeline capture, you cannot prioritise warm leads or plan capacity.' },
    { title: 'Inconsistent Follow-Up', description: 'Enquiries sit in inboxes or spreadsheets. No automated reminders means opportunities slip through.' },
  ],
  buildItems: [
    { title: 'Paid Ads', description: 'Targeted ad campaigns designed to reach sellers and buyers in your market.' },
    { title: 'Landing Pages', description: 'Dedicated pages with clear offers and enquiry forms built for conversion.' },
    { title: 'Lead Capture', description: 'Structured forms that collect seller details, property information and timeline upfront.' },
    { title: 'Qualification', description: 'Automated filtering and scoring so your team focuses on the most viable enquiries first.' },
    { title: 'CRM Workflows', description: 'Pipeline stages, automated follow-up sequences and task assignment so nothing is missed.' },
    { title: 'Appointment Scheduling', description: 'Integrated booking so qualified leads can pick a call or viewing slot without back-and-forth.' },
  ],
  evidence: [
    {
      name: 'Private Seller Review — Landing Page',
      status: 'Completed',
      metrics: [
        { label: 'Landing page', value: 'Live' },
        { label: 'Enquiry form', value: 'Implemented' },
        { label: 'Timeline capture', value: 'Implemented' },
      ],
      detail: 'Landing-page implementation for a private seller review offer, including an enquiry form and timeline capture. No sales or conversion results are claimed.',
    },
  ],
  faqs: [
    { question: 'What exactly do you deliver?', answer: 'Ads, landing pages, lead-capture forms, qualification logic, CRM workflows and appointment scheduling — implemented as a connected system for your enquiry journey.' },
    { question: 'Can you work with our existing CRM or tools?', answer: 'We assess your current stack during the discovery call. If your tools support integration, we build on them. If not, we recommend options.' },
    { question: 'What do we need to provide?', answer: 'Access to your ad accounts, CRM and any existing landing pages, plus information about your current enquiry process and capacity.' },
    { question: 'Is ad spend separate from your service fee?', answer: 'Yes. Ad spend is paid directly to the ad platform. Our service fee covers strategy, build and ongoing optimisation. We do not publish pricing publicly.' },
    { question: 'How do you measure performance?', answer: 'We track enquiries received, qualification outcomes, appointments booked and follow-up completion. We do not guarantee revenue or booking numbers.' },
  ],
};

export const clinicsData: NichePageData = {
  slug: 'clinics',
  title: 'GrowthX for Aesthetic Clinics — Booking & Follow-Up Systems',
  metaDescription: 'GrowthX builds ads, landing pages, scheduling and automated reminders for aesthetic clinics. Turn enquiries into confirmed appointments.',
  heroBadge: 'For Aesthetic Clinics',
  heroHeadline: 'Every patient enquiry becomes',
  heroAccent: 'text-gradient-accent',
  heroAccentText: 'a confirmed booking.',
  heroSub: 'We build the ads, landing pages, enquiry handling, scheduling and follow-up systems that reduce booking friction for aesthetic clinics.',
  icon: Stethoscope,
  iconColor: 'text-violet-400',
  iconBg: 'bg-violet-500/10',
  accentText: '',
  problems: [
    { title: 'Enquiry Handling Gaps', description: 'Enquiries arrive via DMs, email and phone with no central tracking. Some go unanswered for days.' },
    { title: 'Booking Friction', description: 'Patients have to call during business hours or wait for a reply. No self-serve scheduling means dropped interest.' },
    { title: 'Missed Appointment Follow-Up', description: 'No automated reminders or no-show follow-up. Booked slots are lost and not refilled.' },
  ],
  buildItems: [
    { title: 'Paid Ads', description: 'Targeted campaigns reaching patients searching for aesthetic treatments in your area.' },
    { title: 'Landing Pages', description: 'Treatment-specific pages with clear offers and booking calls-to-action.' },
    { title: 'Lead Capture', description: 'Forms that capture treatment interest, contact details and preferred times upfront.' },
    { title: 'Qualification', description: 'Automated filtering so your team sees which enquiries are ready to book.' },
    { title: 'CRM Workflows', description: 'Patient pipeline, automated follow-up and treatment history tracking.' },
    { title: 'Appointment Scheduling', description: 'Self-serve booking with automated reminders and no-show recovery sequences.' },
  ],
  evidence: [
    {
      name: 'Aesthetic Clinic — Confirmed Bookings',
      status: 'Completed',
      metrics: [
        { label: 'Confirmed bookings', value: '54' },
        { label: 'Period', value: '33 days' },
      ],
      detail: 'Owner-reported 54 confirmed bookings in 33 days. Revenue figures are not published as the recorded amount and currency have not been confirmed.',
    },
    {
      name: 'Pulse Room — Event & Audience Growth',
      status: 'Completed',
      metrics: [
        { label: 'Attendees', value: '100' },
        { label: 'Organic followers', value: '1,000+' },
        { label: 'Period', value: '3 weeks' },
      ],
      detail: 'Owner-reported 100 attendees and 1,000+ organic followers within three weeks of event launch.',
    },
  ],
  faqs: [
    { question: 'What exactly do you deliver?', answer: 'Ads, landing pages, enquiry capture, qualification, CRM workflows and appointment scheduling with automated reminders — built as one connected system.' },
    { question: 'Can you work with our existing booking system?', answer: 'We assess your current booking and CRM tools during the discovery call. If they support integration, we build on them.' },
    { question: 'What do we need to provide?', answer: 'Access to ad accounts, your booking platform, treatment and pricing details, and information about your current enquiry flow.' },
    { question: 'Is ad spend separate from your service fee?', answer: 'Yes. Ad spend goes directly to the ad platform. Our fee covers strategy, build and optimisation. Pricing is discussed on the discovery call.' },
    { question: 'How do you measure performance?', answer: 'We track enquiries, qualification outcomes, confirmed bookings and appointment show rates. We do not guarantee revenue or specific booking numbers.' },
  ],
};
