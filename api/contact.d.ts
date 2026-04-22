declare const handler: (
  req: {
    method?: string;
    body?: Record<string, unknown>;
    headers?:
      | Record<string, string | string[] | undefined>
      | {
          get?: (name: string) => string | null;
        };
    socket?: {
      remoteAddress?: string;
    };
  },
  res: {
    setHeader: (name: string, value: string) => void;
    status: (code: number) => {
      json: (payload: unknown) => unknown;
    };
  },
) => Promise<unknown>;

export default handler;
