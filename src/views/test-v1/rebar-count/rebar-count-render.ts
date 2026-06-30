import {
  DEFAULT_REBAR_COUNT_OPTIONS, type EvtType,
  type IPoint, type PointStyleType,
  type PointType,
  type RebarCountRenderOptions,
  type RebarCountResultType
} from "./types.ts";
import './rebar-count-render.less'

const preFix = 'cs_rebar'

const result = [
  {
    "x1": 35,
    "y1": 324,
    "x2": 70,
    "y2": 324,
    "x3": 70,
    "y3": 357,
    "x4": 35,
    "y4": 357
  },
  {
    "x1": 72,
    "y1": 342,
    "x2": 106,
    "y2": 342,
    "x3": 106,
    "y3": 379,
    "x4": 72,
    "y4": 379
  },
  {
    "x1": 26,
    "y1": 267,
    "x2": 63,
    "y2": 267,
    "x3": 63,
    "y3": 300,
    "x4": 26,
    "y4": 300
  },
  {
    "x1": 176,
    "y1": 294,
    "x2": 214,
    "y2": 294,
    "x3": 214,
    "y3": 332,
    "x4": 176,
    "y4": 332
  },
  {
    "x1": 91,
    "y1": 313,
    "x2": 128,
    "y2": 313,
    "x3": 128,
    "y3": 351,
    "x4": 91,
    "y4": 351
  },
  {
    "x1": 36,
    "y1": 234,
    "x2": 74,
    "y2": 234,
    "x3": 74,
    "y3": 267,
    "x4": 36,
    "y4": 267
  },
  {
    "x1": 249,
    "y1": 310,
    "x2": 287,
    "y2": 310,
    "x3": 287,
    "y3": 349,
    "x4": 249,
    "y4": 349
  },
  {
    "x1": 218,
    "y1": 284,
    "x2": 257,
    "y2": 284,
    "x3": 257,
    "y3": 321,
    "x4": 218,
    "y4": 321
  },
  {
    "x1": 213,
    "y1": 317,
    "x2": 252,
    "y2": 317,
    "x3": 252,
    "y3": 356,
    "x4": 213,
    "y4": 356
  },
  {
    "x1": 179,
    "y1": 325,
    "x2": 218,
    "y2": 325,
    "x3": 218,
    "y3": 363,
    "x4": 179,
    "y4": 363
  },
  {
    "x1": 143,
    "y1": 287,
    "x2": 182,
    "y2": 287,
    "x3": 182,
    "y3": 324,
    "x4": 143,
    "y4": 324
  },
  {
    "x1": 138,
    "y1": 327,
    "x2": 177,
    "y2": 327,
    "x3": 177,
    "y3": 363,
    "x4": 138,
    "y4": 363
  },
  {
    "x1": 102,
    "y1": 348,
    "x2": 140,
    "y2": 348,
    "x3": 140,
    "y3": 387,
    "x4": 102,
    "y4": 387
  },
  {
    "x1": 111,
    "y1": 215,
    "x2": 145,
    "y2": 215,
    "x3": 145,
    "y3": 255,
    "x4": 111,
    "y4": 255
  },
  {
    "x1": 57,
    "y1": 258,
    "x2": 97,
    "y2": 258,
    "x3": 97,
    "y3": 295,
    "x4": 57,
    "y4": 295
  },
  {
    "x1": 54,
    "y1": 291,
    "x2": 94,
    "y2": 291,
    "x3": 94,
    "y3": 328,
    "x4": 54,
    "y4": 328
  },
  {
    "x1": 204,
    "y1": 244,
    "x2": 244,
    "y2": 244,
    "x3": 244,
    "y3": 285,
    "x4": 204,
    "y4": 285
  },
  {
    "x1": 182,
    "y1": 210,
    "x2": 218,
    "y2": 210,
    "x3": 218,
    "y3": 251,
    "x4": 182,
    "y4": 251
  },
  {
    "x1": 125,
    "y1": 184,
    "x2": 164,
    "y2": 184,
    "x3": 164,
    "y3": 225,
    "x4": 125,
    "y4": 225
  },
  {
    "x1": 70,
    "y1": 220,
    "x2": 110,
    "y2": 220,
    "x3": 110,
    "y3": 261,
    "x4": 70,
    "y4": 261
  },
  {
    "x1": 58,
    "y1": 147,
    "x2": 99,
    "y2": 147,
    "x3": 99,
    "y3": 188,
    "x4": 58,
    "y4": 188
  },
  {
    "x1": 27,
    "y1": 198,
    "x2": 68,
    "y2": 198,
    "x3": 68,
    "y3": 236,
    "x4": 27,
    "y4": 236
  },
  {
    "x1": 333,
    "y1": 247,
    "x2": 374,
    "y2": 247,
    "x3": 374,
    "y3": 289,
    "x4": 333,
    "y4": 289
  },
  {
    "x1": 282,
    "y1": 306,
    "x2": 324,
    "y2": 306,
    "x3": 324,
    "y3": 346,
    "x4": 282,
    "y4": 346
  },
  {
    "x1": 141,
    "y1": 219,
    "x2": 179,
    "y2": 219,
    "x3": 179,
    "y3": 261,
    "x4": 141,
    "y4": 261
  },
  {
    "x1": 115,
    "y1": 257,
    "x2": 153,
    "y2": 257,
    "x3": 153,
    "y3": 299,
    "x4": 115,
    "y4": 299
  },
  {
    "x1": 336,
    "y1": 294,
    "x2": 379,
    "y2": 294,
    "x3": 379,
    "y3": 334,
    "x4": 336,
    "y4": 334
  },
  {
    "x1": 280,
    "y1": 155,
    "x2": 323,
    "y2": 155,
    "x3": 323,
    "y3": 197,
    "x4": 280,
    "y4": 197
  },
  {
    "x1": 255,
    "y1": 264,
    "x2": 295,
    "y2": 264,
    "x3": 295,
    "y3": 307,
    "x4": 255,
    "y4": 307
  },
  {
    "x1": 165,
    "y1": 255,
    "x2": 202,
    "y2": 255,
    "x3": 202,
    "y3": 298,
    "x4": 165,
    "y4": 298
  },
  {
    "x1": 127,
    "y1": 141,
    "x2": 167,
    "y2": 141,
    "x3": 167,
    "y3": 184,
    "x4": 127,
    "y4": 184
  },
  {
    "x1": 90,
    "y1": 181,
    "x2": 129,
    "y2": 181,
    "x3": 129,
    "y3": 224,
    "x4": 90,
    "y4": 224
  },
  {
    "x1": 396,
    "y1": 287,
    "x2": 440,
    "y2": 287,
    "x3": 440,
    "y3": 331,
    "x4": 396,
    "y4": 331
  },
  {
    "x1": 374,
    "y1": 259,
    "x2": 418,
    "y2": 259,
    "x3": 418,
    "y3": 300,
    "x4": 374,
    "y4": 300
  },
  {
    "x1": 319,
    "y1": 186,
    "x2": 363,
    "y2": 186,
    "x3": 363,
    "y3": 230,
    "x4": 319,
    "y4": 230
  },
  {
    "x1": 295,
    "y1": 221,
    "x2": 336,
    "y2": 221,
    "x3": 336,
    "y3": 265,
    "x4": 295,
    "y4": 265
  },
  {
    "x1": 293,
    "y1": 264,
    "x2": 335,
    "y2": 264,
    "x3": 335,
    "y3": 308,
    "x4": 293,
    "y4": 308
  },
  {
    "x1": 260,
    "y1": 194,
    "x2": 304,
    "y2": 194,
    "x3": 304,
    "y3": 236,
    "x4": 260,
    "y4": 236
  },
  {
    "x1": 244,
    "y1": 229,
    "x2": 288,
    "y2": 229,
    "x3": 288,
    "y3": 269,
    "x4": 244,
    "y4": 269
  },
  {
    "x1": 239,
    "y1": 120,
    "x2": 281,
    "y2": 120,
    "x3": 281,
    "y3": 164,
    "x4": 239,
    "y4": 164
  },
  {
    "x1": 223,
    "y1": 158,
    "x2": 264,
    "y2": 158,
    "x3": 264,
    "y3": 202,
    "x4": 223,
    "y4": 202
  },
  {
    "x1": 219,
    "y1": 203,
    "x2": 259,
    "y2": 203,
    "x3": 259,
    "y3": 247,
    "x4": 219,
    "y4": 247
  },
  {
    "x1": 211,
    "y1": 55,
    "x2": 254,
    "y2": 55,
    "x3": 254,
    "y3": 99,
    "x4": 211,
    "y4": 99
  },
  {
    "x1": 483,
    "y1": 298,
    "x2": 528,
    "y2": 298,
    "x3": 528,
    "y3": 340,
    "x4": 483,
    "y4": 340
  },
  {
    "x1": 444,
    "y1": 209,
    "x2": 489,
    "y2": 209,
    "x3": 489,
    "y3": 254,
    "x4": 444,
    "y4": 254
  },
  {
    "x1": 356,
    "y1": 213,
    "x2": 399,
    "y2": 213,
    "x3": 399,
    "y3": 258,
    "x4": 356,
    "y4": 258
  },
  {
    "x1": 283,
    "y1": 111,
    "x2": 323,
    "y2": 111,
    "x3": 323,
    "y3": 156,
    "x4": 283,
    "y4": 156
  },
  {
    "x1": 161,
    "y1": 113,
    "x2": 199,
    "y2": 113,
    "x3": 199,
    "y3": 158,
    "x4": 161,
    "y4": 158
  },
  {
    "x1": 159,
    "y1": 167,
    "x2": 204,
    "y2": 167,
    "x3": 204,
    "y3": 210,
    "x4": 159,
    "y4": 210
  },
  {
    "x1": 90,
    "y1": 272,
    "x2": 126,
    "y2": 272,
    "x3": 126,
    "y3": 317,
    "x4": 90,
    "y4": 317
  },
  {
    "x1": 565,
    "y1": 246,
    "x2": 611,
    "y2": 246,
    "x3": 611,
    "y3": 291,
    "x4": 565,
    "y4": 291
  },
  {
    "x1": 424,
    "y1": 257,
    "x2": 470,
    "y2": 257,
    "x3": 470,
    "y3": 294,
    "x4": 424,
    "y4": 294
  },
  {
    "x1": 339,
    "y1": 97,
    "x2": 385,
    "y2": 97,
    "x3": 385,
    "y3": 141,
    "x4": 339,
    "y4": 141
  },
  {
    "x1": 315,
    "y1": 134,
    "x2": 361,
    "y2": 134,
    "x3": 361,
    "y3": 179,
    "x4": 315,
    "y4": 179
  },
  {
    "x1": 272,
    "y1": 34,
    "x2": 317,
    "y2": 34,
    "x3": 317,
    "y3": 80,
    "x4": 272,
    "y4": 80
  },
  {
    "x1": 251,
    "y1": 76,
    "x2": 295,
    "y2": 76,
    "x3": 295,
    "y3": 122,
    "x4": 251,
    "y4": 122
  },
  {
    "x1": 195,
    "y1": 93,
    "x2": 241,
    "y2": 93,
    "x3": 241,
    "y3": 138,
    "x4": 195,
    "y4": 138
  },
  {
    "x1": 184,
    "y1": 137,
    "x2": 228,
    "y2": 137,
    "x3": 228,
    "y3": 183,
    "x4": 184,
    "y4": 183
  },
  {
    "x1": 490,
    "y1": 212,
    "x2": 537,
    "y2": 212,
    "x3": 537,
    "y3": 257,
    "x4": 490,
    "y4": 257
  },
  {
    "x1": 475,
    "y1": 257,
    "x2": 521,
    "y2": 257,
    "x3": 521,
    "y3": 304,
    "x4": 475,
    "y4": 304
  },
  {
    "x1": 441,
    "y1": 305,
    "x2": 488,
    "y2": 305,
    "x3": 488,
    "y3": 350,
    "x4": 441,
    "y4": 350
  },
  {
    "x1": 382,
    "y1": 180,
    "x2": 429,
    "y2": 180,
    "x3": 429,
    "y3": 226,
    "x4": 382,
    "y4": 226
  },
  {
    "x1": 302,
    "y1": 74,
    "x2": 349,
    "y2": 74,
    "x3": 349,
    "y3": 115,
    "x4": 302,
    "y4": 115
  },
  {
    "x1": 516,
    "y1": 269,
    "x2": 564,
    "y2": 269,
    "x3": 564,
    "y3": 313,
    "x4": 516,
    "y4": 313
  },
  {
    "x1": 510,
    "y1": 169,
    "x2": 558,
    "y2": 169,
    "x3": 558,
    "y3": 217,
    "x4": 510,
    "y4": 217
  },
  {
    "x1": 452,
    "y1": 115,
    "x2": 500,
    "y2": 115,
    "x3": 500,
    "y3": 158,
    "x4": 452,
    "y4": 158
  },
  {
    "x1": 427,
    "y1": 77,
    "x2": 475,
    "y2": 77,
    "x3": 475,
    "y3": 120,
    "x4": 427,
    "y4": 120
  },
  {
    "x1": 400,
    "y1": 225,
    "x2": 448,
    "y2": 225,
    "x3": 448,
    "y3": 269,
    "x4": 400,
    "y4": 269
  },
  {
    "x1": 384,
    "y1": 26,
    "x2": 432,
    "y2": 26,
    "x3": 432,
    "y3": 69,
    "x4": 384,
    "y4": 69
  },
  {
    "x1": 359,
    "y1": 138,
    "x2": 402,
    "y2": 138,
    "x3": 402,
    "y3": 186,
    "x4": 359,
    "y4": 186
  },
  {
    "x1": 335,
    "y1": 40,
    "x2": 378,
    "y2": 40,
    "x3": 378,
    "y3": 88,
    "x4": 335,
    "y4": 88
  },
  {
    "x1": 539,
    "y1": 209,
    "x2": 588,
    "y2": 209,
    "x3": 588,
    "y3": 257,
    "x4": 539,
    "y4": 257
  },
  {
    "x1": 481,
    "y1": 71,
    "x2": 528,
    "y2": 71,
    "x3": 528,
    "y3": 121,
    "x4": 481,
    "y4": 121
  },
  {
    "x1": 391,
    "y1": 108,
    "x2": 441,
    "y2": 108,
    "x3": 441,
    "y3": 154,
    "x4": 391,
    "y4": 154
  },
  {
    "x1": 465,
    "y1": 162,
    "x2": 516,
    "y2": 162,
    "x3": 516,
    "y3": 210,
    "x4": 465,
    "y4": 210
  },
  {
    "x1": 438,
    "y1": 21,
    "x2": 489,
    "y2": 21,
    "x3": 489,
    "y3": 71,
    "x4": 438,
    "y4": 71
  },
  {
    "x1": 415,
    "y1": 152,
    "x2": 466,
    "y2": 152,
    "x3": 466,
    "y3": 192,
    "x4": 415,
    "y4": 192
  },
  {
    "x1": 376,
    "y1": 64,
    "x2": 427,
    "y2": 64,
    "x3": 427,
    "y3": 111,
    "x4": 376,
    "y4": 111
  },
  {
    "x1": 500,
    "y1": 121,
    "x2": 555,
    "y2": 121,
    "x3": 555,
    "y3": 169,
    "x4": 500,
    "y4": 169
  }
];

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


