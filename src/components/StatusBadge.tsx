import type { ProjectStatus } from '../data/types';

export const statusLabel: Record<ProjectStatus, string> = {
  completed: 'Shipped',
  'in-progress': 'In progress',
  idea: 'Up next',
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`badge badge--${status}`}>
      <span className="badge__dot" aria-hidden="true" />
      {statusLabel[status]}
    </span>
  );
}
