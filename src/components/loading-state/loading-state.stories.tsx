import type { Meta, StoryObj } from '@storybook/react';
import { LoadingState, type LoadingStateKind } from './loading-state';

const meta: Meta<typeof LoadingState> = {
  title: 'Components/LoadingState',
  component: LoadingState,
  parameters: {
    // Los skeletons usan width 100%; con `centered` el contenedor se
    // encoge y quedarían con ancho 0.
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    kind: {
      control: 'select',
      options: ['spinner', 'skeleton', 'inline', 'full'] as LoadingStateKind[],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof LoadingState>;

export const SpinnerDefault: Story = {
  args: {
    kind: 'spinner',
    text: 'Loading...',
  },
};

export const SpinnerSmall: Story = {
  args: {
    kind: 'spinner',
    size: 'sm',
    text: 'Loading...',
  },
};

export const SpinnerLarge: Story = {
  args: {
    kind: 'spinner',
    size: 'lg',
    text: 'Loading...',
  },
};

export const SpinnerWithoutText: Story = {
  args: {
    kind: 'spinner',
  },
};

export const Inline: Story = {
  args: {
    kind: 'inline',
    text: 'Saving changes...',
  },
};

export const InlineSmall: Story = {
  args: {
    kind: 'inline',
    size: 'sm',
    text: 'Loading',
  },
};

export const SkeletonDefault: Story = {
  args: {
    kind: 'skeleton',
    skeletonLines: 3,
  },
};

export const SkeletonWithWidths: Story = {
  args: {
    kind: 'skeleton',
    skeletonLines: 4,
    skeletonWidth: ['100%', '80%', '60%', '40%'],
  },
};

export const SkeletonSingleLine: Story = {
  args: {
    kind: 'skeleton',
    skeletonLines: 1,
    skeletonWidth: '100%',
  },
};

export const FullScreen: Story = {
  args: {
    kind: 'full',
    text: 'Loading application...',
    size: 'md',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const FullScreenLarge: Story = {
  args: {
    kind: 'full',
    text: 'Initializing...',
    size: 'lg',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const FullScreenSmall: Story = {
  args: {
    kind: 'full',
    size: 'sm',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const CardSkeletonExample: Story = {
  render: () => (
    <div className='w-80 space-y-btc-4'>
      <LoadingState kind='skeleton' skeletonLines={1} skeletonWidth='40%' />
      <LoadingState
        kind='skeleton'
        skeletonLines={3}
        skeletonWidth={['100%', '80%', '60%']}
      />
      <div className='flex gap-btc-2'>
        <LoadingState
          kind='skeleton'
          skeletonLines={1}
          skeletonWidth='100%'
          className='w-12'
        />
        <LoadingState
          kind='skeleton'
          skeletonLines={2}
          skeletonWidth={['100%', '70%']}
          className='flex-1'
        />
      </div>
    </div>
  ),
};

export const TableSkeletonExample: Story = {
  render: () => (
    <div className='w-96'>
      <div className='space-y-btc-2'>
        {[...Array(5)].map((_, i) => (
          <LoadingState
            key={i}
            kind='skeleton'
            skeletonLines={1}
            skeletonWidth='100%'
            className='h-btc-btn-md'
          />
        ))}
      </div>
    </div>
  ),
};

export const ButtonLoadingExample: Story = {
  render: () => (
    <div className='flex gap-btc-4 items-center'>
      <LoadingState kind='inline' size='sm' text='Saving...' />
      <LoadingState kind='inline' size='md' text='Processing...' />
      <LoadingState kind='inline' size='lg' text='Uploading...' />
    </div>
  ),
};
