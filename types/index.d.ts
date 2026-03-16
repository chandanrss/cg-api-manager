export interface ApiManagerOptions {
  delay?: number;
  retry?: number;
  cache?: boolean;
  debug?: boolean;
}

export interface RequestConfig {
  url: string;
  method?: string;
  data?: any;
  requestSchema?: object;
  responseSchema?: object;
  debounce?: number;
}