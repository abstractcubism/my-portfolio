import PhoneResume from '@/components/phone/PhoneResume';
import ResumePage from '@/components/resume/ResumePage';

export default function Resume() {
  return (
    <>
      <div className="desktop:hidden">
        <PhoneResume />
      </div>
      <div className="hidden desktop:block">
        <ResumePage />
      </div>
    </>
  );
}
