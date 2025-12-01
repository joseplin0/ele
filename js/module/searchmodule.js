/*
* @Author: Marte
* @Date:   2017-03-21 16:46:10
* @Last Modified by:   Marte
* @Last Modified time: 2017-03-30 11:29:13
*/

"use strict";
var searchModule = {
  name: "地址搜索页",
  Dom: $("#search"),
  currenthash: "#search",
  prevhash: "",
  init: function() {
    console.log("我初始化了", this.name);
    this.bindEvent();
  },
  render: function(data) {
    var str = "";
    for (var i = 0; i < data.length; i++) {
      str +=
        "<li><span>" +
        data[i].name +
        "</span><u>" +
        data[i].address +
        "</u></li>";
    }
    $(".search-content").html(str);
  },
  bindEvent: function() {
    var that = this;
    //console.log('我执行了事件')
    $("#addressform").on("submit", function(event) {
      event.preventDefault();
      $.ajax({
        type: "get",
        url: "https://h5.ele.me/restapi/bgs/poi/search_poi_nearby",
        data: {
          keyword: $("#addressinput").val(),
          offset: 0,
          limit: 20
        },
        beforeSend: function() {
          $(".search-content").html(that.loading());
          that.Dom.removeClass();
        },
        success: function(data) {
          $(".search-content .loading").remove();
          //console.log('我得到了地址数据',data);
          that.render(data);
          that.addressLink($(".search-content li"), data);
          that.Dom.removeClass("store-none store-over");
          if (data.length < 20) {
            that.Dom.addClass("store-over");
          } else if (data.length <= 0) {
            that.Dom.addClass("store-none");
          }
        },
        error: function(data) {
          that.Dom.addClass("store-none");
        }
      });
    });
  },
  addressLink: function(obj, data) {
    obj.on("click", function() {
      var i = $(this).index();
      location.hash = "#store&" + data[i].latitude + "&" + data[i].longitude;
    });
  },
  loading: function() {
    return `<div class="loading">
                    <i class="icon-spinner icon-2x icon-spin"></i>
                </div>`;
  },
  leave: function() {
    this.Dom.hide();
    //this.prevhash=this.currenthash;//离开时当前的hashz值变为上一个hash值;
    console.log("离开了", this.name);
    console.log(this.prevhash, this.currenthash);
  },
  enter: function() {
    this.Dom.show();
    console.log("进入", this.name);
    /*if(this.prevhash!='' && this.prevhash!=this.currenthash){//如果地址改变,将前一个值从中删除;
            console.log('地址改变了')
            return moduletimes[this.prevhash]=false;
        }*/
  }
};