export class RebarCountRender {
  private innerContainer: HTMLElement | null = null;
  private innerCanvas: HTMLCanvasElement | null = null;
  ctx: CanvasRenderingContext2D = {} as never;
  width = 320;
  height = 200;

  canDraw = false;

  points: IPoint[] = [];

  /**
   * 撤销列表
   * @type {IPoint[][]}
   */
  undoList: IPoint[][] = [];

  /**
   * 重做列表
   * @type {IPoint[][]}
   */
  redoList: IPoint[][] = [];

  // 3. 配置圆点样式（可按需调整）
  private pointConfig: PointStyleType = {
    radius: 12,          // 圆点半径（3px，清晰可见且不拥挤）
    fillColor: '#06f306',   // 填充颜色
    strokeColor: '#fff',// 边框颜色（与填充色对比，增强视觉）
    strokeWidth: 1      // 边框宽度
  }

  private markPointConfig: PointStyleType = {
    radius: 12,          // 圆点半径（3px，清晰可见且不拥挤）
    fillColor: '#03ffd6',   // 填充颜色
    strokeColor: '#fff',// 边框颜色（与填充色对比，增强视觉）
    strokeWidth: 1      // 边框宽度
  }

  constructor(
    private containerElement: HTMLElement,
    private readonly options: RebarCountRenderOptions
  ) {
    this.options = Object.assign(DEFAULT_REBAR_COUNT_OPTIONS, options)
    if (!containerElement) {
      throw new Error('containerElement is null');
    }

    if (this.options.imgUrl === '' || !this.options.imgUrl) {
      throw new Error('imgUrl is null');
    }
    this.init()
  }

