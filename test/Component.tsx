import { ok } from "node:assert/strict";
import { Fragment, useEffect } from "react";

export const Component = ({ value }: { value: number }) => {
  useEffect(() => {
    ok(value);
  }, []);

  return (
    // oxlint-disable-next-line react/jsx-fragments
    <Fragment>
      {/* oxlint-disable-next-line react/self-closing-comp */}
      <div></div>
    </Fragment>
  );
};
