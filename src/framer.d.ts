declare module "framer" {
  export const addPropertyControls: (component: any, controls: any) => void;
  export const ControlType: {
    Number: string; Color: string; Boolean: string; Enum: string;
  };
}
declare module "framer-motion" {
  export const motion: any;
  export function useMotionValue(initial: number): any;
  export function useSpring(value: any, config: any): any;
  export function useTransform(value: any, input: any, output: any, options?: any): any;
  export function useScroll(opts: any): any;
}