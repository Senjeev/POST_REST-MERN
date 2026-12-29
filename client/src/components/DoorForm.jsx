import { useEffect, useRef } from "react";
import { useFormikContext } from "formik";
import SubmitButton from "./SubmitButton";

/* eslint-disable react/prop-types */
// The form inside Formik: one main button, and focus on the first problem
const DoorForm = ({ submitLabel, busyLabel, children }) => {
  const { handleSubmit, isSubmitting, submitCount } = useFormikContext();
  const form = useRef(null);

  // Runs when an attempt ends, whether the page or the server found a problem
  useEffect(() => {
    if (submitCount === 0 || isSubmitting) return;
    form.current
      .querySelector('[aria-invalid="true"], [data-invalid="true"]')
      ?.focus();
  }, [submitCount, isSubmitting]);

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        // Enter still works while waiting; don't send the form twice
        if (!isSubmitting) handleSubmit(event);
      }}
    >
      {children}
      <SubmitButton
        fullWidth
        isBusy={isSubmitting}
        busyLabel={busyLabel}
        sx={{ mt: "20px" }}
      >
        {submitLabel}
      </SubmitButton>
    </form>
  );
};

export default DoorForm;
