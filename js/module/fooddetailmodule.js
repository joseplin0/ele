"use strict";
var foodDetailModule = Object.create(searchModule);
foodDetailModule = $.extend(foodDetailModule, {
  name: "食品详情页",
  Dom: $("#fooddetail"),
  currenthash: location.hash,
  prevhash: "",
  foodlist: {},
  init: function() {
    this.reset();
    this.loadFoodInfo();
    cartList.init();
  },
  reset: function() {
    $(".food-pic").show();
    $(".food-nav").html("");
    $(".food-item").html("");
  },
  showBtn: function() {},
  loadFoodInfo: function() {
    var that = this;
    $.ajax({
      url:
        "https://h5.ele.me/restapi/shopping/v2/menu?restaurant_id=" +
        location.hash.split("&")[1],
      success: function(data) {
        //console.log('我加载了商家信息',data)
        $(".food-pic").hide();
        that.renderFoodNav(data);
        var str = "";
        for (var i = 0; i < data.length; i++) {
          str +=
            "<dl>" +
            "<dt>" +
            data[i].name +
            "<span>" +
            data[i].description +
            "</span></dt>" +
            that.renderFood(data[i].foods) +
            "</dl>";
        }
        $(".food-item").html(str);

        for (var key in cartList.list) {
          //遍历我们购物车列表的对象
          var id = cartList.list[key].id;
          cartList.list[key] = that.foodlist[id]; //此时我们购物车列表 就是既有数据又有方法这么一个实例
        }
        cartList.render(); //此时进行购物车的渲染
        if (
          typeof leftScroll !== "undefined" ||
          typeof rightScroll !== "undefined"
        ) {
          leftScroll.destroy(); //销毁实例
          rightScroll.destroy(); //销毁实例
        }
        //添加滚动条
        window.leftScroll = new IScroll(".food-left", {
          scrollbars: true,
          fadeScrollbars: true,
          mouseWheel: true,
          click: true,
          snap: true,
          bounce: false
        });
        //添加滚动条
        window.rightScroll = new IScroll(".food-right", {
          scrollbars: true,
          fadeScrollbars: true,
          bounce: false,
          mouseWheel: true,
          probeType: 2,
          speed: 100,
          //snap: true,
          //preventDefault:false
          click: true
        });
        that.bindEvent();
      }
    });
  },
  renderFood: function(data) {
    var str = "";
    for (var i = 0; i < data.length; i++) {
      for (var value in cartList.list) {
        if (cartList.list[value].id == data[i].item_id) {
          data[i].num = cartList.list[value].num; //如果购物车存在商品数量,将数量传给获取的数据;然后渲染DOM;
        }
      }
      var foods = new shopCart(data[i]);
      this.foodlist[foods.id] = foods;
      str += foods.renderFood();
    }
    return str;
  },
  renderFoodNav: function(data) {
    var str = "";
    str +=
      '<li class="active">' +
      this.isImg(data[0]) +
      " <span>" +
      data[0].name +
      "</span></li>";
    for (var i = 1; i < data.length; i++) {
      str +=
        "<li>" +
        this.isImg(data[i]) +
        " <span>" +
        data[i].name +
        "</span></li>";
    }
    $(".food-nav").html(str);
  },
  isImg: function(str) {
    if (str.icon_url) {
      return '<img src="' + storeModule.getSrc(str.icon_url) + '" alt="" />';
    } else {
      return "";
    }
  },
  bindEvent: function() {
    var that = this;
    //点击滚动到相应版块;
    $(".food-nav").on("click", "li", function() {
      var inx = $(this).index();
      $(this)
        .addClass("active")
        .siblings()
        .removeClass("active");
      rightScroll.scrollToElement($(".food-item dt").eq(inx)[0], 500);
    });
    rightScroll.on("scroll", function() {
      $("dl").each(function(index) {
        if (
          $("dl")
            .eq(index)
            .position().top <= 0
        ) {
          //console.log('我滑到了'+$('dl').eq(index).find('dt').html());
          $(".food-nav")
            .find("li")
            .eq(index)
            .addClass("active")
            .siblings()
            .removeClass("active");
          return;
          /*if(item.position().top>=item.parents('.food-left').height()){
                        leftScroll.scrollToElement(item[0]);
                        return;
                    }*/
          /*if(item.position().top<=0 && bottomStop==false){
                        leftScroll.scrollTo(0,0,300);
                        bottomStop=true;
                    }*/
        }
      });
      if (rightScroll.getComputedPosition().y <= rightScroll.maxScrollY) {
        $(".food-nav")
          .find("li")
          .last()
          .addClass("active")
          .siblings()
          .removeClass("active");
      }
      if (
        $(".food-nav")
          .find(".active")
          .position().top >= $(".food-left").height()
      ) {
        leftScroll.scrollToElement($(".food-nav").find(".active")[0]);
      }
    });

    //添加食品
    $(".food-adds").on("click", function() {
      var id = $(this)
        .parents("dd")
        .data("id");
      var foodItem = that.foodlist[id];
      var num = foodItem.adds();
      cartList.addCart(foodItem); //将添加的食品数据加入购物车列表对象;
      $(foodItem.selector)
        .find(".food-num")
        .html(num);
      cartList.getTotalPrice(); //计算总价
      cartList.getTotalNum(); //计算总数量
      //debugger;
      localStorage.setItem(
        "cart" + location.hash.split("&")[1],
        JSON.stringify(cartList.list)
      );
    });
    //减少食品;
    $(".food-minus").on("click", function() {
      var id = $(this)
        .parents("dd")
        .data("id");
      var foodItem = that.foodlist[id];
      var num = foodItem.minus();
      $(foodItem.selector)
        .find(".food-num")
        .html(num);
      if (num === 0) {
        //删除购物车商品;
        $(".cart-content")
          .find(foodItem.selector)
          .remove();
        delete cartList.list[id];
      }
      cartList.getTotalPrice();
      cartList.getTotalNum();
      localStorage.setItem(
        "cart" + location.hash.split("&")[1],
        JSON.stringify(cartList.list)
      );
    });
    $(".food-shade").on("click", function() {
      $(this).hide();
      $(".cart-list").hide();
    });
  }
});
