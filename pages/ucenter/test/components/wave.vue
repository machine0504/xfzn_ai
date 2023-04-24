<template>
  <view class="wave-container">
    <canvas class="wave-canvas" :id="canvasId" @touchstart="toggleWave" ref="waveCanvas"></canvas>
  </view>
</template>

<script>
export default {
  props: {
    canvasId: {
      type: String,
      default: 'waveCanvas'
    }
  },
  data() {
    return {
      ctx: null,
      waveInterval: null
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.initWave();
    });
  },
  methods: {
    initWave() {
      const query = uni.createSelectorQuery().in(this);
      query
        .select('.wave-canvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          const canvas = res[0].node;
          const ctx = canvas.getContext('2d');
          this.ctx = ctx;
          this.drawWave();
        });
    },
    drawWave() {
      let count = 0;
      const waveWidth = this.$refs.waveCanvas.width;
      const waveHeight = 10;

      const animateWave = () => {
        this.ctx.clearRect(0, 0, waveWidth, this.$refs.waveCanvas.height);
        this.ctx.beginPath();

        for (let x = 0; x < waveWidth; x += 20) {
          this.ctx.arc(x, waveHeight * Math.sin((x + count) * 0.03) + waveHeight, 2, 0, Math.PI * 2);
        }

        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.draw();
        count += 4;
      };

      this.waveInterval = setInterval(animateWave, 30);
    },
    toggleWave() {
      if (this.waveInterval) {
        clearInterval(this.waveInterval);
        this.waveInterval = null;
      } else {
        this.drawWave();
      }
    }
  }
};
</script>

<style>
.wave-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.wave-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