  init = async () => {
    this.width = this.options.width || this.width;
    this.height = this.options.height || this.height;

    this.pointConfig = {
      radius: this.options.circleRadius || this.pointConfig.radius,
      fillColor: this.options.circleFillColor || this.pointConfig.fillColor,
      strokeColor: this.options.circleStrokeColor || this.pointConfig.strokeColor,
      strokeWidth: this.options.circleStrokeWidth || this.pointConfig.strokeWidth
    }

    // 手工标注
    this.markPointConfig = {
      radius: this.options.markCircleRadius || this.markPointConfig.radius,
      fillColor: this.options.markCircleFillColor || this.markPointConfig.fillColor,
      strokeColor: this.options.markCircleStrokeColor || this.markPointConfig.strokeColor,
      strokeWidth: this.options.markCircleStrokeWidth || this.markPointConfig.strokeWidth
    }

    this.createInnerContainer();
    await this.createImgCanvasElement(this.options.imgUrl);

    this.drawAllPoints(result);
  }

  private createInnerContainer() {
    const innerContainer = document.createElement('div');
    innerContainer.className = `${preFix}_inner-container`;
    innerContainer.style.width = `${this.options.width}px`;
    innerContainer.style.height = `${this.options.height}px`;

    this.innerContainer = innerContainer;
  }

