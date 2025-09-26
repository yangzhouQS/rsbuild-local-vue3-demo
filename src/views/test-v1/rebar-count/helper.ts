import type {RebarCountResultType} from "./types.ts";

/**
 * 计算四个点的中心坐标
 * @param {object} quad - 包含x1,y1,x2,y2,x3,y3,x4,y4的四边形数据
 * @returns {object} 中心点坐标 {x, y}
 */
export function getCenterPoint(quad: RebarCountResultType) {
  const x = (quad.x1 + quad.x2 + quad.x3 + quad.x4) / 4;
  const y = (quad.y1 + quad.y2 + quad.y3 + quad.y4) / 4;
  return {x: Math.round(x), y: Math.round(y)}; // 四舍五入取整，避免小数坐标偏移
}
export const isMobile = (/Android|iPhone|iPad|Mobile/i).test(navigator.userAgent);
