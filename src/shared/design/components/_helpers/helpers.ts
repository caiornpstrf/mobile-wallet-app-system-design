import type { Meta, StoryObj } from '@storybook/react';

export function createStory<Component>(
  meta: Meta<Component>,
  ...rest: StoryObj<typeof meta>[]
) {
  return {
    meta,
    stories: rest.reduce(
      (prev, story) => ({ ...prev, [story.name ?? 'Default']: story }),
      { [rest[0].name ?? 'Default']: rest[0] },
    ),
  };
}
