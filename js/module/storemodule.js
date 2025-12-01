//天气 https://mainsite-restapi.ele.me/bgs/weather/current?latitude=31.0918&longitude=121.52328
//图标列表
//https://mainsite-restapi.ele.me/v2/index_entry?geohash=wtw2vk4dcet5&group_type=1&flags[]=F
//商铺列表
//https://mainsite-restapi.ele.me/shopping/restaurants?latitude=31.0918&longitude=121.52328&offset=0&limit=20&extras[]=activities&terminal=h5
"use strict";
var storeModule = Object.create(searchModule);
storeModule = $.extend(storeModule, {
  name: "商家列表",
  Dom: $("#store"),
  lat: location.hash.split("&")[1],
  long: location.hash.split("&")[2],
  offset: 0,
  bstop: true,
  init: function() {
    console.log("初始化了", this.name);
    this.reset();
    this.loadStore();
    this.loadBanner();
    this.loadSearchWord();
    this.loadWeather();
  },
  reset: function() {
    $(".store-content")
      .eq(0)
      .html("")
      .removeClass("store-more");
  },
  loadWeather: function() {
    var that = this;
    var lat = location.hash.split("&")[1];
    var long = location.hash.split("&")[2];
    $.ajax({
      url: "https://h5.ele.me/restapi/bgs/weather/current",
      data: {
        latitude: lat,
        longitude: long
      },
      success: function(data) {
        //console.log('我加载了天气信息',data);
        var str = "";
        str =
          "<div><h2>" +
          data.temperature +
          "°</h2><p>" +
          data.description +
          '</p></div><img src="' +
          that.getSrc(data.image_hash) +
          '" alt="" />';
        $(".weather").html(str);
      }
    });
  },
  loadSearchWord: function() {
    var lat = location.hash.split("&")[1];
    var long = location.hash.split("&")[2];
    $.ajax({
      url: "https://h5.ele.me/restapi/shopping/v3/hot_search_words",
      data: {
        latitude: lat,
        longitude: long
      },
      success: function(data) {
        var str = "";
        for (var i = 0; i < data.length; i++) {
          str += '<a href="javacript:;">' + data[i].search_word + "</a>";
        }
        $(".searchword").html(str);
      }
    });
  },
  loadBanner: function() {
    var that = this;
    $.ajax({
      url: "https://h5.ele.me/restapi/shopping/openapi/entries",
      type: "get",
      data: {
        geohash: "wtms2svtp5w8",
        group_type: 1,
        flags: ["F"]
      },
      beforeSend: function() {},
      success: function(data) {
        var len = Math.ceil(data.length / 8);
        var listArr = [];
        for (var i = 0; i < len; i++) {
          //将获取的数据分隔成几组;
          listArr.push(data.slice(i * 8, (i + 1) * 8));
        }
        var str = "";
        for (var i = 0; i < listArr.length; i++) {
          //数据拼接;
          str += '<div class="item">' + that.bannerList(listArr[i]) + "</div>";
        }
        $(".swipe-wrap").append(str);
        that.bindEvent(); //banner初始化后执行;
      }
    });
  },
  bannerList: function(data) {
    var str = "";
    for (var i = 0; i < data.length; i++) {
      str +=
        '<a href="javacript:;"><img src="https://fuss10.elemecdn.com' +
        data[i].image_url +
        '" alt="" /><span class="title">' +
        data[i].title +
        "</span></a>";
    }
    return str;
  },
  loadStore: function() {
    var that = this;
    var lat = location.hash.split("&")[1];
    var long = location.hash.split("&")[2];
    $.ajax({
      url: "https://h5.ele.me/restapi/shopping/restaurants",
      data: {
        latitude: lat,
        longitude: long,
        offset: that.offset,
        limit: 20,
        extras: ["activities"],
        terminal: "h5"
      },
      beforeSend: function() {
        $(".store-content").append(that.loading());
      },
      success: function(data) {
        $(".store-content .loading").remove();
        //console.log('我获取了商家列表', data);
        var storelist = $(".store-content").eq(0);
        storelist.append(that.render(data));
        that.addStoreLink(storelist.children("li"), data);
        that.bstop = true; //数据加载完毕后可以再次请求数据;
        if (data.length < 20) {
          //商家列表小于20时，开关关闭，不再请求ajax;
          that.bstop = false;
          that.Dom.addClass("store-over");
        }
      }
    });
  },
  addStoreLink: function(obj, data) {
    obj.on("click", function() {
      location.hash = "#fooddetail&" + $(this).attr("data-storeid");
    });
  },
  render: function(data) {
    var str = "";
    for (var i = 0; i < data.length; i++) {
      data[i] = data[i].restaurant || data[i];
      str +=
        '<li data-storeid="' +
        data[i].id +
        '"><div class="shop-logo"><img src="' +
        this.getSrc(data[i].image_path) +
        '" alt="" /></div><div class="shop-text"><section><h3>' +
        data[i].name +
        '</h3></section><section><div class="line-left"><i class="star-box"><i style="width:' +
        data[i].rating * 20 +
        '%"></i></i><span class="star-num">' +
        data[i].rating +
        "</span><span>月售" +
        data[i].recent_order_num +
        "单</span></div>" +
        this.getOnTime(data[i].delivery_mode) +
        '</section><section><div class="line-money"><span>￥' +
        data[i].float_minimum_order_amount +
        '元起送</span><span class="delivefy-fee"> 配送费约￥' +
        data[i].float_delivery_fee +
        '</span></div><div class="line-timedistance"><span class="line-distance">' +
        this.getDistance(data[i].distance) +
        '</span><span class="line-time"> ' +
        data[i].order_lead_time +
        "分钟</span></div></section></div></li>";
    }
    return str;
  },
  getOnTime: function(data) {
    //判断是否为蜂鸟专送;
    if (data) {
      return (
        '<div class="line-ontime"><span class="ontime">准时达</span><span class="deliver">' +
        data.text +
        "</span></div>"
      );
    } else {
      return "";
    }
  },
  getDistance: function(dis) {
    if (parseInt(dis) >= 1000) {
      return (dis / 1000).toFixed(2) + "km";
    } else {
      return dis + "m";
    }
  },
  getSrc: function(str) {
    //a7ca7e9e5aa15b1b8fc6f1bece8ee385jpeg
    var pic = "";
    if (str.indexOf("jpeg") !== -1) {
      pic = "jpeg";
    } else {
      pic = "png";
    }
    return (
      "//fuss10.elemecdn.com/" +
      str.slice(0, 1) +
      "/" +
      str.slice(1, 3) +
      "/" +
      str.slice(3) +
      "." +
      pic
    );
  },
  bindEvent: function() {
    var that = this;
    //轮播图
    var bullet = $("#position").find("li");
    var swipeid = document.getElementById("mySwipe");
    Swipe(swipeid, {
      auto: false,
      continuous: true,
      disableScroll: false,
      callback: function(pos) {
        bullet
          .eq(pos)
          .addClass("cur")
          .siblings()
          .removeClass("cur");
      }
    });
    $(window).on("scroll", function() {
      if (
        window.scrollY + $(window).height() >= that.Dom.height() &&
        that.bstop
      ) {
        console.log("我滑到了底部");
        if (that.bstop) {
          that.Dom.addClass("store-more");
          that.offset += 20;
          that.loadStore();
          that.bstop = false;
        } else {
          return;
        }
      }
    });
    //提交商家搜索
    $(".storeForm").on("submit", function(ev) {
      ev.preventDefault();
      location.hash =
        "#list-search&" +
        that.lat +
        "&" +
        that.long +
        "&" +
        $(".storeinput").val();
    });
  },
  leave: function() {
    this.Dom.hide();
    this.bstop = false;
    //this.prevhash=this.currenthash;
    console.log("离开了", this.name);
    console.log(this.prevhash, this.currenthash);
  }
});
