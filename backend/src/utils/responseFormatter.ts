export function responseFormatter(
  message: string,
  data: any | undefined,
  error: any | undefined,
) {
  return { message, data, error };
}
