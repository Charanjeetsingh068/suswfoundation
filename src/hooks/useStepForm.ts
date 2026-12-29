import { useEffect, useState } from 'react';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

/** Moves a form through steps: checks only the current step, and clears an error once its field is right. */
export function useStepForm<T extends FieldValues>({ watch, trigger, getFieldState }: UseFormReturn<T>, steps: Path<T>[][]) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const { unsubscribe } = watch((_, { name }) => {
      if (name && getFieldState(name).error) void trigger(name);
    });
    return unsubscribe;
  }, [watch, trigger, getFieldState]);

  const next = async () => {
    if (await trigger(steps[step], { shouldFocus: true })) setStep(step + 1);
  };

  return { step, next, back: () => setStep(step - 1) };
}
