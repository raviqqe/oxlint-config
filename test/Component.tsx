import { ok } from "node:assert/strict";
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useForm } from "react-hook-form";

let renderCount = 0;

export const ImageWithoutAlternativeText = () => (
  // oxlint-disable-next-line jsx-a11y/alt-text
  <img src="" />
);

export const ElementInTry = () => {
  try {
    return <div />;
  } catch {
    return null;
  }
};

export const MissingEffectDependency = ({ value }: { value: number }) => {
  useEffect(() => {
    ok(value);
  }, []);

  return null;
};

export const GlobalReassignment = () => {
  renderCount += 1;

  return <div>{renderCount}</div>;
};

export const PropertyMutation = ({ items }: { items: number[] }) => {
  items[0] = 0;

  return <div>{items}</div>;
};

export const IncompatibleLibrary = () => {
  const { watch } = useForm();

  return <div>{watch("name")}</div>;
};

export const LonghandFragment = () => (
  // oxlint-disable-next-line react/jsx-fragments
  <Fragment>
    <div />
  </Fragment>
);

export const useMutatedMemoization = (value: number) => {
  const values = [];
  useState(0);
  values.push(value);

  return useCallback(() => values, [values]);
};

export const ImpureRender = () => <div>{Math.random()}</div>;

export const ReferenceInRender = () => {
  const reference = useRef(0);

  return <div>{reference.current}</div>;
};

export const ElementWithoutChildren = () => (
  // oxlint-disable-next-line react/self-closing-comp
  <div></div>
);

export const StateInEffect = ({ value }: { value: number }) => {
  const [state, setState] = useState(0);

  useEffect(() => {
    setState(value);
  }, [value]);

  return <div>{state}</div>;
};

export const StateInRender = () => {
  const [state, setState] = useState(0);
  setState(1);

  return <div>{state}</div>;
};

export const NestedComponent = () => {
  const Inner = () => <div />;

  return <Inner />;
};

export const NonLiteralMemoDependencies = ({
  dependencies,
}: {
  dependencies: unknown[];
}) => <div>{useMemo(() => 0, dependencies)}</div>;

export const VoidMemo = ({ value }: { value: number }) => {
  useMemo(() => {
    ok(value);
  }, [value]);

  return null;
};
