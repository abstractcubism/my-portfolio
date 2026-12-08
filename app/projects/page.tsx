import PhoneProjects from '@/components/phone/PhoneProjects';
import ProjectsClient from '@/components/projects/ProjectsClient';

export default function ProjectsPage() {
  return (
    <>
      <div className="desktop:hidden">
        <PhoneProjects />
      </div>
      <div className="hidden desktop:block">
        <ProjectsClient />
      </div>
    </>
  );
}
