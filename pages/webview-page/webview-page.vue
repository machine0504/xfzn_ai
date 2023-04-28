<template>
  <view>
    <web-view :src="url" style="width: 100%; height: 100%;"></web-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      url: ''
    };
  },
  onLoad(options) {
    if (options.url) {
      this.url = decodeURIComponent(options.url);
    }
  }
};
</script>
