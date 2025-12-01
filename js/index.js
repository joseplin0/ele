/*
 * @Author: Marte
 * @Date:   2017-03-21 16:45:33
 * @Last Modified by:   Marte
 * @Last Modified time: 2017-03-30 11:52:55
 */

'use strict';


var moduleList = {
    'search': searchModule,
    'fooddetail': foodDetailModule,
    'store': storeModule,
    'list-search':storeSearchModule
}

var moduletimes={};

var currentModule = null;
var prevModule = null;
function routeController(hash) {
    var khash;
    khash=hash;
    if(hash.indexOf('store') !==-1){//如果hash中存在store，就跳转到store;
        khash='store';
        //storeModule.reset()
    }
    if(hash.indexOf('list-search') !==-1){//如果hash中存在list-search，就跳转到list-search;
        storeSearchModule.reset();
        khash='list-search';
    }
    if(hash.indexOf('fooddetail') !==-1){//如果hash中存在list-search，就跳转到list-search;
        khash='fooddetail';
    }
    var module = moduleList[khash];
    prevModule = currentModule; //当前的模块会变成上一个模块;第一次进入页面为空;
    currentModule = module; //与obj匹配的就是当前模块;
    module.enter();
    module.currenthash=hash;
    if(module.prevhash!=module.currenthash){//如果地址改变,将前一个值从中删除;
        //如果当前模块的连接前一个链接不同时重新初始化;
        console.log('地址改变了')
        module.init(); //初始化当前模块;
        module.prevhash=module.currenthash;
    }
    //方法1:不可行，每次模块不同，即等于每次链接不同时，都会进行初始化
    /*if(prevhash!='' && prevhash!=hash && hash.indexOf(prevhash)==-1){//如果地址改变,将前一个值从中删除;
        moduletimes[prevhash]=false;
        console.log('重复了')
    }*/

    //方法2：可行，在每个模块下添加currenthash,prevhash属性，判断是否相等;
    /*if(module.prevhash!='' && module.prevhash!=module.currenthash){//如果地址改变,将前一个值从中删除;
        //如果当前模块的连接前一个链接不同时重新初始化;
        console.log('地址改变了')
        moduletimes[module.prevhash]=false;
    }*/

    /*if(!moduletimes[hash]){//如果这个地址访问过，将不会再初始化;
        //判断当前模块的链接是否访问过;
        module.init(); //初始化当前模块;
        moduletimes[hash]=true;
        module.prevhash=module.currenthash;
    }*/

    if (prevModule) { //上一个模块存在是隐藏上一个模块;
        prevModule.leave();
    }
}


function init() {
    var hash = location.hash || '#search';
    hash = hash.slice(1);
    routeController(hash)
}
init()
window.addEventListener('hashchange', function() {
    init()
    console.log('hash值改变了')
})