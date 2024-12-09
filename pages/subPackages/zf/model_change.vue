
<template>
  <view>
    <canvas canvas-id="myid" id="myid" class="charts" @tap="tap"/>
	<canvas canvas-id="myid1" id="myid1" class="charts" @tap="tap"/>
	<canvas canvas-id="myid2" id="myid2" class="charts" @tap="tap"/>
	<canvas canvas-id="myid3" id="myid3" class="charts" @tap="tap"/>
  </view>
</template>
<script>
import uCharts from '../zf/u-charts.min.js';
var uChartsInstance = {};
export default {
  data() {
    return {
      cWidth: 750,
      cHeight: 500
    };
  },
  onReady() {
    //这里的 750 对应 css .charts 的 width
    this.cWidth = uni.upx2px(750);
    //这里的 500 对应 css .charts 的 height
    this.cHeight = uni.upx2px(500);
    this.getServerData();
  },
  methods: {
    getServerData() {
      //模拟从服务器获取数据时的延时
      setTimeout(() => {
        let res = {
            categories: ["6月","7月","8月","9月","10月","11月"],
            series: [
              {
                name: "训练的微模型数量变化",
                data: [35,36,31,33,13,34]
              }
            ]
          };
		  let res1 = {
		      categories: ["6月","7月","8月","9月","10月","11月"],
		      series: [
		        {
		          name: "推理的微模型数量变化",
		          data: [35,36,31,33,13,34]
		        }
		      ]
		    };
			let res2 = {
			    categories: ["6月","7月","8月","9月","10月","11月"],
			    series: [
			      {
			        name: "销售的微模型金额变化",
			        data: [35,36,31,33,13,34]
			      }
			    ]
			  };
			  let res3 = {
			      categories: ["6月","7月","8月","9月","10月","11月"],
			      series: [
			        {
			          name: "分账的微模型金额变化",
			          data: [35,36,31,33,13,34]
			        }
			      ]
			    };
        this.drawCharts('myid', res);
		this.drawCharts('myid1', res1);
		this.drawCharts('myid2', res2);
		this.drawCharts('myid3', res3);
      }, 500);
    },
    drawCharts(id,data){
      const ctx = uni.createCanvasContext(id, this);
      uChartsInstance[id] = new uCharts({
        type: "line",
        context: ctx,
        width: this.cWidth,
        height: this.cHeight,
        categories: data.categories,
        series: data.series,
        xAxis: {
          disableGrid: true
        },
        yAxis: {
          data: [ { min: 0 } ]
        },
        extra: {
          column: {
            type: "group"
          }
        }
      });
    },
    tap(e){
      uChartsInstance[e.target.id].touchLegend(e);
      uChartsInstance[e.target.id].showToolTip(e);
    }
  }
};
</script>
<style scoped>
  .charts{
    width: 750rpx;
    height: 500rpx;
  }
</style>