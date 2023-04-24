(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["uni_modules/uni-im/components/uni-im-format-time/uni-im-format-time"],{"1b39":function(t,e,n){"use strict";n.r(e);var i=n("40c4"),r=n.n(i);for(var u in i)["default"].indexOf(u)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(u);e["default"]=r.a},"395a":function(t,e,n){"use strict";n.r(e);var i=n("7609"),r=n("1b39");for(var u in r)["default"].indexOf(u)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(u);n("adbf");var a=n("f0c5"),f=Object(a["a"])(r["default"],i["b"],i["c"],!1,null,"59545022",null,!1,i["a"],void 0);e["default"]=f.exports},"3d2f":function(t,e,n){},"40c4":function(t,e,n){"use strict";var i=n("4ea4");Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=i(n("4afd")),u={computed:{formatTime:function(){var t=this.index,e=this.msgList[t],n=e.create_time||e.client_create_time;if(t&&t!=this.msgList.length-1){var i=this.msgList[t-1],u=i.create_time||i.client_create_time;if(n-u<6e4)return""}return r.default.formatTime(n)}},data:function(){return{}},props:{index:{type:Number,default:function(){return""}},msgList:{type:Array,default:function(){return[]}}}};e.default=u},7609:function(t,e,n){"use strict";n.d(e,"b",(function(){return i})),n.d(e,"c",(function(){return r})),n.d(e,"a",(function(){}));var i=function(){var t=this.$createElement;this._self._c},r=[]},adbf:function(t,e,n){"use strict";var i=n("3d2f"),r=n.n(i);r.a}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'uni_modules/uni-im/components/uni-im-format-time/uni-im-format-time-create-component',
    {
        'uni_modules/uni-im/components/uni-im-format-time/uni-im-format-time-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("395a"))
        })
    },
    [['uni_modules/uni-im/components/uni-im-format-time/uni-im-format-time-create-component']]
]);
