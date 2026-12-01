/* eslint-disable @typescript-eslint/no-unused-vars -- React declaration merging requires the original generic parameter. */
import "react";

declare module "react" {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: string;
  }
  interface InputHTMLAttributes<T> { toolparamdescription?: string; }
  interface TextareaHTMLAttributes<T> { toolparamdescription?: string; }
}
