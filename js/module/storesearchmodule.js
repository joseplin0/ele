/*
 * @Author: Marte
 * @Date:   2017-03-23 20:46:04
 * @Last Modified by:   Marte
 * @Last Modified time: 2017-03-30 11:02:02
 */

"use strict";
var storeSearchModule = Object.create(searchModule);
storeSearchModule = $.extend(storeSearchModule, {
  name: "商家搜索页",
  Dom: $("#store-search"),
  currenthash: location.hash,
  prevhash: "",
  lat: location.hash.split("&")[1],
  long: location.hash.split("&")[2],
  init: function() {
    $(".storesearchinput").val($(".storeinput").val());
    if ($(".storesearchinput").val() != "") {
      this.loadStoreSearch();
    }
    this.bindEvent();
  },
  reset: function() {
    $(".store-content")
      .eq(1)
      .html("");
  },
  loadStoreSearch: function() {
    var that = this;
    $.ajax({
      type: "get",
      url: "https://h5.ele.me/restapi/shopping/v1/restaurants/search",
      data: {
        latitude: that.lat,
        longitude: that.long,
        keyword: $(".storesearchinput").val(),
        offset: 0,
        search_item_type: 2,
        limit: 20,
        extras: ["activities"]
      },
      beforeSend: function() {
        $(".search-loading").show();
        that.Dom.removeClass("store-over");
      },
      success: function(data) {
        $(".search-loading").hide();
        console.log("我获取了商家搜索列表", data);
        if (data[1]) {
          data = data[1].restaurant_with_foods;
        } else {
          data = data[0].restaurant_with_foods;
        }
        var storelist = $(".store-content").eq(1);
        storelist.append(storeModule.render(data));
        storeModule.addStoreLink(storelist.children("li"), data);
        if (data.length < 20) {
          //商家列表小于20时，开关关闭，不再请求ajax;
          that.bstop = false;
          that.Dom.addClass("store-over");
        }
      }
    });
  },
  bindEvent: function() {
    var that = this;
    //提交商家搜索
    $(".storeSearchForm").on("submit", function(ev) {
      ev.preventDefault();
      that.reset();
      that.loadStoreSearch();
    });
  }
});
