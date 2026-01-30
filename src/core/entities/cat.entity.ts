export class Cat {
  private constructor(
    readonly id: string,
    readonly url: string,
    readonly width: number,
    readonly height: number,
    readonly isFav: boolean,
  ) {}

  static fromJson(data: Partial<Cat>) {
    return new Cat(
      data?.id || '',
      data?.url || '',
      data?.width || 0,
      data?.height || 0,
      !!data?.isFav,
    );
  }

  copyWith(data: Partial<Cat>) {
    return new Cat(
      data?.id || this.id,
      data?.url || this.url,
      data?.width || this.width,
      data?.height || this.height,
      data?.isFav ?? this.isFav,
    );
  }

  toggleFav() {
    return this.copyWith({
      isFav: !this.isFav,
    });
  }

  toJson() {
    return {
      id: this.id,
      url: this.url,
      width: this.width,
      height: this.height,
      isFav: this.isFav,
    };
  }
}
