

'use strict';
var cartList={
    name:'购物车列表',
    Dom:$('.cart-content'),
    bstop:false,
    list:{
    },
    init:function(){
        this.list=JSON.parse(localStorage.getItem('cart'+location.hash.split('&')[1]))  || {};
        this.bindEvent();
        this.getTotalPrice();
        this.getTotalNum();
    },
    bindEvent:function(){
        //购物列表添加删除食品;
        var that=this;
        this.Dom.on('click','.cart-adds',function(){
            var id=$(this).parents('li').data('id');
            var foodItem=foodDetailModule.foodlist[id];
            var num=foodItem.adds();
            that.addCart(foodItem)//将添加的食品数据加入购物车列表对象;
            $(foodItem.selector).find('.food-num').html(num);
            that.getTotalPrice();//计算总价
            that.getTotalNum();//计算总数量
            localStorage.setItem('cart'+location.hash.split('&')[1],JSON.stringify(that.list));
        })
        this.Dom.on('click','.cart-minus',function(){
            var id=$(this).parents('li').data('id');
            var foodItem=foodDetailModule.foodlist[id];
            var num=foodItem.minus();
            $(foodItem.selector).find('.food-num').html(num);
            that.getTotalPrice();
            that.getTotalNum();
            if(num==0){
                $(this).parents('li').remove()
                delete that.list[id]
            }
            localStorage.setItem('cart'+location.hash.split('&')[1],JSON.stringify(that.list));
        })
        $('.food-cart').on('click',function(){
            if(that.bstop){
                $('.food-shade').fadeToggle();
                if($('.cart-list').css('display')=='none'){
                    $('.cart-list').animate({
                        'display':'block'
                    },100,function(){
                        $('.cart-list').animate({
                            'bottom':'2.048rem'
                        });
                    });
                }else{
                    $('.cart-list').animate({
                        'bottom':-($('.cart-list').height()+10)
                    },function(){
                        $('.cart-list').animate({
                            'display':'none',
                        });
                    });
                }
                console.log('购物车列表显示');
            }else{
                return
            }
        });
        //清空列表
        $('.clear-all').on('click',function(){
            that.Dom.html('');
            for(var value in that.list){
                var module=that.list[value];
                module.num=0;
                $(module.selector).find('.food-minus').hide();
                $(module.selector).find('.food-num').html(module.num).hide();
            }
            that.list={};
            that.getTotalPrice();
            localStorage.removeItem('cart'+location.hash.split('&')[1],JSON.stringify(cartList.list));
        })
    },
    getTotalPrice:function(){
        var sum=0;
        for(var value in this.list){
            sum+=this.list[value].price.toFixed(1)*this.list[value].num;
        }
        $('.cart-totleprice').html(sum);
        this.showCart(sum)
    },
    getTotalNum:function(){
        var sum=0;
        for(var value in this.list){
            sum+=this.list[value].num;
        }
        $('.totalnum').html(sum)
    },
    showCart:function(sum){
        if(sum>0){
            this.bstop=true;
            $('.totalnum').show();
            $('.btn-cart').addClass("btn-cartshow");
        }else{
            this.bstop=false;
            $('.totalnum').hide();
            $('.btn-cart').removeClass("btn-cartshow");
            $('.food-shade').hide()
            $('.cart-list').hide();
        }
    },
    render:function(){
        for(var key in this.list) {
            //初始化我们的购物车列表对象
            var module = this.list[key];
            this.Dom.append(module.renderCartList());
            $(module.selector).find('.food-num').show();//如果购物车存在数据
            $(module.selector).find('.food-minus').show();//显示相应商品的删除按钮;
        }
    },
    addCart:function(module){
        console.log('添加食品到购物车数据');
        if(!cartList.list[module.id]) {
            //防止数据进行重复添加
            this.Dom.append(module.renderCartList()); //把dom节点添加到我们视图中
        }
        //把进行操作的当前商品的数据添加到我们购物车列表对象里
        cartList.list[module.id] = module; //自然而然实现去重
        localStorage.setItem('cart'+location.hash.split('&')[1],JSON.stringify(this.list));
    }
}


