export enum TrackingAction {
  View = 'viewed',
  Click = 'clicked',
  Refresh = 'refreshed',
  Lock = 'locked',
  Resume = 'resumed',
  Success = 'succeeded',
  Failure = 'failed',
}

type Properties = Record<string, unknown>;

export interface TrackingEvent {
  name: string;
  properties?: Properties;
}

interface Tracker {
  track(event: TrackingEvent): void;
  identify(userId: string): void;
  reset(): void;
}

const devTracker: Tracker = {
  track: event => {
    if (__DEV__) {
      console.log('[Tracker]', event.name, event.properties ?? '');
    }
  },
  identify: () => {},
  reset: () => {},
};

function trackAction(
  subject: string,
  action: TrackingAction,
  properties?: Properties,
) {
  devTracker.track({
    name: `${subject}_${action}`,
    properties,
  });
}

export const view = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.View, properties);
export const click = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.Click, properties);
export const refresh = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.Refresh, properties);
export const lock = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.Lock, properties);
export const resume = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.Resume, properties);
export const success = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.Success, properties);
export const failure = (subject: string, properties?: Properties) =>
  trackAction(subject, TrackingAction.Failure, properties);
