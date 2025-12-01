
'use strict';
function shopCart(obj){
    this.id=obj.item_id;
    this.name=obj.name;
    this.num = obj.num || 0;
    this.selector = '[data-id="'+ this.id +'"]';
    this.price = obj.specfoods[0].price;
    this.month_sales=obj.month_sales;
    this.satisfy_rate=obj.satisfy_rate;
    this.description=obj.description;
    this.src=obj.image_path;
    this.packing_fee=obj.specfoods[0].packing_fee;
}
shopCart.prototype.adds=function(){
    this.num++
    if(this.num>0){
        $(this.selector).find('.food-num').show();
        $(this.selector).find('.food-minus').show();
    }
    return this.num;
}
shopCart.prototype.minus=function(){
    this.num--
    if(this.num<=0){
        $(this.selector).find('.food-num').hide();
        $(this.selector).find('.food-minus').hide();
        //$(this.selector).find('.totalnum').hide();
    }
    return this.num;
}
shopCart.prototype.renderFood=function(){
    var str='';
    console.log('我加载了商品')
    str+='<dd data-id="'+this.id+'">'+
            this.isFoodImg(this.src)+
            '<div class="food-info">'+
                '<h3 class="food-title">'+this.name+'</h3>'+this.renderDescription(this.description)+
                '<p class="food-sale"><span>月售'+this.month_sales+'份</span><span>好评率'+this.satisfy_rate+'%</span></p>'+
                '<p class="food-price">'+this.price+'</p>'+
                '<div class="food-calc">'+
                        '<div class="food-minus">-</div>'+
                        ' <div class="food-num">'+this.num+'</div>'+
                        ' <span class="food-adds">+</span>'+
                '</div>'+
            '</div>'+
        '</dd>';
    return str;
}
shopCart.prototype.renderCartList=function(){
    var str='';
    console.log('我加载购物车列表');
    str+=`<li data-id="${this.id}"><span class="cart-name">${this.name}</span>
            <span class="food-price">${this.price}</span>
            <div class="cart-calc">
                <span class="cart-minus">-</span>
                <span class="food-num">${this.num}</span>
                <span class="cart-adds">+</span>
            </div>
         </li>`;
    return str;
}
shopCart.prototype.renderDescription=function(data){
    if(data){
        return '<p class="food-descriptioin">'+data+'</p>';
    }else{
        return '';
    }
}
shopCart.prototype.isFoodImg=function(str){
    if(str){
        return '<div class="food-img"><img src="'+storeModule.getSrc(str)+'" alt="" /></div>';
    }else{
        return '';
    }
}