import ProjectsMenu from './ProjectsMenu';
import TicketRail from './TicketRail';

export default function DesktopProjects() {
  return (
    <div className="hidden desktop:block desktop:pb-16 desktop:pt-8">
      <ProjectsMenu />
      <div className="mx-auto mt-16 max-w-6xl px-6">
        <TicketRail />
      </div>
    </div>
  );
}