  createImgCanvasElement(src: string) {
    return new Promise((resolve, reject) => {
      // 创建image
      // const img = document.createElement('img');
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.src = src;
      /*img.className = `${preFix}_inner-img`;
      this.innerContainer!.appendChild(img);*/
      img.onerror = (err) => {
        console.error(`[${preFix}] img load error`);
        reject(err);
      }

      // 创建canvas
      const canvas = document.createElement('canvas');
      canvas.className = `${preFix}_inner-canvas`;
      canvas.width = this.options.width;
      canvas.height = this.options.height;
      this.innerContainer!.appendChild(canvas);
      this.innerCanvas = canvas;

      const ctx = canvas.getContext('2d')!;


      ctx.clearRect(0, 0, this.options.width, this.options.height)

      // 显式启用抗锯齿（对矢量图形有效）
      ctx.imageSmoothingEnabled = true;

      // 若需要绘制图像，可设置平滑质量（对图形影响较小，但不冲突）
      ctx.imageSmoothingQuality = 'high';
      this.ctx = ctx;

      img.onload = () => {
        const {displayHeight, displayWidth, naturalHeight, naturalWidth} = this.getImgSize(img);
        console.log({displayHeight, displayWidth, naturalWidth, naturalHeight});

        ctx.drawImage(img, 0, 0, naturalWidth, naturalHeight);
        resolve(true);
      };
      this.containerElement.appendChild(this.innerContainer!);

      this.drawBgColor();
      this.addListener();
    });
  }

