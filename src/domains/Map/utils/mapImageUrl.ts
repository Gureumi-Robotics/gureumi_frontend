export function resolveMapImageUrl(
  imageUrl: string,
  apiBaseUrl: string | undefined,
  pageUrl: string,
): string {
  const api = new URL(apiBaseUrl || '/', pageUrl);
  const image = new URL(imageUrl, api);
  if (
    !imageUrl.trim() ||
    !['http:', 'https:'].includes(image.protocol) ||
    image.origin !== api.origin ||
    image.username ||
    image.password
  ) {
    throw new Error('지도 이미지 주소가 올바르지 않습니다.');
  }
  return image.href;
}
