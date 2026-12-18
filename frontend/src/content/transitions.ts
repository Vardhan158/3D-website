export type TransitionConfig = {
  type: string;
  forwardClass: string;
  reverseClass: string;
};

export const checkpointTransitions: Record<number, TransitionConfig> = {
  1: {
    type: "pan-right-push",
    forwardClass: "transition--pan-right-push",
    reverseClass: "transition--pan-left-push",
  },
  2: {
    type: "zoom-in-pan",
    forwardClass: "transition--zoom-in-pan",
    reverseClass: "transition--zoom-out-pan",
  },
  3: {
    type: "pan-left-push",
    forwardClass: "transition--pan-left-push",
    reverseClass: "transition--pan-right-push",
  },
  4: {
    type: "pan-right-fade",
    forwardClass: "transition--pan-right-fade",
    reverseClass: "transition--pan-left-fade",
  },
  5: {
    type: "zoom-in-focus",
    forwardClass: "transition--zoom-in-focus",
    reverseClass: "transition--zoom-out-focus",
  },
  6: {
    type: "pan-up-right",
    forwardClass: "transition--pan-up-right",
    reverseClass: "transition--pan-down-left",
  },
  7: {
    type: "push-forward",
    forwardClass: "transition--push-forward",
    reverseClass: "transition--pull-backward",
  },
  8: {
    type: "pan-left-lift",
    forwardClass: "transition--pan-left-lift",
    reverseClass: "transition--pan-right-lift",
  },
  9: {
    type: "pan-right-depth",
    forwardClass: "transition--pan-right-depth",
    reverseClass: "transition--pan-left-depth",
  },
  10: {
    type: "zoom-in-settle",
    forwardClass: "transition--zoom-in-settle",
    reverseClass: "transition--zoom-out-settle",
  },
  11: {
    type: "pan-up-skyline",
    forwardClass: "transition--pan-up-skyline",
    reverseClass: "transition--pan-down-skyline",
  },
  12: {
    type: "cinematic-reset-fade",
    forwardClass: "transition--reset-fade",
    reverseClass: "transition--reset-fade",
  },
};