  drawAllPoints(quadrilaterals: RebarCountResultType[]) {
    // 遍历每个四边形
    quadrilaterals.forEach((quad, index) => {
      // 保存当前绘制状态（隔离样式和变换）
      this.ctx.save();

      // 计算圆中心点并且绘制
      const center = getCenterPoint(quad);
      this.drawCircle(this.ctx, center, this.pointConfig);

      this.drawText(this.ctx, `${index + 1}`, center,);
      // // 恢复状态（清除当前绘制的样式影响）
      this.ctx.restore();

      // console.log(`绘制完成！共处理 ${quadrilaterals.length} 个四边形，${quadrilaterals.length * 4} 个顶点`);
    });
  }


  getImgSize(img: HTMLImageElement) {
    // 原始宽高（图片本身的尺寸）
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;

    // 显示宽高（页面中实际显示的尺寸）
    const displayWidth = img.offsetWidth;
    const displayHeight = img.offsetHeight;
    // console.log('原始宽高：', naturalWidth, 'x', naturalHeight);
    // console.log('显示宽高：', displayWidth, 'x', displayHeight);
    return {
      naturalHeight,
      naturalWidth,
      displayHeight,
      displayWidth
    }
  }


  /**
   * 绘制圆点
   * @param {CanvasRenderingContext2D} ctx
   * @param {PointType} center
   * @param pointStyleConfig
   * @private
   */
  private drawCircle(ctx: CanvasRenderingContext2D, center: PointType, pointStyleConfig: PointStyleType) {
    ctx.beginPath();
    ctx.arc(center.x, center.y, pointStyleConfig.radius, 0, Math.PI * 2,);

    ctx.fillStyle = pointStyleConfig.fillColor;
    ctx.fill();
  }

