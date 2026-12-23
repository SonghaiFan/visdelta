import { ChevronRight, ListTree } from 'lucide-react';
import type { DebugEvent } from '@/lib/agent-stream';

function label(event: DebugEvent) {
  if (event.type === 'semantic_edit') return 'Prepared chart changes';
  if (event.type === 'receipt') return 'Chart update';
  if (event.type === 'assistant_text') return 'Progress update';
  if (event.tool) return event.tool.replaceAll('_', ' ');
  return event.message || event.type.replaceAll('_', ' ');
}

export function TurnActivity({ events, tools }: { events?: DebugEvent[]; tools?: string[] }) {
  const steps = events?.length ? events : tools?.map(tool => ({ type: 'tool', tool } as DebugEvent));
  if (!steps?.length) return null;
  const elapsed = steps.at(-1)?.elapsedMs;
  return (
    <details className="live-activity" onToggle={event => {
      const panel = event.currentTarget;
      if (!panel.open) return;
      const log = panel.closest('.live-chat-log');
      if (log) {
        const top = log.getBoundingClientRect().top;
        const { y, bottom } = panel.getBoundingClientRect();
        log.scrollTop += Math.max(0, Math.min(y - top - 10, bottom - top - log.clientHeight + 12));
      }
    }}>
      <summary>
        <ListTree size={14} aria-hidden="true" />
        <span>{steps.length} {steps.length === 1 ? 'step' : 'steps'}</span>
        {elapsed !== undefined && <time>{(elapsed / 1000).toFixed(1)}s</time>}
        <ChevronRight size={14} aria-hidden="true" />
      </summary>
      <ol aria-label="Chart activity">
        {steps.map((step, index) => (
          <li key={index} data-status={step.status}>
            <div>
              <span>{label(step)}</span>
              {step.elapsedMs !== undefined && <time>{(step.elapsedMs / 1000).toFixed(1)}s</time>}
            </div>
            {step.status && <small>{step.status.replaceAll('_', ' ')}{step.revision !== undefined && ` · revision ${step.revision}`}</small>}
            {step.detail && <details><summary>Details</summary><pre>{step.detail}</pre></details>}
          </li>
        ))}
      </ol>
    </details>
  );
}
