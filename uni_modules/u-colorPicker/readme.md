# u-colorPicker 微信小程序取色器
# 插件主要参考 玉华 写的这偏文章 https://developers.weixin.qq.com/community/develop/article/doc/000cc695310008edf44b3d7c05b013

使用

<u-colorpicker   :width='50' :height='30' :predefined='uColor'   @changecolor="colorConfirm"  ></u-colorpicker>


import uColorPicker from '@/components/u-colorPicker/u-colorPicker.vue';

components: {
    uColorPicker
},

//width:组件宽度
//height:组件高度
//predefined:传入组件的颜色
//changecolor:组件选完后触发的事件  返回对象｛hex：'#xxxxxx',rgb:'rba(xxx,xxx,xxx)'｝