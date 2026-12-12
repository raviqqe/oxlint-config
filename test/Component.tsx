import { ok } from "node:assert/strict";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";

let renderCount = 0;

export const AmbiguousLinkText = () => (
  // oxlint-disable-next-line jsx-a11y/anchor-ambiguous-text
  <a href="https://example.com">click here</a>
);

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
    <div />
  </Fragment>
);

export const CommentText = () => (
  // oxlint-disable-next-line react/jsx-no-comment-textnodes
  <div>// comment</div>
);

export const ScriptUrl = () => (
  // oxlint-disable-next-line jsx-a11y/anchor-is-valid, no-script-url, react/jsx-no-script-url
  <a href="javascript:void(0)">Example</a>
);

export const BlankTarget = () => (
  // oxlint-disable-next-line react/jsx-no-target-blank
  <a href="https://example.com" target="_blank">
    Example
  </a>
);

export const UselessFragment = () => (
  // oxlint-disable-next-line react/jsx-no-useless-fragment
  <>
    <div />
  </>
);

export const ExpressionFragment = ({ value }: { value: number }) => <>{value}</>;

export const IndexKey = ({ items }: { items: number[] }) => (
  <div>
    {items.map((item, index) => (
      // oxlint-disable-next-line react/no-array-index-key
      <div key={index}>{item}</div>
    ))}
  </div>
);

export const DangerousHtml = () => (
  // oxlint-disable-next-line react/no-danger
  <div dangerouslySetInnerHTML={{ __html: "" }} />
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

export const ConditionalHook = ({ condition }: { condition: boolean }) => {
  if (condition) {
    // oxlint-disable-next-line react/rules-of-hooks
    useState(0);
  }

  return null;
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

export const NonLiteralMemoDependencies = ({ dependencies }: { dependencies: unknown[] }) => (
  <div>{useMemo(() => 0, dependencies)}</div>
);

export const VoidMemo = ({ value }: { value: number }) => {
  useMemo(() => {
    ok(value);
  }, [value]);

  return null;
};
