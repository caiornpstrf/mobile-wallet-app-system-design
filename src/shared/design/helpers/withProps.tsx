import React, { ComponentType, ReactNode } from 'react';

type ReturnType<Props, Prefilled> = (
  props: Omit<Props, keyof Prefilled>,
) => ReactNode;

/**
 * A higher-order component that takes a component and a set of pre-filled props,
 * and returns a new component that only requires the remaining props to be passed in.
 * This is useful for creating specialized versions of a component with certain props
 * already set, while still allowing for flexibility in the remaining props.
 */
export function withProps<TProps, TPrefilled extends Partial<TProps>>(
  Component: ComponentType<TProps>,
  prefilledProps: TPrefilled,
): ReturnType<TProps, TPrefilled> {
  return (props: Omit<TProps, keyof TPrefilled>) => (
    <Component {...prefilledProps} {...(props as TProps)} />
  );
}
