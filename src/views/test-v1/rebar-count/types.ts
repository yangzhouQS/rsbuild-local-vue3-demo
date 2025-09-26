export interface RebarCountRenderOptions {
  /**
   * 图片可访问地址
   */
  imgUrl: string;
  /**
   * 展示区域宽度
   */
  width?: number;

  /**
   * 展示区域高度
   */
  height?: number;

  /**
   * 背景颜色
   * @default ''
   */
  bgColor?: string;

  /**
   * 圆点半径
   * @default 12
   */
  circleRadius?: number;

  /**
   * 圆点填充颜色
   * @default #06f306
   */
  circleFillColor?: string;

  /**
   * 圆点描边颜色
   * @default #fff
   */
  circleStrokeColor?: string;

  /**
   * 圆点描边宽度
   * @default 1
   */
  circleStrokeWidth?: number;


  /**
   * 手工标注点半径
   * @default 12
   */
  markCircleRadius?: number;

  /**
   * 手工标点填充颜色
   * @default 03ffd6
   */
  markCircleFillColor?: string;

  /**
   * 手工标点描边颜色
   * @default #fff
   */
  markCircleStrokeColor?: string;

  /**
   * 手工标点描边宽度
   * @default 1
   */
  markCircleStrokeWidth?: number;


  /**
   * 是否显示点序号
   * @default true
   */
  showPointIndex?: boolean;

  /**
   * 点序号颜色
   * @default #fff
   */
  indexTextColor?: string;

  /**
   * 点序号字体大小
   * @default 12
   */
  indexTextSize?: number;

  /**
   * 点序号对齐方式
   * @default 'center'
   */
  indexTextAlign?: 'left' | 'center' | 'right';

  /**
   * 点序号基线
   * @default 'middle'
   */
  indexTextBaseLine?: 'top' | 'middle' | 'bottom';



  /**
   * 自定义绘制文本
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} index
   * @param {PointType} centerPoint
   */
  customIndexTextRender?: (ctx: CanvasRenderingContext2D, index: string, centerPoint: PointType) => void;
}

/**
 * 构造函数默认值
 * @type {{imgUrl: string, width: number, height: number, bgColor: string, circleRadius: number, circleFillColor: string, circleStrokeColor: string, circleStrokeWidth: number, showPointIndex: boolean, indexTextColor: string, indexTextSize: number, indexTextAlign: string, indexTextBaseLine: string}}
 */
export const DEFAULT_REBAR_COUNT_OPTIONS: RebarCountRenderOptions = {
  imgUrl: '',
  width: 0,
  height: 0,
  bgColor: '',

  // 圆形属性
  circleRadius: 12,
  circleFillColor: '#06f306',
  circleStrokeColor: '#fff',
  circleStrokeWidth: 1,

  // 手工标注
  markCircleRadius: 12,
  markCircleFillColor: '#03ffd6',
  markCircleStrokeColor: '#fff',
  markCircleStrokeWidth: 1,

  // 自定义顺序文本属性
  showPointIndex: true,
  indexTextColor: '#fff',
  indexTextSize: 12,
  indexTextAlign: 'center',
  indexTextBaseLine: 'middle',
};


export interface PointType {
  x: number;
  y: number;
}

export interface RebarCountResultType {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  x3: number;
  y3: number;
  x4: number;
  y4: number;
}

export interface IPoint {
  x: number;
  y: number;
  t: number;
  speed?: number;
  distance?: number;
  lineWidth?: number;
  color?: string;
}

export type EvtType  = MouseEvent | TouchEvent;


export interface PointStyleType {
  radius: number;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
}
