import { ToggleSwitch } from '@core/component/FormControls/ToggleSwitch';
import { TabContent } from '@core/component/TabContent';
import { For } from 'solid-js';
import {
  DEPRIORITY_LABEL_SIGNAL_TOGGLES,
  DEPRIORITY_METADATA_SIGNAL_TOGGLES,
  PRIORITY_LABEL_SIGNAL_TOGGLES,
  PRIORITY_METADATA_SIGNAL_TOGGLES,
} from '../soupFilters';

export function Inbox() {
  const prioritySignals = [
    ...PRIORITY_LABEL_SIGNAL_TOGGLES,
    ...PRIORITY_METADATA_SIGNAL_TOGGLES,
  ];
  const deprioritySignals = [
    ...DEPRIORITY_LABEL_SIGNAL_TOGGLES,
    ...DEPRIORITY_METADATA_SIGNAL_TOGGLES,
  ];

  return (
    <TabContent title="Inbox">
      <div
        style={{
          'font-family': 'var(--font-mono)',
          display: 'flex',
          'flex-direction': 'column',
          gap: '12px',
          'font-size': '14px',
        }}
      >
        <div
          style={{
            border: '1px solid var(--b4)',
            'box-sizing': 'border-box',
            padding: '12px 20px',
            display: 'flex',
            'flex-direction': 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              'font-weight': '500',
              'margin-bottom': '4px',
            }}
          >
            Signal
          </div>
          <For each={prioritySignals}>
            {(signal) => (
              <div
                style={{
                  display: 'flex',
                  'align-items': 'center',
                  'justify-content': 'space-between',
                }}
              >
                <span>{signal.label}</span>
                <ToggleSwitch
                  checked={signal.enabled()}
                  onChange={(enabled) => signal.setEnabled(enabled)}
                />
              </div>
            )}
          </For>
        </div>

        <div
          style={{
            border: '1px solid var(--b4)',
            'box-sizing': 'border-box',
            padding: '12px 20px',
            display: 'flex',
            'flex-direction': 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              'font-weight': '500',
              'margin-bottom': '4px',
            }}
          >
            Noise
          </div>
          <For each={deprioritySignals}>
            {(signal) => (
              <div
                style={{
                  display: 'flex',
                  'align-items': 'center',
                  'justify-content': 'space-between',
                }}
              >
                <span>{signal.label}</span>
                <ToggleSwitch
                  checked={signal.enabled()}
                  onChange={(enabled) => signal.setEnabled(enabled)}
                />
              </div>
            )}
          </For>
        </div>
      </div>
    </TabContent>
  );
}

