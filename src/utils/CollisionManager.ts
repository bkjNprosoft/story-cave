export class CollisionManager {
  private static canvas: HTMLCanvasElement | null = null;
  private static ctx: CanvasRenderingContext2D | null = null;
  private static worldScaleX: number = 1;
  private static worldScaleY: number = 1;

  /**
   * 마스크 이미지를 로드하고 캔버스에 그립니다.
   * @param imageSrc 마스크 이미지 경로 (흑백: 흰색=길, 검은색=벽)
   * @param worldWidth 실제 게임 월드의 너비 (5000)
   * @param worldHeight 실제 게임 월드의 높이 (5000)
   */
  static async init(imageSrc: string, worldWidth: number, worldHeight: number) {
    return new Promise<void>((resolve) => {
      const img = new Image();
      img.src = imageSrc;
      img.crossOrigin = "anonymous";
      
      img.onload = () => {
        this.canvas = document.createElement('canvas');
        this.canvas.width = img.width;
        this.canvas.height = img.height;
        this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
        
        if (this.ctx) {
          this.ctx.drawImage(img, 0, 0);
          this.worldScaleX = worldWidth / img.width;
          this.worldScaleY = worldHeight / img.height;
          console.log(`Collision Map Loaded: ${img.width}x${img.height}, Scale: ${this.worldScaleX.toFixed(2)}`);
        }
        resolve();
      };

      img.onerror = () => {
        console.warn("Collision mask image not found. Physics will be disabled.");
        resolve(); // 이미지가 없어도 게임은 실행되도록
      };
    });
  }

  /**
   * 특정 월드 좌표가 이동 가능한지 확인합니다.
   */
  static isWalkable(worldX: number, worldY: number): boolean {
    if (!this.ctx || !this.canvas) return true;

    const imgX = Math.floor(worldX / this.worldScaleX);
    const imgY = Math.floor(worldY / this.worldScaleY);

    if (imgX < 0 || imgX >= this.canvas.width || imgY < 0 || imgY >= this.canvas.height) {
      return false;
    }

    try {
      const pixel = this.ctx.getImageData(imgX, imgY, 1, 1).data;
      // 스케치 이미지 특성을 고려한 임계값 설정 (종이 질감/격자 무시)
      // R 채널의 밝기가 165 이상(매우 밝음)인 경우만 길로 판정
      return pixel[0] > 165; 
    } catch (e) {
      return true;
    }
  }
}