  /**
   * 绘制坐标点文本
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} text
   * @param {number} x
   * @param {number} y
   * @private
   */
  private drawText(ctx: CanvasRenderingContext2D, text: string, {x, y}: PointType) {
    if (!this.options.showPointIndex) {
      return
    }

    if (this.options.customIndexTextRender) {
      this.options.customIndexTextRender(ctx, text, {x, y});
      return;
    }
    ctx.font = `bold ${parseInt(this.options.indexTextSize)}px Arial`;
    ctx.fillStyle = this.options.indexTextColor; // 绘制文字颜色
    ctx.textAlign = this.options.indexTextAlign;
    ctx.textBaseline = this.options.indexTextBaseLine;
    ctx.fillText(text, x, y)
  }

  initPoint = (event: EvtType) => {
    const t = Date.now();
    const prePoint = this.points.slice(-1)[0];
    if (prePoint && prePoint.t === t) {
      return;
    }

    const rect = this.innerCanvas!.getBoundingClientRect();
    const e = event.touches && event.touches[0] || event;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (prePoint && prePoint.x === x && prePoint.y === y) {
      return
    }
    const point: IPoint = {x, y, t, color: this.pointConfig.fillColor}
    this.points.push(point);


    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(() => this.onDraw());
    } else {
      this.onDraw();
    }
  }

  onDrawStart = (evt: EvtType) => {
    evt.preventDefault();
    this.canDraw = true;
  }

  onDrawMove = (evt: EvtType) => {
    evt.preventDefault();
    if (!this.canDraw) return;
  }


  onDrawEnd = (evt: EvtType) => {
    if (!this.canDraw) return;
    this.initPoint(evt);
    this.undoList.push(this.points);
    this.redoList = [];
    this.canDraw = false;
    this.points = [];
  }

  /**
   * 手动点击标注和撤销恢复标记
   */
  onDraw = () => {
    this.undoList.flat(Infinity).forEach((point, index) => {

      this.drawBgColor();

      // 保存当前绘制状态（隔离样式和变换）
      this.ctx.save();

      // 计算圆中心点并且绘制
      // const center = getCenterPoint(quad);
      this.drawCircle(this.ctx, point, this.markPointConfig);

      this.drawText(this.ctx, `${index + result.length + 1}`, point,);
      // // 恢复状态（清除当前绘制的样式影响）
      this.ctx.restore();
    });
  }

  // 操作事件
  addListener = () => {
    this.removeListener();
    this.innerCanvas!.style.touchAction = 'none';

    // 移动端
    if (isMobile && ('ontouchstart' in window || navigator.maxTouchPoints)) {
      this.innerCanvas!.addEventListener('touchstart', this.onDrawStart, {passive: false});
      this.innerCanvas!.addEventListener('touchmove', this.onDrawMove, {passive: false});
      document.addEventListener('touchcancel', this.onDrawEnd, {passive: false});
      document.addEventListener('touchend', this.onDrawEnd, {passive: false});
    } else {
      this.innerCanvas!.addEventListener('mousedown', this.onDrawStart);
      this.innerCanvas!.addEventListener('mousemove', this.onDrawMove);
      document.addEventListener('mouseup', this.onDrawEnd);
    }
  }

  removeListener = () => {
    this.innerCanvas!.style.touchAction = 'auto';
    this.innerCanvas!.removeEventListener('touchstart', this.onDrawStart);
    this.innerCanvas!.removeEventListener('touchmove', this.onDrawMove);
    document.removeEventListener('touchend', this.onDrawEnd);
    document.removeEventListener('touchcancel', this.onDrawEnd);
    this.innerCanvas!.removeEventListener('mousedown', this.onDrawStart);
    this.innerCanvas!.removeEventListener('mousemove', this.onDrawMove);
    document.removeEventListener('mouseup', this.onDrawEnd);
  }


  drawBgColor = () => {
    if (!this.options.bgColor) return;
    this.ctx.fillStyle = this.bgColor;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  clear = () => {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBgColor();
    this.undoList = [];
    this.redoList = [];
  }

  /**
   * 撤销
   */
  undo = () => {
    if (!this.undoList.length) return;

    const points = this.undoList.pop();
    if (points) {
      this.redoList.unshift(points);
    }
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBgColor();

    // 先绘制识别结果
    this.drawAllPoints(result);

    // 绘制手工标注的点
    this.onDraw()
  }

  /**
   * 恢复
   */
  redo = () => {
    if (!this.redoList.length) return;
    const points = this.redoList.shift();
    if (points) {
      this.undoList.push(points);
    }
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBgColor();

    // 先绘制识别结果
    this.drawAllPoints(result);

    // 绘制手工标注的点
    this.onDraw()
  }

  toDataURL = (type: string = 'image/png', quality = 1) => {
    if (!this.innerCanvas) {
      throw new Error('canvas is not exist')
      return
    }
    if (this.innerCanvas.width === this.width) {
      return this.innerCanvas.toDataURL(type, quality);
    }

    const canvas = document.createElement('canvas');
    canvas.width = this.width;
    canvas.height = this.height;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    ctx.drawImage(this.innerCanvas, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL(type, quality);
  }

  getPNG = () => {
    return this.toDataURL();
  }

  getJPG = (quality = 0.8) => {
    return this.toDataURL('image/jpeg', quality);
  }

  isEmpty = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    canvas.width = this.innerCanvas!.width;
    canvas.height = this.innerCanvas!.height;
    /*if (this.bgColor) {
      ctx.fillStyle = this.bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (this.scale !== 1) {
      ctx.scale(this.scale, this.scale);
    }*/
    return canvas.toDataURL() === this.innerCanvas!.toDataURL();
  }

}


export default RebarCountRender;
